import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Instagram,
  Phone,
  Send,
  Bot,
  UserCheck,
  StickyNote,
  Tag,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Plus,
  X,
  Smartphone,
  Columns,
  Terminal,
  Calendar,
} from 'lucide-react';
import {
  TenantInfo,
  Appointment,
  ChannelType,
} from '../../types/flow';
import { WhatsAppSimulator } from '../Simulator/WhatsAppSimulator';
import { AIStudioInspector } from '../Simulator/AIStudioInspector';

interface ManyChatLiveChatProps {
  tenant: TenantInfo;
  onAppointmentBooked: (apt: Appointment) => void;
  systemPrompt: string;
  onUpdateSystemPrompt: (p: string) => void;
  toolExecutions: Array<{
    toolName: string;
    arguments: any;
    result: any;
    status: 'success' | 'failed';
    timestamp?: string;
  }>;
  onToolExecuted: (exec: any) => void;
}

interface ThreadMessage {
  id: string;
  sender: 'contact' | 'bot' | 'agent' | 'note';
  text: string;
  time: string;
  toolExecuted?: string;
}

interface ConversationThread {
  id: string;
  name: string;
  handleOrPhone: string;
  email: string;
  channel: ChannelType;
  status: 'open' | 'closed';
  within24h: boolean;
  botPaused: boolean;
  unread: number;
  tags: string[];
  customFields: Record<string, string>;
  messages: ThreadMessage[];
}

const INITIAL_THREADS: ConversationThread[] = [
  {
    id: 'conv-1',
    name: 'Sofía Hernández',
    handleOrPhone: '@sofia.mkt · +52 55 4123 8910',
    email: 'sofia.hernandez@empresa.mx',
    channel: 'instagram',
    status: 'open',
    within24h: true,
    botPaused: false,
    unread: 1,
    tags: ['IG_Comment_INFO', 'VIP_High_Ticket', 'Interesado_IA'],
    customFields: {
      presupuesto_mensual: '$2,500 USD',
      industria: 'E-commerce Moda',
      origen: 'Instagram Reel Comment "INFO"',
    },
    messages: [
      {
        id: 'm-1',
        sender: 'contact',
        text: 'Comentó "INFO" en tu Reel de Instagram: "Cómo automatizar ventas con IA"',
        time: '10:12 AM',
      },
      {
        id: 'm-2',
        sender: 'bot',
        text: '¡Hola Sofía! 👋 Te acabo de enviar la guía de Automatización Omnicanal por aquí. ¿Te gustaría agendar una sesión estratégica de 15 min o ver nuestros planes?',
        time: '10:12 AM',
      },
      {
        id: 'm-3',
        sender: 'contact',
        text: '¡Hola! Sí, me interesa agendar una llamada para mañana por la mañana.',
        time: '10:14 AM',
      },
    ],
  },
  {
    id: 'conv-2',
    name: 'Carlos Mendoza',
    handleOrPhone: '+52 81 9920 3311',
    email: 'cmendoza@grupoindustrial.com',
    channel: 'whatsapp',
    status: 'open',
    within24h: true,
    botPaused: false,
    unread: 0,
    tags: ['Cita_Confirmada', 'WhatsApp_Inbound', 'A4R_Blueprint'],
    customFields: {
      presupuesto_mensual: '$4,800 USD',
      industria: 'Bienes Raíces',
      cita_calendar: 'Mañana 11:00 AM',
    },
    messages: [
      {
        id: 'm-201',
        sender: 'contact',
        text: 'Hola, vi el anuncio en Facebook y quiero saber si tienen disponibilidad mañana a las 11am.',
        time: '09:30 AM',
      },
      {
        id: 'm-202',
        sender: 'bot',
        text: '¡Claro que sí, Carlos! He verificado Google Calendar y mañana a las 11:00 AM está disponible. Ya quedó reservada tu sesión y te envié invitación a cmendoza@grupoindustrial.com.',
        time: '09:31 AM',
        toolExecuted: 'book_appointment',
      },
      {
        id: 'm-203',
        sender: 'note',
        text: 'Nota Interna: Prospecto calificado de alto valor. Confirmar llamada Synthflow 15 min antes.',
        time: '09:35 AM',
      },
    ],
  },
  {
    id: 'conv-3',
    name: 'Valeria Gómez',
    handleOrPhone: '+57 310 455 8892',
    email: 'valeria@clinicaestetica.co',
    channel: 'whatsapp',
    status: 'open',
    within24h: false,
    botPaused: false,
    unread: 2,
    tags: ['Requiere_HSM_24h', 'Seguimiento_Dia_15'],
    customFields: {
      presupuesto_mensual: '$1,500 USD',
      industria: 'Clínica Estética',
      ultimo_contacto: 'Hace 54 horas',
    },
    messages: [
      {
        id: 'm-301',
        sender: 'contact',
        text: 'Hola, déjame consultarlo con mi socio esta semana y les aviso.',
        time: 'Hace 2 días',
      },
      {
        id: 'm-302',
        sender: 'note',
        text: 'Ventana de 24h Meta cerrada. Para reactivar esta conversación usa una Plantilla HSM aprobada.',
        time: 'Hoy · Sistema',
      },
    ],
  },
  {
    id: 'conv-4',
    name: 'Alejandro Torres',
    handleOrPhone: 'FB Messenger · @atorres.mkt',
    email: 'atorres@agenciadigital.es',
    channel: 'messenger',
    status: 'open',
    within24h: true,
    botPaused: true,
    unread: 0,
    tags: ['Messenger_Lead', 'Human_Takeover'],
    customFields: {
      presupuesto_mensual: '$1,800 USD',
      industria: 'Agencia Marketing',
      origen: 'FB Comment-to-Messenger',
    },
    messages: [
      {
        id: 'm-401',
        sender: 'contact',
        text: 'Hola, ¿tienen integración nativa con Google Sheets y Cloud SQL?',
        time: '11:02 AM',
      },
      {
        id: 'm-402',
        sender: 'agent',
        text: '¡Hola Alejandro! Te atiende Diego del equipo técnico. Sí, conectamos ManyChat con Google Sheets y Cloud SQL PostgreSQL en tiempo real.',
        time: '11:05 AM',
      },
    ],
  },
];

