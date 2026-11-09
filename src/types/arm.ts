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
  aiPaused: boolean;
  crmSynced: boolean;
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
  agent: AgentTraining;
  meta: MetaSettings;
  ads: AdsIntegrationsSettings;
  widget: WidgetSettings;
  crm: ExternalCrmSettings;
  calendar: CalendarSettings;
  roi: RoiMetrics;
}
