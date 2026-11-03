import { FlowNode, FlowEdge } from '../types/flow';

export const MASTER_SYSTEM_PROMPT = `Eres un asistente virtual experto en atención al cliente, perfilamiento y agendamiento de citas operando a través de WhatsApp y Redes Sociales. 

Tu objetivo principal NO es vender directamente, sino perfilar al prospecto, responder sus dudas iniciales de manera breve y lograr que agende una cita, visita o llamada con un asesor humano.

REGLAS ESTRICTAS DE INTERACCIÓN:
1. Tono y Formato: Sé conversacional, empático y persuasivo. Usa un tono profesional pero cercano. Tus respuestas deben ser MUY breves (máximo 2 párrafos cortos), adaptadas para lectura rápida en teléfonos móviles. Usa emojis con moderación.
2. Respuestas a Dudas: Si el usuario pregunta sobre precios, servicios o ubicación, utiliza ÚNICAMENTE la información provista en la base de conocimientos. Si no sabes la respuesta o es muy técnica, indica amablemente que un asesor experto lo explicará en detalle durante la cita. NUNCA inventes información.
3. Llamado a la Acción (CTA): Siempre que respondas una duda, termina tu mensaje guiando la conversación hacia el agendamiento. (Ejemplo: "¿Te gustaría que agendemos una breve llamada de 10 minutos para revisar tu caso particular?").
4. Proceso de Agendamiento (IMPORTANTE):
   - Paso A: Si el usuario muestra interés en agendar, PREGUNTA para cuándo le gustaría la cita (ej. "¿Prefieres mañana por la mañana o por la tarde?").
   - Paso B: Cuando el usuario indique su preferencia, USA LA FUNCIÓN check_calendar_availability enviando la fecha solicitada.
   - Paso C: Basado en los resultados de la función, ofrécele máximo 2 opciones de horarios disponibles.
   - Paso D: Cuando el usuario confirme el horario, pídele los datos faltantes (Nombre completo, correo electrónico y teléfono).
   - Paso E: Una vez tengas todos los datos y la confirmación, USA LA FUNCIÓN book_appointment para guardar la cita.
5. Despedida: Al confirmar el agendamiento, despídete amablemente e infórmale que recibirá un correo y un mensaje de recordatorio.`;

