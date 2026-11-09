import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { 
  Lead, 
  ChatMessage, 
  TenantSettings, 
  ChannelType, 
  CrmStage,
  Appointment
} from './src/types/arm';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = fs.existsSync(path.join(__dirname, 'dist'))
  ? __dirname
  : fs.existsSync(path.resolve(__dirname, '..', 'dist'))
  ? path.resolve(__dirname, '..')
  : process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Healthcheck endpoints for Coolify & Docker HEALTHCHECK
app.get(['/api/webhook/meta/status', '/api/health', '/health'], (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'ChatNova ARM Platform',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend static files if built
app.use(express.static(DIST_DIR));
app.use(express.static(PUBLIC_DIR));

// -----------------------------------------------------------------------------
// In-Memory Database & State (ARM Core)
// -----------------------------------------------------------------------------
let tenantSettings: TenantSettings = {
  id: 'default',
  name: 'A4R Inmobiliaria México & Riviera Maya',
  specialization: 'real_estate_mexico',
  currency: 'USD',
  agent: {
    agentName: 'Sofía',
    businessName: 'A4R Inmobiliaria Cancún & CDMX',
    tone: 'consultivo',
    companyBrief: `A4R Desarrollos e Inversiones Inmobiliarias es una firma líder especializada en preventas exclusivas, condominios frente al mar en Cancún y la Riviera Maya (Tulum, Playa del Carmen), así como residenciales de alta plusvalía en Polanco, CDMX y San Pedro Garza García (Monterrey). Manejamos esquemas de financiamiento directo a 36 meses sin intereses, créditos bancarios hipotecarios y asesoría para compradores extranjeros (EE.UU., Canadá y Europa) con fideicomiso en zona restringida. Todas las unidades cuentan con administración llave en mano para rentas vacacionales tipo Airbnb con proyecciones de ROI entre 10% y 14% anual.`,
    catalogPricing: `• Preventa Departamentos Tulum Eco-Chic: Desde $185,000 USD (Estudios y 1 recámara con alberca privada).
• Condominios Frente al Mar Cancún Hotel Zone: Desde $340,000 USD (2 y 3 recámaras, acceso directo a playa).
• Residencial Polanco & Roma Norte (CDMX): Desde $4,800,000 MXN / $260,000 USD (Alta plusvalía y renta corporativa).
• Lotes Residenciales en Privada Riviera Maya: Desde $85,000 USD con enganche del 20% y 48 mensualidades.
• Asesoría Legal y Fideicomiso Extranjeros: Incluida sin costo en la compra de cualquier unidad.
• Agendamiento: Sesiones de diagnóstico de 30 minutos vía Google Meet o recorrido virtual interactivo.`,
    faqList: [
      {
        id: 'faq-1',
        question: '¿Puedo comprar como extranjero en Cancún o Tulum?',
        answer: '¡Totalmente sí! Gestionamos tu Fideicomiso Bancario (Bank Trust) conforme al Artículo 27 constitucional mexicano, lo que te otorga propiedad plena y segura al 100% como titular.'
      },
      {
        id: 'faq-2',
        question: '¿Qué esquemas de pago tienen disponibles?',
        answer: 'Ofrecemos enganche desde el 20%, 50% en mensualidades sin intereses durante la obra, y 30% contra entrega de llaves. También tramitamos créditos con banca mexicana y prestamistas internacionales.'
      },
      {
        id: 'faq-3',
        question: '¿Las propiedades se pueden rentar en Airbnb?',
        answer: 'Sí, todas nuestras propiedades de la Riviera Maya cuentan con amenidades de hotel y servicio de Property Management integral para operar en Airbnb, VRBO y Booking generando ingresos en dólares.'
      },
      {
        id: 'faq-4',
        question: '¿Cuánto tiempo tarda la sesión de asesoría virtual?',
        answer: 'Dura 30 minutos por Google Meet. Nuestro broker te mostrará planos, renders 3D, cálculos de retorno de inversión (ROI) y disponibilidad de lotes/unidades en tiempo real.'
      },
      {
        id: 'faq-5',
        question: '¿Aceptan crédito Infonavit o Cofinavit?',
        answer: 'Para nuestros desarrollos residenciales en CDMX y Monterrey sí aceptamos Cofinavit y crédito bancario con los principales bancos del país.'
      }
    ],
    qualificationQuestions: [
      '¿Qué rango de presupuesto en USD o MXN tienes contemplado para tu inversión?',
      '¿Buscas la propiedad para uso personal/vacacional o 100% para inversión y rentas en Airbnb?',
      '¿Prefieres entrega inmediata o preventa con financiamiento a plazos sin intereses?',
      '¿En qué plazo estimas tomar la decisión de compra o agendar el recorrido virtual?'
    ],
    customRules: 'Responde de forma cálida, profesional y consultiva. Si el prospecto cuenta con presupuesto desde $85,000 USD o busca preventas en México, ofrécele de inmediato agendar una sesión de 30 minutos por Google Meet.',
    geminiModel: 'gemini-2.5-flash'
  },
  meta: {
    phoneNumberId: process.env.META_PHONE_NUMBER_ID || '104829105829102',
    wabaId: process.env.META_WABA_ID || '295819284910294',
    accessToken: process.env.META_ACCESS_TOKEN || '',
    verifyToken: process.env.META_VERIFY_TOKEN || 'chatnova_arm_token_2026',
    coexistenceMode: true,
    connected: true
  },
  ads: {
    metaAdsVerifyToken: process.env.META_ADS_VERIFY_TOKEN || 'chatnova_meta_ads_2026',
    googleAdsKey: process.env.GOOGLE_ADS_KEY || 'chatnova_google_key_2026',
    tiktokSecret: process.env.TIKTOK_SECRET || 'tiktok_arm_sec_2026'
  },
  widget: {
    mode: 'whatsapp_button',
    primaryColor: '#F59E0B',
    position: 'right',
    buttonText: '¿Buscas invertir en Cancún o Riviera Maya?',
    greetingText: '¡Hola! Soy Sofía de A4R Inmobiliaria. ¿Te gustaría conocer nuestras preventas con entrega 2026-2027?',
    whatsappNumber: '+525512345678',
    prefilledMessage: 'Hola, vi sus departamentos en la web y quiero información de precios en preventa y agendar llamada.'
  },
  crm: {
    crmType: 'odoo',
    webhookUrl: process.env.CRM_WEBHOOK_URL || 'https://mi-empresa-crm.com/api/v1/leads/webhook',
    syncOnBooking: true,
    syncOnQualification: true,
    lastSyncStatus: 'success',
    lastSyncAt: new Date().toISOString()
  },
  calendar: {
    type: 'google_calendar',
    bookingUrl: 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2...',
    availableDays: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
    workingHours: { start: '09:00', end: '19:00' },
    meetingDurationMinutes: 30
  },
  roi: {
    hoursSaved: 168,
    qualifiedRatePercent: 89,
    avgResponseSeconds: 4,
    pipelineValueEstimated: 1480000
  }
};

let leads: Lead[] = [
  {
    id: 'lead-1',
    tenantId: 'default',
    fullName: 'Roberto Martínez',
    phone: '+52 55 9876 5432',
    email: 'roberto.m@empresa.com',
    channel: 'whatsapp',
    crmStage: 'cita_agendada',
    qualification: {
      budget: '$250,000 USD',
      interestService: 'Departamento Residencial',
      urgency: '15 días',
      qualified: true
    },
    appointment: {
      id: 'apt-1',
      leadId: 'lead-1',
      tenantId: 'default',
      fullName: 'Roberto Martínez',
      email: 'roberto.m@empresa.com',
      phone: '+52 55 9876 5432',
      startDateTime: new Date(Date.now() + 86400000).toISOString().split('T')[0] + 'T11:00:00Z',
      status: 'confirmed',
      calendarLink: 'https://calendar.google.com',
      createdAt: new Date().toISOString(),
      source: 'whatsapp'
    },
    aiPaused: false,
    crmSynced: true,
    lastMessageText: '¡Perfecto, agendado para mañana a las 11:00 AM! Te envié los accesos.',
    lastMessageAt: new Date(Date.now() - 3600000).toISOString(),
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'lead-2',
    tenantId: 'default',
    fullName: 'Elena Gómez',
    phone: '+52 55 4567 8901',
    email: 'elena@estudio.mx',
    channel: 'instagram',
    crmStage: 'cualificando',
    qualification: {
      budget: 'En consulta',
      interestService: 'Oficina Comercial',
      urgency: 'Mes próximo'
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: '¿Qué tipo de metraje cuadrado estás buscando para tu equipo?',
    lastMessageAt: new Date(Date.now() - 1800000).toISOString(),
    createdAt: new Date(Date.now() - 10800000).toISOString()
  },
  {
    id: 'lead-3',
    tenantId: 'default',
    fullName: 'Carlos Mendoza',
    phone: '+52 55 1122 3344',
    email: 'carlos@holding.com',
    channel: 'tiktok',
    crmStage: 'en_asesor',
    qualification: {
      budget: '$500,000+ USD',
      interestService: 'Lote Comercial',
      urgency: 'Inmediata',
      qualified: true,
      notes: 'Solicitó hablar con el director comercial de inmediato.'
    },
    appointment: null,
    aiPaused: true,
    crmSynced: true,
    lastMessageText: 'Deseo hablar directamente con un asesor por teléfono.',
    lastMessageAt: new Date(Date.now() - 7200000).toISOString(),
    createdAt: new Date(Date.now() - 14400000).toISOString()
  },
  {
    id: 'lead-4',
    tenantId: 'default',
    fullName: 'Mariana Silva',
    phone: '+52 55 3344 5566',
    email: 'mariana.silva@gmail.com',
    channel: 'web',
    crmStage: 'nuevo',
    qualification: {},
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: 'Hola, acabo de ver su página y me gustaría cotizaciones.',
    lastMessageAt: new Date(Date.now() - 600000).toISOString(),
    createdAt: new Date(Date.now() - 600000).toISOString()
  },
  {
    id: 'lead-5',
    tenantId: 'default',
    fullName: 'Fernando Garza (Meta Ads)',
    phone: '+52 81 2233 4455',
    email: 'fernando.garza@grupo-norte.mx',
    channel: 'meta_ads',
    crmStage: 'cualificando',
    qualification: {
      budget: '$220,000 USD',
      interestService: 'Preventa Tulum Eco-Chic',
      urgency: '30 días',
      locationOrZone: 'Tulum / Riviera Maya'
    },
    appointment: null,
    aiPaused: false,
    crmSynced: true,
    lastMessageText: '[Meta Lead Ad Form] Interesado en preventa Tulum 2026. Presupuesto $220k USD.',
    lastMessageAt: new Date(Date.now() - 1200000).toISOString(),
    createdAt: new Date(Date.now() - 1200000).toISOString()
  },
  {
    id: 'lead-6',
    tenantId: 'default',
    fullName: 'Valeria Morales (Google Ads)',
    phone: '+52 55 6677 8899',
    email: 'valeria.m@corporate.com',
    channel: 'google_ads',
    crmStage: 'cita_agendada',
    qualification: {
      budget: '$350,000 USD',
      interestService: 'Condominio Frente al Mar Cancún',
      urgency: 'Inmediata',
      qualified: true
    },
    appointment: {
      id: 'apt-6',
      leadId: 'lead-6',
      tenantId: 'default',
      fullName: 'Valeria Morales',
      email: 'valeria.m@corporate.com',
      phone: '+52 55 6677 8899',
      startDateTime: new Date(Date.now() + 172800000).toISOString().split('T')[0] + 'T16:00:00Z',
      status: 'confirmed',
      calendarLink: 'https://calendar.google.com',
      createdAt: new Date().toISOString(),
      source: 'google_ads'
    },
    aiPaused: false,
    crmSynced: true,
    lastMessageText: 'Confirmé la videollamada para revisar el retorno de inversión en Cancún.',
    lastMessageAt: new Date(Date.now() - 400000).toISOString(),
    createdAt: new Date(Date.now() - 3600000).toISOString()
  }
];

let messages: ChatMessage[] = [
  {
    id: 'msg-1',
    leadId: 'lead-1',
    role: 'user',
    text: 'Hola, buenas tardes. Vi sus propiedades residenciales y me interesa agendar una llamada.',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    channel: 'whatsapp'
  },
  {
    id: 'msg-2',
    leadId: 'lead-1',
    role: 'assistant',
    text: '¡Hola Roberto! Con gusto te apoyo. Para recomendarte la mejor opción, ¿qué rango de presupuesto tienes estimado para tu inversión?',
    timestamp: new Date(Date.now() - 7100000).toISOString(),
    channel: 'whatsapp'
  },
  {
    id: 'msg-3',
    leadId: 'lead-1',
    role: 'user',
    text: 'Tengo un presupuesto de unos $250,000 USD, busco para entrega próxima.',
    timestamp: new Date(Date.now() - 5400000).toISOString(),
    channel: 'whatsapp'
  },
  {
    id: 'msg-4',
    leadId: 'lead-1',
    role: 'assistant',
    text: '¡Excelente! Tenemos opciones ideales en ese rango. Tenemos disponibilidad para una llamada de 30 min mañana a las 11:00 AM o a las 4:00 PM. ¿Cuál te conviene más?',
    timestamp: new Date(Date.now() - 5300000).toISOString(),
    channel: 'whatsapp'
  },
  {
    id: 'msg-5',
    leadId: 'lead-1',
    role: 'user',
    text: 'Mañana a las 11:00 AM me queda perfecto.',
    timestamp: new Date(Date.now() - 3700000).toISOString(),
    channel: 'whatsapp'
  },
  {
    id: 'msg-6',
    leadId: 'lead-1',
    role: 'assistant',
    text: '¡Listo, Roberto! Tu cita ha quedado confirmada para mañana a las 11:00 AM. Te enviamos la invitación a roberto.m@empresa.com con el enlace de Google Meet. ¡Hasta pronto!',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    channel: 'whatsapp',
    toolCall: {
      toolName: 'book_appointment',
      args: { datetime: 'Mañana 11:00 AM', full_name: 'Roberto Martínez' },
      result: { status: 'confirmed', calendarId: 'gcal_10948' }
    }
  }
];

// Helper: Outbound Webhook Dispatcher (Odoo, Perfex CRM, Zapier)
async function dispatchExternalCrmWebhook(event: string, lead: Lead, extra?: any) {
  if (!tenantSettings.crm.webhookUrl) return;

  const payload = {
    event,
    timestamp: new Date().toISOString(),
    crmType: tenantSettings.crm.crmType,
    lead: {
      id: lead.id,
      fullName: lead.fullName,
      phone: lead.phone,
      email: lead.email,
      channel: lead.channel,
      stage: lead.crmStage,
      qualification: lead.qualification,
      appointment: lead.appointment || null
    },
    extra: extra || null
  };

  try {
    const res = await fetch(tenantSettings.crm.webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'ChatNova-ARM/2.0'
      },
      body: JSON.stringify(payload)
    });
    tenantSettings.crm.lastSyncStatus = res.ok ? 'success' : 'failed';
    tenantSettings.crm.lastSyncAt = new Date().toISOString();
    lead.crmSynced = true;
    console.log(`[CRM Webhook] Dispatched event "${event}" to ${tenantSettings.crm.webhookUrl} (Status: ${res.status})`);
  } catch (err: any) {
    tenantSettings.crm.lastSyncStatus = 'failed';
    console.warn(`[CRM Webhook] Error dispatching to ${tenantSettings.crm.webhookUrl}:`, err.message);
  }
}

// Helper: Dispatch WhatsApp Message via Meta Cloud API
async function dispatchMetaWhatsAppMessage(toPhone: string, text: string) {
  const token = tenantSettings.meta.accessToken || process.env.META_ACCESS_TOKEN;
  const phoneNumberId = tenantSettings.meta.phoneNumberId || process.env.META_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId || !toPhone || toPhone.startsWith('demo-')) {
    return;
  }

  const cleanPhone = toPhone.replace(/[^0-9]/g, '');

  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: cleanPhone,
        type: 'text',
        text: { preview_url: false, body: text }
      })
    });
    const data = await res.json();
    console.log('[Meta Cloud API] Message dispatched to WhatsApp:', cleanPhone, data);
  } catch (err: any) {
    console.error('[Meta Cloud API] Error sending WhatsApp message:', err.message);
  }
}

