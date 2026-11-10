import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  Pause, 
  Play, 
  User, 
  Bot, 
  Calendar, 
  Clock, 
  Phone, 
  ExternalLink,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Search,
  Mic,
  Check,
  CircleDot,
  Users,
  FileText,
  ArrowLeft,
  Lock,
  StickyNote,
  Trash2,
  Plus
} from 'lucide-react';
import { Lead, ChatMessage, ChannelType, CrmStage } from '../../types/arm';

interface LiveInboxProps {
  leads: Lead[];
  selectedLeadId: string | null;
  onSelectLead: (leadId: string) => void;
  messages: ChatMessage[];
  onSendMessage: (leadId: string, text: string) => void;
  onAddInternalNote?: (leadId: string, text: string) => void;
  onDeleteInternalNote?: (leadId: string, noteId: string) => void;
  onToggleAi: (leadId: string) => void;
  onUpdateStage: (leadId: string, stage: CrmStage) => void;
  onSyncCrm: (leadId: string) => void;
  onSimulateIncoming: (channel: ChannelType, text: string, name?: string, phone?: string) => void;
}

const STAGE_LABELS: Record<CrmStage, { label: string; short: string; classes: string }> = {
  nuevo: {
    label: '1. Nuevo Prospecto',
    short: 'Nuevo',
    classes: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
  },
  cualificando: {
    label: '2. En Cualificación',
    short: 'Cualificando',
    classes: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
  },
  cita_agendada: {
    label: '3. Cita Agendada',
    short: 'Cita Agendada',
    classes: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
  },
  en_asesor: {
    label: '4. En Asesor Humano',
    short: 'En Asesor',
    classes: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20'
  },
  ganado: {
    label: '5. Venta Ganada',
    short: 'Ganado',
    classes: 'bg-green-500/15 text-green-700 dark:text-green-300 border-green-500/30'
  }
};

const CHANNEL_BADGES: Record<ChannelType, { label: string; classes: string }> = {
  whatsapp: {
    label: 'WhatsApp',
    classes: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
  },
  instagram: {
    label: 'Instagram',
    classes: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20'
  },
  facebook: {
    label: 'Messenger',
    classes: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
  },
  tiktok: {
    label: 'TikTok',
    classes: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20'
  },
  web: {
    label: 'Web Chat',
    classes: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20'
  },
  meta_ads: {
    label: 'Meta Ads',
    classes: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20'
  },
  google_ads: {
    label: 'Google Ads',
    classes: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
  }
};

