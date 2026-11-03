export type NodeType =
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
  | 'workspace_email';

export interface FlowNode {
  id: string;
  type: NodeType;
  title: string;
  description: string;
  position: { x: number; y: number };
  data: {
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
    // Delay config
    delayValue?: number;
    delayUnit?: 'hours' | 'days';
    cloudTasksQueue?: string;
    // Router condition config
    conditionType?: 'appointment_booked' | 'lead_qualified' | 'time_selected';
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
  };
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string; // e.g. 'out', 'yes', 'no', 'route-call', 'route-wa', 'route-email'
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
  source: 'gemini_whatsapp' | 'manual';
}

export interface Lead {
  id: string;
  tenantId: string;
  fullName: string;
  phone: string;
  email?: string;
  lastCustomerMessageAt: string;
  crmStage: string;
  hasAppointment: boolean;
  appointmentId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isTemplate?: boolean;
  templatePayload?: any;
  toolCall?: {
    name: string;
    args: any;
    result?: any;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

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
}

export interface MetaChannelsState {
  isConnected: boolean;
  facebookPageName?: string;
  instagramAccount?: string;
  whatsappBusinessNumber?: string;
  webhookStatus: 'active' | 'pending' | 'error';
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