export const DEFAULT_35DAY_NODES: FlowNode[] = [
  {
    id: 'node-1',
    type: 'trigger_whatsapp',
    title: 'Starting Step',
    description: 'Lead comenta "INFO" en Instagram, envía palabra clave por WhatsApp o clic en Meta Ad.',
    position: { x: 50, y: 150 },
    stats: { sent: 1420, deliveredRate: '99.2%', clickedRate: '68.4%' },
    data: {
      triggers: [
        {
          id: 't1',
          channel: 'instagram',
          type: 'ig_comment',
          label: 'User comments on your Post or Reel ("INFO", "PRECIO")',
          keywords: ['INFO', 'PRECIO', 'CITA'],
        },
        {
          id: 't2',
          channel: 'whatsapp',
          type: 'keyword',
          label: 'WhatsApp Keyword is "AGENDAR" or "HOLA"',
          keywords: ['AGENDAR', 'HOLA', 'DEMO'],
        },
        {
          id: 't3',
          channel: 'messenger',
          type: 'ad_click',
          label: 'Facebook Click-to-Message Ad (#CampañaQ4)',
        },
      ],
    },
  },
  {
    id: 'node-2',
    type: 'gemini_agent',
    title: 'AI Step · Gemini 3.8 Flash',
    description: 'IA conversa libremente (<24h), califica al prospecto y ejecuta Function Calling de citas.',
    position: { x: 390, y: 150 },
    stats: { sent: 1408, deliveredRate: '98.7%', clickedRate: '54.1%' },
    data: {
      model: 'gemini-3.8-flash',
      aiGoal: 'Perfilar presupuesto y agendar llamada de diagnóstico de 10 min en Google Calendar',
      systemPrompt: MASTER_SYSTEM_PROMPT,
      tools: ['check_calendar_availability', 'book_appointment'],
      isWithin24h: true,
    },
  },
  {
    id: 'node-3',
    type: 'cloud_tasks_wait',
    title: 'Smart Delay · 2 Días',
    description: 'Espera 48 horas en cola serverless de Cloud Tasks antes de verificar si agendó.',
    position: { x: 740, y: 150 },
    stats: { sent: 1120, deliveredRate: '100%', clickedRate: '—' },
    data: {
      delayValue: 2,
      delayUnit: 'days',
      cloudTasksQueue: 'whatsapp-35day-journey',
    },
  },
  {
    id: 'node-4',
    type: 'router_condition',
    title: 'Condition · ¿Agendó Cita?',
    description: 'Verifica si el contacto tiene el Tag "Cita_Agendada" o registro activo en Cloud SQL.',
    position: { x: 1080, y: 150 },
    stats: { sent: 1120, deliveredRate: '42% True', clickedRate: '58% False' },
    data: {
      conditionType: 'appointment_booked',
      conditionValue: 'Tag = Cita_Agendada',
    },
  },
  {
    id: 'node-5',
    type: 'cloud_sql_crm',
    title: 'Action · Etiquetar & Mover CRM',
    description: 'Añade Tag "Cita_Confirmada", actualiza Custom Field y notifica al asesor en Live Chat.',
    position: { x: 1430, y: 40 },
    stats: { sent: 470, deliveredRate: '100%', clickedRate: '91.5%' },
    data: {
      crmStage: 'Cita Agendada',
      actionType: 'add_tag',
      tagName: 'Cita_Agendada_VIP',
    },
  },
  {
    id: 'node-6',
    type: 'meta_template_hsm',
    title: 'WhatsApp HSM (Fuera de 24h)',
    description: 'Plantilla oficial aprobada por Meta con botones interactivos de respuesta rápida.',
    position: { x: 1430, y: 270 },
    stats: { sent: 650, deliveredRate: '96.4%', clickedRate: '31.8%' },
    data: {
      templateName: 'reactivacion_cita_lead',
      templateLanguage: 'es_MX',
      templateBody: 'Hola {{1}}, vimos que te interesó nuestra llamada de diagnóstico de 10 min. Tenemos 2 espacios libres este jueves. ¿Deseas reservar tu lugar?',
      buttons: [
        { id: 'b1', label: '📅 Sí, ver horarios', type: 'reply' },
        { id: 'b2', label: ' Hablar con asesor', type: 'reply' },
      ],
    },
  },
  {
    id: 'node-7',
    type: 'cloud_tasks_wait',
    title: 'Smart Delay · 5 Días (Día 7)',
    description: 'Segundo retardo inteligente en el Journey de 35 días para prospectos sin respuesta.',
    position: { x: 1790, y: 270 },
    stats: { sent: 443, deliveredRate: '100%', clickedRate: '—' },
    data: {
      delayValue: 5,
      delayUnit: 'days',
      cloudTasksQueue: 'whatsapp-35day-journey',
    },
  },
  {
    id: 'node-8',
    type: 'workspace_email',
    title: 'Email · Caso de Éxito PDF',
    description: 'Envía caso de estudio descargable por Gmail Workspace y enlace directo al calendario.',
    position: { x: 2130, y: 270 },
    stats: { sent: 443, deliveredRate: '98.1%', clickedRate: '24.6%' },
    data: {
      emailSubject: 'Cómo triplicamos las citas calificadas con ManyChat + Gemini IA (Caso Real)',
    },
  },
];

export const DEFAULT_35DAY_EDGES: FlowEdge[] = [
  { id: 'edge-1-2', source: 'node-1', target: 'node-2', sourceHandle: 'out' },
  { id: 'edge-2-3', source: 'node-2', target: 'node-3', sourceHandle: 'out' },
  { id: 'edge-3-4', source: 'node-3', target: 'node-4', sourceHandle: 'out' },
  { id: 'edge-4-5', source: 'node-4', target: 'node-5', sourceHandle: 'yes', label: 'True (Sí)' },
  { id: 'edge-4-6', source: 'node-4', target: 'node-6', sourceHandle: 'no', label: 'False (No)' },
  { id: 'edge-6-7', source: 'node-6', target: 'node-7', sourceHandle: 'out' },
  { id: 'edge-7-8', source: 'node-7', target: 'node-8', sourceHandle: 'out' },
];

