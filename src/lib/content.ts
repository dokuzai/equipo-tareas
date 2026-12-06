export const FEATURES = [
  { id: 'voz', icon: '🎙️', title: 'Voz a tarea', short: 'El manager graba un audio en Telegram. El sistema lo transcribe y extrae tarea, persona, cliente, inmueble y hora.', mock: '01-chat', mockAlt: 'Chat de Telegram con una nota de voz y la tarjeta de confirmación con los botones Confirmar, Editar y Cancelar (datos de demostración)' },
  { id: 'asignacion', icon: '👤', title: 'Asignación por nombre', short: '«Carlos, agenda una visita con Roberto…». El nombre se resuelve contra el organigrama real; si hay dudas, el bot pregunta.', mock: '05-organizacion', mockAlt: 'Árbol de la organización con directora, gerentes y agentes (datos de demostración)' },
  { id: 'recordatorios', icon: '⏰', title: 'Recordatorios a agente y cliente', short: 'Avisos al agente antes de la cita y confirmación al cliente por su canal, sin que el cliente tenga que instalar nada.', mock: '02-mis-tareas', mockAlt: 'Mini App con la lista Mis tareas dividida en vencidas, hoy y próximas (datos de demostración)' },
  { id: 'seguimiento', icon: '🔁', title: 'Seguimiento post-visita', short: 'Tras la visita, el bot pregunta cómo fue. El agente responde con otro audio y se crean la ficha, la siguiente tarea y el resumen para el manager.', mock: '03-detalle-tarea', mockAlt: 'Detalle de una tarea vinculada a un inmueble y un cliente, con comentarios e historial (datos de demostración)' },
  { id: 'escalado', icon: '📈', title: 'Escalado por jerarquía', short: 'Si una tarea vence sin cerrarse, el aviso sube al manager y después a dirección, según reglas configurables.', mock: '06-escalacion', mockAlt: 'Mensaje de escalado por tarea vencida con botones para reasignar y recordar (datos de demostración)' },
  { id: 'panel', icon: '📊', title: 'Panel por nivel', short: 'Cumplimiento, retrasos y carga por nivel, por equipo y por agente, en la Mini App.', mock: '04-panel', mockAlt: 'Panel del equipo con porcentaje de cumplimiento y retrasos por nivel y por agente (datos de demostración)' },
  { id: 'calendario', icon: '📅', title: 'CRM y calendario', short: 'Cada tarea puede llevar el código del inmueble o del cliente de tu CRM y generar un evento en el calendario del agente.', mock: null, mockAlt: '' },
] as const;

export const TIERS = [
  {
    id: 'oficina', name: 'Oficina', eur: 59, usd: 65, seats: 10, blurb: 'Para una oficina o un equipo pequeño.',
    items: ['10 puestos incluidos', '2 niveles de jerarquía', 'Bot de Telegram y Mini App', 'Voz a tarea con confirmación', 'Recordatorios y seguimiento post-visita', 'Importación CSV de inmuebles y clientes'],
  },
  {
    id: 'agencia', name: 'Agencia', eur: 149, usd: 165, seats: 30, blurb: 'Para agencias con varios managers.', hl: true,
    items: ['30 puestos incluidos', '3 niveles de jerarquía', 'Todo lo de Oficina', 'Calendario de Google (previsto)', 'Un conector CRM (según disponibilidad)'],
  },
  {
    id: 'red', name: 'Red', eur: 449, usd: 499, seats: 100, blurb: 'Para redes y franquicias.',
    items: ['100 puestos incluidos (puesto extra: €4 / $4,50)', 'Niveles de jerarquía ilimitados', 'Todo lo de Agencia', 'Informes por nivel y ranking de retrasos'],
  },
] as const;
