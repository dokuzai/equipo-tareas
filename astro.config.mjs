import { defineConfig } from 'astro/config';

// Project Pages: https://dokuzai.github.io/<repo>/  -> base must match the repo name.
// The Pages workflow sets SITE_BASE from the repository name; the default is for local builds.
export default defineConfig({
  site: process.env.SITE_ORIGIN ?? 'https://dokuzai.github.io',
  base: process.env.SITE_BASE ?? '/equipo-tareas',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
