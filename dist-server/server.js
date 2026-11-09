// server.ts
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
dotenv.config();
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var ROOT_DIR = fs.existsSync(path.join(__dirname, "dist")) ? __dirname : fs.existsSync(path.resolve(__dirname, "..", "dist")) ? path.resolve(__dirname, "..") : process.cwd();
var DIST_DIR = path.join(ROOT_DIR, "dist");
var PUBLIC_DIR = path.join(ROOT_DIR, "public");
var app = express();
var PORT = process.env.PORT || 3e3;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get(["/api/webhook/meta/status", "/api/health", "/health"], (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "ChatNova ARM Platform",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.use(express.static(DIST_DIR));
app.use(express.static(PUBLIC_DIR));
var tenantSettings = {
  id: "default",
  name: "A4R Inmobiliaria M\xE9xico & Riviera Maya",
  specialization: "real_estate_mexico",
  currency: "USD",
  agent: {
    agentName: "Sof\xEDa",
    businessName: "A4R Inmobiliaria Canc\xFAn & CDMX",
    tone: "consultivo",
    companyBrief: `A4R Desarrollos e Inversiones Inmobiliarias es una firma l\xEDder especializada en preventas exclusivas, condominios frente al mar en Canc\xFAn y la Riviera Maya (Tulum, Playa del Carmen), as\xED como residenciales de alta plusval\xEDa en Polanco, CDMX y San Pedro Garza Garc\xEDa (Monterrey). Manejamos esquemas de financiamiento directo a 36 meses sin intereses, cr\xE9ditos bancarios hipotecarios y asesor\xEDa para compradores extranjeros (EE.UU., Canad\xE1 y Europa) con fideicomiso en zona restringida. Todas las unidades cuentan con administraci\xF3n llave en mano para rentas vacacionales tipo Airbnb con proyecciones de ROI entre 10% y 14% anual.`,
    catalogPricing: `\u2022 Preventa Departamentos Tulum Eco-Chic: Desde $185,000 USD (Estudios y 1 rec\xE1mara con alberca privada).
\u2022 Condominios Frente al Mar Canc\xFAn Hotel Zone: Desde $340,000 USD (2 y 3 rec\xE1maras, acceso directo a playa).
\u2022 Residencial Polanco & Roma Norte (CDMX): Desde $4,800,000 MXN / $260,000 USD (Alta plusval\xEDa y renta corporativa).
\u2022 Lotes Residenciales en Privada Riviera Maya: Desde $85,000 USD con enganche del 20% y 48 mensualidades.
\u2022 Asesor\xEDa Legal y Fideicomiso Extranjeros: Incluida sin costo en la compra de cualquier unidad.
\u2022 Agendamiento: Sesiones de diagn\xF3stico de 30 minutos v\xEDa Google Meet o recorrido virtual interactivo.`,
    faqList: [
      {
        id: "faq-1",
        question: "\xBFPuedo comprar como extranjero en Canc\xFAn o Tulum?",
        answer: "\xA1Totalmente s\xED! Gestionamos tu Fideicomiso Bancario (Bank Trust) conforme al Art\xEDculo 27 constitucional mexicano, lo que te otorga propiedad plena y segura al 100% como titular."
      },
      {
        id: "faq-2",
        question: "\xBFQu\xE9 esquemas de pago tienen disponibles?",
        answer: "Ofrecemos enganche desde el 20%, 50% en mensualidades sin intereses durante la obra, y 30% contra entrega de llaves. Tambi\xE9n tramitamos cr\xE9ditos con banca mexicana y prestamistas internacionales."
      },
      {
        id: "faq-3",
        question: "\xBFLas propiedades se pueden rentar en Airbnb?",
        answer: "S\xED, todas nuestras propiedades de la Riviera Maya cuentan con amenidades de hotel y servicio de Property Management integral para operar en Airbnb, VRBO y Booking generando ingresos en d\xF3lares."
      },
      {
        id: "faq-4",
        question: "\xBFCu\xE1nto tiempo tarda la sesi\xF3n de asesor\xEDa virtual?",
        answer: "Dura 30 minutos por Google Meet. Nuestro broker te mostrar\xE1 planos, renders 3D, c\xE1lculos de retorno de inversi\xF3n (ROI) y disponibilidad de lotes/unidades en tiempo real."
      },
      {
        id: "faq-5",
        question: "\xBFAceptan cr\xE9dito Infonavit o Cofinavit?",
        answer: "Para nuestros desarrollos residenciales en CDMX y Monterrey s\xED aceptamos Cofinavit y cr\xE9dito bancario con los principales bancos del pa\xEDs."
      }
    ],
    qualificationQuestions: [
      "\xBFQu\xE9 rango de presupuesto en USD o MXN tienes contemplado para tu inversi\xF3n?",
      "\xBFBuscas la propiedad para uso personal/vacacional o 100% para inversi\xF3n y rentas en Airbnb?",
      "\xBFPrefieres entrega inmediata o preventa con financiamiento a plazos sin intereses?",
      "\xBFEn qu\xE9 plazo estimas tomar la decisi\xF3n de compra o agendar el recorrido virtual?"
    ],
    customRules: "Responde de forma c\xE1lida, profesional y consultiva. Si el prospecto cuenta con presupuesto desde $85,000 USD o busca preventas en M\xE9xico, ofr\xE9cele de inmediato agendar una sesi\xF3n de 30 minutos por Google Meet.",
    geminiModel: "gemini-2.5-flash"
  },
  meta: {
    phoneNumberId: process.env.META_PHONE_NUMBER_ID || "104829105829102",
    wabaId: process.env.META_WABA_ID || "295819284910294",
    accessToken: process.env.META_ACCESS_TOKEN || "",
    verifyToken: process.env.META_VERIFY_TOKEN || "chatnova_arm_token_2026",
    coexistenceMode: true,
    connected: true
  },
  ads: {
    metaAdsVerifyToken: process.env.META_ADS_VERIFY_TOKEN || "chatnova_meta_ads_2026",
    googleAdsKey: process.env.GOOGLE_ADS_KEY || "chatnova_google_key_2026",
    tiktokSecret: process.env.TIKTOK_SECRET || "tiktok_arm_sec_2026"
  },
  widget: {
    mode: "whatsapp_button",
    primaryColor: "#F59E0B",
    position: "right",
    buttonText: "\xBFBuscas invertir en Canc\xFAn o Riviera Maya?",
    greetingText: "\xA1Hola! Soy Sof\xEDa de A4R Inmobiliaria. \xBFTe gustar\xEDa conocer nuestras preventas con entrega 2026-2027?",
    whatsappNumber: "+525512345678",
    prefilledMessage: "Hola, vi sus departamentos en la web y quiero informaci\xF3n de precios en preventa y agendar llamada."
  },
  crm: {
    crmType: "odoo",
    webhookUrl: process.env.CRM_WEBHOOK_URL || "https://mi-empresa-crm.com/api/v1/leads/webhook",
    syncOnBooking: true,
    syncOnQualification: true,
    lastSyncStatus: "success",
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  calendar: {
    type: "google_calendar",
    bookingUrl: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2...",
    availableDays: ["Lunes", "Martes", "Mi\xE9rcoles", "Jueves", "Viernes", "S\xE1bado"],
    workingHours: { start: "09:00", end: "19:00" },
    meetingDurationMinutes: 30
  },
  roi: {
    hoursSaved: 168,
    qualifiedRatePercent: 89,
    avgResponseSeconds: 4,
    pipelineValueEstimated: 148e4
  }
};
var leads = [
  {
    id: "lead-1",
    tenantId: "default",
    fullName: "Roberto Mart\xEDnez",
    phone: "+52 55 9876 5432",
    email: "roberto.m@empresa.com",
    channel: "whatsapp",
    crmStage: "cita_agendada",
    qualification: {
      budget: "$250,000 USD",
      interestService: "Departamento Residencial",
      urgency: "15 d\xEDas",
      qualified: true
    },
    appointment: {
      id: "apt-1",
      leadId: "lead-1",
      tenantId: "default",
      fullName: "Roberto Mart\xEDnez",
      email: "roberto.m@empresa.com",
      phone: "+52 55 9876 5432",
      startDateTime: new Date(Date.now() + 864e5).toISOString().split("T")[0] + "T11:00:00Z",
      status: "confirmed",
      calendarLink: "https://calendar.google.com",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      source: "whatsapp"
    },
    aiPaused: false,
    crmSynced: true,
    lastMessageText: "\xA1Perfecto, agendado para ma\xF1ana a las 11:00 AM! Te envi\xE9 los accesos.",
    lastMessageAt: new Date(Date.now() - 36e5).toISOString(),
    createdAt: new Date(Date.now() - 864e5).toISOString()
  },
  {
    id: "lead-2",
    tenantId: "default",
    fullName: "Elena G\xF3mez",
    phone: "+52 55 4567 8901",
    email: "elena@estudio.mx",
    channel: "instagram",
    crmStage: "cualificando",
    qualification: {
      budget: "En consulta",
      interestService: "Oficina Comercial",
      urgency: "Mes pr\xF3ximo"
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: "\xBFQu\xE9 tipo de metraje cuadrado est\xE1s buscando para tu equipo?",
    lastMessageAt: new Date(Date.now() - 18e5).toISOString(),
    createdAt: new Date(Date.now() - 108e5).toISOString()
  },
  {
    id: "lead-3",
    tenantId: "default",
    fullName: "Carlos Mendoza",
    phone: "+52 55 1122 3344",
    email: "carlos@holding.com",
    channel: "tiktok",
    crmStage: "en_asesor",
    qualification: {
      budget: "$500,000+ USD",
      interestService: "Lote Comercial",
      urgency: "Inmediata",
      qualified: true,
      notes: "Solicit\xF3 hablar con el director comercial de inmediato."
    },
    appointment: null,
    aiPaused: true,
    crmSynced: true,
    lastMessageText: "Deseo hablar directamente con un asesor por tel\xE9fono.",
    lastMessageAt: new Date(Date.now() - 72e5).toISOString(),
    createdAt: new Date(Date.now() - 144e5).toISOString()
  },
  {
    id: "lead-4",
    tenantId: "default",
    fullName: "Mariana Silva",
    phone: "+52 55 3344 5566",
    email: "mariana.silva@gmail.com",
    channel: "web",
    crmStage: "nuevo",
    qualification: {},
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: "Hola, acabo de ver su p\xE1gina y me gustar\xEDa cotizaciones.",
    lastMessageAt: new Date(Date.now() - 6e5).toISOString(),
    createdAt: new Date(Date.now() - 6e5).toISOString()
  },
  {
    id: "lead-5",
    tenantId: "default",
    fullName: "Fernando Garza (Meta Ads)",
    phone: "+52 81 2233 4455",
    email: "fernando.garza@grupo-norte.mx",
    channel: "meta_ads",
    crmStage: "cualificando",
    qualification: {
      budget: "$220,000 USD",
      interestService: "Preventa Tulum Eco-Chic",
      urgency: "30 d\xEDas",
      locationOrZone: "Tulum / Riviera Maya"
    },
    appointment: null,
    aiPaused: false,
    crmSynced: true,
    lastMessageText: "[Meta Lead Ad Form] Interesado en preventa Tulum 2026. Presupuesto $220k USD.",
    lastMessageAt: new Date(Date.now() - 12e5).toISOString(),
    createdAt: new Date(Date.now() - 12e5).toISOString()
  },
  {
    id: "lead-6",
    tenantId: "default",
    fullName: "Valeria Morales (Google Ads)",
    phone: "+52 55 6677 8899",
    email: "valeria.m@corporate.com",
    channel: "google_ads",
    crmStage: "cita_agendada",
    qualification: {
      budget: "$350,000 USD",
      interestService: "Condominio Frente al Mar Canc\xFAn",
      urgency: "Inmediata",
      qualified: true
    },
    appointment: {
      id: "apt-6",
      leadId: "lead-6",
      tenantId: "default",
      fullName: "Valeria Morales",
      email: "valeria.m@corporate.com",
      phone: "+52 55 6677 8899",
      startDateTime: new Date(Date.now() + 1728e5).toISOString().split("T")[0] + "T16:00:00Z",
      status: "confirmed",
      calendarLink: "https://calendar.google.com",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      source: "google_ads"
    },
    aiPaused: false,
    crmSynced: true,
    lastMessageText: "Confirm\xE9 la videollamada para revisar el retorno de inversi\xF3n en Canc\xFAn.",
    lastMessageAt: new Date(Date.now() - 4e5).toISOString(),
    createdAt: new Date(Date.now() - 36e5).toISOString()
  }
];
var messages = [
  {
    id: "msg-1",
    leadId: "lead-1",
    role: "user",
    text: "Hola, buenas tardes. Vi sus propiedades residenciales y me interesa agendar una llamada.",
    timestamp: new Date(Date.now() - 72e5).toISOString(),
    channel: "whatsapp"
  },
  {
    id: "msg-2",
    leadId: "lead-1",
    role: "assistant",
    text: "\xA1Hola Roberto! Con gusto te apoyo. Para recomendarte la mejor opci\xF3n, \xBFqu\xE9 rango de presupuesto tienes estimado para tu inversi\xF3n?",
    timestamp: new Date(Date.now() - 71e5).toISOString(),
    channel: "whatsapp"
  },
  {
    id: "msg-3",
    leadId: "lead-1",
    role: "user",
    text: "Tengo un presupuesto de unos $250,000 USD, busco para entrega pr\xF3xima.",
    timestamp: new Date(Date.now() - 54e5).toISOString(),
    channel: "whatsapp"
  },
  {
    id: "msg-4",
    leadId: "lead-1",
    role: "assistant",
    text: "\xA1Excelente! Tenemos opciones ideales en ese rango. Tenemos disponibilidad para una llamada de 30 min ma\xF1ana a las 11:00 AM o a las 4:00 PM. \xBFCu\xE1l te conviene m\xE1s?",
    timestamp: new Date(Date.now() - 53e5).toISOString(),
    channel: "whatsapp"
  },
  {
    id: "msg-5",
    leadId: "lead-1",
    role: "user",
    text: "Ma\xF1ana a las 11:00 AM me queda perfecto.",
    timestamp: new Date(Date.now() - 37e5).toISOString(),
    channel: "whatsapp"
  },
  {
    id: "msg-6",
    leadId: "lead-1",
    role: "assistant",
    text: "\xA1Listo, Roberto! Tu cita ha quedado confirmada para ma\xF1ana a las 11:00 AM. Te enviamos la invitaci\xF3n a roberto.m@empresa.com con el enlace de Google Meet. \xA1Hasta pronto!",
    timestamp: new Date(Date.now() - 36e5).toISOString(),
    channel: "whatsapp",
    toolCall: {
      toolName: "book_appointment",
      args: { datetime: "Ma\xF1ana 11:00 AM", full_name: "Roberto Mart\xEDnez" },
      result: { status: "confirmed", calendarId: "gcal_10948" }
    }
  }
];
async function dispatchExternalCrmWebhook(event, lead, extra) {
  if (!tenantSettings.crm.webhookUrl) return;
  const payload = {
    event,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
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
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "ChatNova-ARM/2.0"
      },
      body: JSON.stringify(payload)
    });
    tenantSettings.crm.lastSyncStatus = res.ok ? "success" : "failed";
    tenantSettings.crm.lastSyncAt = (/* @__PURE__ */ new Date()).toISOString();
    lead.crmSynced = true;
    console.log(`[CRM Webhook] Dispatched event "${event}" to ${tenantSettings.crm.webhookUrl} (Status: ${res.status})`);
  } catch (err) {
    tenantSettings.crm.lastSyncStatus = "failed";
    console.warn(`[CRM Webhook] Error dispatching to ${tenantSettings.crm.webhookUrl}:`, err.message);
  }
}
async function dispatchMetaWhatsAppMessage(toPhone, text) {
  const token = tenantSettings.meta.accessToken || process.env.META_ACCESS_TOKEN;
  const phoneNumberId = tenantSettings.meta.phoneNumberId || process.env.META_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId || !toPhone || toPhone.startsWith("demo-")) {
    return;
  }
  const cleanPhone = toPhone.replace(/[^0-9]/g, "");
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanPhone,
        type: "text",
        text: { preview_url: false, body: text }
      })
    });
    const data = await res.json();
    console.log("[Meta Cloud API] Message dispatched to WhatsApp:", cleanPhone, data);
  } catch (err) {
    console.error("[Meta Cloud API] Error sending WhatsApp message:", err.message);
  }
}
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}
var checkAvailabilityDeclaration = {
  name: "check_availability",
  description: "Consulta los horarios y turnos disponibles en el calendario para una fecha determinada.",
  parameters: {
    type: "OBJECT",
    properties: {
      date: {
        type: "STRING",
        description: "La fecha a consultar en formato YYYY-MM-DD o referencia temporal (ej: ma\xF1ana, viernes)."
      }
    },
    required: ["date"]
  }
};
var bookAppointmentDeclaration = {
  name: "book_appointment",
  description: "Reserva formalmente una cita o llamada de diagn\xF3stico en el calendario.",
  parameters: {
    type: "OBJECT",
    properties: {
      datetime: {
        type: "STRING",
        description: "Fecha y hora elegida por el prospecto (ej: 2026-11-10T11:00:00Z o Ma\xF1ana 11:00 AM)."
      },
      full_name: {
        type: "STRING",
        description: "Nombre completo del prospecto."
      },
      email: {
        type: "STRING",
        description: "Correo electr\xF3nico del prospecto."
      },
      phone: {
        type: "STRING",
        description: "N\xFAmero de tel\xE9fono o WhatsApp del prospecto."
      }
    },
    required: ["datetime"]
  }
};
var escalateToHumanDeclaration = {
  name: "escalate_to_human",
  description: "Transfiere la conversaci\xF3n a un asesor humano cuando el prospecto lo solicita expl\xEDcitamente o tiene una consulta compleja fuera de cat\xE1logo.",
  parameters: {
    type: "OBJECT",
    properties: {
      reason: {
        type: "STRING",
        description: "Motivo por el cual se traspasa al asesor humano."
      }
    },
    required: ["reason"]
  }
};
async function executeArmAiAgent(lead, incomingText, channel) {
  const startTime = Date.now();
  const now = /* @__PURE__ */ new Date();
  const dayNames = ["Domingo", "Lunes", "Martes", "Mi\xE9rcoles", "Jueves", "Viernes", "S\xE1bado"];
  const todayStr = `${now.toISOString().split("T")[0]} (${dayNames[now.getDay()]})`;
  const tomorrowDate = new Date(now.getTime() + 864e5);
  const tomorrowStr = `${tomorrowDate.toISOString().split("T")[0]} (${dayNames[tomorrowDate.getDay()]})`;
  const systemInstruction = `Eres ${tenantSettings.agent.agentName}, el Agente de Inteligencia Artificial Comercial y ARM de ${tenantSettings.agent.businessName}.

OBJETIVO PRINCIPAL:
1. Saludar con tono ${tenantSettings.agent.tone}, c\xE1lido y profesional.
2. Responder dudas bas\xE1ndote en la informaci\xF3n de servicios y precios:
${tenantSettings.agent.catalogPricing}

3. CUALIFICACI\xD3N CONVERSACIONAL (Haz preguntas naturales una a una para conocer):
${tenantSettings.agent.qualificationQuestions.map((q, i) => `   ${i + 1}. ${q}`).join("\n")}

4. AGENDAMIENTO DE CITAS:
   \u2022 Cuando el prospecto muestre inter\xE9s y cuente con perfil adecuado, consulta la disponibilidad o agenda una llamada de 30 min.
   \u2022 Dispones de las herramientas 'check_availability', 'book_appointment' y 'escalate_to_human'.
   \u2022 Enlace de Google Calendar del negocio: ${tenantSettings.calendar.bookingUrl}

FECHA ACTUAL DEL SISTEMA: ${todayStr}. Si el usuario pide agendar para "ma\xF1ana", la fecha es ${tomorrowStr}.

REGLAS DE RESPUESTA:
- S\xE9 conciso, profesional y evita textos largos abrumadores.
- Canal de origen del usuario: ${channel}.`;
  const ai = getGeminiClient();
  if (ai) {
    try {
      const modelName = tenantSettings.agent.geminiModel || "gemini-2.5-flash";
      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          {
            role: "user",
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
        let toolResult = {};
        if (call.name === "check_availability") {
          toolResult = {
            availableSlots: ["10:00 AM", "11:30 AM", "04:00 PM"],
            status: "success"
          };
          lead.crmStage = "cualificando";
          const secondTurn = await ai.models.generateContent({
            model: modelName,
            contents: [
              { role: "user", parts: [{ text: incomingText }] },
              { role: "model", parts: [{ functionCall: call }] },
              {
                role: "user",
                parts: [{ functionResponse: { name: "check_availability", response: toolResult } }]
              }
            ],
            config: { systemInstruction }
          });
          return {
            replyText: secondTurn.text || "Tenemos espacios disponibles ma\xF1ana a las 10:00 AM, 11:30 AM y 4:00 PM. \xBFCu\xE1l te conviene m\xE1s?",
            toolCall: { toolName: "check_availability", args: call.args, result: toolResult },
            latencyMs: Date.now() - startTime
          };
        } else if (call.name === "book_appointment") {
          const args = call.args;
          const newApt = {
            id: `apt-${Date.now()}`,
            leadId: lead.id,
            tenantId: lead.tenantId,
            fullName: args.full_name || lead.fullName,
            email: args.email || lead.email,
            phone: args.phone || lead.phone,
            startDateTime: args.datetime || `${tomorrowStr}T11:00:00Z`,
            status: "confirmed",
            calendarLink: tenantSettings.calendar.bookingUrl,
            createdAt: (/* @__PURE__ */ new Date()).toISOString(),
            source: channel
          };
          lead.appointment = newApt;
          lead.crmStage = "cita_agendada";
          lead.qualification.qualified = true;
          if (tenantSettings.crm.syncOnBooking) {
            dispatchExternalCrmWebhook("appointment_booked", lead, { appointment: newApt });
          }
          toolResult = {
            status: "confirmed",
            appointmentId: newApt.id,
            time: newApt.startDateTime
          };
          const secondTurn = await ai.models.generateContent({
            model: modelName,
            contents: [
              { role: "user", parts: [{ text: incomingText }] },
              { role: "model", parts: [{ functionCall: call }] },
              {
                role: "user",
                parts: [{ functionResponse: { name: "book_appointment", response: toolResult } }]
              }
            ],
            config: { systemInstruction }
          });
          return {
            replyText: secondTurn.text || `\xA1Listo, ${lead.fullName}! Tu cita ha quedado agendada para ${newApt.startDateTime}. Te enviamos los detalles de acceso.`,
            toolCall: { toolName: "book_appointment", args: call.args, result: toolResult },
            latencyMs: Date.now() - startTime
          };
        } else if (call.name === "escalate_to_human") {
          lead.aiPaused = true;
          lead.crmStage = "en_asesor";
          dispatchExternalCrmWebhook("escalate_to_human", lead, { reason: call.args?.reason });
          return {
            replyText: `Entendido. He notificado a uno de nuestros asesores especialistas para que te atienda personalmente de inmediato. En breve se comunicar\xE1 contigo.`,
            toolCall: { toolName: "escalate_to_human", args: call.args, result: { success: true } },
            latencyMs: Date.now() - startTime
          };
        }
      }
      return {
        replyText: response.text || "Con gusto te asesoro. \xBFEn qu\xE9 podemos apoyarte hoy?",
        latencyMs: Date.now() - startTime
      };
    } catch (err) {
      console.warn("Gemini 2.5 Flash SDK fallback:", err?.message);
    }
  }
  const lower = incomingText.toLowerCase();
  let fallbackReply = "";
  let fallbackTool = null;
  if (lower.includes("cita") || lower.includes("agendar") || lower.includes("hora") || lower.includes("ma\xF1ana")) {
    lead.crmStage = "cita_agendada";
    const newApt = {
      id: `apt-${Date.now()}`,
      leadId: lead.id,
      tenantId: lead.tenantId,
      fullName: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      startDateTime: `${tomorrowDate.toISOString().split("T")[0]}T11:00:00Z`,
      status: "confirmed",
      calendarLink: tenantSettings.calendar.bookingUrl,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      source: channel
    };
    lead.appointment = newApt;
    fallbackTool = { toolName: "book_appointment", args: { datetime: "Ma\xF1ana 11:00 AM" }, result: { status: "confirmed" } };
    fallbackReply = `\xA1Excelente, ${lead.fullName}! He consultado la disponibilidad y tu cita ha quedado confirmada para ma\xF1ana a las 11:00 AM con uno de nuestros asesores de ${tenantSettings.agent.businessName}. Te enviamos la confirmaci\xF3n con el enlace de Google Calendar.`;
    if (tenantSettings.crm.syncOnBooking) {
      dispatchExternalCrmWebhook("appointment_booked", lead, { appointment: newApt });
    }
  } else if (lower.includes("asesor") || lower.includes("humano") || lower.includes("persona") || lower.includes("llamar")) {
    lead.aiPaused = true;
    lead.crmStage = "en_asesor";
    fallbackTool = { toolName: "escalate_to_human", args: { reason: "Solicitud expl\xEDcita de humano" }, result: { success: true } };
    fallbackReply = `Con gusto, ${lead.fullName}. He pausado mi atenci\xF3n autom\xE1tica y pas\xE9 tu caso directamente a nuestro asesor comercial senior para que te contacte de inmediato.`;
    dispatchExternalCrmWebhook("escalate_to_human", lead);
  } else if (lower.includes("precio") || lower.includes("costo") || lower.includes("cuanto")) {
    lead.crmStage = "cualificando";
    fallbackReply = `\xA1Hola ${lead.fullName}! En ${tenantSettings.agent.businessName} te compartimos la informaci\xF3n: ${tenantSettings.agent.catalogPricing.split("\n")[1] || "Manejamos planes y opciones accesibles"}. Para orientarte a la medida, \xBFqu\xE9 presupuesto estimado tienes pensado?`;
  } else {
    lead.crmStage = "cualificando";
    fallbackReply = `\xA1Hola ${lead.fullName}! Qu\xE9 gusto saludarte en ${tenantSettings.agent.businessName}. Con gusto te oriento con informaci\xF3n y disponibilidad. \xBFQu\xE9 tipo de propiedad o servicio est\xE1s buscando?`;
  }
  return {
    replyText: fallbackReply,
    toolCall: fallbackTool,
    latencyMs: Date.now() - startTime
  };
}
app.get("/api/state", (_req, res) => {
  res.json({
    settings: tenantSettings,
    leads,
    messages
  });
});
app.post("/api/settings/agent", (req, res) => {
  const { agent, apiKey } = req.body;
  if (agent) tenantSettings.agent = agent;
  if (apiKey) process.env.GEMINI_API_KEY = apiKey;
  res.json({ success: true, agent: tenantSettings.agent });
});
app.post("/api/settings/meta", (req, res) => {
  tenantSettings.meta = { ...tenantSettings.meta, ...req.body };
  res.json({ success: true, meta: tenantSettings.meta });
});
app.post("/api/settings/widget", (req, res) => {
  tenantSettings.widget = { ...tenantSettings.widget, ...req.body };
  res.json({ success: true, widget: tenantSettings.widget });
});
app.post("/api/settings/crm", (req, res) => {
  tenantSettings.crm = { ...tenantSettings.crm, ...req.body };
  res.json({ success: true, crm: tenantSettings.crm });
});
app.post("/api/settings/calendar", (req, res) => {
  tenantSettings.calendar = { ...tenantSettings.calendar, ...req.body };
  res.json({ success: true, calendar: tenantSettings.calendar });
});
app.post("/api/agent/test", async (req, res) => {
  const { message } = req.body;
  const dummyLead = {
    id: "sandbox-lead",
    tenantId: "default",
    fullName: "Cliente de Prueba",
    phone: "+525512345678",
    email: "test@sandbox.com",
    channel: "web",
    crmStage: "cualificando",
    qualification: {},
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: message || "Hola",
    lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const result = await executeArmAiAgent(dummyLead, message || "Hola", "web");
  res.json({
    reply: result.replyText,
    toolCall: result.toolCall,
    latencyMs: result.latencyMs
  });
});
app.post("/api/chat", async (req, res) => {
  const { channel = "web", messageText, senderName = "Prospecto", senderPhone = "+525500000000", senderEmail } = req.body;
  if (!messageText) {
    res.status(400).json({ error: "messageText is required" });
    return;
  }
  let lead = leads.find((l) => l.phone === senderPhone);
  if (!lead) {
    lead = {
      id: `lead-${Date.now()}`,
      tenantId: "default",
      fullName: senderName,
      phone: senderPhone,
      email: senderEmail || "prospecto@correo.com",
      channel,
      crmStage: "nuevo",
      qualification: {},
      appointment: null,
      aiPaused: false,
      crmSynced: false,
      lastMessageText: messageText,
      lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    leads.unshift(lead);
    dispatchExternalCrmWebhook("lead_created", lead);
  } else {
    lead.lastMessageText = messageText;
    lead.lastMessageAt = (/* @__PURE__ */ new Date()).toISOString();
  }
  const userMessage = {
    id: `msg-${Date.now()}`,
    leadId: lead.id,
    role: "user",
    text: messageText,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    channel
  };
  messages.push(userMessage);
  if (lead.aiPaused) {
    res.json({
      paused: true,
      userMessage,
      lead,
      notice: "La IA est\xE1 pausada para este prospecto. Un asesor humano debe responder."
    });
    return;
  }
  const aiResult = await executeArmAiAgent(lead, messageText, channel);
  const aiMessage = {
    id: `msg-${Date.now() + 1}`,
    leadId: lead.id,
    role: "assistant",
    text: aiResult.replyText,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    channel,
    toolCall: aiResult.toolCall
  };
  messages.push(aiMessage);
  if (channel === "whatsapp") {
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
app.post("/api/chat/reply", (req, res) => {
  const { leadId, text } = req.body;
  const lead = leads.find((l) => l.id === leadId);
  if (!lead) {
    res.status(404).json({ error: "Lead not found" });
    return;
  }
  const msg = {
    id: `msg-${Date.now()}`,
    leadId,
    role: "advisor",
    text,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    channel: lead.channel
  };
  messages.push(msg);
  lead.lastMessageText = text;
  lead.lastMessageAt = (/* @__PURE__ */ new Date()).toISOString();
  if (lead.channel === "whatsapp") {
    dispatchMetaWhatsAppMessage(lead.phone, text);
  }
  res.json({ success: true, message: msg });
});
app.post("/api/leads/:id/takeover", (req, res) => {
  const lead = leads.find((l) => l.id === req.params.id);
  if (!lead) {
    res.status(404).json({ error: "Lead not found" });
    return;
  }
  lead.aiPaused = !lead.aiPaused;
  if (lead.aiPaused) lead.crmStage = "en_asesor";
  res.json({ success: true, aiPaused: lead.aiPaused, stage: lead.crmStage });
});
app.patch("/api/leads/:id/stage", (req, res) => {
  const lead = leads.find((l) => l.id === req.params.id);
  if (!lead) {
    res.status(404).json({ error: "Lead not found" });
    return;
  }
  const { stage } = req.body;
  lead.crmStage = stage;
  dispatchExternalCrmWebhook("stage_changed", lead, { stage });
  res.json({ success: true, lead });
});
app.post("/api/leads/:id/sync-crm", (req, res) => {
  const lead = leads.find((l) => l.id === req.params.id);
  if (!lead) {
    res.status(404).json({ error: "Lead not found" });
    return;
  }
  dispatchExternalCrmWebhook("manual_sync", lead);
  res.json({ success: true, message: `Dispatched to ${tenantSettings.crm.crmType}` });
});
app.post("/api/leads/ingest", async (req, res) => {
  const { fullName, phone, email, channel = "tiktok", campaignName, customData } = req.body;
  if (!phone) {
    res.status(400).json({ error: "phone is required" });
    return;
  }
  let lead = leads.find((l) => l.phone === phone);
  if (!lead) {
    lead = {
      id: `lead-${Date.now()}`,
      tenantId: "default",
      fullName: fullName || "Prospecto de Campa\xF1a",
      phone,
      email: email || "prospecto@ads.com",
      channel,
      crmStage: "nuevo",
      qualification: customData || {},
      appointment: null,
      aiPaused: false,
      crmSynced: false,
      lastMessageText: `Ingreso desde anuncio: ${campaignName || "Campa\xF1a Digital"}`,
      lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    leads.unshift(lead);
    dispatchExternalCrmWebhook("ad_lead_ingested", lead, { campaignName });
  }
  const welcomeText = `\xA1Hola ${lead.fullName}! Recibimos tu inter\xE9s a trav\xE9s de nuestro anuncio en ${channel.toUpperCase()}. \xBFEn qu\xE9 horario te vendr\xEDa bien que coordinemos una breve llamada de 15 minutos?`;
  dispatchMetaWhatsAppMessage(lead.phone, welcomeText);
  res.json({ success: true, lead });
});
app.get("/api/webhook/meta-ads", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  const expected = tenantSettings.ads?.metaAdsVerifyToken || "chatnova_meta_ads_2026";
  if (mode === "subscribe" && token === expected) {
    console.log("[Meta Ads Webhook] Handshake verified successfully!");
    res.status(200).send(challenge);
  } else {
    res.status(403).send("Meta Ads Token mismatch");
  }
});
app.post("/api/webhook/meta-ads", async (req, res) => {
  res.status(200).send("EVENT_RECEIVED");
  const body = req.body;
  console.log("[Meta Ads Webhook] Received lead ad event:", JSON.stringify(body));
  const leadgenId = body.entry?.[0]?.changes?.[0]?.value?.leadgen_id || `leadgen_${Date.now()}`;
  const formId = body.entry?.[0]?.changes?.[0]?.value?.form_id || "meta_form";
  const newLead = {
    id: `lead-${Date.now()}`,
    tenantId: "default",
    fullName: body.fullName || "Prospecto Meta Lead Ad",
    phone: body.phone || "+52 81 2233 4455",
    email: body.email || "leadad@meta.com",
    channel: "meta_ads",
    crmStage: "nuevo",
    qualification: {
      budget: body.budget || "$200,000+ USD",
      interestService: body.interestService || "Preventa Departamentos",
      urgency: "30 d\xEDas",
      notes: `Lead Gen ID: ${leadgenId} | Form ID: ${formId}`
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: `[Meta Lead Ad] Nuevo prospecto registrado desde anuncio de Facebook/Instagram.`,
    lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  leads.unshift(newLead);
  dispatchExternalCrmWebhook("meta_lead_ad_received", newLead, { leadgenId, formId });
  const greeting = `\xA1Hola ${newLead.fullName}! Gracias por completar nuestro formulario en Facebook/Instagram sobre ${tenantSettings.agent.businessName}. \xBFTe gustar\xEDa que te compartamos el cat\xE1logo de preventas y agendemos una llamada de 20 minutos?`;
  dispatchMetaWhatsAppMessage(newLead.phone, greeting);
});
app.post("/api/webhook/google-ads", async (req, res) => {
  const { google_key, user_column_data, lead_id, campaign_id } = req.body;
  const expectedKey = tenantSettings.ads?.googleAdsKey || "chatnova_google_key_2026";
  if (google_key && google_key !== expectedKey) {
    res.status(401).json({ error: "Invalid Google Ads webhook key" });
    return;
  }
  let name = "Prospecto Google Ads";
  let phone = "+52 55 6677 8899";
  let email = "lead@googleads.com";
  if (Array.isArray(user_column_data)) {
    user_column_data.forEach((col) => {
      const colId = (col.column_id || "").toUpperCase();
      if (colId.includes("NAME")) name = col.string_value || name;
      if (colId.includes("PHONE")) phone = col.string_value || phone;
      if (colId.includes("EMAIL")) email = col.string_value || email;
    });
  }
  const newLead = {
    id: `lead-${Date.now()}`,
    tenantId: "default",
    fullName: req.body.fullName || name,
    phone: req.body.phone || phone,
    email: req.body.email || email,
    channel: "google_ads",
    crmStage: "nuevo",
    qualification: {
      budget: req.body.budget || "En consulta",
      interestService: req.body.interestService || "B\xFAsqueda Google Ads",
      notes: `Google Lead ID: ${lead_id || "N/A"} | Campaign: ${campaign_id || "Google Search Campaign"}`
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: `[Google Ads Extension] Prospecto captado desde formulario de extensi\xF3n en Google Search.`,
    lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  leads.unshift(newLead);
  dispatchExternalCrmWebhook("google_lead_ad_received", newLead, { lead_id, campaign_id });
  const greeting = `\xA1Hola ${newLead.fullName}! Vimos que solicitaste informes a trav\xE9s de nuestra b\xFAsqueda en Google. Con gusto te apoyamos en ${tenantSettings.agent.businessName}. \xBFQu\xE9 tipo de propiedad o servicio buscas?`;
  dispatchMetaWhatsAppMessage(newLead.phone, greeting);
  res.status(200).json({ success: true, lead: newLead });
});
app.post("/api/webhook/tiktok-ads", async (req, res) => {
  const secret = req.headers["x-tiktok-secret"] || req.body?.secret;
  const expectedSecret = tenantSettings.ads?.tiktokSecret || "tiktok_arm_sec_2026";
  const newLead = {
    id: `lead-${Date.now()}`,
    tenantId: "default",
    fullName: req.body.fullName || req.body.name || "Prospecto TikTok Ads",
    phone: req.body.phone || "+52 55 1122 3344",
    email: req.body.email || "lead@tiktok.com",
    channel: "tiktok",
    crmStage: "nuevo",
    qualification: {
      urgency: "Inmediata",
      notes: "Lead captado v\xEDa TikTok Instant Form"
    },
    appointment: null,
    aiPaused: false,
    crmSynced: false,
    lastMessageText: `[TikTok Ads] Prospecto captado desde anuncio en TikTok.`,
    lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  leads.unshift(newLead);
  dispatchExternalCrmWebhook("tiktok_lead_received", newLead);
  const greeting = `\xA1Hola ${newLead.fullName}! Vimos tu consulta en nuestro video de TikTok. \xBFTe gustar\xEDa conocer la disponibilidad de preventas y agendar una llamada con nuestro asesor?`;
  dispatchMetaWhatsAppMessage(newLead.phone, greeting);
  res.status(200).json({ success: true, lead: newLead });
});
app.get("/api/webhook/meta", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  const expectedToken = tenantSettings.meta.verifyToken || "chatnova_arm_token_2026";
  if (mode === "subscribe" && token === expectedToken) {
    console.log("[Meta Webhook] Handshake verified successfully!");
    res.status(200).send(challenge);
  } else {
    res.status(403).send("Verification token mismatch");
  }
});
app.post("/api/webhook/meta", async (req, res) => {
  res.status(200).send("EVENT_RECEIVED");
  const body = req.body;
  if (!body || body.object !== "whatsapp_business_account") return;
  try {
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];
    if (message && message.type === "text") {
      const fromPhone = message.from;
      const contactName = value?.contacts?.[0]?.profile?.name || "Usuario WhatsApp";
      const text = message.text?.body || "";
      console.log(`[Meta Webhook] Incoming WhatsApp from ${fromPhone} (${contactName}): "${text}"`);
      let lead = leads.find((l) => l.phone.replace(/[^0-9]/g, "") === fromPhone);
      if (!lead) {
        lead = {
          id: `lead-${Date.now()}`,
          tenantId: "default",
          fullName: contactName,
          phone: `+${fromPhone}`,
          email: "whatsapp@prospecto.com",
          channel: "whatsapp",
          crmStage: "nuevo",
          qualification: {},
          appointment: null,
          aiPaused: false,
          crmSynced: false,
          lastMessageText: text,
          lastMessageAt: (/* @__PURE__ */ new Date()).toISOString(),
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        leads.unshift(lead);
      } else {
        lead.lastMessageText = text;
        lead.lastMessageAt = (/* @__PURE__ */ new Date()).toISOString();
      }
      messages.push({
        id: `msg-${Date.now()}`,
        leadId: lead.id,
        role: "user",
        text,
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        channel: "whatsapp"
      });
      if (!lead.aiPaused) {
        const aiResult = await executeArmAiAgent(lead, text, "whatsapp");
        messages.push({
          id: `msg-${Date.now() + 1}`,
          leadId: lead.id,
          role: "assistant",
          text: aiResult.replyText,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          channel: "whatsapp",
          toolCall: aiResult.toolCall
        });
        dispatchMetaWhatsAppMessage(lead.phone, aiResult.replyText);
      }
    }
  } catch (err) {
    console.error("[Meta Webhook] Error processing event:", err.message);
  }
});
app.post("/api/integrations/test-webhook", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    res.status(400).json({ success: false, message: "URL is required" });
    return;
  }
  const pingPayload = {
    event: "test_ping",
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    source: "ChatNova ARM Platform",
    sampleLead: {
      fullName: "Carlos Mendoza (Lead de Prueba)",
      phone: "+52 55 1234 5678",
      email: "carlos.test@empresa.com",
      stage: "Cita Agendada",
      budget: "$200,000 USD"
    }
  };
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pingPayload)
    });
    res.json({
      success: response.ok,
      status: response.status,
      message: `El servidor del CRM respondi\xF3 con c\xF3digo ${response.status} ${response.statusText}`
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      status: 500,
      message: `Error al conectar con la URL: ${err.message}`
    });
  }
});
app.get("/widget.js", (req, res) => {
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  const originUrl = `${req.protocol}://${req.get("host")}`;
  const w = tenantSettings.widget;
  const isWhatsApp = w.mode === "whatsapp_button";
  const cleanPhone = (w.whatsappNumber || "").replace(/[^0-9]/g, "");
  const encodedMsg = encodeURIComponent(w.prefilledMessage || "Hola, deseo agendar una llamada.");
  const scriptContent = `
(function() {
  if (document.getElementById('chatnova-arm-widget')) return;

  var container = document.createElement('div');
  container.id = 'chatnova-arm-widget';
  container.style.position = 'fixed';
  container.style.bottom = '24px';
  container.style.${w.position === "left" ? "left" : "right"} = '24px';
  container.style.zIndex = '999999';
  container.style.fontFamily = 'system-ui, -apple-system, sans-serif';

  ${isWhatsApp ? `
  // Modo A: Bot\xF3n Flotante a WhatsApp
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

  link.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.101.005.245-.038.375.275.144.346.491 1.198.534 1.285.043.087.072.188.014.303-.058.116-.087.188-.173.289l-.26.303c-.087.101-.178.211-.077.385.101.173.449.742.964 1.201.662.591 1.221.774 1.394.861.173.087.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z"/></svg> <span>${w.buttonText || "Contactar por WhatsApp"}</span>';
  container.appendChild(link);
  ` : `
  // Modo B: Ventana de Chat Web Interactivo
  var launcher = document.createElement('button');
  launcher.style.backgroundColor = '${w.primaryColor || "#F59E0B"}';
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
  launcher.innerHTML = '\u{1F4AC} <span>${w.buttonText || "\xBFDeseas agendar con un asesor?"}</span>';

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

  drawer.innerHTML = '<div style="background:#0F172A;color:#FFF;padding:12px 16px;display:flex;justify-content:between;align-items:center;"><strong style="font-size:13px;">${tenantSettings.agent.businessName}</strong></div><div id="arm-chat-body" style="flex:1;padding:12px;overflow-y:auto;font-size:12px;background:#F8FAFC;"><div style="background:#E2E8F0;padding:8px 12px;border-radius:12px;max-width:85%;margin-bottom:8px;">${w.greetingText || "\xA1Hola! \xBFC\xF3mo podemos ayudarte?"}</div></div><div style="padding:8px;border-top:1px solid #E2E8F0;display:flex;gap:6px;"><input id="arm-msg-in" placeholder="Escribe tu mensaje..." style="flex:1;padding:8px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;"/><button id="arm-msg-send" style="background:#F59E0B;border:none;padding:8px 12px;border-radius:8px;font-weight:bold;cursor:pointer;">Enviar</button></div>';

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
app.get("*", (_req, res) => {
  res.sendFile(path.join(DIST_DIR, "index.html"));
});
app.listen(PORT, () => {
  console.log(`\u{1F680} ChatNova ARM Platform running on port ${PORT}`);
  console.log(`\u2022 Webhook Meta: http://localhost:${PORT}/api/webhook/meta`);
  console.log(`\u2022 Script Widget: http://localhost:${PORT}/widget.js`);
});
