export type NodeType =
  | 'channel_source'
  | 'ai_commercial_hub'
  | 'closing_funnel'
  | 'trigger_whatsapp'
  | 'trigger_google_sheets'
  | 'basic_router'
  | 'synthflow_ai_call'
  | 'gemini_agent'
  | 'whatsapp_send_message'
  | 'cloud_tasks_wait'
  | 'router_condition'
  | 'meta_template_hsm'
  | 'google_calendar'
  | 'cloud_sql_crm'
  | 'google_sheets_update'
  | 'workspace_email'
  | 'manychat_action'
  | 'randomizer';

export type OriginSourceType =
  | 'Meta / Google Ads'
  | 'Sitio + SEO / AEO'
  | 'Portales inmobiliarios'
  | 'Redes sociales'
  | 'WhatsApp'
  | 'Llamadas';

export type CommercialFunnelStage = 'Cita' | 'Visita' | 'Apartado' | 'Firma';

export type ChannelType = 'whatsapp' | 'instagram' | 'messenger' | 'tiktok' | 'sms' | 'email';

export interface MessageButton {
  id: string;
  label: string;
  type: 'reply' | 'url' | 'flow' | 'call';
  value?: string;
}

export interface StartingTriggerItem {
  id: string;
  channel: ChannelType | 'sheets';
  type: 'keyword' | 'ig_comment' | 'tiktok_comment' | 'new_follower' | 'ref_url' | 'ad_click' | 'qr_code' | 'sheets_row';
  label: string;
  keywords?: string[];
}

export interface FlowNode {
  id: string;
  type: NodeType;
  title: string;
  description: string;
  position: { x: number; y: number };
  stats?: {
    sent?: number;
    deliveredRate?: string;
    clickedRate?: string;
  };
  data: {
    // ManyChat Starting Step triggers
    triggers?: StartingTriggerItem[];
    // ManyChat Send Message buttons & media
    channel?: ChannelType;
    buttons?: MessageButton[];
    quickReplies?: string[];
    typingDelaySec?: number;
    mediaType?: 'none' | 'image' | 'audio' | 'video' | 'file';
    mediaUrl?: string;
    // ManyChat Action block
    actionType?: 'add_tag' | 'remove_tag' | 'set_custom_field' | 'notify_admin' | 'assign_agent';
    tagName?: string;
    customFieldKey?: string;
    customFieldValue?: string;
    // ManyChat Randomizer (A/B Split)
    randomizerRatioA?: number;
    randomizerRatioB?: number;
    // Google Sheets Watch Rows Trigger config (A4R México Blueprint)
    spreadsheetId?: string;
    sheetName?: string;
    sharedDrive?: string;
    columnMappings?: {
      platform?: string; // Columna A
      date?: string;     // Columna B
      fullName?: string; // Columna C
      phone?: string;    // Columna D
      email?: string;    // Columna E
      company?: string;  // Columna F
    };
    // Basic Router multi-branch config
    routerBranches?: Array<{
      id: string;
      label: string;
      description?: string;
    }>;
    // Synthflow AI Phone Calling config
    synthflowModelId?: string;
    synthflowGreeting?: string;
    synthflowPrompt?: string;
    synthflowLeadEmail?: string;
    synthflowLeadTimezone?: string;
    synthflowCustomVars?: Array<{ key: string; value: string }>;
    // WhatsApp Send Message
    waRecipientPhone?: string;
    waMessageBody?: string;
    // Google Sheets Update Row config
    updateSpreadsheetId?: string;
    updateSheetName?: string;
    updateRowNumber?: string;
    updateStatusColumn?: string;
    updateStatusValue?: string;
    // Gemini agent config
    systemPrompt?: string;
    model?: string;
    tools?: string[];
    isWithin24h?: boolean;
    aiGoal?: string;
    // Delay config
    delayValue?: number;
    delayUnit?: 'hours' | 'days' | 'minutes';
    cloudTasksQueue?: string;
    // Router condition config
    conditionType?: 'appointment_booked' | 'lead_qualified' | 'time_selected' | 'has_tag' | 'custom_field_equals' | 'within_24h_window';
    conditionValue?: string;
    // Meta template config
    templateName?: string;
    templateLanguage?: string;
    templateBody?: string;
    templateVariables?: string[];
    // Calendar config
    calendarId?: string;
    slotDuration?: number;
    // CRM config
    crmStage?: string;
    // Email config
    emailSubject?: string;
    emailTo?: string;
    emailBody?: string;
    // "Muchos canales. Una sola operación." Convergent Hub config
    sourceChannelName?: OriginSourceType;
    attributionTag?: string;
    hubSubmodules?: string[];
    funnelStages?: string[];
    citasCount?: number;
    visitasCount?: number;
    apartadosCount?: number;
    firmasCount?: number;
    // Client-customizable step toggle & CRM Outbound Webhook config
    enabled?: boolean;
    crmWebhookUrl?: string;
    crmPayloadFields?: string[];
  };
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string; // e.g. 'out', 'yes', 'no', 'route-call', 'route-wa', 'route-email', 'route-a', 'route-b'
  label?: string;
}

export interface Appointment {
  id: string;
  tenantId: string;
  fullName: string;
  email: string;
  phone: string;
  startDateTime: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
  source: 'gemini_whatsapp' | 'manual' | 'ai_agent';
}

