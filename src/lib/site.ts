// Central site data. Edit here, not in every page.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // '' or '/equipo-tareas'

/** Internal URL helper: u('/precios/') -> '/equipo-tareas/precios/' */
export const u = (p: string) => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
/** Image/media helper */
export const img = (n: string) => `${BASE}/img/${n}`;
export const media = (n: string) => `${BASE}/media/${n}`;

export const SITE = {
  name: 'Equipo Tareas',
  nameNote: 'nombre provisional',
  tagline: 'Un audio. Todo el seguimiento.',
  company: 'DOKUZ AI FZCO',
  email: 'gert@dokuz.ai',
  origin: import.meta.env.SITE ?? 'http://localhost:4321',
  year: new Date().getFullYear(), // build year; the site is rebuilt on every deploy
  // Spain and Latin America are both main markets: one Spanish site, neutral wording, EUR and USD.
  locales: ['es_ES', 'es_MX', 'es_CO', 'es_AR', 'es_CL', 'es_PE', 'es_419'],
};

/** GA4 Measurement ID (G-XXXXXXX). Empty = no analytics and no cookie banner. Set PUBLIC_GA_ID in Vercel. */
export const GA_ID: string = import.meta.env.PUBLIC_GA_ID ?? '';

// TODO: replace with the real bot link (https://t.me/<bot_username>) once the bot exists.
// Leave empty: the UI then shows a disabled "próximamente" button instead of an invented URL.
export const TELEGRAM_BOT_URL = '';

export const mailto = (subject = 'Solicitud de demo / lista de espera — Equipo Tareas', body = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;

export const DEMO_BODY = `Hola,

Quiero solicitar una demo / apuntarme a la lista de espera de Equipo Tareas.

Nombre:
Empresa / red:
País:
Nº aproximado de agentes y managers:
Niveles de la jerarquía:
CRM que usáis:
Canal preferido (Telegram / WhatsApp):

Gracias.`;

export type PageInfo = { path: string; title: string; desc: string; nav?: boolean; legal?: boolean };

export const PAGES: PageInfo[] = [
  { path: '/', title: 'Equipo Tareas · Un audio. Todo el seguimiento.', desc: 'Bot de Telegram y Mini App para redes inmobiliarias: el manager manda un audio y el sistema crea la tarea, avisa al agente y al cliente, hace el seguimiento y escala si algo se retrasa.' },
  { path: '/producto/', title: 'Producto y funciones', desc: 'Todas las funciones de Equipo Tareas: voz a tarea, asignación por nombre, recordatorios, seguimiento tras la visita, escalado por jerarquía y panel por nivel.' },
  { path: '/como-funciona/', title: 'Cómo funciona', desc: 'El ciclo completo de una cita, paso a paso: del audio del gerente al seguimiento, los recordatorios y el escalado. Con vídeo y capturas de demostración.' },
  { path: '/soluciones/', title: 'Soluciones', desc: 'Equipo Tareas para redes y franquicias, agencias inmobiliarias y agentes independientes.' },
  { path: '/soluciones/redes-y-franquicias/', title: 'Redes y franquicias inmobiliarias', desc: 'Delegación y seguimiento por voz en redes con varios niveles: directores, managers y agentes, con informes por nivel y escalado.' },
  { path: '/soluciones/agencias/', title: 'Agencias inmobiliarias', desc: 'Para agencias con equipo: reparte tareas por audio, confirma citas con clientes y no pierdas ningún seguimiento.' },
  { path: '/soluciones/agentes-independientes/', title: 'Agentes independientes', desc: 'Para agentes y pequeños equipos: dicta una nota de voz y obtén tarea, recordatorio y seguimiento sin formularios.' },
  { path: '/integraciones/', title: 'Integraciones', desc: 'Canales y conexiones de Equipo Tareas: Telegram hoy en diseño, WhatsApp próximamente, Google y Outlook Calendar, importación CSV y CRMs inmobiliarios.' },
  { path: '/precios/', title: 'Precios', desc: 'Precios de lanzamiento orientativos: Oficina, Agencia y Red, con complementos por puesto y WhatsApp.' },
  { path: '/seguridad/', title: 'Seguridad y privacidad', desc: 'Principios de diseño de seguridad y privacidad de Equipo Tareas, explicados con cuidado y sin promesas que aún no podemos cumplir.' },
  { path: '/faq/', title: 'Preguntas frecuentes', desc: 'Respuestas sobre Telegram, WhatsApp, integraciones con CRM, datos, precios y estado del producto.' },
  { path: '/demo/', title: 'Solicitar demo / lista de espera', desc: 'Pide una demo o apúntate a la lista de espera de Equipo Tareas con un formulario breve. Para España y América Latina.' },
  { path: '/sobre-nosotros/', title: 'Sobre nosotros', desc: 'Equipo Tareas es un producto de DOKUZ AI FZCO.' },
  { path: '/legal/aviso-legal/', title: 'Aviso legal (borrador)', desc: 'Borrador de aviso legal. Requiere revisión jurídica.', legal: true },
  { path: '/legal/privacidad/', title: 'Política de privacidad (borrador)', desc: 'Borrador de política de privacidad. Requiere revisión jurídica.', legal: true },
  { path: '/legal/cookies/', title: 'Política de cookies (borrador)', desc: 'Borrador de política de cookies. Requiere revisión jurídica.', legal: true },
  { path: '/legal/terminos/', title: 'Términos y condiciones (borrador)', desc: 'Borrador de términos y condiciones. Requiere revisión jurídica.', legal: true },
  { path: '/legal/privacidad-app/', title: 'Privacidad de la app Taskato (borrador)', desc: 'Qué datos usan las apps Taskato para iPhone y Android, para qué y con quién. Requiere revisión jurídica.', legal: true },
  { path: '/ayuda/', title: 'Ayuda de Taskato', desc: 'Cómo entrar, probar la demo, dictar tareas y eliminar tu cuenta en Taskato.' },
  { path: '/eliminar-cuenta/', title: 'Eliminar tu cuenta de Taskato', desc: 'Cómo pedir que eliminemos tu cuenta de Taskato y qué datos se borran.' },
];
