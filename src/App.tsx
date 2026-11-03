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
  FlowNode,
  FlowEdge,
  Appointment,
  TenantInfo,
  MetaChannelsState,
  GoogleIntegrationState,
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
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ManyChatTab>('automation');
  const [activeSettingsSubTab, setActiveSettingsSubTab] =
    useState<SettingsSubTab>('channels');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Canvas state (defaulting to "Muchos canales. Una sola operación.")
  const [nodes, setNodes] = useState<FlowNode[]>(() => {
    try {
      const saved = localStorage.getItem('flowstack_nodes_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return UNA_SOLA_OPERACION_NODES;
  });

  const [edges, setEdges] = useState<FlowEdge[]>(() => {
    try {
      const saved = localStorage.getItem('flowstack_edges_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return UNA_SOLA_OPERACION_EDGES;
  });

  // Save flow changes to localStorage
  useEffect(() => {
    localStorage.setItem('flowstack_nodes_v2', JSON.stringify(nodes));
    localStorage.setItem('flowstack_edges_v2', JSON.stringify(edges));
  }, [nodes, edges]);

  // Multi-tenant configuration state
  const [tenants, setTenants] = useState<TenantInfo[]>([
    {
      id: 'agency-mktn',
      name: 'MKTN Digital Agency',
      industry: 'Marketing & Funnels',
      currency: 'USD',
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
        {
          id: 'faq-2',
          question: '¿Qué garantía tengo de que agendará citas reales?',
          answer:
            'Configuramos filtros estrictos de perfilamiento y sincronización directa con Google Calendar para evitar duplicados.',
        },
        {
          id: 'faq-3',
          question: '¿Cumple con la política de 24 horas de WhatsApp?',
          answer:
            'Sí, contamos con un orquestador que usa IA libre en las primeras 24 horas y luego conmuta a plantillas HSM aprobadas.',
        },
      ],
      knowledgeBase: [
        {
          id: 'k1',
          title: 'Servicios de MKTN Digital',
          content:
            'Ofrecemos diseño de embudos de venta, automatizaciones con ManyChat y WhatsApp Cloud API, pauta publicitaria en Meta Ads & Google Ads, y soluciones de CRM multi-tenant.',
        },
        {
          id: 'k2',
          title: 'Planes y Precios',
          content:
            'Nuestros planes parten desde $950 USD/mes para setup y optimización de flujos de IA con WhatsApp.',
        },
      ],
    },
    {
      id: 'dental-sonrisas',
      name: 'Clínica Dental Sonrisas',
      industry: 'Salud y Odontología',
      currency: 'USD',
      defaultSlots: ['09:00', '11:00', '14:00', '16:00'],
      systemPrompt: MASTER_SYSTEM_PROMPT,
      toneOfVoice:
        'Amigable, cálido y tranquilizador. Usa emojis amables y transmite confianza médica.',
      servicesPricing:
        'Consulta de valoración con radiografía panorámica 100% gratuita previa cita.',
      faqList: [
        {
          id: 'fd-1',
          question: '¿Tiene costo la primera consulta?',
          answer:
            'No, la valoración inicial con diagnóstico digital es totalmente gratuita agendando previamente.',
        },
      ],
      knowledgeBase: [
        {
          id: 'kd1',
          title: 'Tratamientos Disponibles',
          content:
            'Ortodoncia invisible, diseño de sonrisa, implantes dentales, blanqueamiento led y limpieza profunda.',
        },
      ],
    },
    {
      id: 'inmobiliaria-prime',
      name: 'Inmobiliaria Prime Homes',
      industry: 'Bienes Raíces',
      currency: 'USD',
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

  const [selectedTenantId, setSelectedTenantId] = useState('agency-mktn');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [toolExecutions, setToolExecutions] = useState<any[]>([]);

  // Channels (Paso 1) state
  const [channelsState, setChannelsState] = useState<MetaChannelsState>({
    isConnected: true,
    facebookPageName: 'MKTN Digital Agency Oficial',
    instagramAccount: '@mktndigital.agency',
    whatsappBusinessNumber: '+1 (555) 019-2834',
    webhookStatus: 'active',
  });

  // Integrations (Paso 2) state
  const [integrationsState, setIntegrationsState] =
    useState<GoogleIntegrationState>({
      isConnected: true,
      connectedEmail: 'roman.gonzalez@mktndigital.agency',
      calendarName: 'Agenda Comercial & Discovery Calls',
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
        if (data.success && data.tenants) {
          setTenants(data.tenants);
        }
      })
      .catch((err) => console.warn('Could not fetch tenants:', err));
  }, []);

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

  const handleConnectFacebook = (data: {
    facebookPageName: string;
    instagramAccount: string;
    whatsappBusinessNumber: string;
  }) => {
    setChannelsState({
      isConnected: true,
      facebookPageName: data.facebookPageName,
      instagramAccount: data.instagramAccount,
      whatsappBusinessNumber: data.whatsappBusinessNumber,
      webhookStatus: 'active',
      lastSyncAt: new Date().toISOString(),
    });
    showToast('¡Cuentas de Meta (Facebook, Instagram y WhatsApp) conectadas!');
  };

  const handleDisconnectFacebook = () => {
    setChannelsState({
      isConnected: false,
      webhookStatus: 'pending',
    });
    showToast('Canales de Meta desconectados.');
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

  const currentTenant =
    tenants.find((t) => t.id === selectedTenantId) || tenants[0];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Left Vertical ManyChat Navigation Sidebar */}
      <ManyChatSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeSettingsSubTab={activeSettingsSubTab}
        setActiveSettingsSubTab={setActiveSettingsSubTab}
        tenants={tenants}
        activeTenantId={selectedTenantId}
        setActiveTenantId={setSelectedTenantId}
        onExportClick={() => setIsExportModalOpen(true)}
        onQuickStartClick={() => setIsGuideOpen(true)}
        unreadLiveChatCount={3}
        contactsCount={5}
      />

      {/* Right Main Workspace */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* 1. HOME (ManyChat Overview & Quick Templates) */}
        {activeTab === 'home' && (
          <ManyChatHome
            activeTenantId={selectedTenantId}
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

        {/* 2. CONTACTS / AUDIENCE CRM (+ Appointments & Cloud SQL RLS) */}
        {activeTab === 'contacts' && (
          <ManyChatContacts
            activeTenantId={selectedTenantId}
            tenants={tenants}
            onSelectTenant={setSelectedTenantId}
            appointments={appointments}
            onAddAppointment={handleAddAppointment}
            onCancelAppointment={handleCancelAppointment}
            onOpenChatWithLead={() => setActiveTab('live_chat')}
          />
        )}

        {/* 3. AUTOMATION (ManyChat Visual Flow Builder) */}
        {activeTab === 'automation' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* ManyChat Automation Top Header Bar */}
            <header className="h-[61px] px-6 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-lg bg-[#cba246]/20 border border-[#cba246]/50 text-[#f3d47c] text-xs font-extrabold">
                  Muchos canales. Una sola operación.
                </span>
                <div>
                  <div className="text-xs font-bold text-white">
                    Sistema Comercial Impulsado por IA · {currentTenant.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    6 Canales (Ads, SEO/AEO, Portales, Redes, WhatsApp, Llamadas) ➔ CRM · Agentes IA · Dashboard ➔ Citas → Visitas / Apartados → Firmas
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => setActiveTab('growth_tools')}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-pink-300 font-semibold cursor-pointer"
                >
                  IG Comment Triggers
                </button>
                <button
                  onClick={() => {
                    setActiveSettingsSubTab('hsm');
                    setActiveTab('settings');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 font-semibold cursor-pointer"
                >
                  Plantillas HSM (24h)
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

        {/* 7. SETTINGS (Channels, AI Training, HSM Studio, Google Integrations, RLS, Cloud Architecture) */}
        {activeTab === 'settings' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950">
            {/* Settings Top Sub-Navbar */}
            <div className="px-6 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0">
              {[
                { id: 'channels', label: '1. Canales Meta (IG/WA/FB)', icon: Share2 },
                { id: 'integrations', label: '2. Google Calendar & Sheets', icon: Sparkles },
                { id: 'training', label: '3. Entrenamiento IA Gemini', icon: Bot },
                { id: 'hsm', label: '4. Plantillas HSM (24h)', icon: FileCode2 },
                { id: 'crm_rls', label: '5. Citas & Cloud SQL RLS', icon: ShieldCheck },
                { id: 'architecture', label: '6. Arquitectura Cloud Run', icon: Cpu },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeSettingsSubTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSettingsSubTab(item.id as SettingsSubTab)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0084FF] text-white shadow'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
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
                  integrationState={integrationsState}
                  onConnectGoogle={handleConnectGoogle}
                  onDisconnect={handleDisconnectGoogle}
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

      {/* Quick Start Guide Modal (4 Pasos del Manual) */}
      <QuickStartGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onNavigateToStep={(tab) => {
          handleLegacyNavigate(tab);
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
        <div className="fixed bottom-6 right-6 bg-[#0084FF] text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold z-50 animate-bounce">
          <Sparkles className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