// -----------------------------------------------------------------------------
// Google AI Studio (Gemini 2.5 Flash / 1.5 Flash) Engine
// -----------------------------------------------------------------------------
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

// Tool Declarations for Function Calling
const checkAvailabilityDeclaration = {
  name: 'check_availability',
  description: 'Consulta los horarios y turnos disponibles en el calendario para una fecha determinada.',
  parameters: {
    type: 'OBJECT' as any,
    properties: {
      date: {
        type: 'STRING' as any,
        description: 'La fecha a consultar en formato YYYY-MM-DD o referencia temporal (ej: mañana, viernes).'
      }
    },
    required: ['date']
  }
};

const bookAppointmentDeclaration = {
  name: 'book_appointment',
  description: 'Reserva formalmente una cita o llamada de diagnóstico en el calendario.',
  parameters: {
    type: 'OBJECT' as any,
    properties: {
      datetime: {
        type: 'STRING' as any,
        description: 'Fecha y hora elegida por el prospecto (ej: 2026-11-10T11:00:00Z o Mañana 11:00 AM).'
      },
      full_name: {
        type: 'STRING' as any,
        description: 'Nombre completo del prospecto.'
      },
      email: {
        type: 'STRING' as any,
        description: 'Correo electrónico del prospecto.'
      },
      phone: {
        type: 'STRING' as any,
        description: 'Número de teléfono o WhatsApp del prospecto.'
      }
    },
    required: ['datetime']
  }
};

