import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, ArmNavTab } from './components/ARM/Navbar';
import { TodayDashboard } from './components/ARM/TodayDashboard';
import { OutboxDesk } from './components/ARM/OutboxDesk';
import { LiveInbox } from './components/ARM/LiveInbox';
import { PipelineKanban } from './components/ARM/PipelineKanban';
import { AgentStudio } from './components/ARM/AgentStudio';
import { IntegrationsHub } from './components/ARM/IntegrationsHub';
import { WebProspector } from './components/ARM/WebProspector';
import { ManualGuideModal } from './components/ARM/ManualGuideModal';
import { SuperAdminTenants } from './components/ARM/SuperAdminTenants';
import { LoginModal } from './components/ARM/LoginModal';
import { LegalComplianceModal, LegalTabId } from './components/ARM/LegalComplianceModal';
import { CookieConsentBanner } from './components/ARM/CookieConsentBanner';
import { OnboardingWizardModal } from './components/ARM/OnboardingWizardModal';
import { playArmSound } from './utils/audioAlert';
import { 
  Lead, 
  ChatMessage, 
  TenantSettings, 
  ChannelType, 
  CrmStage,
  AgentTraining,
  MetaSettings,
  WidgetSettings,
  ExternalCrmSettings,
  CalendarSettings,
  TenantAccountSummary,
  AuthSession,
  IndustryTemplateId,
  WhiteLabelBranding,
  InternalNote,
  QuickReplyTemplate,
  LeadTagDefinition,
  FollowUpSettings,
  AdsIntegrationsSettings,
  TenantPlanId,
  TenantModulesConfig,
  OutboxDraft,
  PLAN_PRESETS
} from './types/arm';

const INITIAL_SETTINGS: TenantSettings = {
  id: 'default',
  name: 'A4R Inmobiliaria México & Riviera Maya',
  specialization: 'real_estate_mexico',
  currency: 'USD',
  whiteLabel: {
    enabled: false,
    brandName: 'A4R ARM',
    brandSubtitle: 'Agentic Relationship Mgmt',
    accentColor: '#F59E0B'
  },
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
    phoneNumberId: '104829105829102',
    wabaId: '295819284910294',
    accessToken: '',
    verifyToken: 'a4r_arm_token_2026',
    coexistenceMode: true,
    connected: true
  },
  ads: {
    metaAdsVerifyToken: 'a4r_meta_ads_2026',
    googleAdsKey: 'a4r_google_key_2026',
    tiktokSecret: 'tiktok_arm_sec_2026'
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
    webhookUrl: 'https://mi-empresa-crm.com/api/v1/leads/webhook',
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
  },
  plan: 'enterprise',
  modules: {
    inbox: true,
    pipeline: true,
    prospector: true,
    agentStudio: true,
    integrations: true
  }
};

const INITIAL_TENANTS: TenantAccountSummary[] = [
  {
    id: 'default',
    name: 'A4R Inmobiliaria Cancún & CDMX',
    email: 'broker@a4rinmobiliaria.mx',
    password: 'cliente2026',
    status: 'active',
    industry: 'real_estate_mexico',
    currency: 'USD',
    plan: 'enterprise',
    modules: {
      inbox: true,
      pipeline: true,
      prospector: true,
      agentStudio: true,
      integrations: true
    },
    dbFilePath: 'data/tenants/default.db.json',
    dbSizeBytes: 18432,
    dbStatus: 'healthy',
    lastBackupAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    leadsCount: 6,
    appointmentsCount: 2,
    whiteLabel: {
      enabled: false,
      brandName: 'A4R ARM',
      brandSubtitle: 'Agentic Relationship Mgmt',
      accentColor: '#F59E0B'
    }
  }
];

