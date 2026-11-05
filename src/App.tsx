import React, { useState, useEffect } from 'react';
import {
  ManyChatSidebar,
  ManyChatTab,
  SettingsSubTab,
} from './components/ManyChatSidebar';
import { AppTab } from './components/TopBar';
import { ManyChatHome } from './components/Home/ManyChatHome';
import { ManyChatContacts } from './components/Contacts/ManyChatContacts';
import { ManyChatLiveChat } from './components/LiveChat/ManyChatLiveChat';
import { ManyChatGrowthTools } from './components/GrowthTools/ManyChatGrowthTools';
import { ManyChatBroadcasts } from './components/Broadcasts/ManyChatBroadcasts';
import { Canvas } from './components/FlowCanvas/Canvas';
import { ChannelsManager } from './components/Channels/ChannelsManager';
import { IntegrationsManager } from './components/Integrations/IntegrationsManager';
import { AITrainingStudio } from './components/Training/AITrainingStudio';
import { AppointmentsDashboard } from './components/CRM/AppointmentsDashboard';
import { HsmTemplateStudio } from './components/HSM/HsmTemplateStudio';
import { ArchitectureBlueprint } from './components/Architecture/ArchitectureBlueprint';
import { ExportModal } from './components/ExportModal';
import { QuickStartGuideModal } from './components/QuickStartGuideModal';
import {
  ClientAuthPortal,
  AuthSession,
} from './components/Auth/ClientAuthPortal';
import {
  FlowNode,
  FlowEdge,
  Appointment,
  TenantInfo,
  MetaChannelsState,
  GoogleIntegrationState,
  CrmDestinationMode,
  ClientCrmPlatform,
} from './types/flow';
import {
  UNA_SOLA_OPERACION_NODES,
  UNA_SOLA_OPERACION_EDGES,
  PRESET_TEMPLATES,
  MASTER_SYSTEM_PROMPT,
} from './data/defaultFlow';
import {
  Sparkles,
  Share2,
  Bot,
  FileCode2,
  ShieldCheck,
  Cpu,
  KeyRound,
  Database,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ManyChatTab>('automation');
  const [activeSettingsSubTab, setActiveSettingsSubTab] =
    useState<SettingsSubTab>('channels');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isAuthPortalOpen, setIsAuthPortalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [selectedTenantId, setSelectedTenantId] = useState('a4r-mexico');
  const [authSession, setAuthSession] = useState<AuthSession>({
    role: 'superadmin',
    tenantId: 'a4r-mexico',
    email: 'admin@agency4realestate.com',
    displayName: 'Super Admin · Nosotros (A4R Central)',
  });

  // Load flow per client (tenantId) so what each client creates belongs to their account
  const loadTenantNodes = (tenantId: string): FlowNode[] => {
    try {
      const saved = localStorage.getItem(`flowstack_nodes_v4_${tenantId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return UNA_SOLA_OPERACION_NODES;
  };

  const loadTenantEdges = (tenantId: string): FlowEdge[] => {
    try {
      const saved = localStorage.getItem(`flowstack_edges_v4_${tenantId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return UNA_SOLA_OPERACION_EDGES;
  };

  const [nodes, setNodes] = useState<FlowNode[]>(() =>
    loadTenantNodes('a4r-mexico')
  );
  const [edges, setEdges] = useState<FlowEdge[]>(() =>
    loadTenantEdges('a4r-mexico')
  );

  // Switch flow when active client changes
  useEffect(() => {
    setNodes(loadTenantNodes(selectedTenantId));
    setEdges(loadTenantEdges(selectedTenantId));
  }, [selectedTenantId]);

  // Save flow changes to localStorage isolated under the current client's tenantId
  useEffect(() => {
    localStorage.setItem(
      `flowstack_nodes_v4_${selectedTenantId}`,
      JSON.stringify(nodes)
    );
    localStorage.setItem(
      `flowstack_edges_v4_${selectedTenantId}`,
      JSON.stringify(edges)
    );
  }, [nodes, edges, selectedTenantId]);

  const A4R_DEFAULT_TENANT: TenantInfo = {
    id: 'a4r-mexico',
    name: 'A4R · Agency for Real Estate México',
    industry: 'Desarrollos Inmobiliarios & Comercialización',
    currency: 'MXN',
    loginEmail: 'mexico@agency4realestate.com',
    loginPassword: 'A4R-Mx2026!',
    contactPerson: 'Dirección Comercial A4R México',
    crmDestinationMode: 'our_crm',
    clientCrmPlatform: 'HubSpot',
    clientCrmWebhookUrl: 'https://hooks.cliente-crm.com/v1/a4r-mexico/events',
    ourCrmWebhookUrl:
      'https://crm.agency4realestate.com/api/v1/tenants/a4r-mexico/events',
    defaultSlots: ['10:00', '11:30', '13:00', '16:30', '18:00'],
    systemPrompt: MASTER_SYSTEM_PROMPT,
    toneOfVoice:
      'Consultivo, ejecutivo y cercano ("Construyendo juntos"). Respuestas breves por WhatsApp enfocadas en calificar presupuesto y agendar visita al desarrollo o videollamada.',
    servicesPricing:
      'Comercialización y desarrollo inmobiliario en México. Preventas residenciales y patrimoniales desde $2,850,000 MXN con planes de financiamiento directo.',
    faqList: [
      {
        id: 'faq-a4r-1',
        question: '¿Cómo funciona el seguimiento de 35 días de A4R?',
        answer:
          'Al entrar por cualquiera de los 6 canales (Ads, Sitio SEO/AEO, Portales, Redes, WhatsApp o Llamadas), la IA contacta en menos de 2 minutos y da seguimiento multicanal configurable hasta agendar visita o firma.',
      },
      {
        id: 'faq-a4r-2',
        question: '¿Qué información se envía al CRM de A4R?',
        answer:
          'Esta plataforma envía en tiempo real el canal de origen, la etapa actual (Prospecto Nuevo, Intento de Contacto, Contacto, Cita → Visita, Apartado → Firma o Motivo de Baja) y el resumen de conversación con IA.',
      },
    ],
    knowledgeBase: [
      {
        id: 'ka4r-1',
        title: 'Desarrollos y Proyectos A4R México',
        content:
          'Desarrollos residenciales y de inversión patrimonial en CDMX, Querétaro, Mérida y Riviera Maya. Visitas guiadas de lunes a domingo previa cita.',
      },
      {
        id: 'ka4r-2',
        title: 'Reglas de Envío al CRM',
        content:
          'Cada interacción actualiza automáticamente el webhook del CRM con el canal de adquisición original y el estatus del comprador.',
      },
    ],
  };

  // Multi-tenant configuration state
  const [tenants, setTenants] = useState<TenantInfo[]>([
    A4R_DEFAULT_TENANT,
    {
      id: 'agency-mktn',
      name: 'MKTN Digital Agency',
      industry: 'Marketing & Funnels',
      currency: 'USD',
      loginEmail: 'hola@mktndigital.com',
      loginPassword: 'Mktn-2026!',
      contactPerson: 'Equipo Operaciones MKTN',
      crmDestinationMode: 'both_crms',
      clientCrmPlatform: 'GoHighLevel',
      clientCrmWebhookUrl:
        'https://services.leadconnectorhq.com/hooks/mktn-ghl/webhook',
      ourCrmWebhookUrl:
        'https://crm.agency4realestate.com/api/v1/tenants/agency-mktn/events',
      defaultSlots: ['10:00', '11:30', '15:00', '16:30', '18:00'],
      systemPrompt: MASTER_SYSTEM_PROMPT,
      toneOfVoice:
        'Profesional, empático y persuasivo. Respuestas breves de máximo 2 párrafos para lectura rápida en teléfonos móviles.',
      servicesPricing:
        'Setup de flujos de IA con WhatsApp desde $950 USD/mes. Planes empresariales a medida en llamada de 10 min.',
      faqList: [
        {
          id: 'faq-1',
          question: '¿Cuánto tiempo tarda en implementarse el asistente?',
          answer:
            'El prototipo queda validado en menos de 48 horas y la infraestructura completa en Google Cloud toma entre 1 y 2 semanas.',
        },
      ],
      knowledgeBase: [
        {
          id: 'k1',
          title: 'Servicios de MKTN Digital',
          content:
            'Ofrecemos diseño de embudos de venta, automatizaciones con WhatsApp Cloud API, pauta publicitaria en Meta Ads & Google Ads, y soluciones de CRM multi-tenant.',
        },
      ],
    },
    {
      id: 'inmobiliaria-prime',
      name: 'Inmobiliaria Prime Homes',
      industry: 'Bienes Raíces',
      currency: 'USD',
      loginEmail: 'director@primehomes.mx',
      loginPassword: 'Prime-2026!',
      contactPerson: 'Dirección Prime Homes',
      crmDestinationMode: 'client_crm',
      clientCrmPlatform: 'Tokko Broker',
      clientCrmWebhookUrl:
        'https://api.tokkobroker.com/v1/webhooks/prime-homes/leads',
      ourCrmWebhookUrl:
        'https://crm.agency4realestate.com/api/v1/tenants/inmobiliaria-prime/events',
      defaultSlots: ['11:00', '13:00', '16:00', '17:30'],
      systemPrompt: MASTER_SYSTEM_PROMPT,
      toneOfVoice:
        'Formal, ejecutivo y consultivo. Enfoque en inversión y plusvalía.',
      servicesPricing:
        'Departamentos en preventa desde $140,000 USD y residencias de lujo.',
      faqList: [
        {
          id: 'fi-1',
          question: '¿Cuál es el enganche mínimo?',
          answer:
            'El enganche mínimo para departamentos en preventa inicia en 15%.',
        },
      ],
      knowledgeBase: [
        {
          id: 'ki1',
          title: 'Proyectos en Venta',
          content:
            'Departamentos de 2 y 3 recámaras en preventa desde $140,000 USD.',
        },
      ],
    },
  ]);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [toolExecutions, setToolExecutions] = useState<any[]>([]);

  // Channels (Paso 1) state
  const [channelsState, setChannelsState] = useState<MetaChannelsState>({
    isConnected: true,
    facebookPageName: 'Agency for Real Estate (A4R México)',
    instagramAccount: '@agency4realestate',
    whatsappBusinessNumber: '+52 (55) 8920-4410',
    webhookStatus: 'active',
  });

  // Integrations (Paso 2) state
  const [integrationsState, setIntegrationsState] =
    useState<GoogleIntegrationState>({
      isConnected: true,
      connectedEmail: 'citas@agency4realestate.com',
      calendarName: 'Agenda Comercial A4R · Visitas y Cierres',
      calendarId: 'primary',
      calendarSyncEnabled: true,
      gmailSyncEnabled: true,
    });

  // Fetch initial data
  useEffect(() => {
    fetch('/api/appointments')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.appointments) {
          setAppointments(data.appointments);
        }
      })
      .catch((err) => console.warn('Could not fetch appointments:', err));

    fetch('/api/tenants')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.tenants)) {
          const hasA4R = data.tenants.some((t: TenantInfo) => t.id === 'a4r-mexico');
          setTenants(hasA4R ? data.tenants : [A4R_DEFAULT_TENANT, ...data.tenants]);
        }
      })
      .catch((err) => console.warn('Could not fetch tenants:', err));
  }, []);

  useEffect(() => {
    fetch(`/api/channels/${selectedTenantId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.channel) {
          setChannelsState(data.channel);
        }
      })
      .catch((err) => console.warn('Could not fetch channels:', err));
  }, [selectedTenantId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAppointmentBooked = (newApt: Appointment) => {
    setAppointments((prev) => [newApt, ...prev]);
    showToast(
      `🎉 ¡Cita agendada para ${newApt.fullName}! Sincronizada en Cloud SQL & Calendar.`
    );
  };

  const handleToolExecuted = (exec: any) => {
    setToolExecutions((prev) => [exec, ...prev]);
  };

  const handleAddAppointment = async (aptData: Partial<Appointment>) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(aptData),
      });
      const data = await res.json();
      if (data.success && data.appointment) {
        setAppointments((prev) => [data.appointment, ...prev]);
        showToast('Cita agregada manualmente con éxito.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancelAppointment = async (id: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setAppointments((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status: 'cancelled' } : a))
        );
        showToast('Cita cancelada.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTenant = async (updatedFields: Partial<TenantInfo>) => {
    setTenants((prev) =>
      prev.map((t) =>
        t.id === selectedTenantId ? { ...t, ...updatedFields } : t
      )
    );
    try {
      await fetch(`/api/tenants/${selectedTenantId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      showToast('Entrenamiento de IA actualizado correctamente.');
    } catch (err) {
      console.error(err);
    }
  };

  const handleConnectFacebook = async (data: Partial<MetaChannelsState>) => {
    try {
      const res = await fetch(`/api/channels/${selectedTenantId}/save-credentials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success && result.channel) {
        setChannelsState(result.channel);
        showToast('¡Canales de Meta sincronizados y guardados en el servidor!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDisconnectFacebook = async () => {
    try {
      const res = await fetch(`/api/channels/${selectedTenantId}/disconnect`, {
        method: 'POST',
      });
      const result = await res.json();
      if (result.success && result.channel) {
        setChannelsState(result.channel);
        showToast('Canales de Meta desconectados del servidor.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleConnectGoogle = (data: { email: string; calendarName: string }) => {
    setIntegrationsState({
      isConnected: true,
      connectedEmail: data.email,
      calendarName: data.calendarName,
      calendarId: 'primary',
      calendarSyncEnabled: true,
      gmailSyncEnabled: true,
      lastSyncAt: new Date().toISOString(),
    });
    showToast('¡Google Workspace y Calendar vinculados con éxito!');
  };

  const handleDisconnectGoogle = () => {
    setIntegrationsState({
      isConnected: false,
      calendarSyncEnabled: false,
      gmailSyncEnabled: false,
    });
    showToast('Google Workspace desconectado.');
  };

  const handleLoadTemplateAndOpenBuilder = (templateId: string) => {
    const tmpl = PRESET_TEMPLATES.find((t) => t.id === templateId);
    if (tmpl) {
      setNodes(tmpl.nodes);
      setEdges(tmpl.edges);
      setActiveTab('automation');
      showToast(`Plantilla "${tmpl.name}" cargada en el Flow Builder.`);
    }
  };

  const handleLegacyNavigate = (legacyTab: AppTab) => {
    switch (legacyTab) {
      case 'canvas':
        setActiveTab('automation');
        break;
      case 'simulator':
        setActiveTab('live_chat');
        break;
      case 'crm':
        setActiveTab('contacts');
        break;
      case 'channels':
        setActiveSettingsSubTab('channels');
        setActiveTab('settings');
        break;
      case 'training':
        setActiveSettingsSubTab('training');
        setActiveTab('settings');
        break;
      case 'hsm':
        setActiveSettingsSubTab('hsm');
        setActiveTab('settings');
        break;
      case 'integrations':
        setActiveSettingsSubTab('integrations');
        setActiveTab('settings');
        break;
      case 'architecture':
        setActiveSettingsSubTab('architecture');
        setActiveTab('settings');
        break;
    }
  };

  const [openConnectionsModal, setOpenConnectionsModal] = useState(false);

  const handleAddTenant = (newClient: {
    name: string;
    industry: string;
    currency: string;
    servicesPricing: string;
    loginEmail?: string;
    loginPassword?: string;
    contactPerson?: string;
    crmDestinationMode?: CrmDestinationMode;
    clientCrmPlatform?: ClientCrmPlatform;
    clientCrmWebhookUrl?: string;
    clientCrmApiKey?: string;
  }) => {
    const slug = newClient.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `${slug || 'cliente'}-${Date.now().toString().slice(-3)}`;
    const created: TenantInfo = {
      id,
      name: newClient.name,
      industry: newClient.industry,
      currency: newClient.currency,
      loginEmail: newClient.loginEmail || `admin@${slug || 'cliente'}.com`,
      loginPassword: newClient.loginPassword || 'A4R-2026!',
      contactPerson: newClient.contactPerson || newClient.name,
      crmDestinationMode: newClient.crmDestinationMode || 'our_crm',
      clientCrmPlatform: newClient.clientCrmPlatform || 'HubSpot',
      clientCrmWebhookUrl:
        newClient.clientCrmWebhookUrl ||
        `https://hooks.cliente-crm.com/v1/${id}/events`,
      clientCrmApiKey: newClient.clientCrmApiKey || `sk_client_${id}_992`,
      ourCrmWebhookUrl: `https://crm.agency4realestate.com/api/v1/tenants/${id}/events`,
      defaultSlots: ['10:00', '12:00', '16:00', '18:00'],
      systemPrompt: MASTER_SYSTEM_PROMPT,
      toneOfVoice:
        'Consultivo, ejecutivo y enfocado en calificar prospectos y agendar citas en Google Calendar.',
      servicesPricing: newClient.servicesPricing,
      faqList: [
        {
          id: `faq-${id}-1`,
          question: '¿Cómo funciona el agendamiento de citas?',
          answer:
            'El asistente verifica disponibilidad en tiempo real en Google Calendar y envía confirmación por WhatsApp y correo.',
        },
      ],
      knowledgeBase: [
        {
          id: `kb-${id}-1`,
          title: `Información Comercial · ${newClient.name}`,
          content: newClient.servicesPricing,
        },
      ],
    };

    setTenants((prev) => [created, ...prev]);
    setSelectedTenantId(id);
    setChannelsState({
      isConnected: true,
      facebookPageName: `${newClient.name} Oficial`,
      instagramAccount: `@${slug.replace(/-/g, '')}`,
      whatsappBusinessNumber: '+52 (55) 8920-4410',
      webhookStatus: 'active',
    });
    showToast(
      `Cliente "${newClient.name}" creado (${
        created.crmDestinationMode === 'our_crm'
          ? 'Conectado a Nuestro CRM A4R'
          : created.crmDestinationMode === 'client_crm'
          ? `Conectado a su CRM ${created.clientCrmPlatform}`
          : 'Conectado a Ambos CRMs'
      }).`
    );
  };

  const currentTenant =
    tenants.find((t) => t.id === selectedTenantId) || tenants[0];

  const activeCrmBadge =
    currentTenant.crmDestinationMode === 'client_crm'
      ? `Conectado a Su CRM (${currentTenant.clientCrmPlatform || 'Propio'})`
      : currentTenant.crmDestinationMode === 'both_crms'
      ? `Dual Sync: Su CRM + Nuestro CRM A4R`
      : 'Conectado al CRM de Nosotros (A4R)';

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#202123] text-[#F0F0F0]">
      {/* Left Vertical Multi-Client Navigation Sidebar */}
      <ManyChatSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeSettingsSubTab={activeSettingsSubTab}
        setActiveSettingsSubTab={setActiveSettingsSubTab}
        tenants={tenants}
        activeTenantId={selectedTenantId}
        setActiveTenantId={(id) => {
          setSelectedTenantId(id);
          const found = tenants.find((t) => t.id === id);
          if (found) {
            setChannelsState((prev) => ({
              ...prev,
              facebookPageName: `${found.name}`,
              instagramAccount: `@${found.id.replace(/[^a-z0-9]/gi, '').toLowerCase()}`,
            }));
          }
        }}
        onAddTenant={handleAddTenant}
        currentSession={authSession}
        onOpenAuthPortal={() => setIsAuthPortalOpen(true)}
        onExportClick={() => setIsExportModalOpen(true)}
        onQuickStartClick={() => setIsGuideOpen(true)}
        unreadLiveChatCount={3}
        contactsCount={5}
      />

      {/* Right Main Workspace */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* 1. HOME (A4R Overview & 4-Step Client Setup) */}
        {activeTab === 'home' && (
          <ManyChatHome
            activeTenantId={selectedTenantId}
            activeTenantName={currentTenant.name}
            nodesCount={nodes.length}
            edgesCount={edges.length}
            onNavigateTab={setActiveTab}
            onNavigateSettings={(sub) => {
              setActiveSettingsSubTab(sub);
              setActiveTab('settings');
            }}
            onSelectTemplateAndOpenBuilder={handleLoadTemplateAndOpenBuilder}
          />
        )}

        {/* 2. CRM OUTBOUND DISPATCHER (Lo que esta app envía al CRM del cliente o al nuestro) */}
        {activeTab === 'contacts' && (
          <ManyChatContacts
            activeTenantId={selectedTenantId}
            tenants={tenants}
            onSelectTenant={setSelectedTenantId}
            onUpdateTenant={handleUpdateTenant}
            appointments={appointments}
            onAddAppointment={handleAddAppointment}
            onCancelAppointment={handleCancelAppointment}
            onOpenChatWithLead={() => setActiveTab('live_chat')}
          />
        )}

        {/* 3. AUTOMATION (Visual Flow Builder A4R) */}
        {activeTab === 'automation' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* Clean A4R Top Header Bar */}
            <header className="h-[61px] px-6 bg-[#303133] border-b border-[#DEDEDE]/15 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-lg bg-[#FCDD27] text-[#202123] text-xs font-extrabold tracking-tight">
                  Muchos canales. Una sola operación.
                </span>
                <div>
                  <div className="text-xs font-extrabold text-white flex items-center gap-2">
                    <span>Flujo de Atención 35 Días · {currentTenant.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#202123] border border-[#FCDD27]/40 text-[#FCDD27] text-[10px] font-black flex items-center gap-1">
                      <Database className="w-3 h-3" />
                      {activeCrmBadge}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#B8CDDE]">
                    6 Canales de Entrada ➔ IA (Llamadas, WhatsApp y Correo configurables) ➔ Envío a su CRM o al de Nosotros
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => setIsAuthPortalOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-[#202123] hover:bg-black text-white border border-[#DEDEDE]/25 font-bold cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#FCDD27]" />
                  <span>
                    {authSession.role === 'client'
                      ? `Cliente: ${authSession.email}`
                      : 'Login de Clientes'}
                  </span>
                </button>
                <button
                  onClick={() => {
                    setActiveSettingsSubTab('integrations');
                    setActiveTab('settings');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#202123] hover:bg-black text-[#FCDD27] border border-[#FCDD27]/40 font-bold cursor-pointer transition-colors"
                >
                  Elegir Destino CRM
                </button>
                <button
                  onClick={() => {
                    setActiveSettingsSubTab('training');
                    setActiveTab('settings');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#202123] hover:bg-black text-[#B8CDDE] border border-[#B8CDDE]/30 font-bold cursor-pointer transition-colors"
                >
                  Configurar IA
                </button>
              </div>
            </header>

            <Canvas
              nodes={nodes}
              edges={edges}
              onUpdateNodes={setNodes}
              onUpdateEdges={setEdges}
              onTestFlow={() => setActiveTab('live_chat')}
              openConnectionsModalDirectly={openConnectionsModal}
              onResetOpenConnectionsModal={() => setOpenConnectionsModal(false)}
            />
          </div>
        )}

        {/* 4. OMNICHANNEL LIVE CHAT (Inbox + Simulator + AI Studio Trace) */}
        {activeTab === 'live_chat' && (
          <ManyChatLiveChat
            tenant={currentTenant}
            onAppointmentBooked={handleAppointmentBooked}
            systemPrompt={currentTenant.systemPrompt}
            onUpdateSystemPrompt={(prompt) =>
              handleUpdateTenant({ systemPrompt: prompt })
            }
            toolExecutions={toolExecutions}
            onToolExecuted={handleToolExecuted}
          />
        )}

        {/* 5. GROWTH TOOLS (IG Comment-to-DM, Keywords, WhatsApp QR) */}
        {activeTab === 'growth_tools' && (
          <ManyChatGrowthTools
            onOpenInFlowBuilder={handleLoadTemplateAndOpenBuilder}
          />
        )}

        {/* 6. BROADCASTING (Mass Campaigns & HSM) */}
        {activeTab === 'broadcasts' && <ManyChatBroadcasts />}

        {/* 7. SETTINGS (Simplified Client Setup in 3 Steps + Advanced) */}
        {activeTab === 'settings' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#202123]">
            {/* Settings Top Sub-Navbar */}
            <div className="px-6 py-3 bg-[#303133] border-b border-[#DEDEDE]/15 flex items-center gap-2 overflow-x-auto shrink-0">
              {[
                { id: 'channels', label: 'Paso 1: Conectar Canales', icon: Share2 },
                { id: 'integrations', label: 'Paso 2: Conectar su CRM o el Nuestro', icon: Sparkles },
                { id: 'training', label: 'Paso 3: Entrenar IA Gemini', icon: Bot },
                { id: 'hsm', label: 'Plantillas WhatsApp (24h)', icon: FileCode2 },
                { id: 'crm_rls', label: 'Citas Agendadas', icon: ShieldCheck },
                { id: 'architecture', label: 'Infraestructura Cloud', icon: Cpu },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeSettingsSubTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSettingsSubTab(item.id as SettingsSubTab)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FCDD27] text-[#202123] shadow'
                        : 'bg-[#202123] text-[#B8CDDE] hover:text-white border border-[#DEDEDE]/15'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex-1 overflow-y-auto">
              {activeSettingsSubTab === 'channels' && (
                <ChannelsManager
                  tenant={currentTenant}
                  channelState={channelsState}
                  onConnectFacebook={handleConnectFacebook}
                  onDisconnect={handleDisconnectFacebook}
                />
              )}

              {activeSettingsSubTab === 'integrations' && (
                <IntegrationsManager
                  tenant={currentTenant}
                  onUpdateTenant={handleUpdateTenant}
                  integrationState={integrationsState}
                  onConnectGoogle={handleConnectGoogle}
                  onDisconnect={handleDisconnectGoogle}
                  nodes={nodes}
                  edges={edges}
                  onUpdateEdges={setEdges}
                  edgesCount={edges.length}
                  onNavigateToConnections={() => {
                    setActiveTab('automation');
                    setOpenConnectionsModal(true);
                  }}
                />
              )}

              {activeSettingsSubTab === 'training' && (
                <AITrainingStudio
                  tenant={currentTenant}
                  onUpdateTenant={handleUpdateTenant}
                  onAppointmentBooked={handleAppointmentBooked}
                  onToolExecuted={handleToolExecuted}
                />
              )}

              {activeSettingsSubTab === 'hsm' && (
                <HsmTemplateStudio tenant={currentTenant} />
              )}

              {activeSettingsSubTab === 'crm_rls' && (
                <AppointmentsDashboard
                  tenants={tenants}
                  selectedTenantId={selectedTenantId}
                  onSelectTenant={setSelectedTenantId}
                  appointments={appointments}
                  onAddAppointment={handleAddAppointment}
                  onCancelAppointment={handleCancelAppointment}
                />
              )}

              {activeSettingsSubTab === 'architecture' && (
                <ArchitectureBlueprint />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Client Authentication & Registration Portal (Usuario / Contraseña + Destino CRM) */}
      <ClientAuthPortal
        isOpen={isAuthPortalOpen}
        onClose={() => setIsAuthPortalOpen(false)}
        tenants={tenants}
        currentSession={authSession}
        onLoginSuccess={(session) => {
          setAuthSession(session);
          setSelectedTenantId(session.tenantId);
          showToast(
            session.role === 'client'
              ? `Sesión iniciada como cliente: ${session.displayName} (${session.email})`
              : 'Sesión activa como Super Admin A4R (Nosotros)'
          );
        }}
        onRegisterNewClient={(clientData) => {
          handleAddTenant(clientData);
        }}
      />

      {/* Quick Start Guide Modal (Manual Interactivo A4R) */}
      <QuickStartGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onNavigate={(tab) => {
          if (tab === 'channels') {
            setActiveSettingsSubTab('channels');
            setActiveTab('settings');
          } else if (tab === 'flows') {
            setActiveTab('automation');
          } else if (tab === 'contacts') {
            setActiveTab('contacts');
          } else if (tab === 'social') {
            setActiveTab('growth_tools');
          } else if (tab === 'settings') {
            setActiveSettingsSubTab('integrations');
            setActiveTab('settings');
          } else {
            setActiveTab('home');
          }
          setIsGuideOpen(false);
        }}
      />

      {/* Export Production Stack Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        nodes={nodes}
        edges={edges}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#FCDD27] text-[#202123] px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-extrabold z-50 animate-bounce">
          <Sparkles className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