export interface Lead {
  id: string;
  tenantId: string;
  fullName?: string;
  name?: string;
  phone: string;
  email?: string;
  lastCustomerMessageAt?: string;
  lastInteraction?: string;
  crmStage?: string;
  stage?: string;
  hasAppointment?: boolean;
  within24hWindow?: boolean;
  appointmentId?: string;
  appointmentDate?: string;
  // ManyChat Audience / Contact extended properties
  channel?: ChannelType;
  avatarColor?: string;
  instagramHandle?: string;
  tags?: string[];
  customFields?: Record<string, string | number>;
  subscribedAt?: string;
  optInStatus?: 'subscribed' | 'unsubscribed';
  botPaused?: boolean;
  assignedAgent?: string;
  // "Una sola operación" Attribution & Full Funnel History
  originSource?: OriginSourceType;
  commercialStage?: CommercialFunnelStage;
  journeyHistory?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'note';
  content: string;
  timestamp: string;
  senderName?: string;
  isTemplate?: boolean;
  templatePayload?: any;
  buttons?: string[];
  toolCall?: {
    name: string;
    args: any;
    result?: any;
  };
}

export interface GrowthTool {
  id: string;
  tenantId?: string;
  name: string;
  type:
    | 'ig_comment_to_dm'
    | 'ig_story_reply'
    | 'fb_comment_to_messenger'
    | 'whatsapp_ref_url'
    | 'keyword_rule'
    | 'ig_comment'
    | 'fb_comment'
    | 'keyword'
    | 'wa_link'
    | 'qr_code'
    | 'web_widget';
  channel: ChannelType;
  status: 'active' | 'draft';
  keywords: string[];
  triggerKeywords?: string[];
  postTitle?: string;
  autoPublicReply?: string;
  publicReplyText?: string;
  autoDmMessage: string;
  autoDmText?: string;
  autoAddTag?: string;
  linkedFlowName?: string;
  impressions: number;
  optIns: number;
  conversionRate: string;
  createdAt?: string;
}

export interface BroadcastCampaign {
  id: string;
  tenantId?: string;
  name: string;
  channel: ChannelType;
  status: 'sent' | 'scheduled' | 'draft';
  targetTags: string[];
  messagePreview: string;
  messageText?: string;
  templateName?: string;
  buttons?: string[];
  audienceCount?: number;
  sentCount: number;
  deliveredRate: string;
  readRate: string;
  clickRate: string;
  scheduledAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type CrmDestinationMode = 'our_crm' | 'client_crm' | 'both_crms';

export type ClientCrmPlatform =
  | 'HubSpot'
  | 'GoHighLevel'
  | 'Tokko Broker'
  | 'EasyBroker'
  | 'Pipedrive'
  | 'Zoho CRM'
  | 'Salesforce'
  | 'Webhook Propio';

export interface TenantInfo {
  id: string;
  name: string;
  industry: string;
  currency: string;
  defaultSlots: string[];
  knowledgeBase: Array<{ id: string; title: string; content: string }>;
  systemPrompt: string;
  // Step 3 Training Fields
  toneOfVoice?: string;
  servicesPricing?: string;
  faqList?: FaqItem[];
  whatsappNumber?: string;
  businessMode?: string;
  // Client Login Credentials & Multi-Tenant Isolation
  loginEmail?: string;
  loginPassword?: string;
  contactPerson?: string;
  // Dual CRM Destination ("su CRM o el de nosotros")
  crmDestinationMode?: CrmDestinationMode;
  clientCrmPlatform?: ClientCrmPlatform;
  clientCrmWebhookUrl?: string;
  clientCrmApiKey?: string;
  ourCrmWebhookUrl?: string;
  ourCrmWorkspaceId?: string;
}

export interface MetaChannelsState {
  isConnected: boolean;
  facebookPageName?: string;
  facebookPageId?: string;
  facebookAccessToken?: string;
  facebookConnected?: boolean;
  instagramAccount?: string;
  instagramPageId?: string;
  instagramConnected?: boolean;
  whatsappBusinessNumber?: string;
  whatsappPhoneNumberId?: string;
  whatsappWabaId?: string;
  whatsappAccessToken?: string;
  whatsappMode?: 'coexistence' | 'cloud_api' | 'ycloud';
  whatsappConnected?: boolean;
  webhookStatus: 'active' | 'pending' | 'error' | 'ready';
  webhookUrl?: string;
  verifyToken?: string;
  lastSyncAt?: string;
}

export interface GoogleIntegrationState {
  isConnected: boolean;
  connectedEmail?: string;
  calendarName?: string;
  calendarId?: string;
  calendarSyncEnabled: boolean;
  gmailSyncEnabled: boolean;
  lastSyncAt?: string;
}

// HSM Template Management Types (Meta WhatsApp API)
export interface HsmTemplate {
  id: string;
  tenantId: string;
  name: string;
  language: string; // e.g. 'es_MX'
  category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION';
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
  bodyText: string;
  sampleVariables: string[];
  metaTemplateId?: string;
  createdAt: string;
  approvedAt?: string;
}

// RLS Simulation Types
export interface RlsSimulationResult {
  currentSessionTenant: string;
  executedQuery: string;
  returnedRowsCount: number;
  data: any[];
  rlsBlockedRowsCount: number;
  leakPrevented: boolean;
  policyEnforced?: string;
  rlsEnabled?: boolean;
  contextInjection?: string;
  warning?: string;
  explanation?: string;
}
