import React, { useState, useEffect } from 'react';
import { TopBar, AppTab } from './components/TopBar';
import { Canvas } from './components/FlowCanvas/Canvas';
import { WhatsAppSimulator } from './components/Simulator/WhatsAppSimulator';
import { AIStudioInspector } from './components/Simulator/AIStudioInspector';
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
  DEFAULT_35DAY_NODES,
  DEFAULT_35DAY_EDGES,
  MASTER_SYSTEM_PROMPT,
} from './data/defaultFlow';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('canvas');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Canvas state
  const [nodes, setNodes] = useState<FlowNode[]>(() => {
    try {
      const saved = localStorage.getItem('flowstack_nodes');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_35DAY_NODES;
  });

  const [edges, setEdges] = useState<FlowEdge[]>(() => {
    try {
      const saved = localStorage.getItem('flowstack_edges');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_35DAY_EDGES;
  });

  // Save flow changes to localStorage
  useEffect(() => {
    localStorage.setItem('flowstack_nodes', JSON.stringify(nodes));
    localStorage.setItem('flowstack_edges', JSON.stringify(edges));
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
      toneOfVoice: 'Profesional, empático y persuasivo. Respuestas breves de máximo 2 párrafos para lectura rápida en teléfonos móviles.',
      servicesPricing: 'Setup de flujos de IA con WhatsApp desde $950 USD/mes. Planes empresariales a medida en llamada de 10 min.',
      faqList: [
        {
          id: 'faq-1',
          question: '¿Cuánto tiempo tarda en implementarse el asistente?',
          answer: 'El prototipo queda validado en menos de 48 horas y la infraestructura completa en Google Cloud toma entre 1 y 2 semanas.',
        },
        {
          id: 'faq-2',
          question: '¿Qué garantía tengo de que agendará citas reales?',
          answer: 'Configuramos filtros estrictos de perfilamiento y sincronización directa con Google Calendar para evitar duplicados.',
        },
        {
          id: 'faq-3',
          question: '¿Cumple con la política de 24 horas de WhatsApp?',
          answer: 'Sí, contamos con un orquestador que usa IA libre en las primeras 24 horas y luego conmuta a plantillas HSM aprobadas.',
        },
      ],
      knowledgeBase: [
        {
          id: 'k1',
          title: 'Servicios de MKTN Digital',
          content: 'Ofrecemos diseño de embudos de venta, automatizaciones con ManyChat y WhatsApp Cloud API, pauta publicitaria en Meta Ads & Google Ads, y soluciones de CRM multi-tenant.',
        },
        {
          id: 'k2',
          title: 'Planes y Precios',
          content: 'Nuestros planes parten desde $950 USD/mes para setup y optimización de flujos de IA con WhatsApp.',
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
      toneOfVoice: 'Amigable, cálido y tranquilizador. Usa emojis amables y transmite confianza médica.',
      servicesPricing: 'Consulta de valoración con radiografía panorámica 100% gratuita previa cita.',
      faqList: [
        {
          id: 'fd-1',
          question: '¿Tiene costo la primera consulta?',
          answer: 'No, la valoración inicial con diagnóstico digital es totalmente gratuita agendando previamente.',
        },
      ],
      knowledgeBase: [
        {
          id: 'kd1',
          title: 'Tratamientos Disponibles',
          content: 'Ortodoncia invisible, diseño de sonrisa, implantes dentales, blanqueamiento led y limpieza profunda.',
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
      toneOfVoice: 'Formal, ejecutivo y consultivo. Enfoque en inversión y plusvalía.',
      servicesPricing: 'Departamentos en preventa desde $140,000 USD y residencias de lujo.',
      faqList: [
        {
          id: 'fi-1',
          question: '¿Cuál es el enganche mínimo?',
          answer: 'El enganche mínimo para departamentos en preventa inicia en 15%.',
        },
      ],
      knowledgeBase: [
        {
          id: 'ki1',
          title: 'Proyectos en Venta',
          content: 'Departamentos de 2 y 3 recámaras en preventa desde $140,000 USD.',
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
  const [integrationsState, setIntegrationsState] = useState<GoogleIntegrationState>({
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
    showToast(`🎉 ¡Cita agendada para ${newApt.fullName}! Sincronizada en Cloud SQL & Calendar.`);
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

  const [openConnectionsModal, setOpenConnectionsModal] = useState(false);

  const currentTenant =
    tenants.find((t) => t.id === selectedTenantId) || tenants[0];

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navigation Bar */}
      <TopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenExport={() => setIsExportModalOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        activeTenantName={currentTenant.name}
      />

      {/* Main Content Areas */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {activeTab === 'canvas' && (
          <Canvas
            nodes={nodes}
            edges={edges}
            onUpdateNodes={setNodes}
            onUpdateEdges={setEdges}
            onTestFlow={() => setActiveTab('simulator')}
            openConnectionsModalDirectly={openConnectionsModal}
            onResetOpenConnectionsModal={() => setOpenConnectionsModal(false)}
          />
        )}

        {activeTab === 'simulator' && (
          <div className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto max-w-7xl mx-auto w-full">
            {/* Left Column: WhatsApp Mobile Chat Simulator (5 cols) */}
            <div className="lg:col-span-5 h-[calc(100vh-110px)] min-h-[580px]">
              <WhatsAppSimulator
                tenant={currentTenant}
                onAppointmentBooked={handleAppointmentBooked}
                systemPromptOverride={currentTenant.systemPrompt}
                onToolExecuted={handleToolExecuted}
              />
            </div>

            {/* Right Column: AI Studio Tools & Live Trace Inspector (7 cols) */}
            <div className="lg:col-span-7 h-[calc(100vh-110px)] min-h-[580px]">
              <AIStudioInspector
                tenant={currentTenant}
                toolExecutions={toolExecutions}
                systemPrompt={currentTenant.systemPrompt}
                onUpdateSystemPrompt={(prompt) => handleUpdateTenant({ systemPrompt: prompt })}
              />
            </div>
          </div>
        )}

        {/* Paso 1: Canales Meta */}
        {activeTab === 'channels' && (
          <ChannelsManager
            tenant={currentTenant}
            channelState={channelsState}
            onConnectFacebook={handleConnectFacebook}
            onDisconnect={handleDisconnectFacebook}
          />
        )}

        {/* Plantillas HSM Meta (Ciclo de Vida & Guardia 24h) */}
        {activeTab === 'hsm' && (
          <HsmTemplateStudio tenant={currentTenant} />
        )}

        {/* Paso 2: Integraciones Google */}
        {activeTab === 'integrations' && (
          <IntegrationsManager
            tenant={currentTenant}
            integrationState={integrationsState}
            onConnectGoogle={handleConnectGoogle}
            onDisconnect={handleDisconnectGoogle}
            edgesCount={edges.length}
            onNavigateToConnections={() => {
              setActiveTab('canvas');
              setOpenConnectionsModal(true);
            }}
          />
        )}

        {/* Paso 3: Entrenamiento de IA */}
        {activeTab === 'training' && (
          <AITrainingStudio
            tenant={currentTenant}
            onUpdateTenant={handleUpdateTenant}
            onAppointmentBooked={handleAppointmentBooked}
            onToolExecuted={handleToolExecuted}
          />
        )}

        {/* Citas CRM */}
        {activeTab === 'crm' && (
          <AppointmentsDashboard
            tenants={tenants}
            selectedTenantId={selectedTenantId}
            onSelectTenant={setSelectedTenantId}
            appointments={appointments}
            onAddAppointment={handleAddAppointment}
            onCancelAppointment={handleCancelAppointment}
          />
        )}

        {/* Arquitectura de Google Cloud */}
        {activeTab === 'architecture' && <ArchitectureBlueprint />}
      </main>

      {/* Quick Start Guide Modal (4 Pasos del Manual) */}
      <QuickStartGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onNavigateToStep={(tab) => {
          setActiveTab(tab);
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
        <div className="fixed bottom-6 right-6 bg-indigo-600 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold z-50 animate-bounce">
          <Sparkles className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