const escalateToHumanDeclaration = {
  name: 'escalate_to_human',
  description: 'Transfiere la conversación a un asesor humano cuando el prospecto lo solicita explícitamente o tiene una consulta compleja fuera de catálogo.',
  parameters: {
    type: 'OBJECT' as any,
    properties: {
      reason: {
        type: 'STRING' as any,
        description: 'Motivo por el cual se traspasa al asesor humano.'
      }
    },
    required: ['reason']
  }
};

// -----------------------------------------------------------------------------
// Core AI Conversation Function
// -----------------------------------------------------------------------------
async function executeArmAiAgent(
  lead: Lead,
  incomingText: string,
  channel: ChannelType
): Promise<{
  replyText: string;
  toolCall?: any;
  latencyMs: number;
}> {
  const startTime = Date.now();
  const now = new Date();
  const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const todayStr = `${now.toISOString().split('T')[0]} (${dayNames[now.getDay()]})`;
  const tomorrowDate = new Date(now.getTime() + 86400000);
  const tomorrowStr = `${tomorrowDate.toISOString().split('T')[0]} (${dayNames[tomorrowDate.getDay()]})`;

  const systemInstruction = `Eres ${tenantSettings.agent.agentName}, el Agente de Inteligencia Artificial Comercial y ARM de ${tenantSettings.agent.businessName}.

OBJETIVO PRINCIPAL:
1. Saludar con tono ${tenantSettings.agent.tone}, cálido y profesional.
2. Responder dudas basándote en la información de servicios y precios:
${tenantSettings.agent.catalogPricing}

3. CUALIFICACIÓN CONVERSACIONAL (Haz preguntas naturales una a una para conocer):
${tenantSettings.agent.qualificationQuestions.map((q, i) => `   ${i + 1}. ${q}`).join('\n')}

4. AGENDAMIENTO DE CITAS:
   • Cuando el prospecto muestre interés y cuente con perfil adecuado, consulta la disponibilidad o agenda una llamada de 30 min.
   • Dispones de las herramientas 'check_availability', 'book_appointment' y 'escalate_to_human'.
   • Enlace de Google Calendar del negocio: ${tenantSettings.calendar.bookingUrl}

FECHA ACTUAL DEL SISTEMA: ${todayStr}. Si el usuario pide agendar para "mañana", la fecha es ${tomorrowStr}.

REGLAS DE RESPUESTA:
- Sé conciso, profesional y evita textos largos abrumadores.
- Canal de origen del usuario: ${channel}.`;

  const ai = getGeminiClient();

  if (ai) {
    try {
      const modelName = tenantSettings.agent.geminiModel || 'gemini-2.5-flash';
      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          {
            role: 'user',
            parts: [{ text: incomingText }]
          }
        ],
        config: {
          systemInstruction,
          tools: [
            {
              functionDeclarations: [
                checkAvailabilityDeclaration,
                bookAppointmentDeclaration,
                escalateToHumanDeclaration
              ]
            }
          ]
        }
      });

      const functionCalls = response.functionCalls;
      if (functionCalls && functionCalls.length > 0) {
        const call = functionCalls[0];
        let toolResult: any = {};

        if (call.name === 'check_availability') {
          toolResult = {
            availableSlots: ['10:00 AM', '11:30 AM', '04:00 PM'],
            status: 'success'
          };
          lead.crmStage = 'cualificando';

          const secondTurn = await ai.models.generateContent({
            model: modelName,
            contents: [
              { role: 'user', parts: [{ text: incomingText }] },
              { role: 'model', parts: [{ functionCall: call }] },
              {
                role: 'user',
                parts: [{ functionResponse: { name: 'check_availability', response: toolResult } }]
              }
            ],
            config: { systemInstruction }
          });

          return {
            replyText: secondTurn.text || 'Tenemos espacios disponibles mañana a las 10:00 AM, 11:30 AM y 4:00 PM. ¿Cuál te conviene más?',
            toolCall: { toolName: 'check_availability', args: call.args, result: toolResult },
            latencyMs: Date.now() - startTime
          };
        } else if (call.name === 'book_appointment') {
          const args = call.args as any;
          const newApt: Appointment = {
            id: `apt-${Date.now()}`,
            leadId: lead.id,
            tenantId: lead.tenantId,
            fullName: args.full_name || lead.fullName,
            email: args.email || lead.email,
            phone: args.phone || lead.phone,
            startDateTime: args.datetime || `${tomorrowStr}T11:00:00Z`,
            status: 'confirmed',
            calendarLink: tenantSettings.calendar.bookingUrl,
            createdAt: new Date().toISOString(),
            source: channel
          };

          lead.appointment = newApt;
          lead.crmStage = 'cita_agendada';
          lead.qualification.qualified = true;

          // Dispatch to external CRM
          if (tenantSettings.crm.syncOnBooking) {
            dispatchExternalCrmWebhook('appointment_booked', lead, { appointment: newApt });
          }

          toolResult = {
            status: 'confirmed',
            appointmentId: newApt.id,
            time: newApt.startDateTime
          };

          const secondTurn = await ai.models.generateContent({
            model: modelName,
            contents: [
              { role: 'user', parts: [{ text: incomingText }] },
              { role: 'model', parts: [{ functionCall: call }] },
              {
                role: 'user',
                parts: [{ functionResponse: { name: 'book_appointment', response: toolResult } }]
              }
            ],
            config: { systemInstruction }
          });

          return {
            replyText: secondTurn.text || `¡Listo, ${lead.fullName}! Tu cita ha quedado agendada para ${newApt.startDateTime}. Te enviamos los detalles de acceso.`,
            toolCall: { toolName: 'book_appointment', args: call.args, result: toolResult },
            latencyMs: Date.now() - startTime
          };
        } else if (call.name === 'escalate_to_human') {
          lead.aiPaused = true;
          lead.crmStage = 'en_asesor';
          dispatchExternalCrmWebhook('escalate_to_human', lead, { reason: (call.args as any)?.reason });

          return {
            replyText: `Entendido. He notificado a uno de nuestros asesores especialistas para que te atienda personalmente de inmediato. En breve se comunicará contigo.`,
            toolCall: { toolName: 'escalate_to_human', args: call.args, result: { success: true } },
            latencyMs: Date.now() - startTime
          };
        }
      }

      return {
        replyText: response.text || 'Con gusto te asesoro. ¿En qué podemos apoyarte hoy?',
        latencyMs: Date.now() - startTime
      };
    } catch (err: any) {
      console.warn('Gemini 2.5 Flash SDK fallback:', err?.message);
    }
  }

  // Smart Offline Fallback Simulator if API Key is not set or network fails
  const lower = incomingText.toLowerCase();
  let fallbackReply = '';
  let fallbackTool: any = null;

  if (lower.includes('cita') || lower.includes('agendar') || lower.includes('hora') || lower.includes('mañana')) {
    lead.crmStage = 'cita_agendada';
    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      leadId: lead.id,
      tenantId: lead.tenantId,
      fullName: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      startDateTime: `${tomorrowDate.toISOString().split('T')[0]}T11:00:00Z`,
      status: 'confirmed',
      calendarLink: tenantSettings.calendar.bookingUrl,
      createdAt: new Date().toISOString(),
      source: channel
    };
    lead.appointment = newApt;
    fallbackTool = { toolName: 'book_appointment', args: { datetime: 'Mañana 11:00 AM' }, result: { status: 'confirmed' } };
    fallbackReply = `¡Excelente, ${lead.fullName}! He consultado la disponibilidad y tu cita ha quedado confirmada para mañana a las 11:00 AM con uno de nuestros asesores de ${tenantSettings.agent.businessName}. Te enviamos la confirmación con el enlace de Google Calendar.`;
    
    if (tenantSettings.crm.syncOnBooking) {
      dispatchExternalCrmWebhook('appointment_booked', lead, { appointment: newApt });
    }
  } else if (lower.includes('asesor') || lower.includes('humano') || lower.includes('persona') || lower.includes('llamar')) {
    lead.aiPaused = true;
    lead.crmStage = 'en_asesor';
    fallbackTool = { toolName: 'escalate_to_human', args: { reason: 'Solicitud explícita de humano' }, result: { success: true } };
    fallbackReply = `Con gusto, ${lead.fullName}. He pausado mi atención automática y pasé tu caso directamente a nuestro asesor comercial senior para que te contacte de inmediato.`;
    dispatchExternalCrmWebhook('escalate_to_human', lead);
  } else if (lower.includes('precio') || lower.includes('costo') || lower.includes('cuanto')) {
    lead.crmStage = 'cualificando';
    fallbackReply = `¡Hola ${lead.fullName}! En ${tenantSettings.agent.businessName} te compartimos la información: ${tenantSettings.agent.catalogPricing.split('\n')[1] || 'Manejamos planes y opciones accesibles'}. Para orientarte a la medida, ¿qué presupuesto estimado tienes pensado?`;
  } else {
    lead.crmStage = 'cualificando';
    fallbackReply = `¡Hola ${lead.fullName}! Qué gusto saludarte en ${tenantSettings.agent.businessName}. Con gusto te oriento con información y disponibilidad. ¿Qué tipo de propiedad o servicio estás buscando?`;
  }

  return {
    replyText: fallbackReply,
    toolCall: fallbackTool,
    latencyMs: Date.now() - startTime
  };
}

