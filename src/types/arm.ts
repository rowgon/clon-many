import type { HsmTemplate } from './flow';

export type ChannelType = 
  | 'whatsapp' 
  | 'instagram' 
  | 'facebook' 
  | 'tiktok' 
  | 'web' 
  | 'meta_ads' 
  | 'google_ads';

export type CrmStage = 
  | 'nuevo' 
  | 'cualificando' 
  | 'cita_agendada' 
  | 'en_asesor' 
  | 'ganado';

export type IndustryTemplateId =
  | 'real_estate_mexico'
  | 'dental_clinic'
  | 'optical_center'
  | 'photo_events'
  | 'auto_repair'
  | 'agency_b2b'
  | 'custom';

export interface WhiteLabelBranding {
  enabled: boolean;
  brandName: string;
  brandSubtitle: string;
  logoUrl?: string;
  accentColor: string;
  secondaryColor?: string;
}

export type TenantPlanId = 'starter' | 'pro' | 'enterprise' | 'custom';

export interface TenantModulesConfig {
  inbox: boolean;        // Bandeja Omnicanal Inbound (WhatsApp / Web / Redes)
  pipeline: boolean;     // Pipeline Comercial Kanban
  prospector: boolean;   // Prospectador Web Outbound (Maps, Bases, Redes, Guiones)
  agentStudio: boolean;  // Estudio del Agente IA (Gemini 4 Hydrogen)
  integrations: boolean; // Hub de Conexiones & Ads (Meta, Google, TikTok, CRM)
  outbox?: boolean;      // Bandeja de Aprobación Outbox & Señales
}

export const PLAN_PRESETS: Record<TenantPlanId, {
  id: TenantPlanId;
  name: string;
  badge: string;
  tagline: string;
  priceMonthlyUSD: number;
  color: string;
  modules: TenantModulesConfig;
  features: string[];
}> = {
  starter: {
    id: 'starter',
    name: 'Plan Starter',
    badge: 'Básico',
    tagline: 'Atención Inbound esencial para agentes individuales',
    priceMonthlyUSD: 29,
    color: 'slate',
    modules: {
      inbox: true,
      pipeline: true,
      prospector: false,
      agentStudio: false,
      integrations: false
    },
    features: [
      'Bandeja Omnicanal WhatsApp & Web',
      'Pipeline Comercial Kanban',
      'Base de datos física independiente',
      'Seguimientos y notas manuales'
    ]
  },
  pro: {
    id: 'pro',
    name: 'Plan Pro / Growth',
    badge: 'Recomendado',
    tagline: 'Inbound + Prospectador Web Outbound + Agente Gemini 4',
    priceMonthlyUSD: 79,
    color: 'amber',
    modules: {
      inbox: true,
      pipeline: true,
      prospector: true,
      agentStudio: true,
      integrations: false
    },
    features: [
      'Todo lo del Plan Starter',
      'Prospectador Web Outbound (Maps, Bases de datos, Redes)',
      'Estudio del Agente IA con Gemini 4 Hydrogen',
      'Biblioteca de guiones de venta y tareas programadas',
      'Cualificación autónoma de prospectos'
    ]
  },
  enterprise: {
    id: 'enterprise',
    name: 'Plan Enterprise / Agencia',
    badge: 'Todo Incluido',
    tagline: 'Suite completa omnicanal, pauta publicitaria y webhooks CRM',
    priceMonthlyUSD: 149,
    color: 'emerald',
    modules: {
      inbox: true,
      pipeline: true,
      prospector: true,
      agentStudio: true,
      integrations: true
    },
    features: [
      'Todo lo del Plan Pro',
      'Hub de Conexiones & Ads (Meta Ads, Google Ads, TikTok)',
      'Google Maps Places API integrada para B2B',
      'Sincronización Webhook CRM (Odoo / Perfex / Custom)',
      'Marca Blanca (White-Label) completa con logo propio'
    ]
  },
  custom: {
    id: 'custom',
    name: 'Plan Personalizado',
    badge: 'A Medida',
    tagline: 'Selección quirúrgica de módulos según contrato',
    priceMonthlyUSD: 0,
    color: 'blue',
    modules: {
      inbox: true,
      pipeline: true,
      prospector: false,
      agentStudio: false,
      integrations: false
    },
    features: [
      'Módulos habilitados manualmente por el Super Administrador'
    ]
  }
};

export type TenantUserRole = 'manager' | 'advisor';

export interface TenantSubUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: TenantUserRole;
  active: boolean;
  createdAt: string;
}

export type BillingStatus = 'paid' | 'pending' | 'overdue' | 'trial';

export interface BillingInvoice {
  id: string;
  tenantId: string;
  tenantName: string;
  amountUsd: number;
  concept: string;
  status: 'paid' | 'pending' | 'overdue';
  billingMonth: string;
  paymentMethod?: string;
  paidAt?: string;
  createdAt: string;
}