export const LiveInbox: React.FC<LiveInboxProps> = ({
  leads,
  selectedLeadId,
  onSelectLead,
  messages,
  onSendMessage,
  onAddInternalNote,
  onDeleteInternalNote,
  onToggleAi,
  onUpdateStage,
  onSyncCrm,
  onSimulateIncoming
}) => {
  const [filterChannel, setFilterChannel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [composerMode, setComposerMode] = useState<'customer' | 'internal_note'>('customer');
  const [noteText, setNoteText] = useState('');
  const [simText, setSimText] = useState('');
  const [simChannel, setSimChannel] = useState<ChannelType>('whatsapp');
  const [mobilePane, setMobilePane] = useState<'list' | 'chat' | 'dossier'>('list');

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || leads[0];

  const filteredLeads = leads.filter((lead) => {
    const matchesChannel = filterChannel === 'all' || lead.channel === filterChannel;
    const matchesSearch =
      lead.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery) ||
      lead.lastMessageText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesChannel && matchesSearch;
  });

  const leadMessages = selectedLead
    ? messages.filter((m) => m.leadId === selectedLead.id)
    : [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    if (composerMode === 'internal_note') {
      if (!noteText.trim()) return;
      onAddInternalNote?.(selectedLead.id, noteText.trim());
      setNoteText('');
    } else {
      if (!replyText.trim()) return;
      onSendMessage(selectedLead.id, replyText);
      setReplyText('');
    }
  };

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simText.trim()) return;
    onSimulateIncoming(simChannel, simText);
    setSimText('');
    setMobilePane('chat');
  };

  const renderChannelBadge = (channel: ChannelType) => {
    const cfg = CHANNEL_BADGES[channel] || CHANNEL_BADGES.whatsapp;
    return (
      <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border whitespace-nowrap ${cfg.classes}`}>
        {cfg.label}
      </span>
    );
  };

  const renderStageBadge = (stage: CrmStage) => {
    const cfg = STAGE_LABELS[stage] || STAGE_LABELS.nuevo;
    return (
      <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border whitespace-nowrap ${cfg.classes}`}>
        {cfg.short}
      </span>
    );
  };

  return (
    <div className="px-3 sm:px-6 py-4 sm:py-5 space-y-4">
      {/* Compact Simulator Bar */}
      <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] flex flex-col xl:flex-row xl:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white truncate">
              Simulador de Ingesta Omnicanal en Tiempo Real
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              Inyecta un mensaje de prueba desde cualquier red social o anuncio para evaluar a Gemini.
            </p>
          </div>
        </div>

        <form onSubmit={handleSimulate} className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-1 max-w-2xl">
          <select
            value={simChannel}
            onChange={(e) => setSimChannel(e.target.value as ChannelType)}
            aria-label="Seleccionar canal de simulación"
            className="w-full sm:w-auto px-2.5 py-2 rounded-lg border text-xs font-medium bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 shrink-0"
          >
            <option value="whatsapp">WhatsApp Oficial</option>
            <option value="meta_ads">Meta Lead Ads (FB/IG)</option>
            <option value="google_ads">Google Ads Search</option>
            <option value="instagram">Instagram DM</option>
            <option value="facebook">Facebook Messenger</option>
            <option value="tiktok">TikTok Lead Form</option>
            <option value="web">Widget Web</option>
          </select>

          <input
            type="text"
            value={simText}
            onChange={(e) => setSimText(e.target.value)}
            placeholder="Ej: Hola, vi su anuncio y quiero saber precios y agendar llamada..."
            className="flex-1 min-w-[180px] px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={() =>
                setSimText(
                  'Nota de voz WhatsApp (12s): Hola, me interesa recibir información de precios y agendar una videollamada mañana a las 11:00 AM.'
                )
              }
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#161F30] text-slate-600 dark:text-slate-300 hover:text-amber-500 transition-colors shrink-0 cursor-pointer"
              title="Simular transcripción de Nota de Voz de WhatsApp"
            >
              <Mic className="w-4 h-4" />
            </button>

            <button
              type="submit"
              className="flex-1 sm:flex-initial justify-center px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Simular Lead</span>
            </button>
          </div>
        </form>
      </div>

      {/* Mobile Pane Switcher (Only visible below lg breakpoint for clean responsive UX) */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-[#0D121C] border border-slate-200 dark:border-slate-800 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane('list')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
            mobilePane === 'list'
              ? 'bg-white dark:bg-[#161F30] text-slate-900 dark:text-white shadow-2xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Leads ({filteredLeads.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setMobilePane('chat')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
            mobilePane === 'chat'
              ? 'bg-amber-500 text-slate-950 shadow-2xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="truncate">Chat en Vivo</span>
        </button>

        <button
          type="button"
          onClick={() => setMobilePane('dossier')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
            mobilePane === 'dossier'
              ? 'bg-white dark:bg-[#161F30] text-slate-900 dark:text-white shadow-2xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Ficha CRM</span>
        </button>
      </div>

      {/* Main 3-Pane Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] overflow-hidden shadow-xs min-h-[560px] lg:h-[calc(100vh-12.5rem)]">
        {/* Pane 1: Conversations List */}
        <div
          className={`${
            mobilePane === 'list' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800/80 flex-col h-[560px] lg:h-full bg-slate-50/40 dark:bg-[#0D121C]/60`}
        >
          <div className="p-3.5 border-b border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, teléfono o mensaje..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-[#161F30] border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'whatsapp', label: 'WhatsApp' },
                { id: 'meta_ads', label: 'Meta Ads' },
                { id: 'google_ads', label: 'Google Ads' },
                { id: 'instagram', label: 'Instagram' },
                { id: 'tiktok', label: 'TikTok' },
                { id: 'web', label: 'Web' }
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setFilterChannel(c.id)}
                  className={`px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    filterChannel === c.id
                      ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-200/60 dark:divide-slate-800/60">
            {filteredLeads.map((lead) => {
              const isSelected = selectedLead?.id === lead.id;
              return (
                <button
                  type="button"
                  key={lead.id}
                  onClick={() => {
                    onSelectLead(lead.id);
                    setMobilePane('chat');
                  }}
                  className={`w-full text-left p-3.5 transition-colors flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/[0.08] dark:bg-amber-500/[0.12]'
                      : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-xs shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lead.fullName.charAt(0)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                        {lead.fullName}
                      </span>
                      <span className="text-[10px] font-mono tabular-nums text-slate-400 shrink-0">
                        {new Date(lead.lastMessageAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mb-2">
                      {lead.lastMessageText || 'Sin mensajes recientes'}
                    </p>

                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <div className="flex items-center gap-1.5">
                        {renderChannelBadge(lead.channel)}
                        {lead.aiPaused && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-semibold">
                            Asesor
                          </span>
                        )}
                      </div>
                      {renderStageBadge(lead.crmStage)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pane 2: Active Conversation Thread */}
        <div
          className={`${
            mobilePane === 'chat' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-5 flex-col h-[560px] lg:h-full border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722]`}
        >
          {selectedLead ? (
            <>
              {/* Thread Top Header */}
              <div className="px-3.5 sm:px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-2 bg-white dark:bg-[#111722]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobilePane('list')}
                    className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                    title="Volver a la lista de leads"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-display font-bold text-xs text-slate-700 dark:text-slate-200 shrink-0">
                    {selectedLead.fullName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                        {selectedLead.fullName}
                      </h3>
                      {renderChannelBadge(selectedLead.channel)}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-mono tabular-nums mt-0.5">
                      {selectedLead.phone} · {selectedLead.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onToggleAi(selectedLead.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedLead.aiPaused
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xs'
                      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700'
                  }`}
                >
                  {selectedLead.aiPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Reanudar IA</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 text-amber-500" />
                      <span>Intervenir</span>
                    </>
                  )}
                </button>
              </div>

              {/* Messages Scroll Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 dark:bg-[#0B0F17]/60">
                {leadMessages.map((msg) => {
                  if (msg.isInternalNote) {
                    return (
                      <div
                        key={msg.id}
                        className="w-full my-2.5 p-3 rounded-xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/35 text-xs space-y-1.5 shadow-2xs animate-fade-in"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-amber-700 dark:text-amber-400">
                          <span className="flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-amber-500" />
                            <span>NOTA INTERNA DE EQUIPO</span>
                          </span>
                          <span className="font-mono text-[10px] text-amber-600/80 dark:text-amber-400/80">
                            {new Date(msg.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                          {msg.text}
                        </p>
                        <div className="flex items-center justify-between pt-1 text-[10px] text-amber-600/80 dark:text-amber-400/80 border-t border-amber-500/20">
                          <span>Por: <strong>{msg.internalAuthor || 'Asesor Interno'}</strong></span>
                          <span className="italic">Privada · No visible para el cliente</span>
                        </div>
                      </div>
                    );
                  }

                  const isUser = msg.role === 'user';
                  const isAdvisor = msg.role === 'advisor';
                  const isAssistant = msg.role === 'assistant';

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-start' : 'items-end'}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 text-[11px] text-slate-400">
                        {isUser && <User className="w-3 h-3 text-slate-400" />}
                        {isAssistant && <Bot className="w-3 h-3 text-amber-500" />}
                        {isAdvisor && <User className="w-3 h-3 text-blue-500" />}
                        <span className="font-medium">
                          {isUser
                            ? selectedLead.fullName
                            : isAssistant
                            ? 'Agente IA'
                            : 'Asesor Humano'}
                        </span>
                        <span>·</span>
                        <span className="font-mono tabular-nums text-[10px]">
                          {new Date(msg.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>

                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          isUser
                            ? 'bg-white dark:bg-[#161F30] text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800 shadow-2xs'
                            : isAdvisor
                            ? 'bg-blue-600 text-white shadow-2xs'
                            : 'bg-amber-500/12 dark:bg-amber-500/15 text-slate-900 dark:text-slate-100 border border-amber-500/25'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      </div>

                      {msg.toolCall && (
                        <div className="mt-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 max-w-[85%]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="truncate">
                            Función ejecutada: <strong className="font-mono">{msg.toolCall.toolName}</strong>
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Message / Internal Note Composer */}
              <div className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722]">
                {/* Mode Selector Tabs */}
                <div className="flex items-center justify-between px-3 pt-2 pb-1 text-[11px] bg-slate-50/70 dark:bg-[#0D121C]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setComposerMode('customer')}
                      className={`px-2.5 py-1 rounded-t-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        composerMode === 'customer'
                          ? 'bg-white dark:bg-[#111722] text-amber-600 dark:text-amber-400 border-t border-x border-slate-200/80 dark:border-slate-800 shadow-2xs font-bold'
                          : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      <Send className="w-3 h-3" />
                      <span>Mensaje al Cliente</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComposerMode('internal_note')}
                      className={`px-2.5 py-1 rounded-t-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        composerMode === 'internal_note'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-t border-x border-amber-500/35 font-bold shadow-2xs'
                          : 'text-slate-500 hover:text-amber-600 dark:hover:text-amber-400'
                      }`}
                    >
                      <Lock className="w-3 h-3 text-amber-500" />
                      <span>Nota Interna (Privada)</span>
                    </button>
                  </div>
                  {composerMode === 'internal_note' && (
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                      🔒 Solo visible para el equipo
                    </span>
                  )}
                </div>

                <form
                  onSubmit={handleSend}
                  className={`p-3 flex items-center gap-2 transition-colors ${
                    composerMode === 'internal_note'
                      ? 'bg-amber-500/5 dark:bg-amber-950/15'
                      : 'bg-white dark:bg-[#111722]'
                  }`}
                >
                  {composerMode === 'internal_note' ? (
                    <input
                      type="text"
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Escribe una nota interna para el equipo (ej: doctor pide reagendar, cliente solicita descuento)..."
                      className="flex-1 px-3.5 py-2 rounded-lg border text-xs bg-white dark:bg-[#161F30] border-amber-500/40 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  ) : (
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={
                        selectedLead.aiPaused
                          ? 'Escribe tu respuesta como asesor humano...'
                          : 'IA activa. Escribe para enviar un mensaje directo al cliente...'
                      }
                      className="flex-1 px-3.5 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  )}

                  <button
                    type="submit"
                    className={`px-3.5 py-2 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-2xs ${
                      composerMode === 'internal_note'
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}
                  >
                    {composerMode === 'internal_note' ? (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Guardar Nota</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Enviar</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
              <MessageSquare className="w-10 h-10 mb-2 text-slate-300 dark:text-slate-700" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Selecciona una conversación
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Supervisa las respuestas del agente o toma el control en un clic.
              </p>
            </div>
          )}
        </div>

        {/* Pane 3: Lead Dossier & CRM Controls */}
        <div
          className={`${
            mobilePane === 'dossier' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-3 p-4 flex-col h-[560px] lg:h-full bg-slate-50/40 dark:bg-[#0D121C]/60 overflow-y-auto space-y-5`}
        >
          {selectedLead ? (
            <>
              {/* Section 1: Stage Control */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                    Etapa del Pipeline
                  </span>
                  {renderStageBadge(selectedLead.crmStage)}
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {(['nuevo', 'cualificando', 'cita_agendada', 'en_asesor', 'ganado'] as CrmStage[]).map(
                    (stg) => {
                      const active = selectedLead.crmStage === stg;
                      return (
                        <button
                          key={stg}
                          onClick={() => onUpdateStage(selectedLead.id, stg)}
                          className={`w-full px-3 py-1.5 rounded-lg text-xs font-medium text-left flex items-center justify-between transition-all cursor-pointer ${
                            active
                              ? 'bg-amber-500 text-slate-950 font-bold shadow-2xs'
                              : 'bg-white dark:bg-[#161F30] text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800 hover:border-amber-500/40'
                          }`}
                        >
                          <span>{STAGE_LABELS[stg].label}</span>
                          {active && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Section 2: Qualification Data */}
              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 block mb-2.5">
                  Datos Extraídos por IA
                </span>
                <dl className="space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800">
                    <dt className="text-[10px] text-slate-400">Presupuesto Estimado</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {selectedLead.qualification.budget || 'En proceso de consulta'}
                    </dd>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800">
                    <dt className="text-[10px] text-slate-400">Interés / Unidad / Servicio</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                      {selectedLead.qualification.interestService || 'Consulta general'}
                    </dd>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800">
                    <dt className="text-[10px] text-slate-400">Plazo / Urgencia</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                      {selectedLead.qualification.urgency || 'Inmediata'}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Section: Internal Team Notes */}
              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <StickyNote className="w-3.5 h-3.5 text-amber-500" />
                    <span>Notas Internas ({selectedLead.internalNotes?.length || 0})</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setComposerMode('internal_note')}
                    className="text-[10px] text-amber-600 dark:text-amber-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Nueva Nota</span>
                  </button>
                </div>

                {selectedLead.internalNotes && selectedLead.internalNotes.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedLead.internalNotes.map((note) => (
                      <div
                        key={note.id}
                        className="p-2.5 rounded-lg bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/25 text-xs space-y-1 relative group"
                      >
                        <div className="flex items-center justify-between text-[10px] text-amber-700 dark:text-amber-400 font-bold">
                          <span className="truncate pr-4">{note.author}</span>
                          <div className="flex items-center gap-1">
                            <span className="font-mono text-slate-400 dark:text-slate-500">
                              {new Date(note.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                            </span>
                            {onDeleteInternalNote && (
                              <button
                                type="button"
                                onClick={() => onDeleteInternalNote(selectedLead.id, note.id)}
                                className="opacity-0 group-hover:opacity-100 p-0.5 rounded text-rose-500 hover:bg-rose-500/10 transition-all cursor-pointer"
                                title="Eliminar nota"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 text-[11px] whitespace-pre-wrap leading-relaxed">
                          {note.text}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-400 text-center">
                    Sin notas de equipo todavía
                  </div>
                )}
              </div>

              {/* Section 3: Calendar Appointment */}
              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 block mb-2.5">
                  Reserva en Calendario
                </span>
                {selectedLead.appointment ? (
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                      <Calendar className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="tabular-nums">
                        {new Date(selectedLead.appointment.startDateTime).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        {new Date(selectedLead.appointment.startDateTime).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    {selectedLead.appointment.calendarLink && (
                      <a
                        href={selectedLead.appointment.calendarLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline pt-1"
                      >
                        <span>Ver en Google Calendar</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-white dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800 text-xs text-slate-400 text-center">
                    Sin cita agendada aún
                  </div>
                )}
              </div>

              {/* Section 4: External CRM Sync */}
              <div className="mt-auto pt-3 border-t border-slate-200/70 dark:border-slate-800/70 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Estado Webhook CRM:</span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      selectedLead.crmSynced ? 'text-emerald-500' : 'text-slate-400'
                    }`}
                  >
                    {selectedLead.crmSynced ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Sincronizado</span>
                      </>
                    ) : (
                      <>
                        <CircleDot className="w-3.5 h-3.5" />
                        <span>Local</span>
                      </>
                    )}
                  </span>
                </div>

                <button
                  onClick={() => onSyncCrm(selectedLead.id)}
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sincronizar con Odoo / Perfex</span>
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};
