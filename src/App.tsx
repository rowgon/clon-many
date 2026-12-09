import React, { useState, useEffect, useCallback, useMemo } from 'react';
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
import { MetaSetupCopilot } from './components/ARM/MetaSetupCopilot';
import { ChangePasswordModal } from './components/ARM/ChangePasswordModal';
import { TeamManagementModal } from './components/ARM/TeamManagementModal';
import { AnalyticsDashboard } from './components/ARM/AnalyticsDashboard';
import { TeamRolesView } from './components/ARM/TeamRolesView';
import { ShieldCheck, Sun, Moon, KeyRound, BookOpen, LogOut } from 'lucide-react';
import { playArmSound } from './utils/audioAlert';
import { 
  Lead, 
  ChatMessage, 
  TenantSettings, 
  ChannelType, 
  CrmStage,
  AgentTraining,
  MetaSettings,
  WhatsAppTransportSettings,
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
  CrmTask,
  TaskAutomationRule,
  TenantSubUser,
  PLAN_PRESETS
} from './types/arm';

const INITIAL_SETTINGS: TenantSettings = {
  id: 'default',
  name: 'Mi Empresa',
  specialization: 'general_agency',
  currency: 'USD',
  whiteLabel: {
    enabled: false,
    brandName: 'A4R ARM',
    brandSubtitle: 'Agentic Relationship Mgmt',
    accentColor: '#F59E0B'
  },
  agent: {
    agentName: 'Sofía',
    businessName: 'Mi Empresa',
    tone: 'profesional',
    companyBrief: 'Configura aquí la descripción oficial de tu empresa, productos, servicios y propuesta de valor desde Estudio del Agente IA.',
    catalogPricing: `• Servicio / Producto 1: Configura tus precios aquí.
• Servicio / Producto 2: Configura tus planes aquí.`,
    faqList: [
      {
        id: 'faq-1',
        question: '¿Cuáles son sus horarios de atención?',
        answer: 'Nuestro asistente IA atiende consultas 24/7 y agenda citas en nuestro horario comercial.'
      },
      {
        id: 'faq-2',
        question: '¿Cómo puedo solicitar una cotización o agendar?',
        answer: 'Compárteme qué servicio o producto necesitas y con gusto te cotizo o agendo una reunión.'
      }
    ],
    qualificationQuestions: [
      '¿Qué servicio o producto específico estás buscando?',
      '¿En qué plazo te gustaría implementarlo o recibirlo?',
      '¿Cuál es tu presupuesto aproximado?'
    ],
    customRules: 'Responde de forma clara, amable y consultiva. Califica la necesidad del cliente y ofrece agendar una llamada.',
    geminiModel: 'gemini-2.5-flash'
  },
  meta: {
    phoneNumberId: '',
    wabaId: '',
    accessToken: '',
    verifyToken: 'a4r_arm_token_2026',
    coexistenceMode: true,
    connected: false
  },
  ads: {
    metaAdsVerifyToken: 'a4r_meta_ads_2026',
    googleAdsKey: 'a4r_google_key_2026',
    tiktokSecret: ''
  },
  widget: {
    mode: 'whatsapp_button',
    primaryColor: '#F59E0B',
    position: 'right',
    buttonText: '¿En qué podemos ayudarte?',
    greetingText: '¡Hola! Soy tu asistente virtual. ¿En qué te puedo ayudar hoy?',
    whatsappNumber: '',
    prefilledMessage: 'Hola, me gustaría recibir más información.'
  },
  crm: {
    crmType: 'custom',
    webhookUrl: '',
    syncOnBooking: true,
    syncOnQualification: true
  },
  calendar: {
    type: 'google_calendar',
    bookingUrl: '',
    availableDays: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    workingHours: { start: '09:00', end: '18:00' },
    meetingDurationMinutes: 30
  },
  roi: {
    hoursSaved: 0,
    qualifiedRatePercent: 0,
    avgResponseSeconds: 0,
    pipelineValueEstimated: 0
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

const INITIAL_TENANTS: TenantAccountSummary[] = [];

const INITIAL_LEADS: Lead[] = [];

const INITIAL_MESSAGES: ChatMessage[] = [];

export function App() {
  const [activeTab, setActiveTab] = useState<ArmNavTab>('today');
  const [isDark, setIsDark] = useState(true);
  const [isManualOpen, setIsManualOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isMetaCopilotOpen, setIsMetaCopilotOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [superAdminMode, setSuperAdminMode] = useState<'console' | 'workspace'>('console');
  const [tasks, setTasks] = useState<CrmTask[]>([]);
  const [taskRules, setTaskRules] = useState<TaskAutomationRule[]>([]);
  const [teamMembers, setTeamMembers] = useState<TenantSubUser[]>([]);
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

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem('arm_auth_session_v1'));
    } catch {
      return false;
    }
  });

  const [session, setSession] = useState<AuthSession>(() => {
    try {
      const raw = localStorage.getItem('arm_auth_session_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.session) return parsed.session;
      }
    } catch {
      // ignore
    }
    return {
      role: 'tenant_client',
      userEmail: '',
      userName: '',
      activeTenantId: 'default'
    };
  });

  const [tenants, setTenants] = useState<TenantAccountSummary[]>(INITIAL_TENANTS);
  const [settings, setSettings] = useState<TenantSettings>(INITIAL_SETTINGS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [outboxDrafts, setOutboxDrafts] = useState<OutboxDraft[]>([]);

  const unreadCount = leads.filter(
    (l) => l.aiPaused || l.crmStage === 'en_asesor' || l.crmStage === 'nuevo'
  ).length;

  const liveRoi = useMemo(() => {
    const aiMessages = messages.filter((m) => m.role === 'assistant');
    const qualifiedLeads = leads.filter(
      (l) =>
        l.qualification?.qualified ||
        Boolean(l.qualification?.budget) ||
        l.crmStage === 'cualificando' ||
        l.crmStage === 'cita_agendada' ||
        l.crmStage === 'ganado'
    );

    // Calculate real average AI response latency from user -> assistant message pairs
    const byLead: Record<string, ChatMessage[]> = {};
    for (const msg of messages) {
      if (!byLead[msg.leadId]) byLead[msg.leadId] = [];
      byLead[msg.leadId].push(msg);
    }
    const responseDiffsSec: number[] = [];
    for (const list of Object.values(byLead)) {
      const sorted = [...list].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      );
      for (let i = 1; i < sorted.length; i++) {
        if (sorted[i].role === 'assistant' && sorted[i - 1].role === 'user') {
          const diffSec = Math.round(
            (new Date(sorted[i].timestamp).getTime() - new Date(sorted[i - 1].timestamp).getTime()) / 1000
          );
          if (diffSec >= 1 && diffSec <= 300) {
            responseDiffsSec.push(diffSec);
          }
        }
      }
    }

    const avgResponseSeconds =
      responseDiffsSec.length > 0
        ? Math.round(responseDiffsSec.reduce((a, b) => a + b, 0) / responseDiffsSec.length)
        : 0;

    // Each AI reply saves ~4 min; each qualified/booked lead saves ~10 min of manual triage
    const totalMinutesSaved = aiMessages.length * 4 + qualifiedLeads.length * 10;
    const hoursSaved = Math.round((totalMinutesSaved / 60) * 10) / 10;

    const qualifiedRatePercent =
      leads.length > 0 ? Math.round((qualifiedLeads.length / leads.length) * 100) : 0;

    return { avgResponseSeconds, hoursSaved, qualifiedRatePercent };
  }, [leads, messages]);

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
    const isAdvisor = session.subRole === 'advisor';
    const isTabDisabled =
      (activeTab === 'inbox' && settings.modules?.inbox === false) ||
      (activeTab === 'pipeline' && settings.modules?.pipeline === false) ||
      (activeTab === 'prospector' && settings.modules?.prospector === false) ||
      (activeTab === 'agent' && (settings.modules?.agentStudio === false || isAdvisor)) ||
      (activeTab === 'integrations' && (settings.modules?.integrations === false || isAdvisor)) ||
      (activeTab === 'outbox' && settings.modules?.outbox === false) ||
      activeTab === 'tenants';

    if (isTabDisabled) {
      setActiveTab('today');
    }
  }, [activeTab, session.role, session.subRole, settings.modules]);

  // Load Master DB tenants list (Strictly for Super Admin)
  const fetchTenantsList = useCallback(async () => {
    if (session.role !== 'super_admin') return;
    try {
      const res = await fetch('/api/admin/tenants', {
        headers: tenantHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.tenants)) {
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

        try {
          const [tasksRes, teamRes] = await Promise.all([
            fetch('/api/tasks', { headers: tenantHeaders({ 'x-tenant-id': tenantId }) }),
            fetch('/api/team', { headers: tenantHeaders({ 'x-tenant-id': tenantId }) })
          ]);
          if (tasksRes.ok) {
            const tasksData = await tasksRes.json();
            setTasks(Array.isArray(tasksData.tasks) ? tasksData.tasks : []);
            setTaskRules(Array.isArray(tasksData.taskRules) ? tasksData.taskRules : []);
          }
          if (teamRes.ok) {
            const teamData = await teamRes.json();
            setTeamMembers(Array.isArray(teamData.subUsers) ? teamData.subUsers : []);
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
    if (!isAuthenticated) return;
    fetchTenantsList();
  }, [isAuthenticated, fetchTenantsList]);

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchTenantState(session.activeTenantId);
  }, [isAuthenticated, session.activeTenantId, fetchTenantState]);

  const handleSwitchTenant = (tenantId: string) => {
    setSession((prev) => ({
      ...prev,
      activeTenantId: tenantId,
      impersonating: prev.role === 'super_admin'
    }));
  };

  const handleAssignLead = async (leadId: string, assignedTo: string) => {
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, assignedTo } : l)));
    try {
      const res = await fetch(`/api/leads/${leadId}/assign`, {
        method: 'PATCH',
        headers: tenantHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ assignedTo })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.lead) {
          setLeads((prev) => prev.map((l) => (l.id === leadId ? data.lead : l)));
        }
      }
    } catch {
      // ignore
    }
  };

  const handleToggleTask = async (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const nextStatus: 'pending' | 'completed' = target.status === 'completed' ? 'pending' : 'completed';
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t)));
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: tenantHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.tasks)) setTasks(data.tasks);
      }
    } catch {
      // ignore
    }
  };

  const handleCreateTask = async (payload: { title: string; assignedTo: string; priority: 'alta' | 'media' | 'baja' }) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: tenantHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.tasks)) setTasks(data.tasks);
      }
    } catch {
      // ignore
    }
  };

  const handleToggleTaskRule = async (ruleId: string) => {
    const nextRules = taskRules.map((r) => (r.id === ruleId ? { ...r, active: !r.active } : r));
    setTaskRules(nextRules);
    try {
      const res = await fetch('/api/tasks/rules', {
        method: 'POST',
        headers: tenantHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ taskRules: nextRules })
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.taskRules)) setTaskRules(data.taskRules);
      }
    } catch {
      // ignore
    }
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

  const saveAuthStorage = (nextSession: AuthSession, token: string | null) => {
    try {
      localStorage.setItem('arm_auth_session_v1', JSON.stringify({ session: nextSession, token }));
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('arm_auth_session_v1');
    } catch {
      // ignore
    }
    setAuthToken(null);
    setIsAuthenticated(false);
    setSession({
      role: 'tenant_client',
      userEmail: '',
      userName: '',
      activeTenantId: 'default'
    });
    setActiveTab('today');
  };

  const handleChangeCredentials = async (payload: {
    newEmail?: string;
    currentPassword: string;
    newPassword: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    const endpoint =
      session.role === 'super_admin'
        ? '/api/admin/superadmin-credentials'
        : '/api/auth/change-password';

    try {
      const res = await fetch(endpoint, {
        method: 'PUT',
        headers: tenantHeaders(),
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || 'No se pudieron actualizar las credenciales.' };
      }
      if (session.role === 'super_admin' && data.userEmail) {
        const updatedSession: AuthSession = { ...session, userEmail: data.userEmail };
        setSession(updatedSession);
        saveAuthStorage(updatedSession, authToken);
      }
      return { ok: true };
    } catch {
      return { ok: false, error: 'Error de conexión con el servidor.' };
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
      setIsAuthenticated(true);
      saveAuthStorage(data.session, data.token || null);
      if (data.session.role === 'super_admin') {
        setSuperAdminMode('console');
      } else {
        setActiveTab('today');
      }
      return { ok: true };
    } catch {
      // Local fallback authentication
      if (email.toLowerCase().includes('admin') && password === 'admin2026') {
        const nextSession: AuthSession = {
          role: 'super_admin',
          userEmail: email,
          userName: 'Super Administrador',
          activeTenantId: 'default'
        };
        setSession(nextSession);
        setIsAuthenticated(true);
        saveAuthStorage(nextSession, null);
        return { ok: true };
      }
      const match = tenants.find(
        (t) => t.email.toLowerCase() === email.toLowerCase() && (t.password || 'cliente2026') === password
      );
      if (match) {
        if (match.status === 'suspended') {
          return { ok: false, error: 'Esta cuenta se encuentra suspendida por el administrador.' };
        }
        const nextSession: AuthSession = {
          role: 'tenant_client',
          userEmail: match.email,
          userName: match.name,
          activeTenantId: match.id
        };
        setSession(nextSession);
        setIsAuthenticated(true);
        saveAuthStorage(nextSession, null);
        setActiveTab('today');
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

  const handleSaveWhatsAppTransport = async (whatsappTransport: WhatsAppTransportSettings) => {
    setSettings((prev) => ({ ...prev, whatsappTransport }));
    await fetch('/api/settings/whatsapp', {
      method: 'POST',
      headers: tenantHeaders(),
      body: JSON.stringify(whatsappTransport)
    });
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
    },
    analytics: {
      title: 'Analítica & Gráficas CRM',
      subtitle: 'Embudo de conversión, canales de entrada, actividad semanal y desempeño por asesor'
    },
    team: {
      title: 'Equipo, Roles & Rendimiento',
      subtitle: 'Gestión de gerentes, asesores comerciales y métricas individuales'
    }
  };

  const activeBrandName = settings.whiteLabel?.enabled
    ? settings.whiteLabel.brandName
    : 'A4R ARM';

  // Show guided step-by-step onboarding modal automatically on first visit for each workspace/user
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const key = `arm_onboarding_done_${session.activeTenantId}`;
      if (localStorage.getItem(key) !== 'true') {
        setIsOnboardingOpen(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [isAuthenticated, session.activeTenantId]);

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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#090D16] text-slate-100">
        <LoginModal
          isOpen={true}
          canClose={false}
          brandName={activeBrandName}
          onClose={() => {}}
          session={session}
          tenants={tenants}
          onLogin={handleLogin}
        />
      </div>
    );
  }

  // Dedicated Global Console for Super Admin (separated from operational CRM view)
  if (session.role === 'super_admin' && superAdminMode === 'console') {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors flex flex-col">
        <header className="h-16 px-6 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0D121C]/90 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  {activeBrandName}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 text-[10px] font-bold uppercase">
                  Consola Global Super Admin
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Administración de Clientes, Planes, Bases de Datos Aisladas y Credenciales ({session.userEmail})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Cambiar tema"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsChangePasswordOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden sm:inline">Credenciales</span>
            </button>
            <button
              onClick={() => setIsManualOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-bold text-amber-700 dark:text-amber-300 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Manual</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-500/25 bg-rose-500/10 hover:bg-rose-500/20 text-xs font-bold text-rose-600 dark:text-rose-400 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Salir</span>
            </button>
          </div>
        </header>

        <main className="flex-1">
          <SuperAdminTenants
            tenants={tenants}
            activeTenantId={session.activeTenantId}
            platformMode={settings.specialization}
            onSelectTenantWorkspace={(id) => {
              handleSwitchTenant(id);
              setSuperAdminMode('workspace');
              setActiveTab('today');
            }}
            onCreateTenant={handleCreateTenant}
            onUpdateTenant={handleUpdateTenant}
            onDeleteTenant={handleDeleteTenant}
            onRestoreTenantDb={handleRestoreTenantDb}
            onOpenSuperAdminCredentials={() => setIsChangePasswordOpen(true)}
            authToken={authToken}
          />
        </main>

        <ManualGuideModal
          isOpen={isManualOpen}
          onClose={() => setIsManualOpen(false)}
          specialization={settings.specialization}
          role={session.role}
          brandName={activeBrandName}
        />
        <ChangePasswordModal
          isOpen={isChangePasswordOpen}
          onClose={() => setIsChangePasswordOpen(false)}
          role={session.role}
          currentEmail={session.userEmail}
          onSubmit={handleChangeCredentials}
        />
        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          brandName={activeBrandName}
          session={session}
          tenants={tenants}
          onLogin={handleLogin}
        />
      </div>
    );
  }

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
        liveRoi={liveRoi}
        session={session}
        tenants={tenants}
        onSwitchTenant={handleSwitchTenant}
        onOpenManual={() => setIsManualOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenChangePassword={() => setIsChangePasswordOpen(true)}
        onOpenTeam={() => setIsTeamModalOpen(true)}
        onBackToGlobalConsole={
          session.role === 'super_admin' ? () => setSuperAdminMode('console') : undefined
        }
        onLogout={handleLogout}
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
              tasks={tasks}
              taskRules={taskRules}
              teamMembers={teamMembers}
              isManagerOrAdmin={session.role === 'super_admin' || session.subRole !== 'advisor'}
              onToggleTask={handleToggleTask}
              onCreateTask={handleCreateTask}
              onToggleRule={handleToggleTaskRule}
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
              onOpenSuperAdminCredentials={() => setIsChangePasswordOpen(true)}
              authToken={authToken}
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
              teamMembers={teamMembers}
              onAssignLead={handleAssignLead}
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
              isSuperAdmin={session.role === 'super_admin'}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsDashboard
              leads={leads}
              tasks={tasks}
              teamMembers={teamMembers}
              currency={settings.currency || 'USD'}
            />
          )}

          {activeTab === 'team' && (session.role === 'super_admin' || session.subRole !== 'advisor') && (
            <TeamRolesView
              teamMembers={teamMembers}
              leads={leads}
              tasks={tasks}
              onOpenTeamModal={() => setIsTeamModalOpen(true)}
              canManageTeam={session.role === 'super_admin' || session.subRole !== 'advisor'}
            />
          )}

          {activeTab === 'integrations' && (session.role === 'super_admin' || settings.modules?.integrations !== false) && (
            <IntegrationsHub
              settings={settings}
              onSaveMeta={handleSaveMeta}
              onSaveWhatsAppTransport={handleSaveWhatsAppTransport}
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
              onOpenMetaCopilot={() => setIsMetaCopilotOpen(true)}
              isSuperAdmin={session.role === 'super_admin'}
              tenantHeaders={tenantHeaders}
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

      {/* Interactive Meta & WhatsApp Setup Copilot Drawer (Gemini / Meta Muse / $0 Guide) */}
      <MetaSetupCopilot
        isOpen={isMetaCopilotOpen}
        onClose={() => setIsMetaCopilotOpen(false)}
        brandName={activeBrandName}
        verifyToken={settings.meta?.verifyToken}
        metaAdsVerifyToken={settings.ads?.metaAdsVerifyToken}
      />

      {/* Multi-Tenant Login & Role Switcher Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        session={session}
        tenants={tenants}
        onLogin={handleLogin}
      />

      {/* Change Password / Super Admin Credentials Modal */}
      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
        role={session.role}
        currentEmail={session.userEmail}
        onSubmit={handleChangeCredentials}
      />

      {/* Team Sub-Users (Managers & Advisors) Modal */}
      <TeamManagementModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        companyName={settings.agent.businessName || settings.name}
        tenantHeaders={tenantHeaders}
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