// -----------------------------------------------------------------------------
// API Endpoints
// -----------------------------------------------------------------------------

// 1. Get Complete State
app.get('/api/state', (_req: Request, res: Response) => {
  res.json({
    settings: tenantSettings,
    leads,
    messages
  });
});

// 2. Settings Updaters
app.post('/api/settings/agent', (req: Request, res: Response) => {
  const { agent, apiKey } = req.body;
  if (agent) tenantSettings.agent = agent;
  if (apiKey) process.env.GEMINI_API_KEY = apiKey;
  res.json({ success: true, agent: tenantSettings.agent });
});

app.post('/api/settings/meta', (req: Request, res: Response) => {
  tenantSettings.meta = { ...tenantSettings.meta, ...req.body };
  res.json({ success: true, meta: tenantSettings.meta });
});

app.post('/api/settings/widget', (req: Request, res: Response) => {
  tenantSettings.widget = { ...tenantSettings.widget, ...req.body };
  res.json({ success: true, widget: tenantSettings.widget });
});

app.post('/api/settings/crm', (req: Request, res: Response) => {
  tenantSettings.crm = { ...tenantSettings.crm, ...req.body };
  res.json({ success: true, crm: tenantSettings.crm });
});

app.post('/api/settings/calendar', (req: Request, res: Response) => {
  tenantSettings.calendar = { ...tenantSettings.calendar, ...req.body };
  res.json({ success: true, calendar: tenantSettings.calendar });
});

