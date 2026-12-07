// POST /api/lead/ — demo / waitlist form. Runs as a Vercel serverless function; every other page is static.
// Environment (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY     (secret, required)   Resend API key with "sending access"
//   RESEND_FROM        (required)           verified sender, e.g. "Equipo Tareas <hola@dokuz.ai>"
//   LEAD_NOTIFY_TO     (optional)           where submissions go; defaults to SITE.email
//   RESEND_SEGMENT_ID  (optional)           Resend segment for the waitlist; contacts are created even without it
import type { APIRoute } from 'astro';
import { parseLead, notifyEmail, confirmEmail, type Lead } from '../../lib/lead';
import { SITE, u } from '../../lib/site';

export const prerender = false;


// Best-effort per-instance rate limit (serverless instances are short-lived; Vercel Firewall can add a hard limit).
const hits = new Map<string, number[]>();
const LIMIT = 5, WINDOW_MS = 10 * 60 * 1000;
function limited(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

async function resend(path: string, key: string, body: unknown) {
  const base = process.env.RESEND_API_URL || 'https://api.resend.com'; // override only for local tests
  const r = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Resend ${path} ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

async function deliver(lead: Lead, env: Record<string, string | undefined>) {
  const key = env.RESEND_API_KEY, from = env.RESEND_FROM;
  if (!key || !from) throw new Error('RESEND_API_KEY / RESEND_FROM not configured');
  const to = env.LEAD_NOTIFY_TO || SITE.email;

  // 1. Notify the team (required: if this fails the visitor is told to use email instead).
  const n = notifyEmail(lead, SITE.name);
  await resend('/emails', key, { from, to: [to], reply_to: lead.email, subject: n.subject, html: n.html, text: n.text });

  // 2 and 3 are best effort: the request already reached us.
  const c = confirmEmail(lead, SITE.name, SITE.email);
  const extra: Promise<unknown>[] = [
    resend('/emails', key, { from, to: [lead.email], reply_to: SITE.email, subject: c.subject, html: c.html, text: c.text }),
  ];
  if (lead.waitlist) {
    const [first, ...rest] = lead.name.split(' ');
    extra.push(resend('/contacts', key, {
      email: lead.email, first_name: first, last_name: rest.join(' ') || undefined, unsubscribed: false,
      ...(env.RESEND_SEGMENT_ID ? { segments: [{ id: env.RESEND_SEGMENT_ID }] } : {}),
    }));
  }
  for (const r of await Promise.allSettled(extra)) if (r.status === 'rejected') console.error('[lead] non-fatal:', r.reason);
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>, redirect: string) =>
    wantsJson
      ? new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
      : new Response(null, { status: 303, headers: { Location: redirect } });
  const failUrl = (code: string) => `${u('/demo/error/')}?motivo=${code}`; // only used without JS

  // Only accept posts coming from this site.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return new Response('Forbidden', { status: 403 });

  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress || 'unknown';
  if (limited(ip)) return reply(429, { ok: false, error: 'rate' }, failUrl('rate'));

  let form: Record<string, unknown>;
  try {
    const ct = request.headers.get('content-type') ?? '';
    form = ct.includes('application/json') ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return reply(400, { ok: false, error: 'invalid' }, failUrl('invalid'));
  }

  const result = parseLead(form);
  if (!result.ok) {
    // Bots get a fake success so they learn nothing.
    if (result.spam) return reply(200, { ok: true }, u('/demo/gracias/'));
    return reply(422, { ok: false, error: 'invalid', fields: result.errors }, failUrl('invalid'));
  }

  try {
    await deliver(result.lead, process.env);
  } catch (e) {
    console.error('[lead] delivery failed:', e);
    return reply(502, { ok: false, error: 'send' }, failUrl('send'));
  }
  return reply(200, { ok: true }, u('/demo/gracias/'));
};

// Anything other than POST: send people to the form.
export const ALL: APIRoute = () => new Response(null, { status: 303, headers: { Location: u('/demo/') } });
