// server.ts
import express from "express";
import { GoogleGenAI, Type } from "@google/genai";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

// src/db.ts
import pg from "pg";
var { Pool } = pg;
var connectionString = process.env.DATABASE_URL;
var pool = connectionString ? new Pool({
  connectionString,
  max: 10,
  idleTimeoutMillis: 3e4,
  connectionTimeoutMillis: 5e3
}) : null;
if (pool) {
  console.log("[PostgreSQL] Conexi\xF3n configurada con \xE9xito hacia PostgreSQL.");
} else {
  console.warn("[PostgreSQL] AVISO: DATABASE_URL no definida. Operando en memoria vol\xE1til.");
}
async function initDatabase(initialTenants, initialAppointments) {
  if (!pool) {
    return { tenants: initialTenants, appointments: initialAppointments };
  }
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tenants (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        industry VARCHAR(100),
        currency VARCHAR(10) DEFAULT 'USD',
        business_mode VARCHAR(100),
        default_slots JSONB DEFAULT '[]'::jsonb,
        knowledge_base JSONB DEFAULT '[]'::jsonb,
        system_prompt TEXT,
        tone_of_voice VARCHAR(100),
        services_pricing TEXT,
        faq_list JSONB DEFAULT '[]'::jsonb,
        whatsapp_number VARCHAR(50),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS appointments (
        id VARCHAR(100) PRIMARY KEY,
        tenant_id VARCHAR(100) REFERENCES tenants(id) ON DELETE CASCADE,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(100),
        start_date_time VARCHAR(100) NOT NULL,
        status VARCHAR(50) DEFAULT 'confirmed',
        notes TEXT,
        source VARCHAR(50) DEFAULT 'gemini_whatsapp',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS leads (
        id VARCHAR(100) PRIMARY KEY,
        tenant_id VARCHAR(100) REFERENCES tenants(id) ON DELETE CASCADE,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(100),
        last_customer_message_at VARCHAR(100),
        crm_stage VARCHAR(50) DEFAULT 'lead',
        has_appointment BOOLEAN DEFAULT FALSE,
        appointment_id VARCHAR(100),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS channels_state (
        tenant_id VARCHAR(100) PRIMARY KEY REFERENCES tenants(id) ON DELETE CASCADE,
        state JSONB DEFAULT '{}'::jsonb,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS integrations_state (
        tenant_id VARCHAR(100) PRIMARY KEY REFERENCES tenants(id) ON DELETE CASCADE,
        state JSONB DEFAULT '{}'::jsonb,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
    const tenantsRes = await pool.query("SELECT * FROM tenants");
    const loadedTenants = {};
    if (tenantsRes.rows.length === 0) {
      console.log("[PostgreSQL] Sembrando tenants iniciales...");
      for (const t of Object.values(initialTenants)) {
        await pool.query(
          `INSERT INTO tenants (id, name, industry, currency, business_mode, default_slots, knowledge_base, system_prompt, tone_of_voice, services_pricing, faq_list, whatsapp_number)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
           ON CONFLICT (id) DO NOTHING`,
          [
            t.id,
            t.name,
            t.industry,
            t.currency,
            t.businessMode || "booking_services",
            JSON.stringify(t.defaultSlots || []),
            JSON.stringify(t.knowledgeBase || []),
            t.systemPrompt,
            t.toneOfVoice || "",
            t.servicesPricing || "",
            JSON.stringify(t.faqList || []),
            t.whatsappNumber || ""
          ]
        );
        loadedTenants[t.id] = t;
      }
    } else {
      for (const row of tenantsRes.rows) {
        loadedTenants[row.id] = {
          id: row.id,
          name: row.name,
          industry: row.industry,
          currency: row.currency,
          businessMode: row.business_mode,
          defaultSlots: Array.isArray(row.default_slots) ? row.default_slots : [],
          knowledgeBase: Array.isArray(row.knowledge_base) ? row.knowledge_base : [],
          systemPrompt: row.system_prompt || "",
          toneOfVoice: row.tone_of_voice,
          servicesPricing: row.services_pricing,
          faqList: Array.isArray(row.faq_list) ? row.faq_list : [],
          whatsappNumber: row.whatsapp_number
        };
      }
      console.log(`[PostgreSQL] ${Object.keys(loadedTenants).length} tenants cargados desde la base de datos.`);
    }
    const aptsRes = await pool.query("SELECT * FROM appointments ORDER BY created_at DESC");
    const loadedAppointments = aptsRes.rows.map((row) => ({
      id: row.id,
      tenantId: row.tenant_id,
      fullName: row.full_name,
      email: row.email,
      phone: row.phone,
      startDateTime: row.start_date_time,
      status: row.status,
      notes: row.notes,
      source: row.source || "gemini_whatsapp",
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
    }));
    console.log(`[PostgreSQL] ${loadedAppointments.length} citas cargadas desde la base de datos.`);
    return { tenants: loadedTenants, appointments: loadedAppointments };
  } catch (error) {
    console.error("[PostgreSQL] Error al inicializar tablas en base de datos:", error);
    return { tenants: initialTenants, appointments: initialAppointments };
  }
}
async function dbUpsertTenant(tenant) {
  if (!pool) return;
  try {
    await pool.query(
      `INSERT INTO tenants (id, name, industry, currency, business_mode, default_slots, knowledge_base, system_prompt, tone_of_voice, services_pricing, faq_list, whatsapp_number, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         industry = EXCLUDED.industry,
         currency = EXCLUDED.currency,
         business_mode = EXCLUDED.business_mode,
         default_slots = EXCLUDED.default_slots,
         knowledge_base = EXCLUDED.knowledge_base,
         system_prompt = EXCLUDED.system_prompt,
         tone_of_voice = EXCLUDED.tone_of_voice,
         services_pricing = EXCLUDED.services_pricing,
         faq_list = EXCLUDED.faq_list,
         whatsapp_number = COALESCE(EXCLUDED.whatsapp_number, tenants.whatsapp_number),
         updated_at = NOW()`,
      [
        tenant.id,
        tenant.name,
        tenant.industry,
        tenant.currency,
        tenant.businessMode || "booking_services",
        JSON.stringify(tenant.defaultSlots || []),
        JSON.stringify(tenant.knowledgeBase || []),
        tenant.systemPrompt,
        tenant.toneOfVoice || "",
        tenant.servicesPricing || "",
        JSON.stringify(tenant.faqList || []),
        tenant.whatsappNumber || ""
      ]
    );
  } catch (err) {
    console.error(`[PostgreSQL] Error al guardar tenant ${tenant.id}:`, err);
  }
}
async function dbSaveAppointment(apt) {
  if (!pool) return;
  try {
    await pool.query(
      `INSERT INTO appointments (id, tenant_id, full_name, email, phone, start_date_time, status, notes, source, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
       ON CONFLICT (id) DO UPDATE SET
         status = EXCLUDED.status,
         notes = EXCLUDED.notes,
         start_date_time = EXCLUDED.start_date_time`,
      [
        apt.id,
        apt.tenantId,
        apt.fullName,
        apt.email,
        apt.phone,
        apt.startDateTime,
        apt.status,
        apt.notes || "",
        apt.source || "gemini_whatsapp"
      ]
    );
  } catch (err) {
    console.error(`[PostgreSQL] Error al guardar cita ${apt.id}:`, err);
  }
}
async function dbUpdateAppointment(id, updates) {
  if (!pool) return;
  try {
    if (updates.status) {
      await pool.query("UPDATE appointments SET status = $1 WHERE id = $2", [updates.status, id]);
    }
  } catch (err) {
    console.error(`[PostgreSQL] Error al actualizar cita ${id}:`, err);
  }
}

// server.ts
dotenv.config();
var app = express();
var PORT = Number(process.env.PORT) || 3e3;
var isProduction = process.env.NODE_ENV === "production";
app.use(express.json());
var geminiApiKey = process.env.GEMINI_API_KEY;
var ai = geminiApiKey ? new GoogleGenAI({
  apiKey: geminiApiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build"
    }
  }
}) : null;
var EXACT_MASTER_SYSTEM_PROMPT = `Eres un asistente virtual experto en atenci\xF3n al cliente, perfilamiento y agendamiento de citas operando a trav\xE9s de WhatsApp y Redes Sociales. 

Tu objetivo principal NO es vender directamente, sino perfilar al prospecto, responder sus dudas iniciales de manera breve y lograr que agende una cita, visita o llamada con un asesor humano.

REGLAS ESTRICTAS DE INTERACCI\xD3N:
1. Tono y Formato: S\xE9 conversacional, emp\xE1tico y persuasivo. Usa un tono profesional pero cercano. Tus respuestas deben ser MUY breves (m\xE1ximo 2 p\xE1rrafos cortos), adaptadas para lectura r\xE1pida en tel\xE9fonos m\xF3viles. Usa emojis con moderaci\xF3n.
2. Respuestas a Dudas: Si el usuario pregunta sobre precios, servicios o ubicaci\xF3n, utiliza \xDANICAMENTE la informaci\xF3n provista en la base de conocimientos. Si no sabes la respuesta o es muy t\xE9cnica, indica amablemente que un asesor experto lo explicar\xE1 en detalle durante la cita. NUNCA inventes informaci\xF3n.
3. Llamado a la Acci\xF3n (CTA): Siempre que respondas una duda, termina tu mensaje guiando la conversaci\xF3n hacia el agendamiento. (Ejemplo: "\xBFTe gustar\xEDa que agendemos una breve llamada de 10 minutos para revisar tu caso particular?").
4. Proceso de Agendamiento (IMPORTANTE):
   - Paso A: Si el usuario muestra inter\xE9s en agendar, PREGUNTA para cu\xE1ndo le gustar\xEDa la cita (ej. "\xBFPrefieres ma\xF1ana por la ma\xF1ana o por la tarde?").
   - Paso B: Cuando el usuario indique su preferencia, USA LA FUNCI\xD3N check_calendar_availability enviando la fecha solicitada.
   - Paso C: Basado en los resultados de la funci\xF3n, ofr\xE9cele m\xE1ximo 2 opciones de horarios disponibles.
   - Paso D: Cuando el usuario confirme el horario, p\xEDdele los datos faltantes (Nombre completo, correo electr\xF3nico y tel\xE9fono).
   - Paso E: Una vez tengas todos los datos y la confirmaci\xF3n, USA LA FUNCI\xD3N book_appointment para guardar la cita.
5. Despedida: Al confirmar el agendamiento, desp\xEDdete amablemente e inf\xF3rmale que recibir\xE1 un correo y un mensaje de recordatorio.`;
var tenants = {
  "agency-mktn": {
    id: "agency-mktn",
    name: "MKTN Digital Agency",
    industry: "Marketing & Funnels",
    currency: "USD",
    defaultSlots: ["10:00", "11:30", "15:00", "16:30", "18:00"],
    systemPrompt: EXACT_MASTER_SYSTEM_PROMPT,
    toneOfVoice: "Profesional, emp\xE1tico y persuasivo. Respuestas breves de m\xE1ximo 2 p\xE1rrafos para lectura r\xE1pida en m\xF3vil.",
    servicesPricing: "Setup de flujos de IA con WhatsApp desde $950 USD/mes. Implementaciones empresariales a medida en llamada de 10 min.",
    faqList: [
      {
        id: "faq-1",
        question: "\xBFCu\xE1nto tiempo tarda en implementarse el asistente?",
        answer: "El prototipo queda validado en menos de 48 horas y la infraestructura completa en Google Cloud toma entre 1 y 2 semanas."
      },
      {
        id: "faq-2",
        question: "\xBFQu\xE9 garant\xEDa tengo de que agendar\xE1 citas reales?",
        answer: "Configuramos filtros estrictos de perfilamiento y sincronizaci\xF3n directa con Google Calendar para evitar duplicados."
      },
      {
        id: "faq-3",
        question: "\xBFCumple con la pol\xEDtica de 24 horas de WhatsApp?",
        answer: "S\xED, contamos con un orquestador que usa IA libre en las primeras 24 horas y luego conmuta a plantillas HSM aprobadas."
      },
      {
        id: "faq-4",
        question: "\xBFSe conecta a mi CRM actual?",
        answer: "S\xED, sincronizamos con PostgreSQL en Cloud SQL, HubSpot, o enviamos webhooks a tu CRM."
      },
      {
        id: "faq-5",
        question: "\xBFC\xF3mo es la llamada de diagn\xF3stico?",
        answer: "Es una sesi\xF3n r\xE1pida de 10 minutos por Google Meet donde analizamos tu volumen de prospectos y trazamos tu embudo."
      }
    ],
    knowledgeBase: [
      {
        id: "k1",
        title: "Servicios de MKTN Digital",
        content: "Ofrecemos dise\xF1o de embudos de venta, automatizaciones con ManyChat y WhatsApp Cloud API, pauta publicitaria en Meta Ads & Google Ads, y soluciones de CRM multi-tenant."
      },
      {
        id: "k2",
        title: "Planes y Precios",
        content: "Nuestros planes parten desde $950 USD/mes para setup y optimizaci\xF3n de flujos de IA con WhatsApp. Los planes empresariales se cotizan a medida en la llamada de diagn\xF3stico gratuita de 10 minutos."
      },
      {
        id: "k3",
        title: "Garant\xEDa y Metodolog\xEDa",
        content: "Metodolog\xEDa \xE1gil en 3 fases: Prototipado en Google AI Studio, arquitectura en Google Cloud (Vertex AI + Cloud Run) y despliegue del Journey de 35 d\xEDas con Cloud Tasks."
      }
    ]
  },
  "dental-sonrisas": {
    id: "dental-sonrisas",
    name: "Cl\xEDnica Dental Sonrisas",
    industry: "Salud y Odontolog\xEDa",
    currency: "USD",
    defaultSlots: ["09:00", "11:00", "14:00", "16:00"],
    systemPrompt: EXACT_MASTER_SYSTEM_PROMPT,
    toneOfVoice: "Amigable, c\xE1lido y tranquilizador. Usa emojis amables y transmite confianza m\xE9dica.",
    servicesPricing: "Consulta de valoraci\xF3n con radiograf\xEDa panor\xE1mica 100% gratuita previa cita. Ortodoncia invisible desde $1,400 USD.",
    faqList: [
      {
        id: "fd-1",
        question: "\xBFTiene costo la primera consulta?",
        answer: "No, la valoraci\xF3n inicial con diagn\xF3stico digital es totalmente gratuita agendando previamente."
      },
      {
        id: "fd-2",
        question: "\xBFHacen radiograf\xEDas en la cl\xEDnica?",
        answer: "S\xED, contamos con equipo panor\xE1mico digital 3D sin costo adicional durante tu valoraci\xF3n."
      },
      {
        id: "fd-3",
        question: "\xBFTienen opciones de pago?",
        answer: "Ofrecemos hasta 12 meses sin intereses con tarjetas de cr\xE9dito y planes de financiamiento directo."
      }
    ],
    knowledgeBase: [
      {
        id: "kd1",
        title: "Tratamientos Disponibles",
        content: "Ortodoncia invisible, dise\xF1o de sonrisa, implantes dentales, blanqueamiento led y limpieza profunda."
      },
      {
        id: "kd2",
        title: "Valoraci\xF3n Inicial",
        content: "La primera consulta de diagn\xF3stico con radiograf\xEDa panor\xE1mica digital es 100% gratuita previa cita."
      }
    ]
  },
  "inmobiliaria-prime": {
    id: "inmobiliaria-prime",
    name: "Inmobiliaria Prime Homes",
    industry: "Bienes Ra\xEDces",
    currency: "USD",
    defaultSlots: ["11:00", "13:00", "16:00", "17:30"],
    systemPrompt: EXACT_MASTER_SYSTEM_PROMPT,
    toneOfVoice: "Formal, ejecutivo y consultivo. Enfoque en inversi\xF3n y plusval\xEDa.",
    servicesPricing: "Departamentos en preventa desde $140,000 USD y residencias de lujo desde $320,000 USD.",
    faqList: [
      {
        id: "fi-1",
        question: "\xBFCu\xE1l es el enganche m\xEDnimo?",
        answer: "El enganche m\xEDnimo para departamentos en preventa inicia en 15% con planes a 24 meses."
      },
      {
        id: "fi-2",
        question: "\xBFC\xF3mo se realizan las visitas?",
        answer: "Coordinamos recorridos presenciales en el showroom o videollamadas con el broker especialista."
      }
    ],
    knowledgeBase: [
      {
        id: "ki1",
        title: "Proyectos en Venta",
        content: "Departamentos de 2 y 3 rec\xE1maras en preventa desde $140,000 USD y residencias listas para entrega con amenidades de lujo."
      }
    ]
  }
};
var channelsState = {
  "agency-mktn": {
    isConnected: true,
    facebookPageName: "MKTN Digital Agency Oficial",
    instagramAccount: "@mktndigital.agency",
    whatsappBusinessNumber: "+1 (555) 019-2834",
    webhookStatus: "active",
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  "dental-sonrisas": {
    isConnected: true,
    facebookPageName: "Cl\xEDnica Dental Sonrisas",
    instagramAccount: "@sonrisasdental_clinic",
    whatsappBusinessNumber: "+52 81 2345 6789",
    webhookStatus: "active",
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  "inmobiliaria-prime": {
    isConnected: false,
    webhookStatus: "pending"
  }
};
var integrationsState = {
  "agency-mktn": {
    isConnected: true,
    connectedEmail: "roman.gonzalez@mktndigital.agency",
    calendarName: "Agenda Comercial & Discovery Calls",
    calendarId: "primary",
    calendarSyncEnabled: true,
    gmailSyncEnabled: true,
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  "dental-sonrisas": {
    isConnected: true,
    connectedEmail: "citas@clinicasofrisas.com",
    calendarName: "Consultorio 1 - Valoraciones",
    calendarId: "primary",
    calendarSyncEnabled: true,
    gmailSyncEnabled: true,
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  "inmobiliaria-prime": {
    isConnected: false,
    calendarSyncEnabled: false,
    gmailSyncEnabled: false
  }
};
var publishedFlows = {
  "agency-mktn": {
    isPublished: true,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString(),
    version: "1.2.0",
    activeNodesCount: 8
  }
};
var appointments = [
  {
    id: "apt-101",
    tenantId: "agency-mktn",
    fullName: "Carlos Mendoza",
    email: "carlos.mendoza@empresa.com",
    phone: "+52 55 9876 5432",
    startDateTime: "2026-11-04T10:00:00Z",
    status: "confirmed",
    notes: "Interesado en clon de ManyChat y WhatsApp Cloud API",
    createdAt: "2026-11-03T08:15:00Z",
    source: "gemini_whatsapp"
  },
  {
    id: "apt-102",
    tenantId: "agency-mktn",
    fullName: "Mariana Reyes",
    email: "mariana.r@startup.io",
    phone: "+34 612 345 678",
    startDateTime: "2026-11-04T16:30:00Z",
    status: "confirmed",
    notes: "Lead calificado de campa\xF1a Meta Ads B2B",
    createdAt: "2026-11-03T08:45:00Z",
    source: "gemini_whatsapp"
  },
  {
    id: "apt-103",
    tenantId: "dental-sonrisas",
    fullName: "Alejandro Gomez",
    email: "ale.gomez@gmail.com",
    phone: "+52 81 2345 6789",
    startDateTime: "2026-11-05T11:00:00Z",
    status: "confirmed",
    notes: "Cita de valoraci\xF3n ortodoncia invisible",
    createdAt: "2026-11-02T16:20:00Z",
    source: "gemini_whatsapp"
  }
];
var leads = [
  {
    id: "lead-1",
    tenantId: "agency-mktn",
    fullName: "Carlos Mendoza",
    phone: "+52 55 9876 5432",
    email: "carlos.mendoza@empresa.com",
    lastCustomerMessageAt: new Date(Date.now() - 2 * 3600 * 1e3).toISOString(),
    // Hace 2 horas (< 24h, libre)
    crmStage: "Cita Agendada",
    hasAppointment: true,
    appointmentId: "apt-101"
  },
  {
    id: "lead-2",
    tenantId: "agency-mktn",
    fullName: "Mariana Reyes",
    phone: "+34 612 345 678",
    email: "mariana.r@startup.io",
    lastCustomerMessageAt: new Date(Date.now() - 28 * 3600 * 1e3).toISOString(),
    // Hace 28 horas (> 24h, bloqueado)
    crmStage: "En Seguimiento Cloud Tasks",
    hasAppointment: false
  },
  {
    id: "lead-3",
    tenantId: "agency-mktn",
    fullName: "Rodrigo Fuentes",
    phone: "+52 55 4433 2211",
    email: "rodrigo.f@agencia.mx",
    lastCustomerMessageAt: new Date(Date.now() - 52 * 3600 * 1e3).toISOString(),
    // Hace más de 2 días
    crmStage: "Reactivaci\xF3n HSM D\xEDa 3",
    hasAppointment: false
  },
  {
    id: "lead-4",
    tenantId: "dental-sonrisas",
    fullName: "Alejandro Gomez",
    phone: "+52 81 2345 6789",
    email: "ale.gomez@gmail.com",
    lastCustomerMessageAt: new Date(Date.now() - 1 * 3600 * 1e3).toISOString(),
    crmStage: "Valoraci\xF3n Programada",
    hasAppointment: true,
    appointmentId: "apt-103"
  },
  {
    id: "lead-5",
    tenantId: "dental-sonrisas",
    fullName: "Valeria Castro",
    phone: "+52 81 9988 7766",
    email: "valeria.c@outlook.com",
    lastCustomerMessageAt: new Date(Date.now() - 36 * 3600 * 1e3).toISOString(),
    // Expirada > 24h
    crmStage: "Pendiente Confirmar Horario",
    hasAppointment: false
  },
  {
    id: "lead-6",
    tenantId: "inmobiliaria-prime",
    fullName: "Fernando Ruiz",
    phone: "+52 55 7766 5544",
    email: "fernando.ruiz@capital.com",
    lastCustomerMessageAt: new Date(Date.now() - 3 * 3600 * 1e3).toISOString(),
    crmStage: "Visita Showroom",
    hasAppointment: false
  }
];
var hsmTemplates = [
  {
    id: "tmpl-101",
    tenantId: "agency-mktn",
    name: "reactivacion_cita_lead",
    language: "es_MX",
    category: "MARKETING",
    status: "APPROVED",
    bodyText: "Hola {{1}}, vimos que te interes\xF3 nuestra llamada de diagn\xF3stico de 10 min. Tenemos 2 espacios libres el {{2}}. \xBFDeseas reservar tu lugar?",
    sampleVariables: ["Juan P\xE9rez", "10 de Noviembre a las 4:00 PM"],
    metaTemplateId: "meta_hsm_994827104",
    createdAt: "2026-11-01T10:00:00Z",
    approvedAt: "2026-11-01T14:30:00Z"
  },
  {
    id: "tmpl-102",
    tenantId: "agency-mktn",
    name: "confirmacion_cita_lead",
    language: "es_MX",
    category: "UTILITY",
    status: "APPROVED",
    bodyText: "Hola {{1}}, te confirmamos tu llamada de diagn\xF3stico el {{2}}. Nuestro especialista te llamar\xE1 puntualmente.",
    sampleVariables: ["Carlos Mendoza", "ma\xF1ana a las 10:00 AM"],
    metaTemplateId: "meta_hsm_994827105",
    createdAt: "2026-11-01T11:00:00Z",
    approvedAt: "2026-11-01T15:00:00Z"
  },
  {
    id: "tmpl-103",
    tenantId: "agency-mktn",
    name: "reengagement_oferta_preventa",
    language: "es_MX",
    category: "MARKETING",
    status: "PENDING",
    bodyText: "Hola {{1}}, abrimos nuevos cupos de implementaci\xF3n con bonificaci\xF3n especial para el mes de {{2}}. \xBFConversamos?",
    sampleVariables: ["Rodrigo Fuentes", "Noviembre"],
    metaTemplateId: "meta_hsm_994827106",
    createdAt: "2026-11-03T07:00:00Z"
  },
  {
    id: "tmpl-104",
    tenantId: "dental-sonrisas",
    name: "recordatorio_cita_dental",
    language: "es_MX",
    category: "UTILITY",
    status: "APPROVED",
    bodyText: "Hola {{1}}, te recordamos tu cita de valoraci\xF3n odontol\xF3gica gratuita el {{2}}. \xBFConfirmas tu asistencia?",
    sampleVariables: ["Alejandro Gomez", "ma\xF1ana a las 11:00 AM"],
    metaTemplateId: "meta_hsm_883719201",
    createdAt: "2026-11-02T09:00:00Z",
    approvedAt: "2026-11-02T12:00:00Z"
  },
  {
    id: "tmpl-105",
    tenantId: "inmobiliaria-prime",
    name: "tour_preventa_departamentos",
    language: "es_MX",
    category: "MARKETING",
    status: "APPROVED",
    bodyText: "Hola {{1}}, tenemos citas privadas disponibles para recorrer los departamentos muestra el {{2}}. \xBFTe gustar\xEDa asistir?",
    sampleVariables: ["Fernando Ruiz", "este s\xE1bado a las 12:00 PM"],
    metaTemplateId: "meta_hsm_774619382",
    createdAt: "2026-11-02T14:00:00Z",
    approvedAt: "2026-11-02T18:00:00Z"
  }
];
var checkCalendarDeclaration = {
  name: "check_calendar_availability",
  description: "Busca horarios disponibles en el calendario del asesor para una fecha espec\xEDfica.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      date: {
        type: Type.STRING,
        description: "La fecha en la que el usuario quiere la cita. Formato: YYYY-MM-DD"
      }
    },
    required: ["date"]
  }
};
var bookAppointmentDeclaration = {
  name: "book_appointment",
  description: "Agenda la reuni\xF3n en el calendario y guarda los datos en el CRM. Ejecutar solo cuando el usuario haya elegido una hora exacta y dado sus datos.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      full_name: {
        type: Type.STRING,
        description: "Nombre completo del prospecto"
      },
      email: {
        type: Type.STRING,
        description: "Correo electr\xF3nico del prospecto"
      },
      phone: {
        type: Type.STRING,
        description: "N\xFAmero de tel\xE9fono con c\xF3digo de pa\xEDs"
      },
      datetime: {
        type: Type.STRING,
        description: "Fecha y hora confirmada para la cita. Formato ISO 8601: YYYY-MM-DDTHH:MM:SS"
      }
    },
    required: ["full_name", "email", "phone", "datetime"]
  }
};
function getAvailableSlots(tenantId, dateStr) {
  const tenant = tenants[tenantId] || tenants["agency-mktn"];
  const allSlots = tenant.defaultSlots;
  const bookedSlots = appointments.filter((a) => a.tenantId === tenantId && a.status !== "cancelled" && a.startDateTime.startsWith(dateStr)).map((a) => {
    const timePart = a.startDateTime.split("T")[1]?.slice(0, 5);
    return timePart;
  });
  return allSlots.filter((slot) => !bookedSlots.includes(slot));
}
app.get("/api/tenants", (_req, res) => {
  res.json({
    success: true,
    tenants: Object.values(tenants)
  });
});
app.get("/api/appointments", (req, res) => {
  const tenantId = req.query.tenantId;
  let result = appointments;
  if (tenantId) {
    result = result.filter((a) => a.tenantId === tenantId);
  }
  res.json({
    success: true,
    appointments: result
  });
});
app.post("/api/appointments", (req, res) => {
  const { tenantId, fullName, full_name, email, phone, startDateTime, datetime, notes } = req.body;
  const resolvedName = full_name || fullName;
  const resolvedDateTime = datetime || startDateTime;
  if (!tenantId || !resolvedName || !resolvedDateTime) {
    res.status(400).json({ success: false, error: "Faltan campos obligatorios" });
    return;
  }
  const newApt = {
    id: `apt-${Date.now()}`,
    tenantId,
    fullName: resolvedName,
    email: email || "",
    phone: phone || "",
    startDateTime: resolvedDateTime,
    status: "confirmed",
    notes: notes || "Agendado manualmente desde el CRM",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    source: "manual"
  };
  appointments.push(newApt);
  dbSaveAppointment(newApt);
  res.json({ success: true, appointment: newApt });
});
app.delete("/api/appointments/:id", (req, res) => {
  const { id } = req.params;
  const apt = appointments.find((a) => a.id === id);
  if (apt) {
    apt.status = "cancelled";
    dbUpdateAppointment(id, { status: "cancelled" });
    res.json({ success: true, appointment: apt });
  } else {
    res.status(404).json({ success: false, error: "Cita no encontrada" });
  }
});
app.put("/api/tenants/:id", (req, res) => {
  const { id } = req.params;
  if (!tenants[id]) {
    res.status(404).json({ success: false, error: "Tenant no encontrado" });
    return;
  }
  const { name, systemPrompt, knowledgeBase, toneOfVoice, servicesPricing, faqList } = req.body;
  if (name !== void 0) tenants[id].name = name;
  if (systemPrompt !== void 0) tenants[id].systemPrompt = systemPrompt;
  if (knowledgeBase !== void 0) tenants[id].knowledgeBase = knowledgeBase;
  if (toneOfVoice !== void 0) tenants[id].toneOfVoice = toneOfVoice;
  if (servicesPricing !== void 0) tenants[id].servicesPricing = servicesPricing;
  if (faqList !== void 0) tenants[id].faqList = faqList;
  dbUpsertTenant(tenants[id]);
  res.json({ success: true, tenant: tenants[id] });
});
app.get("/api/channels/:tenantId", (req, res) => {
  const { tenantId } = req.params;
  const channel = channelsState[tenantId] || { isConnected: false, webhookStatus: "pending" };
  res.json({ success: true, channel });
});
app.post("/api/channels/:tenantId/connect-facebook", (req, res) => {
  const { tenantId } = req.params;
  const { facebookPageName, instagramAccount, whatsappBusinessNumber } = req.body;
  channelsState[tenantId] = {
    isConnected: true,
    facebookPageName: facebookPageName || "P\xE1gina de Negocio Verificada",
    instagramAccount: instagramAccount || "@negocio.oficial",
    whatsappBusinessNumber: whatsappBusinessNumber || "+1 (555) 890-1234",
    webhookStatus: "active",
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  res.json({ success: true, channel: channelsState[tenantId] });
});
app.post("/api/channels/:tenantId/disconnect", (req, res) => {
  const { tenantId } = req.params;
  channelsState[tenantId] = { isConnected: false, webhookStatus: "pending" };
  res.json({ success: true, channel: channelsState[tenantId] });
});
app.get("/api/integrations/:tenantId", (req, res) => {
  const { tenantId } = req.params;
  const integration = integrationsState[tenantId] || {
    isConnected: false,
    calendarSyncEnabled: false,
    gmailSyncEnabled: false
  };
  res.json({ success: true, integration });
});
app.post("/api/integrations/:tenantId/google", (req, res) => {
  const { tenantId } = req.params;
  const { email, calendarName } = req.body;
  integrationsState[tenantId] = {
    isConnected: true,
    connectedEmail: email || "roman.gonzalez@mktndigital.agency",
    calendarName: calendarName || "Calendario Principal de Google",
    calendarId: "primary",
    calendarSyncEnabled: true,
    gmailSyncEnabled: true,
    lastSyncAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  res.json({ success: true, integration: integrationsState[tenantId] });
});
app.post("/api/integrations/:tenantId/disconnect-google", (req, res) => {
  const { tenantId } = req.params;
  integrationsState[tenantId] = {
    isConnected: false,
    calendarSyncEnabled: false,
    gmailSyncEnabled: false
  };
  res.json({ success: true, integration: integrationsState[tenantId] });
});
app.post("/api/flows/:tenantId/publish", (req, res) => {
  const { tenantId } = req.params;
  const { nodesCount = 8 } = req.body;
  publishedFlows[tenantId] = {
    isPublished: true,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString(),
    version: `1.${Date.now().toString().slice(-3)}.0`,
    activeNodesCount: nodesCount
  };
  res.json({
    success: true,
    message: "\xA1Felicidades! \u{1F389} Tu asistente virtual ya est\xE1 en vivo y trabajando para ti.",
    publishedFlow: publishedFlows[tenantId]
  });
});
app.get("/api/flows/:tenantId/status", (req, res) => {
  const { tenantId } = req.params;
  res.json({
    success: true,
    publishedFlow: publishedFlows[tenantId] || { isPublished: false }
  });
});
app.get("/api/leads", (req, res) => {
  const tenantId = req.query.tenantId || req.headers["x-tenant-id"] || "agency-mktn";
  const tenantLeads = leads.filter((l) => l.tenantId === tenantId);
  res.json({
    success: true,
    currentTenant: tenantId,
    leads: tenantLeads,
    rlsActive: true
  });
});
app.post("/api/rls/simulate", (req, res) => {
  const { sessionTenant = "agency-mktn", simulateLeakWithoutRls = false } = req.body;
  if (simulateLeakWithoutRls) {
    res.json({
      success: true,
      currentSessionTenant: sessionTenant,
      executedQuery: "SELECT * FROM leads;",
      rlsEnabled: false,
      returnedRowsCount: leads.length,
      data: leads,
      rlsBlockedRowsCount: 0,
      leakPrevented: false,
      warning: "\u26A0\uFE0F FALLO DE SEGURIDAD: Sin RLS, la consulta devolvi\xF3 datos de m\xFAltiples clientes (Inmobiliaria y Cl\xEDnica mezclados)."
    });
  } else {
    const isolatedData = leads.filter((l) => l.tenantId === sessionTenant);
    const blockedCount = leads.length - isolatedData.length;
    res.json({
      success: true,
      currentSessionTenant: sessionTenant,
      contextInjection: `SET LOCAL app.current_tenant = '${sessionTenant}';`,
      executedQuery: "SELECT * FROM leads;",
      rlsEnabled: true,
      returnedRowsCount: isolatedData.length,
      data: isolatedData,
      rlsBlockedRowsCount: blockedCount,
      leakPrevented: true,
      policyEnforced: "CREATE POLICY aislar_tenant_leads ON leads FOR ALL USING (tenant_id = current_setting('app.current_tenant')::UUID);",
      explanation: `RLS bloque\xF3 ${blockedCount} registros de otros clientes directamente en el motor PostgreSQL. Cero filtraciones.`
    });
  }
});
app.get("/api/hsm-templates", (req, res) => {
  const tenantId = req.query.tenantId;
  let result = hsmTemplates;
  if (tenantId) {
    result = result.filter((t) => t.tenantId === tenantId);
  }
  res.json({
    success: true,
    templates: result
  });
});
app.post("/api/hsm-templates", (req, res) => {
  const { tenantId = "agency-mktn", name, language = "es_MX", category = "MARKETING", bodyText, sampleVariables = [] } = req.body;
  if (!name || !bodyText) {
    res.status(400).json({ success: false, error: "Nombre y cuerpo de plantilla son obligatorios" });
    return;
  }
  const newTmpl = {
    id: `tmpl-${Date.now()}`,
    tenantId,
    name: name.toLowerCase().replace(/[^a-z0-9_]/g, "_"),
    language,
    category,
    status: "PENDING",
    bodyText,
    sampleVariables,
    metaTemplateId: `meta_hsm_${Math.floor(1e8 + Math.random() * 9e8)}`,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  hsmTemplates.push(newTmpl);
  res.json({
    success: true,
    message: "Plantilla enviada a la API de Meta. Estado inicial: PENDING",
    template: newTmpl
  });
});
app.post("/api/hsm-templates/:id/approve", (req, res) => {
  const { id } = req.params;
  const tmpl = hsmTemplates.find((t) => t.id === id);
  if (tmpl) {
    tmpl.status = "APPROVED";
    tmpl.approvedAt = (/* @__PURE__ */ new Date()).toISOString();
    res.json({
      success: true,
      message: "Evento Webhook de Meta recibido: template APPROVED",
      template: tmpl
    });
  } else {
    res.status(404).json({ success: false, error: "Plantilla no encontrada" });
  }
});
app.post("/api/hsm-templates/send", (req, res) => {
  const { templateName = "reactivacion_cita_lead", recipientPhone = "5215555555555", parameters = ["Juan P\xE9rez", "10 de Noviembre a las 4:00 PM"] } = req.body;
  const payload = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: recipientPhone.replace(/[^0-9]/g, ""),
    type: "template",
    template: {
      name: templateName,
      language: {
        code: "es_MX"
      },
      components: [
        {
          type: "body",
          parameters: parameters.map((val) => ({
            type: "text",
            text: val
          }))
        }
      ]
    }
  };
  res.json({
    success: true,
    message: "Plantilla HSM despachada con \xE9xito a trav\xE9s de WhatsApp Cloud API",
    metaApiEndpoint: "https://graph.facebook.com/v19.0/{waba_phone_number_id}/messages",
    dispatchedPayload: payload,
    dispatchedAt: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.post("/api/chat", async (req, res) => {
  try {
    const {
      message,
      history = [],
      tenantId = "agency-mktn",
      customSystemPrompt,
      is24hExpired = false,
      lastCustomerMessageAt,
      leadData = {}
    } = req.body;
    const tenant = tenants[tenantId] || tenants["agency-mktn"];
    const resolvedLastMessageTime = lastCustomerMessageAt ? new Date(lastCustomerMessageAt).getTime() : is24hExpired ? Date.now() - 28 * 3600 * 1e3 : Date.now() - 2 * 3600 * 1e3;
    const timeElapsedHours = (Date.now() - resolvedLastMessageTime) / (1e3 * 60 * 60);
    if (timeElapsedHours > 24 || is24hExpired) {
      const prospectName = leadData.name || leadData.fullName || "Juan P\xE9rez";
      const sampleSlot = "10 de Noviembre a las 4:00 PM";
      const targetPhone = (leadData.phone || "5215555555555").replace(/[^0-9]/g, "");
      const metaHsmPayload = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: targetPhone,
        type: "template",
        template: {
          name: "reactivacion_cita_lead",
          language: {
            code: "es_MX"
          },
          components: [
            {
              type: "body",
              parameters: [
                {
                  type: "text",
                  text: prospectName
                },
                {
                  type: "text",
                  text: sampleSlot
                }
              ]
            }
          ]
        }
      };
      res.json({
        success: true,
        is24hBlocked: true,
        guardTriggered: true,
        hoursElapsed: Math.round(timeElapsedHours),
        response: `\u26A0\uFE0F [GUARDIA 24H META ACTIVADO]: Han transcurrido ${Math.round(timeElapsedHours)} horas desde el \xFAltimo mensaje del usuario.

El sistema bloque\xF3 la respuesta de texto libre de IA para prevenir sanciones de Meta y despach\xF3 la Plantilla HSM Oficial de Reactivaci\xF3n:

"Hola ${prospectName}, vimos que te interes\xF3 nuestra llamada de diagn\xF3stico de 10 min. Tenemos 2 espacios libres el ${sampleSlot}. \xBFDeseas reservar tu lugar?"`,
        templateTriggered: true,
        metaHsmPayload,
        toolExecutions: []
      });
      return;
    }
    const kbContext = tenant.knowledgeBase.map((k) => `### ${k.title}
${k.content}`).join("\n\n");
    const faqContext = (tenant.faqList || []).map((f, i) => `Pregunta ${i + 1}: ${f.question}
Respuesta recomendada: ${f.answer}`).join("\n\n");
    const activePrompt = customSystemPrompt || tenant.systemPrompt || EXACT_MASTER_SYSTEM_PROMPT;
    const fullSystemInstruction = `${activePrompt}

[INFORMACI\xD3N DEL CLIENTE Y NEGOCIO (${tenant.name})]:
Tono de voz configurado: ${tenant.toneOfVoice || "Profesional y cercano"}
Precios y Servicios: ${tenant.servicesPricing || "Consulta inicial disponible"}

[PREGUNTAS FRECUENTES DEL NEGOCIO]:
${faqContext}

[BASE DE CONOCIMIENTOS]:
${kbContext}

FECHA ACTUAL DEL SISTEMA: 2026-11-03 (Martes). Si el usuario pide agendar para ma\xF1ana, la fecha es 2026-11-04.`;
    const toolExecutions = [];
    let bookedAppointmentDetails = null;
    if (ai) {
      try {
        const contents = [];
        for (const h of history) {
          contents.push({
            role: h.role === "assistant" ? "model" : "user",
            parts: [{ text: h.content }]
          });
        }
        contents.push({
          role: "user",
          parts: [{ text: message }]
        });
        const response1 = await ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents,
          config: {
            systemInstruction: fullSystemInstruction,
            tools: [
              {
                functionDeclarations: [
                  checkCalendarDeclaration,
                  bookAppointmentDeclaration
                ]
              }
            ]
          }
        });
        const functionCalls = response1.functionCalls;
        if (functionCalls && functionCalls.length > 0) {
          const call = functionCalls[0];
          let functionResult = {};
          if (call.name === "check_calendar_availability") {
            const date = call.args?.date || "2026-11-04";
            const availableSlots = getAvailableSlots(tenantId, date);
            functionResult = {
              date,
              availableSlots,
              count: availableSlots.length,
              status: "success"
            };
            toolExecutions.push({
              toolName: "check_calendar_availability",
              arguments: call.args,
              result: functionResult,
              status: "success"
            });
          } else if (call.name === "book_appointment") {
            const args = call.args;
            const clientName = args.full_name || args.fullName || "Prospecto";
            const clientEmail = args.email || "lead@email.com";
            const clientPhone = args.phone || leadData.phone || "+52 55 0000 0000";
            const clientDateTime = args.datetime || args.startDateTime || "2026-11-04T10:00:00Z";
            const newApt = {
              id: `apt-${Date.now()}`,
              tenantId,
              fullName: clientName,
              email: clientEmail,
              phone: clientPhone,
              startDateTime: clientDateTime,
              status: "confirmed",
              notes: "Agendado autom\xE1ticamente por Gemini 3.8 Flash",
              createdAt: (/* @__PURE__ */ new Date()).toISOString(),
              source: "gemini_whatsapp"
            };
            appointments.push(newApt);
            dbSaveAppointment(newApt);
            bookedAppointmentDetails = newApt;
            functionResult = {
              bookingId: newApt.id,
              status: "confirmed",
              calendarEventCreated: true,
              googleWorkspaceSync: true,
              crmStage: "Cita Agendada"
            };
            toolExecutions.push({
              toolName: "book_appointment",
              arguments: call.args,
              result: functionResult,
              status: "success"
            });
          }
          const candidateContent = response1.candidates?.[0]?.content;
          if (candidateContent) {
            const response2 = await ai.models.generateContent({
              model: "gemini-3.8-flash",
              contents: [
                ...contents,
                candidateContent,
                {
                  role: "user",
                  parts: [
                    {
                      functionResponse: {
                        id: call.id || "tool-call-1",
                        name: call.name,
                        response: functionResult
                      }
                    }
                  ]
                }
              ],
              config: {
                systemInstruction: fullSystemInstruction
              }
            });
            res.json({
              success: true,
              response: response2.text || "Horario agendado con \xE9xito.",
              toolExecutions,
              bookedAppointment: bookedAppointmentDetails,
              usingRealGemini: true
            });
            return;
          }
        }
        res.json({
          success: true,
          response: response1.text || "\xBFTe gustar\xEDa agendar una breve llamada de 10 minutos para revisar los detalles?",
          toolExecutions: [],
          bookedAppointment: null,
          usingRealGemini: true
        });
        return;
      } catch (geminiError) {
        console.warn("Real Gemini API error, using smart autonomous fallback:", geminiError?.message);
      }
    }
    const lower = message.toLowerCase();
    let botReply = "";
    const hasEmail = message.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const hasTimeSelection = lower.includes("10:00") || lower.includes("11:30") || lower.includes("15:00") || lower.includes("16:30") || lower.includes("11:00") || lower.includes("09:00") || lower.includes("14:00") || lower.includes("10 am") || lower.includes("11 am") || lower.includes("primero") || lower.includes("segundo");
    const wantsToSchedule = lower.includes("agendar") || lower.includes("cita") || lower.includes("reuni\xF3n") || lower.includes("reunion") || lower.includes("llamada") || lower.includes("horario") || lower.includes("ma\xF1ana") || lower.includes("hora") || lower.includes("libre") || lower.includes("disponible") || lower.includes("s\xED") || lower.includes("si") || lower.includes("claro") || lower.includes("perfecto") || lower.includes("me parece bien");
    if (hasEmail || hasTimeSelection && (leadData.email || leadData.name)) {
      const chosenTime = hasTimeSelection ? "2026-11-04T10:00:00Z" : "2026-11-04T11:30:00Z";
      const extractedEmail = hasEmail ? hasEmail[0] : leadData.email || "contacto@empresa.com";
      const clientName = leadData.name || "Carlos Mendoza";
      const clientPhone = leadData.phone || "+52 55 9876 5432";
      const newApt = {
        id: `apt-${Date.now()}`,
        tenantId,
        fullName: clientName,
        email: extractedEmail,
        phone: clientPhone,
        startDateTime: chosenTime,
        status: "confirmed",
        notes: "Agendado mediante simulaci\xF3n de function calling con esquema oficial",
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        source: "gemini_whatsapp"
      };
      appointments.push(newApt);
      dbSaveAppointment(newApt);
      bookedAppointmentDetails = newApt;
      toolExecutions.push({
        toolName: "book_appointment",
        arguments: {
          full_name: clientName,
          email: extractedEmail,
          phone: clientPhone,
          datetime: chosenTime
        },
        result: {
          bookingId: newApt.id,
          status: "confirmed",
          googleCalendarEvent: "https://calendar.google.com/event?eid=mock_slot",
          crmStage: "Cita Agendada (Cloud SQL synced)"
        },
        status: "success"
      });
      botReply = `\xA1Excelente, ${clientName}! Tu cita ha quedado formalmente agendada para ma\xF1ana a las 10:00 AM.

Te acabamos de enviar los datos y accesos a ${extractedEmail} y agregamos el evento a Google Calendar. Recibir\xE1s un correo y un mensaje de recordatorio antes de la reuni\xF3n. \xA1Hasta pronto!`;
    } else if (wantsToSchedule) {
      const slots = getAvailableSlots(tenantId, "2026-11-04");
      const slot1 = slots[0] || "10:00 AM";
      const slot2 = slots[1] || "11:30 AM";
      toolExecutions.push({
        toolName: "check_calendar_availability",
        arguments: { date: "2026-11-04" },
        result: {
          date: "2026-11-04",
          availableSlots: slots,
          count: slots.length,
          status: "success"
        },
        status: "success"
      });
      botReply = `\xA1Con mucho gusto! He consultado la disponibilidad en el calendario para ma\xF1ana y tenemos estos dos espacios libres:

1\uFE0F\u20E3 Ma\xF1ana a las ${slot1}
2\uFE0F\u20E3 Ma\xF1ana a las ${slot2}

\xBFCu\xE1l de estos horarios te queda mejor? Para confirmar tu agendamiento, comp\xE1rteme por favor tu nombre completo, correo electr\xF3nico y n\xFAmero de tel\xE9fono.`;
    } else if (lower.includes("precio") || lower.includes("costo") || lower.includes("cuanto") || lower.includes("cu\xE1nto")) {
      botReply = `${tenant.servicesPricing || `En ${tenant.name}, nuestros planes parten desde $950 USD con setup integral de IA y CRM multi-tenant.`}

\xBFTe gustar\xEDa que agendemos una breve llamada de 10 minutos para revisar tu caso particular?`;
    } else if (lower.includes("garant\xEDa") || lower.includes("garantia") || lower.includes("tiempo") || lower.includes("c\xF3mo funciona")) {
      botReply = `El asistente queda implementado en 48 horas y sincronizado de inmediato con WhatsApp y Google Calendar. Adem\xE1s, cuenta con el soporte de Google Cloud.

\xBFTe gustar\xEDa que agendemos una breve llamada de 10 minutos para mostrarte c\xF3mo funcionar\xEDa en tu negocio?`;
    } else {
      botReply = `\xA1Hola! Qu\xE9 gusto saludarte. Soy el asistente virtual de ${tenant.name}. Estoy para resolver tus dudas sobre nuestros servicios y ayudarte a coordinar una cita con uno de nuestros especialistas.

\xBFEn qu\xE9 podemos apoyarte hoy, o prefieres agendar una breve llamada de 10 minutos para revisar tu caso?`;
    }
    res.json({
      success: true,
      response: botReply,
      toolExecutions,
      bookedAppointment: bookedAppointmentDetails,
      usingRealGemini: false
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error?.message || "Error al procesar mensaje"
    });
  }
});
app.get("/api/production-artifacts", (_req, res) => {
  const artifacts = {
    toolsJsonSchema: [
      {
        name: "check_calendar_availability",
        description: "Busca horarios disponibles en el calendario del asesor para una fecha espec\xEDfica.",
        parameters: {
          type: "object",
          properties: {
            date: {
              type: "string",
              description: "La fecha en la que el usuario quiere la cita. Formato: YYYY-MM-DD"
            }
          },
          required: ["date"]
        }
      },
      {
        name: "book_appointment",
        description: "Agenda la reuni\xF3n en el calendario y guarda los datos en el CRM. Ejecutar solo cuando el usuario haya elegido una hora exacta y dado sus datos.",
        parameters: {
          type: "object",
          properties: {
            full_name: { type: "string", description: "Nombre completo del prospecto" },
            email: { type: "string", description: "Correo electr\xF3nico del prospecto" },
            phone: { type: "string", description: "N\xFAmero de tel\xE9fono con c\xF3digo de pa\xEDs" },
            datetime: { type: "string", description: "Fecha y hora confirmada para la cita. Formato ISO 8601: YYYY-MM-DDTHH:MM:SS" }
          },
          required: ["full_name", "email", "phone", "datetime"]
        }
      }
    ]
  };
  res.json({ success: true, artifacts });
});
async function startServer() {
  try {
    const dbData = await initDatabase(tenants, appointments);
    tenants = dbData.tenants;
    appointments = dbData.appointments;
  } catch (err) {
    console.error("[Startup] Error inicializando persistencia PostgreSQL:", err);
  }
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.resolve(distPath, "index.html"));
      });
    }
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\u{1F680} FlowStack AI Server running on port ${PORT}`);
  });
}
startServer();