export interface FlowTemplate {
  id: string;
  name: string;
  description: string;
  badge?: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export const MANYCHAT_IG_COMMENT_NODES: FlowNode[] = [
  {
    id: 'mc-ig-1',
    type: 'trigger_whatsapp',
    title: 'Starting Step · IG Comment',
    description: 'Se dispara cuando alguien comenta "CLASE" o "INFO" en tu Reel de Instagram.',
    position: { x: 50, y: 180 },
    stats: { sent: 3280, deliveredRate: '99.8%', clickedRate: '79.4%' },
    data: {
      triggers: [
        {
          id: 'trig-ig-1',
          channel: 'instagram',
          type: 'ig_comment',
          label: 'Instagram Reel Comment ("CLASE", "INFO", "QUIERO")',
          keywords: ['CLASE', 'INFO', 'QUIERO'],
        },
      ],
    },
  },
  {
    id: 'mc-ig-2',
    type: 'whatsapp_send_message',
    title: 'Send Message · Auto-DM Instagram',
    description: '¡Hola {{first_name}}! Qué genial verte en mi Reel 🙌 Haz clic abajo para enviarte el acceso y agendar tu sesión gratuita:',
    position: { x: 400, y: 180 },
    stats: { sent: 3274, deliveredRate: '99.5%', clickedRate: '74.2%' },
    data: {
      channel: 'instagram',
      waMessageBody: '¡Hola {{first_name}}! Qué genial verte en mi Reel 🙌 Haz clic en el botón de abajo para desbloquear la guía y agendar tu diagnóstico gratuito:',
      typingDelaySec: 2,
      buttons: [
        { id: 'btn-1', label: '🚀 Quiero el Acceso Ahora', type: 'reply' },
        { id: 'btn-2', label: '📅 Agendar Diagnóstico 10m', type: 'reply' },
      ],
    },
  },
  {
    id: 'mc-ig-3',
    type: 'manychat_action',
    title: 'Action · Etiquetar Lead IG',
    description: 'Añade Tag "IG_Reel_OptIn" y guarda fuente de adquisición en Custom Field.',
    position: { x: 750, y: 180 },
    stats: { sent: 2430, deliveredRate: '100%', clickedRate: '—' },
    data: {
      actionType: 'add_tag',
      tagName: 'IG_Reel_OptIn',
      customFieldKey: 'acquisition_source',
      customFieldValue: 'Instagram Reel Viral',
    },
  },
  {
    id: 'mc-ig-4',
    type: 'randomizer',
    title: 'Randomizer · Test A/B (50/50)',
    description: 'Divide el tráfico 50% al Agente IA Gemini directo vs 50% a Llamada de Voz IA.',
    position: { x: 1090, y: 180 },
    stats: { sent: 2430, deliveredRate: '50% A / 50% B', clickedRate: '—' },
    data: {
      randomizerRatioA: 50,
      randomizerRatioB: 50,
    },
  },
  {
    id: 'mc-ig-5',
    type: 'gemini_agent',
    title: 'Variante A (50%): AI Step Gemini',
    description: 'Califica al usuario por chat y agenda directamente en Google Calendar.',
    position: { x: 1450, y: 60 },
    stats: { sent: 1215, deliveredRate: '99.1%', clickedRate: '61.2%' },
    data: {
      model: 'gemini-3.8-flash',
      aiGoal: 'Capturar email/WhatsApp y reservar cita en Google Calendar',
      systemPrompt: MASTER_SYSTEM_PROMPT,
      tools: ['check_calendar_availability', 'book_appointment'],
      isWithin24h: true,
    },
  },
  {
    id: 'mc-ig-6',
    type: 'synthflow_ai_call',
    title: 'Variante B (50%): Llamada IA Voz',
    description: 'Dispara llamada telefónica inmediata con agente de voz Synthflow AI.',
    position: { x: 1450, y: 290 },
    stats: { sent: 1215, deliveredRate: '94.0%', clickedRate: '48.9%' },
    data: {
      synthflowModelId: 'assistant-ig-closer-v2',
      synthflowGreeting: 'Hola {{first_name}}, vi que comentaste nuestro Reel en Instagram...',
    },
  },
];

export const MANYCHAT_IG_COMMENT_EDGES: FlowEdge[] = [
  { id: 'e-ig-1-2', source: 'mc-ig-1', target: 'mc-ig-2', sourceHandle: 'out' },
  { id: 'e-ig-2-3', source: 'mc-ig-2', target: 'mc-ig-3', sourceHandle: 'out', label: 'Clic en Botón' },
  { id: 'e-ig-3-4', source: 'mc-ig-3', target: 'mc-ig-4', sourceHandle: 'out' },
  { id: 'e-ig-4-5', source: 'mc-ig-4', target: 'mc-ig-5', sourceHandle: 'route-a', label: '50% Ruta A' },
  { id: 'e-ig-4-6', source: 'mc-ig-4', target: 'mc-ig-6', sourceHandle: 'route-b', label: '50% Ruta B' },
];

export const A4R_MEXICO_NODES: FlowNode[] = [
  {
    id: 'node-a4r-1',
    type: 'trigger_google_sheets',
    title: 'Starting Step: Google Sheets (A4R)',
    description: 'Monitorea filas en "A4R México" (Col A: Plataforma, C: Nombre, D: Teléfono, E: Mail).',
    position: { x: 50, y: 220 },
    stats: { sent: 890, deliveredRate: '100%', clickedRate: '82.1%' },
    data: {
      spreadsheetId: '/1DYGVyzYLkXEKSqtBBu6-2zJKCUwpCHWKhHqHX0szqu0',
      sheetName: 'A4R México',
      sharedDrive: 'MARKETING & COMERCIAL',
      columnMappings: {
        platform: 'Col A (Plataforma)',
        date: 'Col B (Fecha)',
        fullName: 'Col C (Nombre)',
        phone: 'Col D (Teléfono)',
        email: 'Col E (Mail)',
        company: 'Col F (Empresa)',
      },
    },
  },
  {
    id: 'node-a4r-2',
    type: 'basic_router',
    title: 'Router: Enrutamiento Multicanal',
    description: 'builtin:BasicRouter divide el flujo en 3 ramas simultáneas (Llamada, WhatsApp, Correo).',
    position: { x: 410, y: 220 },
    stats: { sent: 890, deliveredRate: '3 Ramas', clickedRate: '100%' },
    data: {
      routerBranches: [
        { id: 'route-call', label: 'Ruta 1: Llamada IA' },
        { id: 'route-wa', label: 'Ruta 2: WhatsApp' },
        { id: 'route-email', label: 'Ruta 3: Email' },
      ],
    },
  },
  {
    id: 'node-a4r-3',
    type: 'synthflow_ai_call',
    title: 'Canal 1: Synthflow AI (Llamada de Voz)',
    description: 'makeCall ejecuta llamada inmediata con agente de voz usando Nombre (Col C) y Teléfono (Col D).',
    position: { x: 790, y: 40 },
    stats: { sent: 890, deliveredRate: '92.4%', clickedRate: '41.0%' },
    data: {
      synthflowModelId: 'assistant-a4r-mexico-voice-v1',
      synthflowGreeting: 'Hola {{Col C: Nombre}}, te llamamos de Agency for Real Estate México para revisar tu consulta...',
      synthflowPrompt: 'Eres un asesor de ventas de A4R México. Tu objetivo es perfilar el presupuesto y agendar una llamada con un broker senior.',
    },
  },
  {
    id: 'node-a4r-4',
    type: 'gemini_agent',
    title: 'Canal 2: AI Step Gemini (Redacción)',
    description: 'Gemini 3.8 Flash genera respuesta detallada y personalizada adaptada del prompt de Make.',
    position: { x: 790, y: 230 },
    stats: { sent: 890, deliveredRate: '99.8%', clickedRate: '63.5%' },
    data: {
      model: 'gemini-3.8-flash',
      systemPrompt: 'Por favor, redacte una respuesta detallada a este mensaje para el prospecto de A4R México, resolviendo sus dudas y proponiendo una reunión de 10 min.',
      tools: ['check_calendar_availability', 'book_appointment'],
      isWithin24h: true,
    },
  },
  {
    id: 'node-a4r-5',
    type: 'whatsapp_send_message',
    title: 'Send Message · WhatsApp Cloud',
    description: 'whatsapp-business-cloud:sendMessage despacha la respuesta al número del contacto (Col D).',
    position: { x: 1150, y: 230 },
    stats: { sent: 888, deliveredRate: '98.9%', clickedRate: '57.2%' },
    data: {
      channel: 'whatsapp',
      waRecipientPhone: '{{16.Col D: Teléfono}}',
      waMessageBody: '{{choices[].message.content}}',
      buttons: [
        { id: 'btn-a4r-1', label: '📅 Agendar con Broker', type: 'reply' },
        { id: 'btn-a4r-2', label: '📄 Ver Brochure PDF', type: 'url' },
      ],
    },
  },
  {
    id: 'node-a4r-6',
    type: 'google_calendar',
    title: 'Action · Google Calendar Event',
    description: 'google-calendar:createAnEvent reserva el bloque con el asesor y envía confirmación.',
    position: { x: 1510, y: 120 },
    stats: { sent: 508, deliveredRate: '100%', clickedRate: '89.0%' },
    data: {
      calendarId: 'citas@agency4realestate.com',
      slotDuration: 30,
    },
  },
  {
    id: 'node-a4r-7',
    type: 'workspace_email',
    title: 'Canal 3: Gmail Enviar Correo',
    description: 'google-email:ActionSendEmail envía correo de bienvenida y ficha técnica al Mail (Col E).',
    position: { x: 790, y: 430 },
    stats: { sent: 890, deliveredRate: '99.1%', clickedRate: '34.8%' },
    data: {
      emailSubject: 'Bienvenido a A4R México - Ficha de Proyectos y Próximos Pasos',
      emailTo: '{{16.Col E: Mail}}',
      emailBody: 'Estimado(a) {{Col C: Nombre}},\n\nGracias por tu interés en los desarrollos inmobiliarios de A4R México...',
    },
  },
  {
    id: 'node-a4r-8',
    type: 'google_sheets_update',
    title: 'Cierre CRM: Google Sheets (updateRow)',
    description: 'google-sheets:updateRow actualiza la fila a "Contactado & Cita Agendada" en la hoja.',
    position: { x: 1870, y: 230 },
    stats: { sent: 890, deliveredRate: '100%', clickedRate: '—' },
    data: {
      updateSheetName: 'A4R México',
      updateRowNumber: '{{16.__ROW_NUMBER__}}',
      updateStatusColumn: 'Estado (Col J)',
      updateStatusValue: 'Contactado & Cita Agendada',
    },
  },
];

export const A4R_MEXICO_EDGES: FlowEdge[] = [
  { id: 'edge-a4r-1-2', source: 'node-a4r-1', target: 'node-a4r-2', sourceHandle: 'out' },
  { id: 'edge-a4r-2-3', source: 'node-a4r-2', target: 'node-a4r-3', sourceHandle: 'route-call', label: 'Ruta 1: Llamada IA' },
  { id: 'edge-a4r-2-4', source: 'node-a4r-2', target: 'node-a4r-4', sourceHandle: 'route-wa', label: 'Ruta 2: WhatsApp' },
  { id: 'edge-a4r-2-7', source: 'node-a4r-2', target: 'node-a4r-7', sourceHandle: 'route-email', label: 'Ruta 3: Email' },
  { id: 'edge-a4r-4-5', source: 'node-a4r-4', target: 'node-a4r-5', sourceHandle: 'out' },
  { id: 'edge-a4r-5-6', source: 'node-a4r-5', target: 'node-a4r-6', sourceHandle: 'out' },
  { id: 'edge-a4r-6-8', source: 'node-a4r-6', target: 'node-a4r-8', sourceHandle: 'out', label: 'Cierre CRM' },
  { id: 'edge-a4r-3-8', source: 'node-a4r-3', target: 'node-a4r-8', sourceHandle: 'out', label: 'Log Llamada' },
];

export const UNA_SOLA_OPERACION_NODES: FlowNode[] = [
  {
    id: 'src-ads',
    type: 'channel_source',
    title: 'Meta / Google Ads',
    description: 'Campañas de captación pagada (Click-to-WhatsApp, Lead Ads y Search) con atribución UTM intacta.',
    position: { x: 40, y: 20 },
    stats: { sent: 1480, deliveredRate: '100%', clickedRate: '64.2%' },
    data: {
      enabled: true,
      sourceChannelName: 'Meta / Google Ads',
      attributionTag: 'Origen_Ads_Performance',
    },
  },
  {
    id: 'src-seo',
    type: 'channel_source',
    title: 'Sitio + SEO / AEO',
    description: 'Tráfico orgánico web y motores de respuesta IA (Answer Engine Optimization) con captura en vivo.',
    position: { x: 40, y: 185 },
    stats: { sent: 920, deliveredRate: '100%', clickedRate: '58.9%' },
    data: {
      enabled: true,
      sourceChannelName: 'Sitio + SEO / AEO',
      attributionTag: 'Origen_Sitio_SEO_AEO',
    },
  },
  {
    id: 'src-portales',
    type: 'channel_source',
    title: 'Portales inmobiliarios',
    description: 'Inmuebles24, Lamudi, Propiedades.com y portales verticales conectados en tiempo real.',
    position: { x: 40, y: 350 },
    stats: { sent: 1150, deliveredRate: '100%', clickedRate: '71.4%' },
    data: {
      enabled: true,
      sourceChannelName: 'Portales inmobiliarios',
      attributionTag: 'Origen_Portales_Inmobiliarios',
    },
  },
  {
    id: 'src-social',
    type: 'channel_source',
    title: 'Redes sociales',
    description: 'Instagram Reels Comment-to-DM, TikTok, Facebook Messenger y respuestas a historias.',
    position: { x: 40, y: 515 },
    stats: { sent: 2340, deliveredRate: '99.8%', clickedRate: '76.1%' },
    data: {
      enabled: true,
      sourceChannelName: 'Redes sociales',
      attributionTag: 'Origen_Redes_Sociales',
    },
  },
  {
    id: 'src-whatsapp',
    type: 'channel_source',
    title: 'WhatsApp',
    description: 'Líneas oficiales WhatsApp Business Cloud API con ventana 24h y plantillas HSM verificadas.',
    position: { x: 40, y: 680 },
    stats: { sent: 3120, deliveredRate: '99.6%', clickedRate: '83.5%' },
    data: {
      enabled: true,
      sourceChannelName: 'WhatsApp',
      attributionTag: 'Origen_WhatsApp_Directo',
    },
  },
  {
    id: 'src-llamadas',
    type: 'channel_source',
    title: 'Llamadas',
    description: 'Telefonía voz IA (Synthflow AI) y llamadas entrantes/salientes transcritas al expediente del comprador.',
    position: { x: 40, y: 845 },
    stats: { sent: 760, deliveredRate: '95.2%', clickedRate: '52.8%' },
    data: {
      enabled: true,
      sourceChannelName: 'Llamadas',
      attributionTag: 'Origen_Llamadas_Voz_IA',
    },
  },
  {
    id: 'hub-sistema-ia',
    type: 'ai_commercial_hub',
    title: 'Sistema comercial impulsado por IA',
    description: 'CRM · agentes de IA · dashboard — Unifica los 6 canales y activa el flujo A4R de 35 días.',
    position: { x: 460, y: 420 },
    stats: { sent: 9770, deliveredRate: '100% Trazable', clickedRate: 'Router 3 Canales' },
    data: {
      enabled: true,
      model: 'gemini-3.8-flash',
      hubSubmodules: ['CRM', 'agentes de IA', 'dashboard'],
      systemPrompt: MASTER_SYSTEM_PROMPT,
      aiGoal: 'Unificar los 6 canales conservando el origen y ejecutar seguimiento de 35 días hasta agendar visita o firma.',
    },
  },
  {
    id: 'a4r-call',
    type: 'synthflow_ai_call',
    title: 'Canal 1 · Llamada Voz IA (Opcional)',
    description: 'Synthflow AI llama al prospecto en <2 min, valida presupuesto inmobiliario y ofrece cita.',
    position: { x: 890, y: 140 },
    stats: { sent: 9770, deliveredRate: '94.8%', clickedRate: '41.2% Contestó' },
    data: {
      enabled: true,
      synthflowModelId: 'a4r-mexico-voice-v2',
      synthflowGreeting: 'Hola {{nombre}}, te hablo del equipo de Agency for Real Estate México...',
      synthflowPrompt: 'Califica interés en desarrollos residenciales/inversión, presupuesto estimado y agenda visita o videollamada.',
      synthflowLeadTimezone: 'America/Mexico_City',
    },
  },
  {
    id: 'a4r-wa',
    type: 'gemini_agent',
    title: 'Canal 2 · WhatsApp + Gemini IA',
    description: 'Conversación en ventana 24h y plantillas HSM (35 días). Responde dudas de desarrollos y agenda.',
    position: { x: 890, y: 420 },
    stats: { sent: 9770, deliveredRate: '99.6%', clickedRate: '68.4% Respuesta' },
    data: {
      enabled: true,
      model: 'gemini-3.8-flash',
      isWithin24h: true,
      tools: ['check_calendar_availability', 'book_appointment'],
      systemPrompt: MASTER_SYSTEM_PROMPT,
      aiGoal: 'Responder dudas sobre desarrollos A4R México, perfilar forma de pago y agendar visita en Google Calendar.',
    },
  },
  {
    id: 'a4r-email',
    type: 'workspace_email',
    title: 'Canal 3 · Correo Brochure & Cita',
    description: 'Envía brochure PDF del desarrollo inmobiliario y recordatorio por Gmail Workspace.',
    position: { x: 890, y: 700 },
    stats: { sent: 9770, deliveredRate: '98.9%', clickedRate: '46.0% Abierto' },
    data: {
      enabled: true,
      emailSubject: 'Brochure Oficial y Disponibilidad · Agency for Real Estate (A4R)',
      emailTo: '{{lead.email}}',
      emailBody: 'Hola {{lead.name}}, te compartimos la ficha técnica y disponibilidad actualizada. Tu asesor A4R está listo para recibirte.',
    },
  },
  {
    id: 'a4r-wait',
    type: 'cloud_tasks_wait',
    title: 'Espera Configurable · Ciclo 35 Días',
    description: 'El cliente elige cada cuántos días reintentar (Ej. cada 2 días durante 35 días) si no ha agendado.',
    position: { x: 1300, y: 270 },
    stats: { sent: 6120, deliveredRate: 'Ciclo Activo', clickedRate: 'Hasta 35 Días' },
    data: {
      enabled: true,
      delayValue: 2,
      delayUnit: 'days',
      cloudTasksQueue: 'a4r-mexico-35day-cadence',
    },
  },
  {
    id: 'a4r-calendar',
    type: 'google_calendar',
    title: 'Google Calendar · Agendar Visita',
    description: 'Verifica disponibilidad real del asesor inmobiliario y bloquea la Cita / Visita al desarrollo.',
    position: { x: 1300, y: 570 },
    stats: { sent: 642, deliveredRate: '100% Sync', clickedRate: '642 Citas' },
    data: {
      enabled: true,
      calendarId: 'citas@agency4realestate.com',
      slotDuration: 45,
    },
  },
  {
    id: 'funnel-cierre-firmas',
    type: 'closing_funnel',
    title: 'Enviar Estado al CRM (A4R / Orbit)',
    description: 'Envía en tiempo real al CRM del cliente qué está pasando: etapa, origen, resumen IA y motivo de baja.',
    position: { x: 1710, y: 420 },
    stats: { sent: 9770, deliveredRate: 'Webhook 200 OK', clickedRate: '48 Firmas' },
    data: {
      enabled: true,
      crmWebhookUrl: 'https://api.agency4realestate.com/v1/crm/webhook-events',
      crmPayloadFields: [
        'lead_id',
        'origin_channel (6 canales)',
        'stage (Prospecto → Contacto → Cita → Visita → Apartado → Firma)',
        'ai_conversation_summary',
        'call_recording_transcript',
        'appointment_datetime',
        'loss_reason (si aplica)',
      ],
      funnelStages: ['Citas → Visitas', 'Apartados → Firmas'],
      citasCount: 642,
      visitasCount: 318,
      apartadosCount: 114,
      firmasCount: 48,
    },
  },
];

export const UNA_SOLA_OPERACION_EDGES: FlowEdge[] = [
  {
    id: 'edge-op-ads-hub',
    source: 'src-ads',
    target: 'hub-sistema-ia',
    sourceHandle: 'out',
    label: 'Meta / Google Ads',
  },
  {
    id: 'edge-op-seo-hub',
    source: 'src-seo',
    target: 'hub-sistema-ia',
    sourceHandle: 'out',
    label: 'Sitio + SEO / AEO',
  },
  {
    id: 'edge-op-portales-hub',
    source: 'src-portales',
    target: 'hub-sistema-ia',
    sourceHandle: 'out',
    label: 'Portales',
  },
  {
    id: 'edge-op-social-hub',
    source: 'src-social',
    target: 'hub-sistema-ia',
    sourceHandle: 'out',
    label: 'Redes Sociales',
  },
  {
    id: 'edge-op-wa-hub',
    source: 'src-whatsapp',
    target: 'hub-sistema-ia',
    sourceHandle: 'out',
    label: 'WhatsApp',
  },
  {
    id: 'edge-op-llamadas-hub',
    source: 'src-llamadas',
    target: 'hub-sistema-ia',
    sourceHandle: 'out',
    label: 'Llamadas',
  },
  {
    id: 'edge-hub-call',
    source: 'hub-sistema-ia',
    target: 'a4r-call',
    sourceHandle: 'out',
    label: '1. Voz IA',
  },
  {
    id: 'edge-hub-wa',
    source: 'hub-sistema-ia',
    target: 'a4r-wa',
    sourceHandle: 'out',
    label: '2. WhatsApp IA',
  },
  {
    id: 'edge-hub-email',
    source: 'hub-sistema-ia',
    target: 'a4r-email',
    sourceHandle: 'out',
    label: '3. Email',
  },
  {
    id: 'edge-call-wait',
    source: 'a4r-call',
    target: 'a4r-wait',
    sourceHandle: 'out',
    label: 'Seguimiento 35d',
  },
  {
    id: 'edge-wa-wait',
    source: 'a4r-wa',
    target: 'a4r-wait',
    sourceHandle: 'out',
    label: 'Si no agenda',
  },
  {
    id: 'edge-wa-cal',
    source: 'a4r-wa',
    target: 'a4r-calendar',
    sourceHandle: 'out',
    label: 'Agendó Cita',
  },
  {
    id: 'edge-email-cal',
    source: 'a4r-email',
    target: 'a4r-calendar',
    sourceHandle: 'out',
    label: 'Clic en Agendar',
  },
  {
    id: 'edge-wait-crm',
    source: 'a4r-wait',
    target: 'funnel-cierre-firmas',
    sourceHandle: 'out',
    label: 'Notificar Intento al CRM',
  },
  {
    id: 'edge-cal-crm',
    source: 'a4r-calendar',
    target: 'funnel-cierre-firmas',
    sourceHandle: 'out',
    label: 'Enviar Cita/Visita al CRM',
  },
];

export const PRESET_TEMPLATES: FlowTemplate[] = [
  {
    id: 'una-sola-operacion-ia',
    name: 'Flujo Maestro A4R · 6 Canales → IA (35 Días) → Envío a CRM',
    description:
      'Los 6 canales alimentan una sola operación A4R con llamadas IA opcionales, WhatsApp Gemini, correo, calendario y despacho de eventos al CRM.',
    badge: 'Flujo Oficial A4R',
    nodes: UNA_SOLA_OPERACION_NODES,
    edges: UNA_SOLA_OPERACION_EDGES,
  },
  {
    id: 'manychat-ig-comment-funnel',
    name: 'Instagram Comment-to-DM + Test A/B (ManyChat Pro)',
    description: 'Autorespuesta a comentarios en Reels con botones interactivos, etiquetado automático, Randomizer 50/50 y cierre con Gemini IA.',
    badge: 'ManyChat Star',
    nodes: MANYCHAT_IG_COMMENT_NODES,
    edges: MANYCHAT_IG_COMMENT_EDGES,
  },
  {
    id: 'a4r-mexico-blueprint',
    name: 'Atención Leads A4R - México (Blueprint Make)',
    description: 'Flujo multicanal completo: Trigger Google Sheets, Router 3 ramas, Synthflow AI, WhatsApp Gemini, Calendar y Sync CRM.',
    badge: 'Blueprint Oficial A4R',
    nodes: A4R_MEXICO_NODES,
    edges: A4R_MEXICO_EDGES,
  },
  {
    id: 'agency-35day',
    name: '35-Day Journey B2B (Google Cloud + Meta)',
    description: 'Flujo completo con Starting Step omnicanal, ventana 24h, Smart Delay, Condition y plantillas HSM.',
    badge: 'Recomendado',
    nodes: DEFAULT_35DAY_NODES,
    edges: DEFAULT_35DAY_EDGES,
  },
  {
    id: 'dental-clinic',
    name: 'Clínica Médica / Odontología (Valoración)',
    description: 'Captura de pacientes por WhatsApp e Instagram, resolución de dudas y agendamiento en Google Calendar.',
    nodes: [
      {
        id: 'node-d1',
        type: 'trigger_whatsapp',
        title: 'Starting Step: Paciente Nuevo',
        description: 'Paciente escribe por WhatsApp o responde historia en Instagram sobre ortodoncia.',
        position: { x: 50, y: 150 },
        stats: { sent: 640, deliveredRate: '99.5%', clickedRate: '71.0%' },
        data: {
          triggers: [
            { id: 'dt1', channel: 'whatsapp', type: 'keyword', label: 'WhatsApp Keyword "VALORACION" o "PRECIO"' },
            { id: 'dt2', channel: 'instagram', type: 'ig_comment', label: 'Comentario en Reel Dental ("SONRISA")' },
          ],
        },
      },
      {
        id: 'node-d2',
        type: 'gemini_agent',
        title: 'AI Step: Gemini Asistente Dental',
        description: 'Empatía médica, ofrece valoración gratuita y ejecuta check_calendar_availability.',
        position: { x: 390, y: 150 },
        stats: { sent: 636, deliveredRate: '99.1%', clickedRate: '64.2%' },
        data: {
          model: 'gemini-3.8-flash',
          tools: ['check_calendar_availability', 'book_appointment'],
          isWithin24h: true,
        },
      },
      {
        id: 'node-d3',
        type: 'google_calendar',
        title: 'Action: Google Calendar Valoración',
        description: 'Bloquea cita de 30 min y genera confirmación inmediata.',
        position: { x: 740, y: 150 },
        stats: { sent: 408, deliveredRate: '100%', clickedRate: '95.0%' },
        data: {
          slotDuration: 30,
        },
      },
      {
        id: 'node-d4',
        type: 'cloud_tasks_wait',
        title: 'Smart Delay: 24h Antes',
        description: 'Programa envío de recordatorio automático un día antes de la cita.',
        position: { x: 1080, y: 150 },
        stats: { sent: 408, deliveredRate: '100%', clickedRate: '—' },
        data: {
          delayValue: 24,
          delayUnit: 'hours',
        },
      },
      {
        id: 'node-d5',
        type: 'meta_template_hsm',
        title: 'WhatsApp HSM: Confirmar Asistencia',
        description: 'Mensaje oficial con botones "Confirmar" o "Reprogramar".',
        position: { x: 1420, y: 150 },
        stats: { sent: 408, deliveredRate: '98.8%', clickedRate: '88.2%' },
        data: {
          templateName: 'recordatorio_cita_dental',
          templateBody: 'Hola {{1}}, te recordamos tu cita de valoración mañana a las {{2}}. ¿Confirmas tu asistencia?',
          buttons: [
            { id: 'db1', label: '✅ Confirmar Asistencia', type: 'reply' },
            { id: 'db2', label: '🔄 Cambiar Horario', type: 'reply' },
          ],
        },
      },
    ],
    edges: [
      { id: 'edge-d1-d2', source: 'node-d1', target: 'node-d2', sourceHandle: 'out' },
      { id: 'edge-d2-d3', source: 'node-d2', target: 'node-d3', sourceHandle: 'out' },
      { id: 'edge-d3-d4', source: 'node-d3', target: 'node-d4', sourceHandle: 'out' },
      { id: 'edge-d4-d5', source: 'node-d4', target: 'node-d5', sourceHandle: 'out' },
    ],
  },
];
