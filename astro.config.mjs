import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Hosted on Vercel: static pages + one serverless route (/api/lead/) that sends the form through Resend.
// SITE_ORIGIN = public origin used in canonical URLs, Open Graph and the sitemap.
// On Vercel it falls back to the project's production URL; set SITE_ORIGIN once a custom domain exists.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.SITE_ORIGIN || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:4321');

export default defineConfig({
  site: origin,
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  adapter: vercel(),
});