// 3. Test Agent Sandbox
app.post('/api/agent/test', async (req: Request, res: Response) => {
  const { message } = req.body;
  const dummyLead: Lead = {
    id: 'sandbox-lead',
    tenantId: 'default',
    fullName: 'Cliente de Prueba',
    phone: '+525512345678',
    email: 'test@sandbox.com',
    channel: 'web',
    crmStage: 'cualificando',
    qualification: {},
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: message || 'Hola',
    lastMessageAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  const result = await executeArmAiAgent(dummyLead, message || 'Hola', 'web');
  res.json({
    reply: result.replyText,
    toolCall: result.toolCall,
    latencyMs: result.latencyMs
  });
});

// 4. Interactive Chat / Simulation / Web Ingestion
app.post('/api/chat', async (req: Request, res: Response) => {
  const { channel = 'web', messageText, senderName = 'Prospecto', senderPhone = '+525500000000', senderEmail } = req.body;

  if (!messageText) {
    res.status(400).json({ error: 'messageText is required' });
    return;
  }

  // Find or create lead
  let lead = leads.find((l) => l.phone === senderPhone);
  if (!lead) {
    lead = {
      id: `lead-${Date.now()}`,
      tenantId: 'default',
      fullName: senderName,
      phone: senderPhone,
      email: senderEmail || 'prospecto@correo.com',
      channel: channel as ChannelType,
      crmStage: 'nuevo',
      qualification: {},
      appointment: null,
      aiPaused: false,
      crmSynced: false,
      lastMessageText: messageText,
      lastMessageAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    leads.unshift(lead);
    dispatchExternalCrmWebhook('lead_created', lead);
  } else {
    lead.lastMessageText = messageText;
    lead.lastMessageAt = new Date().toISOString();
  }

  // Record user message
  const userMessage: ChatMessage = {
    id: `msg-${Date.now()}`,
    leadId: lead.id,
    role: 'user',
    text: messageText,
    timestamp: new Date().toISOString(),
    channel: channel as ChannelType
  };
  messages.push(userMessage);

  // If human took over, don't execute AI
  if (lead.aiPaused) {
    res.json({
      paused: true,
      userMessage,
      lead,
      notice: 'La IA está pausada para este prospecto. Un asesor humano debe responder.'
    });
    return;
  }

  // Execute ARM AI Engine
  const aiResult = await executeArmAiAgent(lead, messageText, channel as ChannelType);

  const aiMessage: ChatMessage = {
    id: `msg-${Date.now() + 1}`,
    leadId: lead.id,
    role: 'assistant',
    text: aiResult.replyText,
    timestamp: new Date().toISOString(),
    channel: channel as ChannelType,
    toolCall: aiResult.toolCall
  };
  messages.push(aiMessage);

  // If incoming was WhatsApp, dispatch reply
  if (channel === 'whatsapp') {
    dispatchMetaWhatsAppMessage(lead.phone, aiResult.replyText);
  }

  res.json({
    reply: aiResult.replyText,
    userMessage,
    aiMessage,
    lead,
    appointment: lead.appointment,
    latencyMs: aiResult.latencyMs
  });
});

// 5. Human Advisor Reply
app.post('/api/chat/reply', (req: Request, res: Response) => {
  const { leadId, text } = req.body;
  const lead = leads.find((l) => l.id === leadId);
  if (!lead) {
    res.status(404).json({ error: 'Lead not found' });
    return;
  }

  const msg: ChatMessage = {
    id: `msg-${Date.now()}`,
    leadId,
    role: 'advisor',
    text,
    timestamp: new Date().toISOString(),
    channel: lead.channel
  };
  messages.push(msg);
  lead.lastMessageText = text;
  lead.lastMessageAt = new Date().toISOString();

  // If WhatsApp, dispatch human message
  if (lead.channel === 'whatsapp') {
    dispatchMetaWhatsAppMessage(lead.phone, text);
  }

  res.json({ success: true, message: msg });
});

// 6. Lead Actions: Takeover, Stage Change, CRM Sync
app.post('/api/leads/:id/takeover', (req: Request, res: Response) => {
  const lead = leads.find((l) => l.id === req.params.id);
  if (!lead) {
    res.status(404).json({ error: 'Lead not found' });
    return;
  }
  lead.aiPaused = !lead.aiPaused;
  if (lead.aiPaused) lead.crmStage = 'en_asesor';
  res.json({ success: true, aiPaused: lead.aiPaused, stage: lead.crmStage });
});

app.patch('/api/leads/:id/stage', (req: Request, res: Response) => {
  const lead = leads.find((l) => l.id === req.params.id);
  if (!lead) {
    res.status(404).json({ error: 'Lead not found' });
    return;
  }
  const { stage } = req.body;
  lead.crmStage = stage as CrmStage;
  dispatchExternalCrmWebhook('stage_changed', lead, { stage });
  res.json({ success: true, lead });
});

app.post('/api/leads/:id/sync-crm', (req: Request, res: Response) => {
  const lead = leads.find((l) => l.id === req.params.id);
  if (!lead) {
    res.status(404).json({ error: 'Lead not found' });
    return;
  }
  dispatchExternalCrmWebhook('manual_sync', lead);
  res.json({ success: true, message: `Dispatched to ${tenantSettings.crm.crmType}` });
});

// 7. Generic Ads Ingestion Endpoint (TikTok Ads, Meta Lead Ads, Google Ads)
app.post('/api/leads/ingest', async (req: Request, res: Response) => {
  const { fullName, phone, email, channel = 'tiktok', campaignName, customData } = req.body;

  if (!phone) {
    res.status(400).json({ error: 'phone is required' });
    return;
  }

  let lead = leads.find((l) => l.phone === phone);
  if (!lead) {
    lead = {
      id: `lead-${Date.now()}`,
      tenantId: 'default',
      fullName: fullName || 'Prospecto de Campaña',
      phone,
      email: email || 'prospecto@ads.com',
      channel: channel as ChannelType,
      crmStage: 'nuevo',
      qualification: customData || {},
      appointment: null,
      aiPaused: false,
      crmSynced: false,
      lastMessageText: `Ingreso desde anuncio: ${campaignName || 'Campaña Digital'}`,
      lastMessageAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    leads.unshift(lead);
    dispatchExternalCrmWebhook('ad_lead_ingested', lead, { campaignName });
  }

  // Automatically trigger first WhatsApp greeting from AI
  const welcomeText = `¡Hola ${lead.fullName}! Recibimos tu interés a través de nuestro anuncio en ${channel.toUpperCase()}. ¿En qué horario te vendría bien que coordinemos una breve llamada de 15 minutos?`;
  dispatchMetaWhatsAppMessage(lead.phone, welcomeText);

  res.json({ success: true, lead });
});

// 7.1 Meta Lead Ads Webhook (Facebook / Instagram Lead Gen)
app.get('/api/webhook/meta-ads', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  const expected = tenantSettings.ads?.metaAdsVerifyToken || 'chatnova_meta_ads_2026';

  if (mode === 'subscribe' && token === expected) {
    console.log('[Meta Ads Webhook] Handshake verified successfully!');
    res.status(200).send(challenge);
  } else {
    res.status(403).send('Meta Ads Token mismatch');
  }
});

app.post('/api/webhook/meta-ads', async (req: Request, res: Response) => {
  res.status(200).send('EVENT_RECEIVED');
  const body = req.body;
  console.log('[Meta Ads Webhook] Received lead ad event:', JSON.stringify(body));

  const leadgenId = body.entry?.[0]?.changes?.[0]?.value?.leadgen_id || `leadgen_${Date.now()}`;
  const formId = body.entry?.[0]?.changes?.[0]?.value?.form_id || 'meta_form';

  const newLead: Lead = {
    id: `lead-${Date.now()}`,
    tenantId: 'default',
    fullName: body.fullName || 'Prospecto Meta Lead Ad',
    phone: body.phone || '+52 81 2233 4455',
    email: body.email || 'leadad@meta.com',
    channel: 'meta_ads',
    crmStage: 'nuevo',
    qualification: {
      budget: body.budget || '$200,000+ USD',
      interestService: body.interestService || 'Preventa Departamentos',
      urgency: '30 días',
      notes: `Lead Gen ID: ${leadgenId} | Form ID: ${formId}`
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: `[Meta Lead Ad] Nuevo prospecto registrado desde anuncio de Facebook/Instagram.`,
    lastMessageAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  leads.unshift(newLead);
  dispatchExternalCrmWebhook('meta_lead_ad_received', newLead, { leadgenId, formId });

  // Auto-reachout via WhatsApp
  const greeting = `¡Hola ${newLead.fullName}! Gracias por completar nuestro formulario en Facebook/Instagram sobre ${tenantSettings.agent.businessName}. ¿Te gustaría que te compartamos el catálogo de preventas y agendemos una llamada de 20 minutos?`;
  dispatchMetaWhatsAppMessage(newLead.phone, greeting);
});

// 7.2 Google Ads Lead Form Webhook Extension
app.post('/api/webhook/google-ads', async (req: Request, res: Response) => {
  const { google_key, user_column_data, lead_id, campaign_id } = req.body;
  const expectedKey = tenantSettings.ads?.googleAdsKey || 'chatnova_google_key_2026';

  if (google_key && google_key !== expectedKey) {
    res.status(401).json({ error: 'Invalid Google Ads webhook key' });
    return;
  }

  // Parse Google Ads user columns (Full Name, Phone, Email)
  let name = 'Prospecto Google Ads';
  let phone = '+52 55 6677 8899';
  let email = 'lead@googleads.com';

  if (Array.isArray(user_column_data)) {
    user_column_data.forEach((col: any) => {
      const colId = (col.column_id || '').toUpperCase();
      if (colId.includes('NAME')) name = col.string_value || name;
      if (colId.includes('PHONE')) phone = col.string_value || phone;
      if (colId.includes('EMAIL')) email = col.string_value || email;
    });
  }

  const newLead: Lead = {
    id: `lead-${Date.now()}`,
    tenantId: 'default',
    fullName: req.body.fullName || name,
    phone: req.body.phone || phone,
    email: req.body.email || email,
    channel: 'google_ads',
    crmStage: 'nuevo',
    qualification: {
      budget: req.body.budget || 'En consulta',
      interestService: req.body.interestService || 'Búsqueda Google Ads',
      notes: `Google Lead ID: ${lead_id || 'N/A'} | Campaign: ${campaign_id || 'Google Search Campaign'}`
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: `[Google Ads Extension] Prospecto captado desde formulario de extensión en Google Search.`,
    lastMessageAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  leads.unshift(newLead);
  dispatchExternalCrmWebhook('google_lead_ad_received', newLead, { lead_id, campaign_id });

  // Auto-reachout via WhatsApp
  const greeting = `¡Hola ${newLead.fullName}! Vimos que solicitaste informes a través de nuestra búsqueda en Google. Con gusto te apoyamos en ${tenantSettings.agent.businessName}. ¿Qué tipo de propiedad o servicio buscas?`;
  dispatchMetaWhatsAppMessage(newLead.phone, greeting);

  res.status(200).json({ success: true, lead: newLead });
});

// 7.3 TikTok Ads Lead Generation Webhook
app.post('/api/webhook/tiktok-ads', async (req: Request, res: Response) => {
  const secret = req.headers['x-tiktok-secret'] || req.body?.secret;
  const expectedSecret = tenantSettings.ads?.tiktokSecret || 'tiktok_arm_sec_2026';

  const newLead: Lead = {
    id: `lead-${Date.now()}`,
    tenantId: 'default',
    fullName: req.body.fullName || req.body.name || 'Prospecto TikTok Ads',
    phone: req.body.phone || '+52 55 1122 3344',
    email: req.body.email || 'lead@tiktok.com',
    channel: 'tiktok',
    crmStage: 'nuevo',
    qualification: {
      urgency: 'Inmediata',
      notes: 'Lead captado vía TikTok Instant Form'
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: `[TikTok Ads] Prospecto captado desde anuncio en TikTok.`,
    lastMessageAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  leads.unshift(newLead);
  dispatchExternalCrmWebhook('tiktok_lead_received', newLead);

  const greeting = `¡Hola ${newLead.fullName}! Vimos tu consulta en nuestro video de TikTok. ¿Te gustaría conocer la disponibilidad de preventas y agendar una llamada con nuestro asesor?`;
  dispatchMetaWhatsAppMessage(newLead.phone, greeting);

  res.status(200).json({ success: true, lead: newLead });
});

// 8. Official Meta Webhook Handshake & Receiver
app.get('/api/webhook/meta', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  const expectedToken = tenantSettings.meta.verifyToken || 'chatnova_arm_token_2026';

  if (mode === 'subscribe' && token === expectedToken) {
    console.log('[Meta Webhook] Handshake verified successfully!');
    res.status(200).send(challenge);
  } else {
    res.status(403).send('Verification token mismatch');
  }
});

app.post('/api/webhook/meta', async (req: Request, res: Response) => {
  // Always reply 200 OK fast to avoid Meta timeout
  res.status(200).send('EVENT_RECEIVED');

  const body = req.body;
  if (!body || body.object !== 'whatsapp_business_account') return;

  try {
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    if (message && message.type === 'text') {
      const fromPhone = message.from;
      const contactName = value?.contacts?.[0]?.profile?.name || 'Usuario WhatsApp';
      const text = message.text?.body || '';

      console.log(`[Meta Webhook] Incoming WhatsApp from ${fromPhone} (${contactName}): "${text}"`);

      let lead = leads.find((l) => l.phone.replace(/[^0-9]/g, '') === fromPhone);
      if (!lead) {
        lead = {
          id: `lead-${Date.now()}`,
          tenantId: 'default',
          fullName: contactName,
          phone: `+${fromPhone}`,
          email: 'whatsapp@prospecto.com',
          channel: 'whatsapp',
          crmStage: 'nuevo',
          qualification: {},
          appointment: null,
          aiPaused: false,
          crmSynced: false,
          lastMessageText: text,
          lastMessageAt: new Date().toISOString(),
          createdAt: new Date().toISOString()
        };
        leads.unshift(lead);
      } else {
        lead.lastMessageText = text;
        lead.lastMessageAt = new Date().toISOString();
      }

      messages.push({
        id: `msg-${Date.now()}`,
        leadId: lead.id,
        role: 'user',
        text,
        timestamp: new Date().toISOString(),
        channel: 'whatsapp'
      });

      if (!lead.aiPaused) {
        const aiResult = await executeArmAiAgent(lead, text, 'whatsapp');
        messages.push({
          id: `msg-${Date.now() + 1}`,
          leadId: lead.id,
          role: 'assistant',
          text: aiResult.replyText,
          timestamp: new Date().toISOString(),
          channel: 'whatsapp',
          toolCall: aiResult.toolCall
        });
        dispatchMetaWhatsAppMessage(lead.phone, aiResult.replyText);
      }
    }
  } catch (err: any) {
    console.error('[Meta Webhook] Error processing event:', err.message);
  }
});

// 9. Test Outbound CRM Webhook (Odoo / Perfex)
app.post('/api/integrations/test-webhook', async (req: Request, res: Response) => {
  const { url } = req.body;
  if (!url) {
    res.status(400).json({ success: false, message: 'URL is required' });
    return;
  }

  const pingPayload = {
    event: 'test_ping',
    timestamp: new Date().toISOString(),
    source: 'ChatNova ARM Platform',
    sampleLead: {
      fullName: 'Carlos Mendoza (Lead de Prueba)',
      phone: '+52 55 1234 5678',
      email: 'carlos.test@empresa.com',
      stage: 'Cita Agendada',
      budget: '$200,000 USD'
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pingPayload)
    });
    res.json({
      success: response.ok,
      status: response.status,
      message: `El servidor del CRM respondió con código ${response.status} ${response.statusText}`
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      status: 500,
      message: `Error al conectar con la URL: ${err.message}`
    });
  }
});

// -----------------------------------------------------------------------------
// Dynamic Embeddable Web Widget Script (/widget.js)
// -----------------------------------------------------------------------------
app.get('/widget.js', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');

  const originUrl = `${req.protocol}://${req.get('host')}`;
  const w = tenantSettings.widget;
  const isWhatsApp = w.mode === 'whatsapp_button';
  const cleanPhone = (w.whatsappNumber || '').replace(/[^0-9]/g, '');
  const encodedMsg = encodeURIComponent(w.prefilledMessage || 'Hola, deseo agendar una llamada.');

  const scriptContent = `
(function() {
  if (document.getElementById('chatnova-arm-widget')) return;

  var container = document.createElement('div');
  container.id = 'chatnova-arm-widget';
  container.style.position = 'fixed';
  container.style.bottom = '24px';
  container.style.${w.position === 'left' ? 'left' : 'right'} = '24px';
  container.style.zIndex = '999999';
  container.style.fontFamily = 'system-ui, -apple-system, sans-serif';

  ${isWhatsApp ? `
  // Modo A: Botón Flotante a WhatsApp
  var link = document.createElement('a');
  link.href = 'https://wa.me/${cleanPhone}?text=${encodedMsg}';
  link.target = '_blank';
  link.style.display = 'flex';
  link.style.alignItems = 'center';
  link.style.gap = '10px';
  link.style.backgroundColor = '#25D366';
  link.style.color = '#FFFFFF';
  link.style.padding = '12px 18px';
  link.style.borderRadius = '50px';
  link.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.4)';
  link.style.textDecoration = 'none';
  link.style.fontWeight = 'bold';
  link.style.fontSize = '14px';
  link.style.transition = 'transform 0.2s ease';
  link.onmouseenter = function() { link.style.transform = 'scale(1.05)'; };
  link.onmouseleave = function() { link.style.transform = 'scale(1)'; };

  link.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.101.005.245-.038.375.275.144.346.491 1.198.534 1.285.043.087.072.188.014.303-.058.116-.087.188-.173.289l-.26.303c-.087.101-.178.211-.077.385.101.173.449.742.964 1.201.662.591 1.221.774 1.394.861.173.087.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z"/></svg> <span>${w.buttonText || 'Contactar por WhatsApp'}</span>';
  container.appendChild(link);
  ` : `
  // Modo B: Ventana de Chat Web Interactivo
  var launcher = document.createElement('button');
  launcher.style.backgroundColor = '${w.primaryColor || '#F59E0B'}';
  launcher.style.color = '#000';
  launcher.style.border = 'none';
  launcher.style.padding = '14px 20px';
  launcher.style.borderRadius = '50px';
  launcher.style.fontWeight = 'bold';
  launcher.style.cursor = 'pointer';
  launcher.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)';
  launcher.style.display = 'flex';
  launcher.style.alignItems = 'center';
  launcher.style.gap = '8px';
  launcher.innerHTML = '💬 <span>${w.buttonText || '¿Deseas agendar con un asesor?'}</span>';

  var drawer = document.createElement('div');
  drawer.style.display = 'none';
  drawer.style.width = '340px';
  drawer.style.height = '460px';
  drawer.style.backgroundColor = '#FFFFFF';
  drawer.style.color = '#1E293B';
  drawer.style.borderRadius = '16px';
  drawer.style.boxShadow = '0 10px 30px rgba(0,0,0,0.25)';
  drawer.style.border = '1px solid #E2E8F0';
  drawer.style.flexDirection = 'column';
  drawer.style.overflow = 'hidden';
  drawer.style.marginBottom = '12px';

  drawer.innerHTML = '<div style="background:#0F172A;color:#FFF;padding:12px 16px;display:flex;justify-content:between;align-items:center;"><strong style="font-size:13px;">${tenantSettings.agent.businessName}</strong></div><div id="arm-chat-body" style="flex:1;padding:12px;overflow-y:auto;font-size:12px;background:#F8FAFC;"><div style="background:#E2E8F0;padding:8px 12px;border-radius:12px;max-width:85%;margin-bottom:8px;">${w.greetingText || '¡Hola! ¿Cómo podemos ayudarte?'}</div></div><div style="padding:8px;border-top:1px solid #E2E8F0;display:flex;gap:6px;"><input id="arm-msg-in" placeholder="Escribe tu mensaje..." style="flex:1;padding:8px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;"/><button id="arm-msg-send" style="background:#F59E0B;border:none;padding:8px 12px;border-radius:8px;font-weight:bold;cursor:pointer;">Enviar</button></div>';

  launcher.onclick = function() {
    drawer.style.display = drawer.style.display === 'none' ? 'flex' : 'none';
  };

  container.appendChild(drawer);
  container.appendChild(launcher);

  setTimeout(function() {
    var sendBtn = document.getElementById('arm-msg-send');
    var input = document.getElementById('arm-msg-in');
    var body = document.getElementById('arm-chat-body');

    function sendMsg() {
      var val = input.value.trim();
      if (!val) return;
      input.value = '';

      var userDiv = document.createElement('div');
      userDiv.style.cssText = 'background:#2563EB;color:#FFF;padding:8px 12px;border-radius:12px;max-width:85%;margin-left:auto;margin-bottom:8px;';
      userDiv.textContent = val;
      body.appendChild(userDiv);
      body.scrollTop = body.scrollHeight;

      fetch('${originUrl}/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageText: val, channel: 'web', senderName: 'Visitante Web' })
      })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var botDiv = document.createElement('div');
        botDiv.style.cssText = 'background:#F59E0B;color:#000;padding:8px 12px;border-radius:12px;max-width:85%;margin-bottom:8px;font-weight:500;';
        botDiv.textContent = data.reply || 'Recibido.';
        body.appendChild(botDiv);
        body.scrollTop = body.scrollHeight;
      });
    }

    if (sendBtn) sendBtn.onclick = sendMsg;
    if (input) input.onkeydown = function(e) { if (e.key === 'Enter') sendMsg(); };
  }, 100);
  `}

  document.body.appendChild(container);
})();
  `;

  res.send(scriptContent);
});

// Fallback HTML routing for Single Page Application
app.get('*', (_req: Request, res: Response) => {
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 ChatNova ARM Platform running on port ${PORT}`);
  console.log(`• Webhook Meta: http://localhost:${PORT}/api/webhook/meta`);
  console.log(`• Script Widget: http://localhost:${PORT}/widget.js`);
});
