// Demo / waitlist form: field definitions, validation and the emails sent through Resend.
// Pure functions (no I/O) so they can be tested without network access.

export const COUNTRIES = [
  'España', 'México', 'Colombia', 'Argentina', 'Chile', 'Perú', 'Ecuador', 'Uruguay', 'Paraguay', 'Bolivia',
  'Venezuela', 'Guatemala', 'Costa Rica', 'Panamá', 'República Dominicana', 'Puerto Rico', 'El Salvador',
  'Honduras', 'Nicaragua', 'Estados Unidos', 'Otro',
] as const;
export const TEAM_SIZES = ['Solo yo', '2–10', '11–30', '31–100', 'Más de 100'] as const;
export const LEVELS = ['1 (agentes)', '2 (manager y agentes)', '3', '4 o más'] as const;
export const CHANNELS = ['Telegram', 'WhatsApp', 'Indiferente'] as const;

export type Lead = {
  name: string; email: string; company: string; country: string; teamSize: string; levels: string;
  crm: string; channel: string; message: string; waitlist: boolean;
};

export type LeadResult = { ok: true; lead: Lead } | { ok: false; errors: Record<string, string>; spam?: boolean };

/** Minimum seconds between page render and submit: faster than this is almost certainly a bot. */
export const MIN_FILL_SECONDS = 3;

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const clean = (v: unknown, max: number) =>
  String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
const oneOf = <T extends readonly string[]>(list: T, v: string) => (list as readonly string[]).includes(v);

/** Validate the submitted form. `now` is injectable for tests. */
export function parseLead(form: Record<string, unknown>, now = Date.now()): LeadResult {
  // Honeypot: a field hidden from people. Any value means a bot.
  if (clean(form.website, 200)) return { ok: false, errors: {}, spam: true };
  const started = Number(clean(form.ts, 20) || NaN);
  if (!Number.isFinite(started) || started <= 0 || now - started < MIN_FILL_SECONDS * 1000) return { ok: false, errors: {}, spam: true };

  const lead: Lead = {
    name: clean(form.name, 100).replace(/\s+/g, ' '),
    email: clean(form.email, 254).toLowerCase(),
    company: clean(form.company, 150),
    country: clean(form.country, 60),
    teamSize: clean(form.teamSize, 30),
    levels: clean(form.levels, 30),
    crm: clean(form.crm, 100),
    channel: clean(form.channel, 30),
    message: clean(form.message, 2000),
    waitlist: form.waitlist === 'on' || form.waitlist === true || form.waitlist === 'true',
  };
  const errors: Record<string, string> = {};
  if (lead.name.length < 2) errors.name = 'Indica tu nombre.';
  if (!EMAIL_RE.test(lead.email)) errors.email = 'Indica un correo electrónico válido.';
  if (!oneOf(COUNTRIES, lead.country)) errors.country = 'Elige tu país.';
  if (lead.teamSize && !oneOf(TEAM_SIZES, lead.teamSize)) errors.teamSize = 'Valor no válido.';
  if (lead.levels && !oneOf(LEVELS, lead.levels)) errors.levels = 'Valor no válido.';
  if (lead.channel && !oneOf(CHANNELS, lead.channel)) errors.channel = 'Valor no válido.';
  if (!(form.privacy === 'on' || form.privacy === true || form.privacy === 'true'))
    errors.privacy = 'Debes aceptar la política de privacidad para que podamos responderte.';
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead };
}

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const ROWS: [keyof Lead, string][] = [
  ['name', 'Nombre'], ['email', 'Correo'], ['company', 'Empresa / red'], ['country', 'País'],
  ['teamSize', 'Tamaño del equipo'], ['levels', 'Niveles de jerarquía'], ['crm', 'CRM'],
  ['channel', 'Canal preferido'], ['waitlist', 'Lista de espera'], ['message', 'Mensaje'],
];
const val = (l: Lead, k: keyof Lead) => (k === 'waitlist' ? (l.waitlist ? 'Sí (consentimiento dado)' : 'No') : String(l[k] || '—'));

/** Internal notification to the team. */
export function notifyEmail(l: Lead, product: string) {
  const subject = `Nueva solicitud: ${l.name}${l.company ? ` (${l.company})` : ''} · ${l.country}`.slice(0, 180);
  const text = ROWS.map(([k, t]) => `${t}: ${val(l, k)}`).join('\n');
  const html = `<h2 style="font-family:sans-serif">Nueva solicitud de demo / lista de espera — ${esc(product)}</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${ROWS.map(
    ([k, t]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6878;vertical-align:top">${t}</td><td style="padding:4px 0;white-space:pre-wrap">${esc(val(l, k))}</td></tr>`,
  ).join('')}</table>
<p style="font-family:sans-serif;font-size:13px;color:#5b6878">Responde a este correo para contestar directamente a ${esc(l.email)}.</p>`;
  return { subject, text, html };
}

/** Automatic confirmation to the person who wrote (transactional: answers their own request). */
export function confirmEmail(l: Lead, product: string, contact: string) {
  const first = l.name.split(' ')[0];
  const subject = `Hemos recibido tu solicitud — ${product}`;
  const lines = [
    `Hola, ${first}:`,
    '',
    `Gracias por tu interés en ${product}. Hemos recibido tu solicitud y te responderemos personalmente, normalmente en uno o dos días laborables.`,
    l.waitlist
      ? 'También te hemos apuntado a la lista de espera: te avisaremos por correo cuando haya una versión de prueba. Puedes darte de baja en cualquier momento respondiendo a este correo.'
      : 'No te hemos apuntado a la lista de espera. Si quieres que te avisemos cuando haya una versión de prueba, respóndenos a este correo.',
    '',
    `Si necesitas añadir algo, responde a este mensaje o escribe a ${contact}.`,
    '',
    `Un saludo,`,
    `El equipo de ${product}`,
  ];
  const text = lines.join('\n');
  const html = `<div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#1c2430">${lines
    .map((x) => (x ? `<p style="margin:0 0 4px">${esc(x)}</p>` : '<br>'))
    .join('')}</div>`;
  return { subject, text, html };
}
