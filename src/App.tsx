import React, { useState, useEffect } from 'react';
import { Navbar } from './components/ARM/Navbar';
import { LiveInbox } from './components/ARM/LiveInbox';
import { PipelineKanban } from './components/ARM/PipelineKanban';
import { AgentStudio } from './components/ARM/AgentStudio';
import { IntegrationsHub } from './components/ARM/IntegrationsHub';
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
  CalendarSettings
} from './types/arm';

const INITIAL_SETTINGS: TenantSettings = {
  id: 'default',
  name: 'A4R Inmobiliaria & Comercial',
  agent: {
    agentName: 'Sofía',
    businessName: 'A4R Inmobiliaria',
    tone: 'consultivo',
    catalogPricing: `• Asesoría de Adquisición Inmobiliaria: Sin costo inicial.
• Plan Comercial Residencial: Propiedades desde $150,000 USD con alta plusvalía.
• Plan Comercial Corporativo: Renta y venta de oficinas y locales.
• Agendamiento: Sesiones de diagnóstico de 30 minutos vía Google Meet con un asesor senior.`,
    qualificationQuestions: [
      '¿Qué rango de presupuesto tienes contemplado para tu inversión?',
      '¿Buscas una propiedad para vivir o como inversión de renta?',
      '¿En qué plazo estimas tomar la decisión de compra?'
    ],
    customRules: 'Responde de forma cálida, profesional y concisa. Si el cliente tiene presupuesto adecuado, ofrécele agendar una llamada de 30 minutos de inmediato.',
    geminiModel: 'gemini-2.5-flash'
  },
  meta: {
    phoneNumberId: '104829105829102',
    wabaId: '295819284910294',
    accessToken: '',
    verifyToken: 'chatnova_arm_token_2026',
    coexistenceMode: true,
    connected: true
  },
  widget: {
    mode: 'whatsapp_button',
    primaryColor: '#F59E0B',
    position: 'right',
    buttonText: '¿Deseas agendar con un asesor?',
    greetingText: '¡Hola! Soy Sofía de A4R. ¿Cómo podemos apoyarte hoy?',
    whatsappNumber: '+525512345678',
    prefilledMessage: 'Hola, vi sus propiedades en la web y quiero información de precios y agendar llamada.'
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
    availableDays: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    workingHours: { start: '09:00', end: '18:00' },
    meetingDurationMinutes: 30
  }
};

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
  const [activeTab, setActiveTab] = useState<'inbox' | 'pipeline' | 'agent' | 'integrations'>('inbox');
  const [isDark, setIsDark] = useState(true);
  const [settings, setSettings] = useState<TenantSettings>(INITIAL_SETTINGS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>('lead-1');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  // Sync dark class on document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Load backend state on mount
  useEffect(() => {
    fetch('/api/state')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          if (data.settings) setSettings(data.settings);
          if (data.leads && data.leads.length > 0) setLeads(data.leads);
          if (data.messages && data.messages.length > 0) setMessages(data.messages);
        }
      })
      .catch(() => {
        console.log('Operando con datos locales de inicialización rápida');
      });
  }, []);

  // Handlers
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

    // Persist to server
    fetch(`/api/chat/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leadId, text, role: 'advisor' })
    }).catch(console.error);
  };

  const handleToggleAi = async (leadId: string) => {
    const updated = leads.map((l) => {
      if (l.id === leadId) {
        const nextState = !l.aiPaused;
        return {
          ...l,
          aiPaused: nextState,
          crmStage: nextState ? ('en_asesor' as CrmStage) : l.crmStage
        };
      }
      return l;
    });
    setLeads(updated);

    fetch(`/api/leads/${leadId}/takeover`, { method: 'POST' }).catch(console.error);
  };

  const handleUpdateStage = async (leadId: string, stage: CrmStage) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, crmStage: stage } : l))
    );

    fetch(`/api/leads/${leadId}/stage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage })
    }).catch(console.error);
  };

  const handleSyncCrm = async (leadId: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return;

    try {
      const res = await fetch(`/api/leads/${leadId}/sync-crm`, { method: 'POST' });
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          messageText: text,
          senderName: name,
          senderPhone: phone
        })
      });

      const data = await res.json();
      if (data && data.lead) {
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
      }
    } catch {
      // Local fallback simulation
      const newLeadId = `lead-${Date.now()}`;
      const newLead: Lead = {
        id: newLeadId,
        tenantId: 'default',
        fullName: name,
        phone,
        email: 'test@demo.com',
        channel,
        crmStage: 'cualificando',
        qualification: { interestService: 'Consulta general' },
        appointment: null,
        aiPaused: false,
        crmSynced: false,
        lastMessageText: text,
        lastMessageAt: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };

      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        leadId: newLeadId,
        role: 'user',
        text,
        timestamp: new Date().toISOString(),
        channel
      };

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        leadId: newLeadId,
        role: 'assistant',
        text: `¡Hola ${name}! Con gusto te ayudamos en ${settings.agent.businessName}. Con respecto a tu consulta ("${text}"), ¿qué presupuesto tienes estimado o prefieres agendar llamada directa?`,
        timestamp: new Date().toISOString(),
        channel
      };

      setLeads((prev) => [newLead, ...prev]);
      setSelectedLeadId(newLeadId);
      setMessages((prev) => [...prev, userMsg, aiMsg]);
    }
  };

  const handleSaveAgent = async (agent: AgentTraining, apiKey?: string) => {
    const updated = { ...settings, agent };
    setSettings(updated);

    await fetch('/api/settings/agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agent, apiKey })
    });
  };

  const handleTestAgent = async (message: string) => {
    const res = await fetch('/api/agent/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, agent: settings.agent })
    });
    return await res.json();
  };

  const handleSaveMeta = async (meta: MetaSettings) => {
    setSettings({ ...settings, meta });
    await fetch('/api/settings/meta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(meta)
    });
    alert('Credenciales de Meta guardadas exitosamente.');
  };

  const handleSaveWidget = async (widget: WidgetSettings) => {
    setSettings({ ...settings, widget });
    await fetch('/api/settings/widget', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(widget)
    });
    alert('Ajustes del Widget web guardados.');
  };

  const handleSaveCrm = async (crm: ExternalCrmSettings) => {
    setSettings({ ...settings, crm });
    await fetch('/api/settings/crm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(crm)
    });
    alert('Configuración de CRM externo guardada.');
  };

  const handleSaveCalendar = async (calendar: CalendarSettings) => {
    setSettings({ ...settings, calendar });
    await fetch('/api/settings/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(calendar)
    });
    alert('Configuración de calendario guardada.');
  };

  const handleTestCrmWebhook = async (url: string) => {
    const res = await fetch('/api/integrations/test-webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    return await res.json();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDark={isDark}
        setIsDark={setIsDark}
        settings={settings}
        leadsCount={leads.length}
      />

      <main>
        {activeTab === 'inbox' && (
          <LiveInbox
            leads={leads}
            selectedLeadId={selectedLeadId}
            onSelectLead={setSelectedLeadId}
            messages={messages}
            onSendMessage={handleSendMessage}
            onToggleAi={handleToggleAi}
            onUpdateStage={handleUpdateStage}
            onSyncCrm={handleSyncCrm}
            onSimulateIncoming={handleSimulateIncoming}
          />
        )}

        {activeTab === 'pipeline' && (
          <PipelineKanban
            leads={leads}
            onSelectLeadForChat={(id) => {
              setSelectedLeadId(id);
              setActiveTab('inbox');
            }}
            onUpdateStage={handleUpdateStage}
            onSyncCrm={handleSyncCrm}
          />
        )}

        {activeTab === 'agent' && (
          <AgentStudio
            settings={settings}
            onSaveAgent={handleSaveAgent}
            onTestAgent={handleTestAgent}
          />
        )}

        {activeTab === 'integrations' && (
          <IntegrationsHub
            settings={settings}
            onSaveMeta={handleSaveMeta}
            onSaveWidget={handleSaveWidget}
            onSaveCrm={handleSaveCrm}
            onSaveCalendar={handleSaveCalendar}
            onTestCrmWebhook={handleTestCrmWebhook}
          />
        )}
      </main>
    </div>
  );
}

export default App;