export const ManyChatLiveChat: React.FC<ManyChatLiveChatProps> = ({
  tenant,
  onAppointmentBooked,
  systemPrompt,
  onUpdateSystemPrompt,
  toolExecutions,
  onToolExecuted,
}) => {
  const [viewMode, setViewMode] = useState<'omnichannel' | 'simulator'>('omnichannel');
  const [threads, setThreads] = useState<ConversationThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>('conv-1');
  const [statusFilter, setStatusFilter] = useState<'open' | 'closed' | 'all'>('open');
  const [channelFilter, setChannelFilter] = useState<'all' | ChannelType>('all');
  const [composerMode, setComposerMode] = useState<'lead_sim' | 'agent_reply' | 'internal_note'>('lead_sim');
  const [rightPanelTab, setRightPanelTab] = useState<'crm' | 'inspector'>('crm');
  const [inputText, setInputText] = useState('');
  const [newTagText, setNewTagText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages, isSending]);

  const filteredThreads = threads.filter((t) => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesChannel = channelFilter === 'all' || t.channel === channelFilter;
    return matchesStatus && matchesChannel;
  });

  const updateActiveThread = (updater: (t: ConversationThread) => ConversationThread) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? updater(t) : t))
    );
  };

  const handleSendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? inputText).trim();
    if (!text || !activeThread) return;
    setInputText('');

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (composerMode === 'internal_note') {
      updateActiveThread((t) => ({
        ...t,
        messages: [
          ...t.messages,
          { id: `msg-${Date.now()}`, sender: 'note', text, time: nowTime },
        ],
      }));
      return;
    }

    if (composerMode === 'agent_reply') {
      // Check 24h Meta policy
      if (!activeThread.within24h) {
        updateActiveThread((t) => ({
          ...t,
          messages: [
            ...t.messages,
            {
              id: `msg-${Date.now()}`,
              sender: 'note',
              text: '⚠️ Bloqueado por Guardia Meta 24h: No puedes enviar texto libre fuera de la ventana de 24h. Usa el botón "Enviar Plantilla HSM".',
              time: nowTime,
            },
          ],
        }));
        return;
      }

      updateActiveThread((t) => ({
        ...t,
        botPaused: true,
        messages: [
          ...t.messages,
          { id: `msg-${Date.now()}`, sender: 'agent', text, time: nowTime },
        ],
      }));
      return;
    }

    // Mode: 'lead_sim' -> Simulates an inbound message from the Contact and triggers Gemini 3.8 Flash via /api/chat!
    const contactMsg: ThreadMessage = {
      id: `msg-${Date.now()}`,
      sender: 'contact',
      text,
      time: nowTime,
    };

    const currentHistory = [...activeThread.messages, contactMsg];
    updateActiveThread((t) => ({
      ...t,
      within24h: true, // Inbound message re-opens 24h window!
      unread: 0,
      messages: currentHistory,
    }));

    if (activeThread.botPaused) {
      return; // Human takeover is active, so bot stays silent
    }

    setIsSending(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId: tenant.id,
          isWithin24hWindow: true,
          systemPromptOverride: systemPrompt,
          leadInfo: {
            name: activeThread.name,
            phone: activeThread.handleOrPhone,
            email: activeThread.email,
          },
          messages: currentHistory
            .filter((m) => m.sender !== 'note')
            .map((m) => ({
              role: m.sender === 'contact' ? 'user' : 'assistant',
              content: m.text,
            })),
        }),
      });

      const data = await response.json();
      let executedToolName: string | undefined;

      if (Array.isArray(data.toolExecutions) && data.toolExecutions.length > 0) {
        data.toolExecutions.forEach((exec: any) => {
          executedToolName = exec.toolName;
          onToolExecuted({
            ...exec,
            timestamp: new Date().toLocaleTimeString(),
          });
          if (exec.toolName === 'book_appointment' && exec.result?.appointment) {
            onAppointmentBooked(exec.result.appointment);
          }
        });
      }

      const botReply: ThreadMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text:
          data.reply ||
          '¡Perfecto! He procesado tu solicitud con Gemini 3.8 Flash.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        toolExecuted: executedToolName,
      };

      updateActiveThread((t) => ({
        ...t,
        messages: [...t.messages, botReply],
      }));
    } catch {
      updateActiveThread((t) => ({
        ...t,
        messages: [
          ...t.messages,
          {
            id: `msg-err-${Date.now()}`,
            sender: 'bot',
            text: '¡Hola! He recibido tu mensaje. ¿Me confirmas qué día y hora te queda mejor para agendar tu llamada?',
            time: nowTime,
          },
        ],
      }));
    } finally {
      setIsSending(false);
    }
  };

  const handleSendHsmReactivation = () => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateActiveThread((t) => ({
      ...t,
      messages: [
        ...t.messages,
        {
          id: `msg-hsm-${Date.now()}`,
          sender: 'bot',
          text: `📋 [PLANTILLA HSM OFICIAL META: seguimiento_valor_dia15]\n"Hola ${t.name}, en ${tenant.name} compartimos un nuevo caso de estudio sobre automatización con IA. ¿Te gustaría recibirlo o agendar 10 min?"`,
          time: nowTime,
          toolExecuted: 'meta_hsm_template_send',
        },
      ],
    }));
  };

  const getChannelIcon = (channel: ChannelType) => {
    if (channel === 'instagram') return <Instagram className="w-3.5 h-3.5 text-pink-400" />;
    if (channel === 'messenger') return <MessageSquare className="w-3.5 h-3.5 text-sky-400" />;
    return <Phone className="w-3.5 h-3.5 text-emerald-400" />;
  };

  return (
    <div className="h-full flex flex-col bg-[#202123] overflow-hidden">
      {/* Top Bar: Omnichannel Live Chat Header + View Switcher */}
      <div className="px-6 py-3 bg-[#303133] border-b border-[#45474A] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-black text-white">
                Simulador & Chat Omnicanal · {tenant.name}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40">
                Gemini IA + Relevo a Asesor
              </span>
            </div>
            <p className="text-[11px] text-[#B8CDDE]">
              Bandeja unificada de WhatsApp Cloud API, Instagram DM, Messenger y Web con agendamiento en Google Calendar.
            </p>
          </div>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#202123] border border-[#45474A]">
          <button
            onClick={() => setViewMode('omnichannel')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              viewMode === 'omnichannel'
                ? 'bg-[#FCDD27] text-[#202123] shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Bandeja Omnicanal</span>
          </button>
          <button
            onClick={() => setViewMode('simulator')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              viewMode === 'simulator'
                ? 'bg-[#FCDD27] text-[#202123] shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Simulador WhatsApp + Logs IA</span>
          </button>
        </div>
      </div>

      {viewMode === 'simulator' ? (
        <div className="flex-1 max-w-[1600px] w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto bg-[#202123]">
          <div className="lg:col-span-5 h-[calc(100vh-140px)]">
            <WhatsAppSimulator
              tenant={tenant}
              onAppointmentBooked={onAppointmentBooked}
              systemPromptOverride={systemPrompt}
              onToolExecuted={onToolExecuted}
            />
          </div>
          <div className="lg:col-span-7 h-[calc(100vh-140px)]">
            <AIStudioInspector
              tenant={tenant}
              toolExecutions={toolExecutions}
              systemPrompt={systemPrompt}
              onUpdateSystemPrompt={onUpdateSystemPrompt}
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* COLUMN 1: Conversations List */}
          <div className="mc-pane lg:col-span-3 border-r border-[#45474A] bg-[#262729] flex flex-col h-full overflow-hidden">
            {/* Open / Closed Filter + Channel Filter */}
            <div className="p-3 border-b border-[#45474A] space-y-2.5">
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#202123] border border-[#45474A] text-[11px] font-bold">
                <button
                  onClick={() => setStatusFilter('open')}
                  className={`py-1 rounded-lg cursor-pointer ${
                    statusFilter === 'open'
                      ? 'bg-[#303133] text-[#FCDD27]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Abiertos ({threads.filter((t) => t.status === 'open').length})
                </button>
                <button
                  onClick={() => setStatusFilter('closed')}
                  className={`py-1 rounded-lg cursor-pointer ${
                    statusFilter === 'closed'
                      ? 'bg-[#303133] text-[#FCDD27]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Cerrados ({threads.filter((t) => t.status === 'closed').length})
                </button>
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`py-1 rounded-lg cursor-pointer ${
                    statusFilter === 'all'
                      ? 'bg-[#303133] text-[#FCDD27]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Todos
                </button>
              </div>

              <div className="flex items-center gap-1">
                {(['all', 'instagram', 'whatsapp', 'messenger'] as const).map((ch) => (
                  <button
                    key={ch}
                    onClick={() => setChannelFilter(ch)}
                    className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-black uppercase border transition-colors cursor-pointer ${
                      channelFilter === ch
                        ? 'bg-[#FCDD27] text-[#202123] border-[#FCDD27]'
                        : 'bg-[#202123] text-slate-300 border-[#45474A] hover:text-white'
                    }`}
                  >
                    {ch === 'all' ? 'Todos' : ch === 'instagram' ? 'IG' : ch === 'whatsapp' ? 'WA' : 'FB'}
                  </button>
                ))}
              </div>
            </div>

            {/* Thread List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#45474A]/60">
              {filteredThreads.map((thread) => {
                const isSelected = thread.id === activeThread?.id;
                const lastMsg = thread.messages[thread.messages.length - 1];
                return (
                  <button
                    key={thread.id}
                    onClick={() => {
                      setActiveThreadId(thread.id);
                      setThreads((prev) =>
                        prev.map((t) => (t.id === thread.id ? { ...t, unread: 0 } : t))
                      );
                    }}
                    className={`w-full p-3.5 text-left transition-colors cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#303133] border-l-4 border-l-[#FCDD27]'
                        : 'hover:bg-[#303133]/60'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full bg-[#202123] border border-[#45474A] flex items-center justify-center font-bold text-[#FCDD27] text-xs">
                        {thread.name.charAt(0)}
                      </div>
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#202123] border border-[#45474A] flex items-center justify-center">
                        {getChannelIcon(thread.channel)}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-white truncate">
                          {thread.name}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {lastMsg?.time}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                        {lastMsg?.text}
                      </p>

                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                        {thread.botPaused ? (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            Asesor Humano
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#B8CDDE]/20 text-[#B8CDDE] border border-[#B8CDDE]/30">
                            Agente IA Activo
                          </span>
                        )}

                        {!thread.within24h && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                            24h Expirada
                          </span>
                        )}

                        {thread.unread > 0 && (
                          <span className="ml-auto px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-[#FCDD27] text-[#202123]">
                            {thread.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* COLUMN 2: Active Chat Thread */}
          <div className="mc-pane lg:col-span-5 flex flex-col h-full bg-[#202123] border-r border-[#45474A] overflow-hidden">
            {/* Active Conversation Top Toolbar */}
            <div className="px-4 py-3 bg-[#303133] border-b border-[#45474A] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                {getChannelIcon(activeThread.channel)}
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {activeThread.name}
                  </div>
                  <div className="text-[10px] text-[#B8CDDE] truncate">
                    {activeThread.handleOrPhone}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Toggle 24h Window State for Testing */}
                <button
                  onClick={() =>
                    updateActiveThread((t) => ({ ...t, within24h: !t.within24h }))
                  }
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
                    activeThread.within24h
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  }`}
                  title="Haz clic para simular expiración o apertura de la ventana de 24 horas de Meta"
                >
                  <Clock className="w-3 h-3" />
                  <span>{activeThread.within24h ? 'Ventana 24h: ON' : '24h Expirada'}</span>
                </button>

                {/* Pause Bot / Human Takeover Toggle */}
                <button
                  onClick={() =>
                    updateActiveThread((t) => ({ ...t, botPaused: !t.botPaused }))
                  }
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
                    activeThread.botPaused
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                      : 'bg-[#FCDD27]/20 border-[#FCDD27]/40 text-[#FCDD27]'
                  }`}
                >
                  {activeThread.botPaused ? (
                    <>
                      <UserCheck className="w-3 h-3" />
                      <span>En Pausa (Asesor)</span>
                    </>
                  ) : (
                    <>
                      <Bot className="w-3 h-3" />
                      <span>Agente IA Activo</span>
                    </>
                  )}
                </button>

                {/* Close / Reopen Conversation */}
                <button
                  onClick={() =>
                    updateActiveThread((t) => ({
                      ...t,
                      status: t.status === 'open' ? 'closed' : 'open',
                    }))
                  }
                  className="px-2.5 py-1 rounded-lg bg-[#202123] hover:bg-black border border-[#45474A] text-[10px] font-bold text-slate-200 cursor-pointer"
                >
                  {activeThread.status === 'open' ? 'Cerrar Chat' : 'Reabrir'}
                </button>
              </div>
            </div>

            {/* 24h Expired Warning Banner */}
            {!activeThread.within24h && (
              <div className="px-4 py-2 bg-amber-950/80 border-b border-amber-700/60 flex items-center justify-between gap-2 text-xs text-amber-200">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-[11px]">
                    Han pasado +24h desde el último mensaje del contacto. Meta requiere Plantilla HSM.
                  </span>
                </div>
                <button
                  onClick={handleSendHsmReactivation}
                  className="px-2.5 py-1 rounded-lg bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] font-black text-[10px] shrink-0 cursor-pointer"
                >
                  Enviar Plantilla HSM
                </button>
              </div>
            )}

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeThread.messages.map((msg) => {
                if (msg.sender === 'note') {
                  return (
                    <div
                      key={msg.id}
                      className="mx-auto max-w-md p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2"
                    >
                      <StickyNote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="font-bold text-[10px] uppercase tracking-wider text-amber-400 mb-0.5">
                          Nota Interna del Equipo · {msg.time}
                        </div>
                        <p className="leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  );
                }

                const isInbound = msg.sender === 'contact';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isInbound ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow ${
                        isInbound
                          ? 'bg-[#303133] text-slate-100 rounded-tl-sm border border-[#45474A]'
                          : msg.sender === 'bot'
                          ? 'bg-[#FCDD27] text-[#202123] font-medium rounded-tr-sm'
                          : 'bg-emerald-700 text-white rounded-tr-sm'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] opacity-80 mb-1 font-bold">
                        {isInbound ? (
                          <span>👤 {activeThread.name}</span>
                        ) : msg.sender === 'bot' ? (
                          <span>🤖 Agente IA · {tenant.name}</span>
                        ) : (
                          <span>🧑‍💼 Asesor Comercial</span>
                        )}
                        <span>· {msg.time}</span>
                      </div>
                      <p className="whitespace-pre-line">{msg.text}</p>

                      {msg.toolExecuted && (
                        <div className="mt-2 pt-1.5 border-t border-black/20 flex items-center gap-1.5 text-[10px] font-mono text-[#202123] font-bold">
                          <Sparkles className="w-3 h-3" />
                          <span>Acción ejecutada: {msg.toolExecuted}()</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="flex items-center gap-2 text-xs text-[#FCDD27] animate-pulse">
                  <Bot className="w-4 h-4" />
                  <span>El Agente IA está razonando y consultando Google Calendar...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Simulation Pills */}
            <div className="px-4 py-2 bg-[#262729] border-t border-[#45474A] flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[10px] font-bold text-[#B8CDDE] shrink-0">
                Probar Respuesta IA:
              </span>
              {[
                'Quiero agendar una visita mañana a las 11am',
                '¿Qué horarios tienen disponibles mañana?',
                'Vi el anuncio en Instagram, ¿qué precios tienen en preventa?',
              ].map((sample) => (
                <button
                  key={sample}
                  onClick={() => {
                    setComposerMode('lead_sim');
                    handleSendMessage(sample);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#303133] hover:bg-[#3c3e42] text-[10px] text-[#FCDD27] border border-[#45474A] shrink-0 cursor-pointer font-semibold"
                >
                  "{sample}"
                </button>
              ))}
            </div>

            {/* Composer Box */}
            <div className="p-3 bg-[#303133] border-t border-[#45474A] space-y-2 shrink-0">
              {/* Composer Mode Selector */}
              <div className="flex items-center gap-1.5 text-[11px]">
                <button
                  onClick={() => setComposerMode('lead_sim')}
                  className={`px-2.5 py-1 rounded-lg font-black cursor-pointer ${
                    composerMode === 'lead_sim'
                      ? 'bg-[#FCDD27] text-[#202123]'
                      : 'bg-[#202123] text-slate-300 hover:text-white'
                  }`}
                >
                  👤 Simular Mensaje del Comprador
                </button>
                <button
                  onClick={() => setComposerMode('agent_reply')}
                  className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    composerMode === 'agent_reply'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#202123] text-slate-300 hover:text-white'
                  }`}
                >
                  🧑‍💼 Responder como Asesor
                </button>
                <button
                  onClick={() => setComposerMode('internal_note')}
                  className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    composerMode === 'internal_note'
                      ? 'bg-amber-500 text-[#202123]'
                      : 'bg-[#202123] text-slate-300 hover:text-white'
                  }`}
                >
                  📝 Nota Interna
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={
                    composerMode === 'lead_sim'
                      ? `Escribe como ${activeThread.name} para probar el Agente IA de ${tenant.name}...`
                      : composerMode === 'agent_reply'
                      ? 'Escribe respuesta como asesor humano (pausará el bot)...'
                      : 'Escribe una nota privada para el equipo comercial...'
                  }
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-xs text-white focus:outline-none focus:border-[#FCDD27]"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={isSending}
                  className="px-4 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar</span>
                </button>
              </div>
            </div>
          </div>

          {/* COLUMN 3: Contact CRM Profile + AI Studio Function Trace */}
          <div className="mc-pane lg:col-span-4 flex flex-col h-full bg-[#262729] overflow-hidden">
            <div className="p-2.5 border-b border-[#45474A] flex items-center gap-1.5 bg-[#303133]">
              <button
                onClick={() => setRightPanelTab('crm')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 ${
                  rightPanelTab === 'crm'
                    ? 'bg-[#FCDD27] text-[#202123]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                <span>Ficha del Comprador (CRM)</span>
              </button>
              <button
                onClick={() => setRightPanelTab('inspector')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 ${
                  rightPanelTab === 'inspector'
                    ? 'bg-[#FCDD27] text-[#202123]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Trazabilidad IA ({toolExecutions.length})</span>
              </button>
            </div>

            {rightPanelTab === 'inspector' ? (
              <div className="flex-1 overflow-y-auto p-3">
                <AIStudioInspector
                  tenant={tenant}
                  toolExecutions={toolExecutions}
                  systemPrompt={systemPrompt}
                  onUpdateSystemPrompt={onUpdateSystemPrompt}
                />
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Contact Summary Card */}
                <div className="p-4 rounded-xl bg-[#202123] border border-[#45474A] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-white">
                      {activeThread.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Activo en Ciclo 35d
                    </span>
                  </div>
                  <p className="text-xs text-[#B8CDDE]">{activeThread.handleOrPhone}</p>
                  <p className="text-xs text-slate-300">{activeThread.email}</p>
                </div>

                {/* Tags Manager */}
                <div className="p-4 rounded-xl bg-[#202123] border border-[#45474A] space-y-3">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[#FCDD27] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Etiquetas enviadas al CRM</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeThread.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#303133] text-[#B8CDDE] border border-[#45474A]"
                      >
                        <span>{tag}</span>
                        <button
                          onClick={() =>
                            updateActiveThread((t) => ({
                              ...t,
                              tags: t.tags.filter((x) => x !== tag),
                            }))
                          }
                          className="text-slate-400 hover:text-rose-400 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTagText}
                      onChange={(e) => setNewTagText(e.target.value)}
                      placeholder="Añadir etiqueta comercial..."
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#303133] border border-[#45474A] text-xs text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                    <button
                      onClick={() => {
                        const clean = newTagText.trim().replace(/\s+/g, '_');
                        if (!clean) return;
                        updateActiveThread((t) => ({
                          ...t,
                          tags: Array.from(new Set([...t.tags, clean])),
                        }));
                        setNewTagText('');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FCDD27] hover:bg-[#ffe347] text-xs font-black text-[#202123] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Custom Fields */}
                <div className="p-4 rounded-xl bg-[#202123] border border-[#45474A] space-y-2.5">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[#B8CDDE] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#FCDD27]" />
                    <span>Atributos y Origen de Campaña</span>
                  </div>
                  {Object.entries(activeThread.customFields).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between p-2 rounded-lg bg-[#303133] border border-[#45474A] text-xs"
                    >
                      <span className="font-mono text-[11px] text-[#B8CDDE]">{k}</span>
                      <span className="font-bold text-white">{v}</span>
                    </div>
                  ))}
                </div>

                {/* Quick Book Appointment Action */}
                <div className="p-4 rounded-xl bg-[#202123] border border-[#FCDD27]/40 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black text-[#FCDD27]">
                    <Calendar className="w-4 h-4" />
                    <span>Agendar Visita en Google Calendar</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Puedes pedirle al Agente IA en el chat que agende por ti o confirmar la cita manualmente para {tenant.name}:
                  </p>
                  <button
                    onClick={() => {
                      const apt: Appointment = {
                        id: `apt-${Date.now()}`,
                        tenantId: tenant.id,
                        fullName: activeThread.name,
                        phone: activeThread.handleOrPhone,
                        email: activeThread.email,
                        startDateTime: new Date(Date.now() + 86400000).toISOString(),
                        status: 'confirmed',
                        notes: `Agendada desde Bandeja Omnicanal (${tenant.name})`,
                        createdAt: new Date().toISOString(),
                        source: 'gemini_whatsapp',
                      };
                      onAppointmentBooked(apt);
                      updateActiveThread((t) => ({
                        ...t,
                        tags: Array.from(new Set([...t.tags, 'Cita_Agendada'])),
                        customFields: {
                          ...t.customFields,
                          cita_calendar: 'Mañana 11:00 AM',
                        },
                      }));
                    }}
                    className="w-full py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black cursor-pointer"
                  >
                    + Confirmar Cita 11:00 AM en Calendar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
