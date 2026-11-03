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
    title: 'Trigger: Entrada WhatsApp / Meta Ad',
    description: 'Lead envía mensaje inicial o hace clic en anuncio de Meta Ads.',
    position: { x: 50, y: 150 },
    data: {},
  },
  {
    id: 'node-2',
    type: 'gemini_agent',
    title: 'Gemini 3.8 Flash Agent (Ventana 24h)',
    description: 'IA conversa libremente, responde dudas y ofrece agendar cita con function calling.',
    position: { x: 380, y: 150 },
    data: {
      model: 'gemini-3.8-flash',
      systemPrompt: MASTER_SYSTEM_PROMPT,
      tools: ['check_calendar_availability', 'book_appointment'],
      isWithin24h: true,
    },
  },
  {
    id: 'node-3',
    type: 'cloud_tasks_wait',
    title: 'Cloud Tasks: Esperar 2 Días',
    description: 'Encola tarea serverless con scheduleTime (+48h) sin saturar procesos en memoria.',
    position: { x: 740, y: 150 },
    data: {
      delayValue: 2,
      delayUnit: 'days',
      cloudTasksQueue: 'whatsapp-35day-journey',
    },
  },
  {
    id: 'node-4',
    type: 'router_condition',
    title: 'Router: ¿Agendó Cita en Cloud SQL?',
    description: 'Evalúa si el prospecto ya tiene registro en la base de datos de citas.',
    position: { x: 1080, y: 150 },
    data: {
      conditionType: 'appointment_booked',
    },
  },
  {
    id: 'node-5',
    type: 'cloud_sql_crm',
    title: 'Cloud SQL: Etapa "Cita Agendada"',
    description: 'Mueve el prospecto en el CRM y notifica al asesor asignado.',
    position: { x: 1420, y: 50 },
    data: {
      crmStage: 'Cita Agendada',
    },
  },
  {
    id: 'node-6',
    type: 'meta_template_hsm',
    title: 'Meta Template HSM (Fuera de 24h)',
    description: 'Plantilla aprobada de reactivación con botones interactivos y variables dinámicas.',
    position: { x: 1420, y: 280 },
    data: {
      templateName: 'appointment_reminder_followup_v2',
      templateLanguage: 'es_MX',
      templateBody: 'Hola {{1}}, vimos que te interesó nuestra llamada de diagnóstico de 10 min. Tenemos 2 espacios libres este jueves. ¿Deseas reservar tu lugar?',
    },
  },
  {
    id: 'node-7',
    type: 'cloud_tasks_wait',
    title: 'Cloud Tasks: Esperar 5 Días (Día 7)',
    description: 'Segundo retardo en el Journey de 35 días para prospectos no reactivados.',
    position: { x: 1780, y: 280 },
    data: {
      delayValue: 5,
      delayUnit: 'days',
      cloudTasksQueue: 'whatsapp-35day-journey',
    },
  },
  {
    id: 'node-8',
    type: 'workspace_email',
    title: 'Gmail / Workspace: Email de Caso de Éxito',
    description: 'Envía caso de estudio descargable en PDF y enlace directo a Google Calendar.',
    position: { x: 2120, y: 280 },
    data: {
      emailSubject: 'Cómo optimizamos la prospección de citas con IA (Caso de Estudio)',
    },
  },
];

