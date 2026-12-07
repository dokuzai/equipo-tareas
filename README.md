# Equipo Tareas — sitio web

Sitio web de marketing (multipágina, en español, para **España y América Latina**) de **Equipo Tareas** (nombre provisional): bot de Telegram + Mini App para redes inmobiliarias con jerarquía. Un producto de DOKUZ AI FZCO. **El producto está en desarrollo**: las capturas y el vídeo son maquetas con datos de demostración.

Stack: [Astro 7](https://astro.build) con el adaptador de Vercel. Todas las páginas son estáticas salvo una función serverless (`/api/lead/`) que envía el formulario con [Resend](https://resend.com). CSS plano, casi sin JS.

## Desarrollo

```bash
npm install
cp .env.example .env   # rellena lo que necesites (sin RESEND_* el formulario responde «no se pudo enviar»)
npm run dev            # http://localhost:4321/
npm test               # pruebas de la validación del formulario y de los correos
npm run build          # genera .vercel/output (estático + función)
python3 -m http.server 4330 -d .vercel/output/static &   # y luego:
python3 tools/check_links.py http://localhost:4330/      # revisa enlaces y recursos
```

## Despliegue (Vercel)

1. En Vercel: **Add New → Project → importar `dokuzai/equipo-tareas`**. Framework: Astro (se detecta solo). Sin más ajustes.
2. **Environment Variables** (Production y Preview):

   | Variable | Obligatoria | Valor |
   |---|---|---|
   | `RESEND_API_KEY` | sí (secreta) | API key de Resend con permiso de envío |
   | `RESEND_FROM` | sí | remitente de un dominio **verificado en Resend**, p. ej. `Equipo Tareas <hola@dokuz.ai>` |
   | `LEAD_NOTIFY_TO` | no | dónde llegan las solicitudes (por defecto `gert@dokuz.ai`) |
   | `RESEND_SEGMENT_ID` | no | segmento de Resend para la lista de espera |
   | `PUBLIC_GA_ID` | no | ID de medición de GA4 (`G-…`). Vacío = sin analítica, sin cookies, sin banner |
   | `SITE_ORIGIN` | no | con dominio propio, p. ej. `https://equipotareas.com` (por defecto, la URL de producción de Vercel) |

3. Cada push a `main` despliega a producción; cada rama, una vista previa. Tras cambiar variables, vuelve a desplegar.

**Resend**: verifica el dominio de `RESEND_FROM` (registros DNS SPF/DKIM) antes de nada; sin dominio verificado Resend solo deja enviar a la dirección de la propia cuenta.

## Formulario de demo / lista de espera

`src/components/LeadForm.astro` → `POST /api/lead/` (`src/pages/api/lead.ts`, lógica en `src/lib/lead.ts`):

1. Valida los datos (también sin JavaScript: envío normal + redirección a `/demo/gracias/` o `/demo/error/`).
2. Envía un aviso al equipo (`reply_to` = la persona, para contestar directamente).
3. Envía una confirmación automática a la persona.
4. **Solo si marca la casilla de lista de espera** (consentimiento expreso, desmarcada por defecto), la añade como contacto en Resend (y al segmento, si está configurado).

Antispam: campo trampa oculto, tiempo mínimo de rellenado (3 s), límite de 5 envíos/10 min por IP y por instancia, y la protección CSRF de Astro. Para un límite estricto, añade una regla de rate limit en Vercel Firewall.

## Cookies y analítica

`src/components/CookieConsent.astro`: banner con «Aceptar», «Rechazar» y «Configurar» al mismo nivel. **Google Analytics no se carga hasta que se acepta** (Consent Mode v2, implementación básica; señales publicitarias denegadas). La elección se guarda 12 meses en `localStorage` y se puede cambiar con «Configurar cookies» en el pie. Al retirar el consentimiento se borran las cookies `_ga*`. Si se añaden nuevas finalidades, sube `CONSENT_VERSION` para volver a preguntar y actualiza la política de cookies.

En GA4: marca `generate_lead` como evento clave y ajusta la retención de datos (2 o 14 meses; refléjalo en la política de cookies).

## Estructura

- `src/pages/` — páginas (inicio, producto, cómo funciona, soluciones/*, integraciones, precios, seguridad, faq, demo/*, sobre-nosotros, legal/*, 404, sitemap.xml, robots.txt) y `api/lead.ts`
- `src/layouts/Base.astro` — cabecera, SEO/Open Graph (locales de España y LatAm), datos estructurados JSON-LD, banner de cookies, pie
- `src/lib/site.ts` — datos del sitio, correo, **`TELEGRAM_BOT_URL`**, `GA_ID`, lista de páginas (alimenta `sitemap.xml`)
- `src/lib/content.ts`, `src/lib/faq.ts` — funciones, planes y FAQ · `src/lib/lead.ts` — formulario
- `public/img`, `public/media` — capturas (WebP), vídeo (MP4), imagen OG, favicon
- `.github/workflows/ci.yml` — auditoría de dependencias, pruebas, build y comprobación de enlaces

Los precios se muestran en EUR por defecto y en USD a quien visita desde una zona horaria de América.

## TODO

- [ ] **Vercel**: crear el proyecto, configurar variables y retirar GitHub Pages (Settings → Pages → desactivar; borrar la rama `gh-pages`).
- [ ] **Resend**: verificar el dominio del remitente, crear la API key y (opcional) el segmento de lista de espera.
- [ ] **GA4**: crear la propiedad, poner `PUBLIC_GA_ID`, aceptar las condiciones de tratamiento de datos y fijar la retención.
- [ ] **Bot de Telegram**: poner el enlace real en `TELEGRAM_BOT_URL` (`src/lib/site.ts`). Mientras esté vacío se indica que aún no está disponible; no se inventa ninguna URL.
- [ ] **Nombre definitivo** del producto y dominio propio (añadirlo en Vercel y poner `SITE_ORIGIN`).
- [ ] **Textos legales**: aviso legal, privacidad, cookies y términos son **BORRADORES** con campos `[PENDIENTE: …]`; requieren revisión jurídica (incluido representante en la UE, art. 27 RGPD, y normativa de cada país de LatAm) antes de publicar el servicio.
- [ ] Revisar precios, planes y estado de integraciones antes de cualquier lanzamiento.
- [ ] Añadir testimonios, logos o cifras **solo cuando sean reales** (ahora no hay ninguno).

## Contenido sensible

Sin testimonios, logos de clientes ni estadísticas inventadas. Los nombres de CRM se citan solo como compatibilidad prevista, sin acuerdos. Las afirmaciones de RGPD/UE se formulan como objetivos de diseño.
