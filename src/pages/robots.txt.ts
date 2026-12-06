import { SITE, BASE } from '../lib/site';
export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin.replace(/\/$/, '')}${BASE}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