export const DEFAULT_35DAY_EDGES: FlowEdge[] = [
  { id: 'edge-1-2', source: 'node-1', target: 'node-2', sourceHandle: 'out' },
  { id: 'edge-2-3', source: 'node-2', target: 'node-3', sourceHandle: 'out' },
  { id: 'edge-3-4', source: 'node-3', target: 'node-4', sourceHandle: 'out' },
  { id: 'edge-4-5', source: 'node-4', target: 'node-5', sourceHandle: 'yes', label: 'SÍ (Agendó)' },
  { id: 'edge-4-6', source: 'node-4', target: 'node-6', sourceHandle: 'no', label: 'NO (No Agendó)' },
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

export const A4R_MEXICO_NODES: FlowNode[] = [
  {
    id: 'node-a4r-1',
    type: 'trigger_google_sheets',
    title: 'Trigger: Google Sheets (Leads A4R)',
    description: 'Monitorea filas en "A4R México" (Col A: Plataforma, C: Nombre, D: Teléfono, E: Mail).',
    position: { x: 50, y: 220 },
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
    position: { x: 790, y: 50 },
    data: {
      synthflowModelId: 'assistant-a4r-mexico-voice-v1',
      synthflowGreeting: 'Hola {{Col C: Nombre}}, te llamamos de Agency for Real Estate México para revisar tu consulta...',
      synthflowPrompt: 'Eres un asesor de ventas de A4R México. Tu objetivo es perfilar el presupuesto y agendar una llamada con un broker senior.',
    },
  },
  {
    id: 'node-a4r-4',
    type: 'gemini_agent',
    title: 'Canal 2: Agente Gemini (Redacción)',
    description: 'Gemini 3.8 Flash genera respuesta detallada y personalizada adaptada del prompt de Make.',
    position: { x: 790, y: 230 },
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
    title: 'WhatsApp Cloud: Enviar Mensaje',
    description: 'whatsapp-business-cloud:sendMessage despacha la respuesta al número del contacto (Col D).',
    position: { x: 1150, y: 230 },
    data: {
      waRecipientPhone: '{{16.Col D: Teléfono}}',
      waMessageBody: '{{choices[].message.content}}',
    },
  },
  {
    id: 'node-a4r-6',
    type: 'google_calendar',
    title: 'Google Calendar: Agendar Cita',
    description: 'google-calendar:createAnEvent reserva el bloque con el asesor y envía confirmación.',
    position: { x: 1510, y: 130 },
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

export const PRESET_TEMPLATES: FlowTemplate[] = [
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
    description: 'Flujo completo con ventana 24h, Cloud Tasks, router de Cloud SQL y plantillas HSM.',
    nodes: DEFAULT_35DAY_NODES,
    edges: DEFAULT_35DAY_EDGES,
  },
  {
    id: 'dental-clinic',
    name: 'Clínica Médica / Odontología (Valoración)',
    description: 'Captura de pacientes, resolución de dudas con base de conocimiento y agendamiento.',
    nodes: [
      {
        id: 'node-d1',
        type: 'trigger_whatsapp',
        title: 'Trigger: WhatsApp Paciente Nuevo',
        description: 'Paciente pregunta por precios o promociones de ortodoncia.',
        position: { x: 50, y: 150 },
        data: {},
      },
      {
        id: 'node-d2',
        type: 'gemini_agent',
        title: 'Gemini Asistente Dental',
        description: 'Empatía médica, ofrece valoración gratuita y llama a check_calendar_availability.',
        position: { x: 380, y: 150 },
        data: {
          model: 'gemini-3.8-flash',
          tools: ['check_calendar_availability', 'book_appointment'],
          isWithin24h: true,
        },
      },
      {
        id: 'node-d3',
        type: 'google_calendar',
        title: 'Google Calendar: Agendar Valoración',
        description: 'Bloquea cita de 30 min y genera confirmación inmediata.',
        position: { x: 740, y: 150 },
        data: {
          slotDuration: 30,
        },
      },
      {
        id: 'node-d4',
        type: 'cloud_tasks_wait',
        title: 'Cloud Tasks: Recordatorio 24h Antes',
        description: 'Programa envío de recordatorio automático un día antes de la cita.',
        position: { x: 1080, y: 150 },
        data: {
          delayValue: 24,
          delayUnit: 'hours',
        },
      },
      {
        id: 'node-d5',
        type: 'meta_template_hsm',
        title: 'Meta Template: Confirmación de Asistencia',
        description: 'Mensaje con botones "Confirmar" o "Reprogramar".',
        position: { x: 1420, y: 150 },
        data: {
          templateName: 'appointment_confirmation_reminder',
          templateBody: 'Hola {{1}}, te recordamos tu cita de valoración mañana a las {{2}}. ¿Confirmas tu asistencia?',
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
  {
    id: 'real-estate-vip',
    name: 'Inmobiliaria: Visitas Guiadas a Propiedades',
    description: 'Perfilado de presupuesto de compra y reserva de tour virtual o presencial.',
    nodes: [
      {
        id: 'node-r1',
        type: 'trigger_whatsapp',
        title: 'Trigger: Anuncio de Preventa',
        description: 'Interesado en departamentos de 2 y 3 recámaras.',
        position: { x: 50, y: 150 },
        data: {},
      },
      {
        id: 'node-r2',
        type: 'gemini_agent',
        title: 'Gemini Broker Inmobiliario',
        description: 'Envía ficha técnica, valida presupuesto y propone agendar recorrido.',
        position: { x: 380, y: 150 },
        data: {
          model: 'gemini-3.8-flash',
          tools: ['check_calendar_availability', 'book_appointment'],
          isWithin24h: true,
        },
      },
      {
        id: 'node-r3',
        type: 'google_calendar',
        title: 'Google Calendar: Agendar Visita',
        description: 'Asigna al broker disponible y envía mapa de ubicación por WhatsApp.',
        position: { x: 740, y: 150 },
        data: {
          slotDuration: 45,
        },
      },
      {
        id: 'node-r4',
        type: 'cloud_sql_crm',
        title: 'Cloud SQL: Lead Calificado Preventa',
        description: 'Guarda requerimiento del comprador y rango de inversión.',
        position: { x: 1080, y: 150 },
        data: {
          crmStage: 'Visita Programada',
        },
      },
    ],
    edges: [
      { id: 'edge-r1-r2', source: 'node-r1', target: 'node-r2', sourceHandle: 'out' },
      { id: 'edge-r2-r3', source: 'node-r2', target: 'node-r3', sourceHandle: 'out' },
      { id: 'edge-r3-r4', source: 'node-r3', target: 'node-r4', sourceHandle: 'out' },
    ],
  },
];
