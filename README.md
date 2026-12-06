# Equipo Tareas — sitio web

Sitio web de marketing (multipágina, en español) de **Equipo Tareas** (nombre provisional): bot de Telegram + Mini App para redes inmobiliarias con jerarquía. Un producto de DOKUZ AI FZCO. **El producto está en desarrollo**: las capturas y el vídeo son maquetas con datos de demostración.

Stack: [Astro](https://astro.build) (estático, sin JS de framework), CSS plano, publicado en GitHub Pages desde la rama `gh-pages`.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321/equipo-tareas/
npm run build      # genera dist/
python3 tools/check_links.py http://localhost:4321/equipo-tareas/   # revisa enlaces y recursos de un sitio en marcha
```

El `base` (`/equipo-tareas`) y el origen se toman de `SITE_BASE` / `SITE_ORIGIN` (el workflow los deriva del nombre del repositorio). Si usas dominio propio, pon `SITE_BASE=""` y `SITE_ORIGIN=https://tudominio`.

## Despliegue

`./tools/deploy.sh` compila el sitio con el `base` correcto y publica `dist/` en la rama `gh-pages` (GitHub Pages: origen = rama `gh-pages`, carpeta `/`). Se usa este método porque el token de `gh` actual no tiene el permiso `workflow`. Para pasar a GitHub Actions, copia `deploy/pages.yml.example` a `.github/workflows/pages.yml` (con un token que tenga el permiso `workflow`) y cambia el origen de Pages a «GitHub Actions».

## Estructura

- `src/pages/` — páginas (inicio, producto, cómo funciona, soluciones/*, integraciones, precios, seguridad, faq, demo, sobre-nosotros, legal/*, 404, sitemap.xml, robots.txt)
- `src/layouts/Base.astro` — cabecera, menú móvil, SEO/Open Graph, pie
- `src/lib/site.ts` — datos del sitio, correo, **`TELEGRAM_BOT_URL`**, lista de páginas (alimenta `sitemap.xml`)
- `src/lib/content.ts`, `src/lib/faq.ts` — funciones, planes y FAQ
- `public/img`, `public/media` — capturas (WebP), vídeo (MP4 optimizado), imagen OG, favicon

## TODO

- [ ] **Bot de Telegram**: poner el enlace real en `TELEGRAM_BOT_URL` (`src/lib/site.ts`). Mientras esté vacío se muestra «próximamente»; no se inventa ninguna URL.
- [ ] **Formulario / lista de espera**: ahora es `mailto:` a gert@dokuz.ai. Sustituir por un backend (Formspree, Resend, etc.) cuando haga falta.
- [ ] **Nombre definitivo** del producto (hoy «Equipo Tareas», provisional) y dominio propio (configurar `SITE_BASE`/`SITE_ORIGIN` y `CNAME`). Con dominio propio, `robots.txt` y `sitemap.xml` se sirven en la raíz.
- [ ] **Textos legales**: aviso legal, privacidad, cookies y términos son **BORRADORES** con campos `[PENDIENTE: …]`; requieren revisión jurídica antes de publicar el servicio.
- [ ] Revisar precios, planes y estado de integraciones antes de cualquier lanzamiento.
- [ ] Añadir testimonios, logos o cifras **solo cuando sean reales** (ahora no hay ninguno).

## Contenido sensible

Sin testimonios, logos de clientes ni estadísticas inventadas. Los nombres de CRM se citan solo como compatibilidad prevista, sin acuerdos. Las afirmaciones de RGPD/UE se formulan como objetivos de diseño.