export interface TenantAccountSummary {
  id: string;
  name: string;
  email: string;
  password?: string;
  status: 'active' | 'suspended';
  industry: IndustryTemplateId;
  currency: 'USD' | 'MXN' | 'BS';
  plan?: TenantPlanId;
  modules?: TenantModulesConfig;
  subUsers?: TenantSubUser[];
  monthlyFeeUsd?: number;
  billingStatus?: BillingStatus;
  nextBillingDate?: string;
  adminNotes?: string;
  dbFilePath: string;
  dbSizeBytes: number;
  dbStatus: 'healthy' | 'recovered_from_backup' | 'error';
  lastBackupAt: string;
  createdAt: string;
  leadsCount: number;
  appointmentsCount: number;
  whiteLabel: WhiteLabelBranding;
}

export interface AuthSession {
  role: 'super_admin' | 'tenant_client';
  subRole?: 'owner' | 'manager' | 'advisor';
  userEmail: string;
  userName: string;
  activeTenantId: string;
  impersonating?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LeadQualification {
  budget?: string;
  urgency?: string;
  interestService?: string;
  locationOrZone?: string;
  qualified?: boolean;
  notes?: string;
  rawAnswers?: Record<string, string>;
}

export interface Appointment {
  id: string;
  leadId: string;
  tenantId: string;
  fullName: string;
  email: string;
  phone: string;
  startDateTime: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  calendarLink?: string;
  createdAt: string;
  source: ChannelType;
}

export interface InternalNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface QuickReplyTemplate {
  id: string;
  shortcut: string;
  title: string;
  content: string;
  category?: string;
}

export interface LeadTagDefinition {
  id: string;
  name: string;
  color: string;
  description?: string;
}

export interface FollowUpStep {
  id: string;
  delayHours: number;
  message: string;
  active: boolean;
}

export interface FollowUpSettings {
  enabled: boolean;
  steps: FollowUpStep[];
  excludedStages: CrmStage[];
}

export interface LeadFollowUpStatus {
  currentStep: number;
  lastFollowUpAt?: string;
  paused?: boolean;
  completed?: boolean;
}

export interface Lead {
  id: string;
  tenantId: string;
  fullName: string;
  phone: string;
  email: string;
  channel: ChannelType;
  crmStage: CrmStage;
  qualification: LeadQualification;
  appointment?: Appointment | null;
  internalNotes?: InternalNote[];
  tags?: string[];
  followUpStatus?: LeadFollowUpStatus;
  aiPaused: boolean;
  crmSynced: boolean;
  assignedTo?: string;
  lastMessageText: string;
  lastMessageAt: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  leadId: string;
  role: 'user' | 'assistant' | 'advisor' | 'system';
  text: string;
  timestamp: string;
  channel: ChannelType;
  isAudio?: boolean;
  audioDurationSeconds?: number;
  isInternalNote?: boolean;
  internalAuthor?: string;
  isFollowUp?: boolean;
  followUpStepNumber?: number;
  toolCall?: {
    toolName: string;
    args: any;
    result: any;
  };
}

export interface WidgetSettings {
  mode: 'whatsapp_button' | 'web_chat';
  primaryColor: string;
  position: 'right' | 'left';
  buttonText: string;
  greetingText: string;
  whatsappNumber: string;
  prefilledMessage: string;
}

export type WhatsAppProviderType =
  | 'whatsapp_web_qr'
  | 'whatsapp_mcp_bridge'
  | 'custom_bridge'
  | 'simulated'
  | 'meta_cloud';

export interface WhatsAppTransportSettings {
  provider: WhatsAppProviderType;
  bridgeUrl?: string;
  bridgeToken?: string;
  senderPhone?: string;
  webhookSecret?: string;
}

export interface MetaSettings {
  phoneNumberId: string;
  wabaId: string;
  accessToken: string;
  verifyToken: string;
  coexistenceMode: boolean;
  connected: boolean;
}

export interface AdsIntegrationsSettings {
  metaAdsVerifyToken: string;
  googleAdsKey: string;
  tiktokSecret: string;
  googleMapsApiKey?: string;
}

export interface ExternalCrmSettings {
  crmType: 'odoo' | 'perfex' | 'custom';
  webhookUrl: string;
  apiToken?: string;
  syncOnBooking: boolean;
  syncOnQualification: boolean;
  lastSyncStatus?: 'success' | 'failed' | 'pending';
  lastSyncAt?: string;
}

export interface CalendarSettings {
  type: 'google_calendar' | 'calendly' | 'internal';
  bookingUrl: string;
  availableDays: string[];
  workingHours: { start: string; end: string };
  meetingDurationMinutes: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  tags?: string[];
}

export interface AgentKitSnapshot {
  version: string;
  generatedAt: string;
  business: {
    tenantId: string;
    name: string;
    brief: string;
    catalogPricing: string;
    tone: string;
  };
  prompts: {
    agentName: string;
    systemPrompt: string;
    qualificationQuestions: string[];
    customRules: string;
    geminiModel: string;
  };
  knowledge: {
    faqList: FaqItem[];
    articles: KnowledgeArticle[];
  };
  memory: {
    totalContacts: number;
    activeConversations: number;
  };
}

export interface AgentTraining {
  agentName: string;
  businessName: string;
  tone: 'amable' | 'profesional' | 'consultivo' | 'persuasivo';
  catalogPricing: string;
  companyBrief: string;
  faqList: FaqItem[];
  qualificationQuestions: string[];
  customRules: string;
  geminiModel: string;
  knowledgeBase?: KnowledgeArticle[];
}

export interface RoiMetrics {
  hoursSaved: number;
  qualifiedRatePercent: number;
  avgResponseSeconds: number;
  pipelineValueEstimated: number;
}

export interface TenantSettings {
  id: string;
  name: string;
  specialization: 'real_estate_mexico' | 'general_agency';
  currency: 'USD' | 'MXN' | 'BS';
  plan?: TenantPlanId;
  modules?: TenantModulesConfig;
  whiteLabel?: WhiteLabelBranding;
  agent: AgentTraining;
  meta: MetaSettings;
  whatsappTransport?: WhatsAppTransportSettings;
  ads: AdsIntegrationsSettings;
  widget: WidgetSettings;
  crm: ExternalCrmSettings;
  calendar: CalendarSettings;
  roi: RoiMetrics;
  quickReplies?: QuickReplyTemplate[];
  availableTags?: LeadTagDefinition[];
  followUp?: FollowUpSettings;
}

export type TaskTriggerEvent =
  | 'manual'
  | 'lead_created'
  | 'stage_cualificando'
  | 'stage_cita_agendada'
  | 'stage_en_asesor'
  | 'stage_ganado';

export interface CrmTask {
  id: string;
  title: string;
  leadId?: string;
  leadName?: string;
  assignedTo: string;
  dueAt: string;
  priority: 'alta' | 'media' | 'baja';
  status: 'pending' | 'completed';
  triggerEvent: TaskTriggerEvent;
  createdAt: string;
}

export interface TaskAutomationRule {
  id: string;
  name: string;
  triggerEvent: TaskTriggerEvent;
  taskTitleTemplate: string;
  defaultAssignee: string;
  dueInHours: number;
  priority: 'alta' | 'media' | 'baja';
  active: boolean;
}

export interface TenantDatabaseFile {
  tenantId: string;
  updatedAt: string;
  settings: TenantSettings;
  leads: Lead[];
  messages: ChatMessage[];
  outbox?: OutboxDraft[];
  tasks?: CrmTask[];
  taskRules?: TaskAutomationRule[];
  hsmTemplates?: HsmTemplate[];
  processedWebhookIds?: string[];
}

export interface WebSignalObservation {
  code: string;
  label: string;
  impact: 'positive' | 'negative' | 'neutral';
  evidence?: string;
}

export interface ScannedWebSignals {
  hasWhatsApp: boolean;
  whatsAppNumber?: string | null;
  hasOnlineBooking: boolean;
  bookingProvider?: string | null;
  runsAds: boolean;
  adNetworks?: string[];
  techStack?: string[];
  detectedEmails?: string[];
  decisionMakers?: string[];
  fitScore: number;
  signals: WebSignalObservation[];
  scannedAt: string;
}

export interface OutboxDraft {
  id: string;
  prospectId?: string;
  recipientName: string;
  companyName: string;
  channel: 'whatsapp' | 'email' | 'linkedin';
  recipientTarget: string; // phone number, email, or profile URL
  city?: string;
  website?: string;
  decisionMaker?: string;
  fitScore: number;
  signals: WebSignalObservation[];
  generatedSubject?: string;
  generatedMessage: string;
  status: 'pending_approval' | 'approved' | 'rejected' | 'sent';
  createdAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
}

export interface ProspectContact {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  companyOrNiche: string;
  source: 'database_import' | 'google_maps' | 'linkedin' | 'instagram' | 'facebook';
  status: 'pending' | 'contacted' | 'responded' | 'converted' | 'discarded';
  lastContactedAt?: string;
  notes?: string;
  tags?: string[];
  assignedScriptId?: string;
  convertedLeadId?: string;
}

export interface GoogleMapsPlace {
  id: string;
  name: string;
  category: string;
  address: string;
  phone?: string;
  rating?: number;
  reviewsCount?: number;
  website?: string;
  placeUrl?: string;
  isOpenNow?: boolean;
}

export interface OutreachScript {
  id: string;
  title: string;
  niche: 'barbershop' | 'real_estate' | 'medical' | 'agency_b2b' | 'general';
  channel: 'whatsapp' | 'instagram_dm' | 'linkedin' | 'email';
  content: string;
  description?: string;
  isCustom?: boolean;
}

export interface ScheduledOutreachTask {
  id: string;
  name: string;
  targetSource: 'database' | 'google_maps' | 'social_media';
  totalLeads: number;
  processedLeads: number;
  status: 'queued' | 'running' | 'completed' | 'paused';
  delaySeconds: number;
  scheduledFor: string;
  scriptId: string;
  createdAt: string;
  lastRunAt?: string;
  logs?: string[];
}