const INITIAL_LEADS: Lead[] = [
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

const INITIAL_MESSAGES: ChatMessage[] = [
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

export function App() {
  const [activeTab, setActiveTab] = useState<ArmNavTab>('today');
  const [isDark, setIsDark] = useState(true);
  const [isManualOpen, setIsManualOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [legalModalState, setLegalModalState] = useState<{ isOpen: boolean; tab: LegalTabId }>({
    isOpen: false,
    tab: 'ai_policy'
  });
  const [cookieConsent, setCookieConsent] = useState<'all' | 'essential' | null>(() => {
    try {
      const saved = localStorage.getItem('arm_cookie_ai_consent_v1');
      if (saved === 'all' || saved === 'essential') return saved;
    } catch {
      // ignore
    }
    return null;
  });

  const handleSaveCookieConsent = (choice: 'all' | 'essential') => {
    setCookieConsent(choice);
    try {
      localStorage.setItem('arm_cookie_ai_consent_v1', choice);
    } catch {
      // ignore
    }
  };

  const handleOpenLegal = (tab: LegalTabId = 'ai_policy') => {
    setLegalModalState({ isOpen: true, tab });
  };

  const [session, setSession] = useState<AuthSession>({
    role: 'super_admin',
    userEmail: 'admin@plataforma.com',
    userName: 'Super Administrador',
    activeTenantId: 'default'
  });

  const [tenants, setTenants] = useState<TenantAccountSummary[]>(INITIAL_TENANTS);
  const [settings, setSettings] = useState<TenantSettings>(INITIAL_SETTINGS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>('lead-1');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [outboxDrafts, setOutboxDrafts] = useState<OutboxDraft[]>([
    {
      id: 'draft-1',
      companyName: 'Barbería VIP El Conde',
      recipientName: 'Carlos Mendoza',
      channel: 'whatsapp',
      recipientTarget: '+58 412 890 1234',
      city: 'Caracas',
      website: 'https://elcondebarber.example.com',
      decisionMaker: 'Carlos Mendoza (Dueño)',
      fitScore: 92,
      signals: [
        { code: 'no_whatsapp', label: 'Sin botón WhatsApp en la web', impact: 'negative', evidence: 'Página web sin enlaces wa.me' },
        { code: 'no_booking', label: 'Sin sistema de agendamiento online', impact: 'negative', evidence: 'Formulario manual sin Calendly' }
      ],
      generatedMessage: 'Hola Carlos, un gusto saludarte. Veo el excelente trabajo que tienen en Barbería VIP El Conde en Las Mercedes. Te escribe Sofía de A4R ARM. Estuve revisando su sitio web y noté que aún atienden citas de forma manual y no tienen agendamiento directo por WhatsApp. Estamos implementando un asistente con IA que agenda a los clientes 24/7 y envía recordatorios automáticos para reducir cancelaciones a cero. Si te comparto un demo interactivo de 1 minuto, ¿te gustaría probarlo?',
      status: 'pending_approval',
      createdAt: new Date().toISOString()
    },
    {
      id: 'draft-2',
      companyName: 'Dental Plus Cancún',
      recipientName: 'Dra. Sofía Valenzuela',
      channel: 'whatsapp',
      recipientTarget: '+52 998 345 6789',
      city: 'Cancún',
      website: 'https://dentalcancunplus.mx',
      decisionMaker: 'Dra. Sofía Valenzuela (Directora Médica)',
      fitScore: 88,
      signals: [
        { code: 'runs_meta_ads', label: 'Píxel de Meta Ads activo', impact: 'positive', evidence: 'fbq("init") detectado en el header' },
        { code: 'no_booking', label: 'Sin agendamiento médico automatizado', impact: 'negative', evidence: 'No cuenta con triaje previo' }
      ],
      generatedMessage: 'Estimada Dra. Sofía, un placer saludarla. Revisando la presencia digital de Dental Plus Cancún en Av. Bonampak, veo que están invirtiendo en publicidad en Meta, pero su web aún no cualifica en automático el tipo de tratamiento dental ni agenda la valoración por WhatsApp. Con A4R ARM ayudamos a clínicas en Quintana Roo a filtrar presupuesto y agendar pacientes en Google Calendar en menos de 4 segundos. ¿Estaría abierta a ver un ejemplo aplicado a su clínica?',
      status: 'pending_approval',
      createdAt: new Date().toISOString()
    },
    {
      id: 'draft-3',
      companyName: 'Maya Luxury Investments',
      recipientName: 'Rodrigo Arismendi',
      channel: 'whatsapp',
      recipientTarget: '+52 984 123 9876',
      city: 'Tulum',
      website: 'https://mayarealty.example.com',
      decisionMaker: 'Rodrigo Arismendi (Master Broker)',
      fitScore: 95,
      signals: [
        { code: 'runs_google_ads', label: 'Campañas de Google Ads detectadas', impact: 'positive', evidence: 'gtag/Google Ads tag activo' },
        { code: 'whatsapp_active', label: 'Canal de WhatsApp activo', impact: 'positive', evidence: 'wa.me/529841239876' }
      ],
      generatedMessage: 'Hola Rodrigo, qué tal. Vi los desarrollos y preventas de alta plusvalía que manejan en Maya Luxury Investments en Tulum. Te escribe Sofía de A4R ARM. Muchos brokers con pauta en Google Ads pierden hasta el 60% de prospectos porque tardan horas en responderles por WhatsApp. Nuestro agente de IA califica el presupuesto en dólares del comprador y le agenda la videollamada de 30 minutos al instante. ¿Te gustaría ver cómo funciona en preventas?',
      status: 'pending_approval',
      createdAt: new Date().toISOString()
    }
  ]);

  const unreadCount = leads.filter(
    (l) => l.aiPaused || l.crmStage === 'en_asesor' || l.crmStage === 'nuevo'
  ).length;

  const tenantHeaders = useCallback(
    (extra: Record<string, string> = {}) => {
      const base: Record<string, string> = {
        'Content-Type': 'application/json',
        'x-tenant-id': session.activeTenantId,
        'x-user-role': session.role,
        ...extra
      };
      if (authToken) {
        base['x-auth-token'] = authToken;
      }
      return base;
    },
    [session.activeTenantId, session.role, authToken]
  );

  // Sync dark class on document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Guard client navigation: automatically redirect to first available module if tab is disabled or unauthorized
  useEffect(() => {
    if (session.role === 'super_admin') return;
    const isTabDisabled =
      (activeTab === 'inbox' && settings.modules?.inbox === false) ||
      (activeTab === 'pipeline' && settings.modules?.pipeline === false) ||
      (activeTab === 'prospector' && settings.modules?.prospector === false) ||
      (activeTab === 'agent' && settings.modules?.agentStudio === false) ||
      (activeTab === 'integrations' && settings.modules?.integrations === false) ||
      (activeTab === 'outbox' && settings.modules?.outbox === false) ||
      activeTab === 'tenants';

    if (isTabDisabled) {
      if (settings.modules?.inbox !== false) {
        setActiveTab('inbox');
      } else if (settings.modules?.pipeline !== false) {
        setActiveTab('pipeline');
      } else if (settings.modules?.prospector !== false) {
        setActiveTab('prospector');
      } else if (settings.modules?.agentStudio !== false) {
        setActiveTab('agent');
      } else if (settings.modules?.integrations !== false) {
        setActiveTab('integrations');
      } else {
        setActiveTab('today');
      }
    }
  }, [activeTab, session.role, settings.modules]);

  // Load Master DB tenants list (Strictly for Super Admin)
  const fetchTenantsList = useCallback(async () => {
    if (session.role !== 'super_admin') return;
    try {
      const res = await fetch('/api/admin/tenants', {
        headers: tenantHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.tenants) && data.tenants.length > 0) {
          setTenants(data.tenants);
        }
      }
    } catch {
      // fallback to local
    }
  }, [session.role, tenantHeaders]);

  // Load Active Tenant Independent DB State
  const fetchTenantState = useCallback(
    async (tenantId: string) => {
      try {
        const res = await fetch(`/api/state?tenantId=${encodeURIComponent(tenantId)}`, {
          headers: tenantHeaders({ 'x-tenant-id': tenantId })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.settings) setSettings(data.settings);
          if (Array.isArray(data.leads)) {
            setLeads(data.leads);
            setSelectedLeadId(data.leads[0]?.id || null);
          }
          if (Array.isArray(data.messages)) setMessages(data.messages);
        }

        try {
          const outboxRes = await fetch('/api/outbox', {
            headers: tenantHeaders({ 'x-tenant-id': tenantId })
          });
          if (outboxRes.ok) {
            const outboxData = await outboxRes.json();
            if (Array.isArray(outboxData.drafts) && outboxData.drafts.length > 0) {
              setOutboxDrafts(outboxData.drafts);
            }
          }
        } catch {
          // ignore
        }
      } catch {
        console.log('Operando con datos locales de inicialización rápida');
      }
    },
    [tenantHeaders]
  );

  useEffect(() => {
    fetchTenantsList();
  }, [fetchTenantsList]);

  useEffect(() => {
    fetchTenantState(session.activeTenantId);
  }, [session.activeTenantId, fetchTenantState]);

  const handleSwitchTenant = (tenantId: string) => {
    setSession((prev) => ({
      ...prev,
      activeTenantId: tenantId,
      impersonating: prev.role === 'super_admin'
    }));
  };

  const handleApproveDraft = async (draftId: string) => {
    setOutboxDrafts((prev) =>
      prev.map((d) => (d.id === draftId ? { ...d, status: 'approved', approvedAt: new Date().toISOString() } : d))
    );
    try {
      await fetch(`/api/outbox/${draftId}/approve`, {
        method: 'POST',
        headers: tenantHeaders()
      });
    } catch {}
  };

  const handleRejectDraft = async (draftId: string, reason?: string) => {
    setOutboxDrafts((prev) =>
      prev.map((d) =>
        d.id === draftId
          ? { ...d, status: 'rejected', rejectedAt: new Date().toISOString(), rejectionReason: reason }
          : d
      )
    );
    try {
      await fetch(`/api/outbox/${draftId}/reject`, {
        method: 'POST',
        headers: tenantHeaders(),
        body: JSON.stringify({ reason })
      });
    } catch {}
  };

  const handleUpdateDraftText = async (draftId: string, newText: string) => {
    setOutboxDrafts((prev) =>
      prev.map((d) => (d.id === draftId ? { ...d, generatedMessage: newText } : d))
    );
    try {
      await fetch(`/api/outbox/${draftId}`, {
        method: 'PUT',
        headers: tenantHeaders(),
        body: JSON.stringify({ generatedMessage: newText })
      });
    } catch {}
  };

  const handleApproveAllPendingDrafts = async () => {
    const pendingIds = outboxDrafts.filter((d) => d.status === 'pending_approval').map((d) => d.id);
    setOutboxDrafts((prev) =>
      prev.map((d) =>
        d.status === 'pending_approval'
          ? { ...d, status: 'approved', approvedAt: new Date().toISOString() }
          : d
      )
    );
    for (const id of pendingIds) {
      try {
        await fetch(`/api/outbox/${id}/approve`, {
          method: 'POST',
          headers: tenantHeaders()
        });
      } catch {}
    }
  };

  const handleLogin = async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok || !data.session) {
        return { ok: false, error: data.error || 'Credenciales incorrectas.' };
      }
      if (data.token) {
        setAuthToken(data.token);
      }
      setSession(data.session);
      if (data.session.role === 'tenant_client') {
        setActiveTab('inbox');
      }
      return { ok: true };
    } catch {
      // Local fallback authentication
      if (email.toLowerCase().includes('admin') && password === 'admin2026') {
        setSession({
          role: 'super_admin',
          userEmail: email,
          userName: 'Super Administrador',
          activeTenantId: 'default'
        });
        return { ok: true };
      }
      const match = tenants.find(
        (t) => t.email.toLowerCase() === email.toLowerCase() && (t.password || 'cliente2026') === password
      );
      if (match) {
        if (match.status === 'suspended') {
          return { ok: false, error: 'Esta cuenta se encuentra suspendida por el administrador.' };
        }
        setSession({
          role: 'tenant_client',
          userEmail: match.email,
          userName: match.name,
          activeTenantId: match.id
        });
        setActiveTab('inbox');
        return { ok: true };
      }
      return { ok: false, error: 'Usuario o contraseña incorrectos.' };
    }
  };

  // Super Admin Tenant & Independent DB Handlers
  const handleCreateTenant = async (payload: {
    name: string;
    email: string;
    password: string;
    industry: IndustryTemplateId;
    currency: 'USD' | 'MXN' | 'BS';
    plan?: TenantPlanId;
    modules?: TenantModulesConfig;
    whiteLabel: WhiteLabelBranding;
  }) => {
    const res = await fetch('/api/admin/tenants', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      await fetchTenantsList();
      if (data.tenant?.id) {
        handleSwitchTenant(data.tenant.id);
      }
    }
  };

  const handleUpdateTenant = async (
    tenantId: string,
    payload: Partial<{
      name: string;
      email: string;
      password: string;
      status: 'active' | 'suspended';
      currency: 'USD' | 'MXN' | 'BS';
      plan: TenantPlanId;
      modules: TenantModulesConfig;
      whiteLabel: WhiteLabelBranding;
    }>
  ) => {
    const res = await fetch(`/api/admin/tenants/${encodeURIComponent(tenantId)}`, {
      method: 'PATCH',
      headers: tenantHeaders(),
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      await fetchTenantsList();
      if (tenantId === session.activeTenantId) {
        await fetchTenantState(tenantId);
      }
    }
  };

  const handleDeleteTenant = async (tenantId: string) => {
    const res = await fetch(`/api/admin/tenants/${encodeURIComponent(tenantId)}`, {
      method: 'DELETE',
      headers: tenantHeaders()
    });
    if (res.ok) {
      await fetchTenantsList();
      if (session.activeTenantId === tenantId) {
        handleSwitchTenant('default');
      }
    }
  };

  const handleRestoreTenantDb = async (tenantId: string, backupData: any) => {
    const res = await fetch(`/api/admin/tenants/${encodeURIComponent(tenantId)}/restore-db`, {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(backupData)
    });
    if (res.ok) {
      await fetchTenantsList();
      if (session.activeTenantId === tenantId) {
        await fetchTenantState(tenantId);
      }
      alert('Base de datos independiente restaurada exitosamente.');
    }
  };

  // Standard ARM Handlers (Scoped to activeTenantId's Independent DB)
  const handleSendMessage = async (leadId: string, text: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      leadId,
      role: 'advisor',
      text,
      timestamp: new Date().toISOString(),
      channel: lead.channel
    };

    setMessages((prev) => [...prev, newMsg]);

    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? { ...l, lastMessageText: text, lastMessageAt: new Date().toISOString() }
          : l
      )
    );

    fetch(`/api/chat/reply`, {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ leadId, text, role: 'advisor', tenantId: session.activeTenantId })
    }).catch(console.error);
  };

  const handleAddInternalNote = async (leadId: string, text: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead || !text.trim()) return;

    const authorName = session.userName || 'Asesor Interno';
    const noteId = `note-${Date.now()}`;
    const timestamp = new Date().toISOString();

    const newNote: InternalNote = {
      id: noteId,
      author: authorName,
      text: text.trim(),
      createdAt: timestamp
    };

    const noteMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      leadId,
      role: 'advisor',
      text: text.trim(),
      timestamp,
      channel: lead.channel,
      isInternalNote: true,
      internalAuthor: authorName
    };

    setMessages((prev) => [...prev, noteMessage]);
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              internalNotes: [...(l.internalNotes || []), newNote]
            }
          : l
      )
    );

    fetch(`/api/leads/${leadId}/notes`, {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ text, author: authorName, tenantId: session.activeTenantId })
    }).catch(console.error);
  };

  const handleDeleteInternalNote = async (leadId: string, noteId: string) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              internalNotes: (l.internalNotes || []).filter((n) => n.id !== noteId)
            }
          : l
      )
    );

    fetch(`/api/leads/${leadId}/notes/${noteId}`, {
      method: 'DELETE',
      headers: tenantHeaders()
    }).catch(console.error);
  };

  const handleToggleAi = async (leadId: string) => {
    const updated = leads.map((l) => {
      if (l.id === leadId) {
        const nextState = !l.aiPaused;
        if (nextState) {
          playArmSound('advisor');
        }
        return {
          ...l,
          aiPaused: nextState,
          crmStage: nextState ? ('en_asesor' as CrmStage) : l.crmStage
        };
      }
      return l;
    });
    setLeads(updated);

    fetch(`/api/leads/${leadId}/takeover`, {
      method: 'POST',
      headers: tenantHeaders()
    }).catch(console.error);
  };

  const handleUpdateStage = async (leadId: string, stage: CrmStage) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, crmStage: stage } : l))
    );

    fetch(`/api/leads/${leadId}/stage`, {
      method: 'PATCH',
      headers: tenantHeaders(),
      body: JSON.stringify({ stage })
    }).catch(console.error);
  };

  const handleSyncCrm = async (leadId: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return;

    try {
      const res = await fetch(`/api/leads/${leadId}/sync-crm`, {
        method: 'POST',
        headers: tenantHeaders()
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, crmSynced: true } : l))
        );
        alert(`¡Sincronizado con éxito en tu CRM (${settings.crm.crmType.toUpperCase()})!`);
      } else {
        alert('Hubo un error al sincronizar con el CRM.');
      }
    } catch {
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, crmSynced: true } : l))
      );
      alert(`Sincronización simulada exitosa con ${settings.crm.crmType.toUpperCase()}`);
    }
  };

  const handleSimulateIncoming = async (
    channel: ChannelType,
    text: string,
    name = 'Prospecto de Prueba',
    phone = '+52 55 9988 7766'
  ) => {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: tenantHeaders(),
        body: JSON.stringify({
          tenantId: session.activeTenantId,
          channel,
          messageText: text,
          senderName: name,
          senderPhone: phone
        })
      });

      const data = await res.json();
      if (data && data.lead) {
        if (data.lead.appointment || data.lead.crmStage === 'cita_agendada') {
          playArmSound('booking');
        } else if (data.lead.crmStage === 'en_asesor' || data.lead.aiPaused) {
          playArmSound('advisor');
        } else {
          playArmSound('message');
        }

        setLeads((prev) => {
          const exists = prev.some((l) => l.id === data.lead.id);
          return exists
            ? prev.map((l) => (l.id === data.lead.id ? data.lead : l))
            : [data.lead, ...prev];
        });
        setSelectedLeadId(data.lead.id);

        if (data.userMessage && data.aiMessage) {
          setMessages((prev) => [...prev, data.userMessage, data.aiMessage]);
        }
        fetchTenantsList();
      }
    } catch {
      playArmSound('message');
    }
  };

  const handleTransferToInbound = (leadData: Partial<Lead>, initialMessage?: string) => {
    const newLeadId = leadData.id || `lead-prospect-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const nowIso = new Date().toISOString();

    const existingTags = leadData.tags || [];
    const mergedTags = existingTags.includes('#Prospectado')
      ? existingTags
      : ['#Prospectado', ...existingTags];

    const newLead: Lead = {
      id: newLeadId,
      tenantId: session.activeTenantId || 'default',
      fullName: leadData.fullName || 'Prospecto Web',
      phone: leadData.phone || '',
      email: leadData.email || '',
      appointment: leadData.appointment || null,
      internalNotes: leadData.internalNotes || [
        {
          id: `note-${Date.now()}`,
          author: session.userName || 'Sistema ARM',
          text: `Lead transferido desde Prospectador Web.${initialMessage ? ` Mensaje inicial: "${initialMessage}"` : ''}`,
          createdAt: timestamp
        }
      ],
      followUpStatus: leadData.followUpStatus || { currentStep: 0, paused: false, completed: false },
      aiPaused: leadData.aiPaused ?? false,
      crmSynced: false,
      lastMessageText: initialMessage || leadData.lastMessageText || 'Prospecto transferido desde Prospección Web',
      lastMessageAt: timestamp,
      createdAt: nowIso,
      ...leadData,
      qualification: {
        qualified: false,
        interestService: leadData.qualification?.interestService || 'Prospección Outbound',
        notes: leadData.qualification?.notes || 'Transferido desde Prospectador Web',
        rawAnswers: leadData.qualification?.rawAnswers || {}
      },
      channel: 'web',
      crmStage: 'nuevo',
      tags: mergedTags
    };

    setLeads((prev) => {
      const exists = prev.some((l) => l.id === newLead.id);
      return exists ? prev.map((l) => (l.id === newLead.id ? newLead : l)) : [newLead, ...prev];
    });

    if (initialMessage) {
      const chatMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        leadId: newLeadId,
        role: 'advisor',
        text: initialMessage,
        timestamp,
        channel: 'web'
      };
      setMessages((prev) => [...prev, chatMsg]);
    }

    setSelectedLeadId(newLead.id);
    setActiveTab('inbox');
    playArmSound('message');
  };

  const handleSaveAgent = async (agent: AgentTraining, apiKey?: string) => {
    const updated = { ...settings, agent };
    setSettings(updated);

    await fetch('/api/settings/agent', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ agent, apiKey })
    });
  };

  const handleTestAgent = async (message: string) => {
    const res = await fetch('/api/agent/test', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ message, agent: settings.agent })
    });
    return await res.json();
  };

  const handleSaveMeta = async (meta: MetaSettings) => {
    setSettings({ ...settings, meta });
    await fetch('/api/settings/meta', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(meta)
    });
    alert('Credenciales de Meta guardadas en la base de datos independiente de este cliente.');
  };

  const handleSaveWidget = async (widget: WidgetSettings) => {
    setSettings({ ...settings, widget });
    await fetch('/api/settings/widget', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(widget)
    });
    alert('Ajustes del Widget web guardados.');
  };

  const handleSaveCrm = async (crm: ExternalCrmSettings) => {
    setSettings({ ...settings, crm });
    await fetch('/api/settings/crm', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(crm)
    });
    alert('Configuración de CRM externo guardada.');
  };

  const handleSaveCalendar = async (calendar: CalendarSettings) => {
    setSettings({ ...settings, calendar });
    await fetch('/api/settings/calendar', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(calendar)
    });
    alert('Configuración de calendario guardada.');
  };

  const handleSaveAds = async (ads: AdsIntegrationsSettings) => {
    setSettings((prev) => ({ ...prev, ads }));
    if (ads.googleMapsApiKey) {
      try {
        localStorage.setItem('google_maps_api_key', ads.googleMapsApiKey.trim());
      } catch {
        // ignore storage errors
      }
    }
    await fetch('/api/settings/ads', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(ads)
    }).catch(() => {});
  };

  const handleTestCrmWebhook = async (url: string) => {
    const res = await fetch('/api/integrations/test-webhook', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ url })
    });
    return await res.json();
  };

  const handleSaveQuickReply = async (item: QuickReplyTemplate) => {
    const res = await fetch('/api/quick-replies', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ ...item, tenantId: session.activeTenantId })
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.quickReplies)) {
        setSettings((prev) => ({ ...prev, quickReplies: data.quickReplies }));
      }
    }
  };

  const handleDeleteQuickReply = async (id: string) => {
    const res = await fetch(`/api/quick-replies/${id}`, {
      method: 'DELETE',
      headers: tenantHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.quickReplies)) {
        setSettings((prev) => ({ ...prev, quickReplies: data.quickReplies }));
      }
    }
  };

  const handleResetQuickReplies = async () => {
    const res = await fetch('/api/quick-replies/reset', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ tenantId: session.activeTenantId })
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.quickReplies)) {
        setSettings((prev) => ({ ...prev, quickReplies: data.quickReplies }));
      }
    }
  };

  const handleSaveTag = async (tag: LeadTagDefinition) => {
    const res = await fetch('/api/tags', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ ...tag, tenantId: session.activeTenantId })
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.availableTags)) {
        setSettings((prev) => ({ ...prev, availableTags: data.availableTags }));
      }
    }
  };

  const handleDeleteTag = async (tagId: string) => {
    const res = await fetch(`/api/tags/${encodeURIComponent(tagId)}`, {
      method: 'DELETE',
      headers: tenantHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.availableTags)) {
        setSettings((prev) => ({ ...prev, availableTags: data.availableTags }));
      }
    }
  };

  const handleToggleLeadTag = async (leadId: string, tagName: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const current = l.tags || [];
        const exists = current.some((t) => t.toLowerCase() === tagName.toLowerCase());
        const nextTags = exists
          ? current.filter((t) => t.toLowerCase() !== tagName.toLowerCase())
          : [...current, tagName];
        return { ...l, tags: nextTags };
      })
    );

    fetch(`/api/leads/${encodeURIComponent(leadId)}/tags`, {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ tag: tagName, action: 'toggle', tenantId: session.activeTenantId })
    }).catch(console.error);
  };

  const handleSaveFollowUpSettings = async (followUp: FollowUpSettings) => {
    const res = await fetch('/api/followup/settings', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ followUp, tenantId: session.activeTenantId })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.followUp) {
        setSettings((prev) => ({ ...prev, followUp: data.followUp }));
      }
    }
  };

  const handleRunFollowUpCheck = async (forceSimulate?: boolean) => {
    const res = await fetch('/api/followup/run-check', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ forceSimulate, tenantId: session.activeTenantId })
    });
    const data = await res.json();
    if (data.leads && Array.isArray(data.leads)) {
      setLeads(data.leads);
    }
    if (data.messages && Array.isArray(data.messages)) {
      setMessages(data.messages);
    }
    return {
      reactivatedCount: data.reactivatedCount || 0,
      message: data.message
    };
  };

  const handleToggleLeadFollowUp = async (leadId: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const cur = l.followUpStatus || { currentStep: 0, paused: false, completed: false };
        return {
          ...l,
          followUpStatus: { ...cur, paused: !cur.paused }
        };
      })
    );

    fetch(`/api/leads/${encodeURIComponent(leadId)}/followup/toggle`, {
      method: 'POST',
      headers: tenantHeaders()
    }).catch(console.error);
  };

  const handleTriggerLeadFollowUp = async (leadId: string) => {
    const res = await fetch('/api/followup/run-check', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify({ leadId, forceSimulate: true, tenantId: session.activeTenantId })
    });
    const data = await res.json();
    if (data.leads && Array.isArray(data.leads)) {
      setLeads(data.leads);
    }
    if (data.messages && Array.isArray(data.messages)) {
      setMessages(data.messages);
    }
  };

  const viewMetadata: Record<ArmNavTab, { title: string; subtitle: string }> = {
    today: {
      title: 'Hoy · Resumen Ejecutivo & Decisiones',
      subtitle: 'Métricas clave del día, acciones prioritarias requeridas y pulso en tiempo real'
    },
    outbox: {
      title: 'Bandeja de Aprobación · Outbox',
      subtitle: 'Escritorio de decisiones y revisión con un clic de secuencias redactadas por la IA'
    },
    tenants: {
      title: 'Clientes & Bases de Datos Independientes',
      subtitle: 'Super Admin · Aprovisionamiento físico de BDs aisladas, credenciales de clientes y Marca Blanca'
    },
    inbox: {
      title: 'Bandeja Omnicanal en Vivo',
      subtitle: 'WhatsApp API · Instagram · Messenger · TikTok · Google Ads · Meta Ads · Web'
    },
    pipeline: {
      title: 'Pipeline ARM & Agendamiento',
      subtitle: 'Embudo comercial autónomo con calificación y citas en tiempo real'
    },
    prospector: {
      title: 'Prospectador Web & Reactivador Outbound',
      subtitle: 'OpenStreetMap $0 Gratis · Google Maps B2B · Señales Web · Outreach con IA'
    },
    agent: {
      title: 'Estudio de Entrenamiento IA',
      subtitle: 'Playbooks por industria, catálogo, FAQs dinámicas y reglas de negocio'
    },
    integrations: {
      title: 'Hub de Canales, Ads & CRMs',
      subtitle: 'Conexión oficial Meta Developer, Google/Meta/TikTok Ads, Widget Web y Odoo/Perfex'
    }
  };

  const activeBrandName = settings.whiteLabel?.enabled
    ? settings.whiteLabel.brandName
    : 'A4R ARM';

  // Show guided step-by-step onboarding modal automatically on first visit for each workspace/user
  useEffect(() => {
    try {
      const key = `arm_onboarding_done_${session.activeTenantId}`;
      if (localStorage.getItem(key) !== 'true') {
        setIsOnboardingOpen(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [session.activeTenantId]);

  const handleCloseOnboarding = (dontShowAgain: boolean) => {
    setIsOnboardingOpen(false);
    if (dontShowAgain) {
      try {
        localStorage.setItem(`arm_onboarding_done_${session.activeTenantId}`, 'true');
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDark={isDark}
        setIsDark={setIsDark}
        settings={settings}
        leadsCount={leads.length}
        unreadCount={unreadCount}
        outboxPendingCount={outboxDrafts.filter((d) => d.status === 'pending_approval').length}
        session={session}
        tenants={tenants}
        onSwitchTenant={handleSwitchTenant}
        onOpenManual={() => setIsManualOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenLegal={() => handleOpenLegal('ai_policy')}
      />

      {/* Main Content Area offset by Left Vertical Sidebar on Desktop */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Desktop Top Workspace Context Bar */}
        <header className="hidden lg:flex h-14 px-6 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#090D16]/80 backdrop-blur-md items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {viewMetadata[activeTab].title}
            </h1>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {viewMetadata[activeTab].subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>
                {session.role === 'super_admin'
                  ? `BD: ${session.activeTenantId}.db.json`
                  : 'Entorno Dedicado Activo'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>WhatsApp & Ads Activos</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="uppercase">{settings.crm.crmType} Sync</span>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {activeTab === 'today' && (
            <TodayDashboard
              leads={leads}
              unreadCount={unreadCount}
              outboxDrafts={outboxDrafts}
              onNavigate={(tab) => setActiveTab(tab)}
              onApproveDraft={handleApproveDraft}
              onRejectDraft={handleRejectDraft}
              agentName={settings.agent?.agentName || 'Sofía'}
              companyName={settings.agent?.businessName || settings.name}
              specialization={settings.specialization}
              currency={settings.currency || 'USD'}
            />
          )}

          {activeTab === 'outbox' && (session.role === 'super_admin' || settings.modules?.outbox !== false) && (
            <OutboxDesk
              drafts={outboxDrafts}
              onApprove={handleApproveDraft}
              onReject={handleRejectDraft}
              onUpdateDraftText={handleUpdateDraftText}
              onApproveAllPending={handleApproveAllPendingDrafts}
              onOpenProspector={() => setActiveTab('prospector')}
              agentName={settings.agent?.agentName || 'Sofía'}
            />
          )}

          {activeTab === 'tenants' && session.role === 'super_admin' && (
            <SuperAdminTenants
              tenants={tenants}
              activeTenantId={session.activeTenantId}
              platformMode={settings.specialization}
              onSelectTenantWorkspace={(id) => {
                handleSwitchTenant(id);
                setActiveTab('inbox');
              }}
              onCreateTenant={handleCreateTenant}
              onUpdateTenant={handleUpdateTenant}
              onDeleteTenant={handleDeleteTenant}
              onRestoreTenantDb={handleRestoreTenantDb}
            />
          )}

          {activeTab === 'inbox' && (session.role === 'super_admin' || settings.modules?.inbox !== false) && (
            <LiveInbox
              leads={leads}
              selectedLeadId={selectedLeadId}
              onSelectLead={setSelectedLeadId}
              messages={messages}
              onSendMessage={handleSendMessage}
              onAddInternalNote={handleAddInternalNote}
              onDeleteInternalNote={handleDeleteInternalNote}
              onToggleAi={handleToggleAi}
              onUpdateStage={handleUpdateStage}
              onSyncCrm={handleSyncCrm}
              onSimulateIncoming={handleSimulateIncoming}
              quickReplies={settings.quickReplies || []}
              onSaveQuickReply={handleSaveQuickReply}
              onDeleteQuickReply={handleDeleteQuickReply}
              onResetQuickReplies={handleResetQuickReplies}
              availableTags={settings.availableTags || []}
              onToggleLeadTag={handleToggleLeadTag}
              onToggleLeadFollowUp={handleToggleLeadFollowUp}
              onTriggerLeadFollowUp={handleTriggerLeadFollowUp}
              companyName={settings.name || 'Tu Empresa'}
              advisorName={session.userName || 'Asesor Humano'}
            />
          )}

          {activeTab === 'pipeline' && (session.role === 'super_admin' || settings.modules?.pipeline !== false) && (
            <PipelineKanban
              leads={leads}
              onSelectLeadForChat={(id) => {
                setSelectedLeadId(id);
                setActiveTab('inbox');
              }}
              onUpdateStage={handleUpdateStage}
              onSyncCrm={handleSyncCrm}
              availableTags={settings.availableTags || []}
              onSaveTag={handleSaveTag}
              onDeleteTag={handleDeleteTag}
              onToggleLeadTag={handleToggleLeadTag}
            />
          )}

          {activeTab === 'prospector' && (session.role === 'super_admin' || settings.modules?.prospector !== false) && (
            <WebProspector
              onTransferToInbound={handleTransferToInbound}
              companyName={settings.name}
              advisorName={session.userName}
              specialization={settings.specialization}
            />
          )}

          {activeTab === 'agent' && (session.role === 'super_admin' || settings.modules?.agentStudio !== false) && (
            <AgentStudio
              settings={settings}
              onSaveAgent={handleSaveAgent}
              onTestAgent={handleTestAgent}
            />
          )}

          {activeTab === 'integrations' && (session.role === 'super_admin' || settings.modules?.integrations !== false) && (
            <IntegrationsHub
              settings={settings}
              onSaveMeta={handleSaveMeta}
              onSaveAds={handleSaveAds}
              onSaveWidget={handleSaveWidget}
              onSaveCrm={handleSaveCrm}
              onSaveCalendar={handleSaveCalendar}
              onTestCrmWebhook={handleTestCrmWebhook}
              onSaveQuickReply={handleSaveQuickReply}
              onDeleteQuickReply={handleDeleteQuickReply}
              onResetQuickReplies={handleResetQuickReplies}
              onSaveFollowUp={handleSaveFollowUpSettings}
              onRunFollowUpCheck={handleRunFollowUpCheck}
            />
          )}
        </main>

        {/* Compact Legal & Compliance Footer inside Sub-CRM Workspace */}
        <footer className="px-6 py-3 border-t border-slate-200/70 dark:border-slate-800/70 bg-white/60 dark:bg-[#090D16]/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} {activeBrandName} · Sub-Producto ARM con BDs Físicas Aisladas
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleOpenLegal('ai_policy')}
              className="hover:text-blue-500 font-semibold cursor-pointer"
            >
              Transparencia IA (Gemini)
            </button>
            <span>·</span>
            <button
              onClick={() => handleOpenLegal('privacy')}
              className="hover:text-blue-500 cursor-pointer"
            >
              Privacidad
            </button>
            <span>·</span>
            <button
              onClick={() => handleOpenLegal('terms')}
              className="hover:text-blue-500 cursor-pointer"
            >
              Términos
            </button>
            <span>·</span>
            <button
              onClick={() => handleOpenLegal('cookies')}
              className="hover:text-blue-500 cursor-pointer"
            >
              Cookies ({cookieConsent === 'all' ? 'Completas' : 'Esenciales'})
            </button>
          </div>
        </footer>
      </div>

      {/* Role-Segregated Interactive Manual Modal (Super Admin vs. Client) */}
      <ManualGuideModal
        isOpen={isManualOpen}
        onClose={() => setIsManualOpen(false)}
        specialization={settings.specialization}
        role={session.role}
        brandName={activeBrandName}
      />

      {/* First-Time Step-by-Step Guided Onboarding Modal */}
      <OnboardingWizardModal
        isOpen={isOnboardingOpen}
        onClose={handleCloseOnboarding}
        onNavigate={(tab) => setActiveTab(tab)}
        brandName={activeBrandName}
        userName={session.userName}
        companyName={settings.name}
      />

      {/* Multi-Tenant Login & Role Switcher Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        session={session}
        tenants={tenants}
        onLogin={handleLogin}
      />

      {/* Legal, Privacy, Cookie Policy & AI Transparency Modal */}
      <LegalComplianceModal
        isOpen={legalModalState.isOpen}
        onClose={() => setLegalModalState((prev) => ({ ...prev, isOpen: false }))}
        initialTab={legalModalState.tab}
        brandName={activeBrandName}
        specialization={settings.specialization}
        cookieConsentStatus={cookieConsent}
        onUpdateCookieConsent={handleSaveCookieConsent}
      />

      {/* Persistent Cookie & AI Disclosure Banner */}
      <CookieConsentBanner
        visible={cookieConsent === null}
        brandName={activeBrandName}
        onAcceptAll={() => handleSaveCookieConsent('all')}
        onAcceptEssential={() => handleSaveCookieConsent('essential')}
        onOpenLegalModal={handleOpenLegal}
      />
    </div>
  );
}

export default App;
