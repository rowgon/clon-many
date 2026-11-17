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
  | 'agency_b2b';

export interface WhiteLabelBranding {
  enabled: boolean;
  brandName: string;
  brandSubtitle: string;
  logoUrl?: string;
  accentColor: string;
  secondaryColor?: string;
}

export interface TenantAccountSummary {
  id: string;
  name: string;
  email: string;
  password?: string;
  status: 'active' | 'suspended';
  industry: IndustryTemplateId;
  currency: 'USD' | 'MXN' | 'BS';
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
  whiteLabel?: WhiteLabelBranding;
  agent: AgentTraining;
  meta: MetaSettings;
  ads: AdsIntegrationsSettings;
  widget: WidgetSettings;
  crm: ExternalCrmSettings;
  calendar: CalendarSettings;
  roi: RoiMetrics;
  quickReplies?: QuickReplyTemplate[];
  availableTags?: LeadTagDefinition[];
  followUp?: FollowUpSettings;
}

export interface TenantDatabaseFile {
  tenantId: string;
  updatedAt: string;
  settings: TenantSettings;
  leads: Lead[];
  messages: ChatMessage[];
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

