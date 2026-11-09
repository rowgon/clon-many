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
  Mail, 
  ExternalLink,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Search,
  Filter,
  PlusCircle,
  Smartphone,
  Globe
} from 'lucide-react';
import { Lead, ChatMessage, ChannelType, CrmStage } from '../../types/arm';

interface LiveInboxProps {
  leads: Lead[];
  selectedLeadId: string | null;
  onSelectLead: (leadId: string) => void;
  messages: ChatMessage[];
  onSendMessage: (leadId: string, text: string) => void;
  onToggleAi: (leadId: string) => void;
  onUpdateStage: (leadId: string, stage: CrmStage) => void;
  onSyncCrm: (leadId: string) => void;
  onSimulateIncoming: (channel: ChannelType, text: string, name?: string, phone?: string) => void;
}

export const LiveInbox: React.FC<LiveInboxProps> = ({
  leads,
  selectedLeadId,
  onSelectLead,
  messages,
  onSendMessage,
  onToggleAi,
  onUpdateStage,
  onSyncCrm,
  onSimulateIncoming
}) => {
  const [filterChannel, setFilterChannel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [simText, setSimText] = useState('');
  const [simChannel, setSimChannel] = useState<ChannelType>('whatsapp');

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
    if (!replyText.trim() || !selectedLead) return;
    onSendMessage(selectedLead.id, replyText);
    setReplyText('');
  };

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simText.trim()) return;
    onSimulateIncoming(simChannel, simText);
    setSimText('');
  };

  const getChannelBadge = (channel: ChannelType) => {
    switch (channel) {
      case 'whatsapp':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">WhatsApp</span>;
      case 'instagram':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20">Instagram</span>;
      case 'facebook':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">Messenger</span>;
      case 'tiktok':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-900/10 dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-500/20">TikTok</span>;
      case 'web':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">Web Widget</span>;
      case 'meta_ads':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">Meta Ads</span>;
      case 'google_ads':
        return <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">Google Ads</span>;
    }
  };

  const getStageBadge = (stage: CrmStage) => {
    switch (stage) {
      case 'nuevo':
        return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400">1. Nuevo</span>;
      case 'cualificando':
        return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400">2. Cualificando</span>;
      case 'cita_agendada':
        return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">3. Cita Agendada</span>;
      case 'en_asesor':
        return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400">4. En Asesor</span>;
      case 'ganado':
        return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-500/20 text-green-700 dark:text-green-300 font-bold">5. Ganado</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Simulation Quick Bar */}
      <div className="mb-6 p-4 rounded-2xl border bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent border-amber-500/20 dark:border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Simulador de Ingesta Omnicanal en Vivo</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Prueba cómo Gemini recibe, cualifica y agenda llamadas desde cualquier canal.</p>
          </div>
        </div>

        <form onSubmit={handleSimulate} className="flex items-center gap-2 flex-1 max-w-xl">
          <select
            value={simChannel}
            onChange={(e) => setSimChannel(e.target.value as ChannelType)}
            className="px-2.5 py-1.5 rounded-lg border text-xs font-medium bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
          >
            <option value="whatsapp">WhatsApp</option>
            <option value="instagram">Instagram DM</option>
            <option value="facebook">Facebook Messenger</option>
            <option value="tiktok">TikTok Lead</option>
            <option value="web">Web Widget</option>
            <option value="meta_ads">Meta Lead Ads</option>
            <option value="google_ads">Google Ads</option>
          </select>
          <input
            type="text"
            value={simText}
            onChange={(e) => setSimText(e.target.value)}
            placeholder="Ej: Hola, quiero informes de precios y agendar llamada..."
            className="flex-1 px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Enviar Test</span>
          </button>
        </form>
      </div>

      {/* Main 3-Column Inbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[720px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        
        {/* Left Column: Lead Conversations List (4 cols) */}
        <div className="lg:col-span-4 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar prospecto o mensaje..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
              {['all', 'whatsapp', 'instagram', 'web', 'tiktok'].map((c) => (
                <button
                  key={c}
                  onClick={() => setFilterChannel(c)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                    filterChannel === c
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {c === 'all' ? 'Todos' : c.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredLeads.map((lead) => {
              const isSelected = selectedLead?.id === lead.id;
              return (
                <div
                  key={lead.id}
                  onClick={() => onSelectLead(lead.id)}
                  className={`p-3.5 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-500/10 dark:bg-amber-500/15 border-l-4 border-amber-500'
                      : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      {lead.fullName}
                    </span>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">
                      {new Date(lead.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mb-2">
                    {lead.lastMessageText || 'Sin mensajes aún'}
                  </p>

                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      {getChannelBadge(lead.channel)}
                      {lead.aiPaused && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-red-500/10 text-red-600 dark:text-red-400 font-bold">
                          Humano
                        </span>
                      )}
                    </div>
                    {getStageBadge(lead.crmStage)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Column: Active Conversation (5 cols) */}
        <div className="lg:col-span-5 flex flex-col h-full border-r border-slate-200 dark:border-slate-800">
          {selectedLead ? (
            <>
              {/* Conversation Top Header */}
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300">
                    {selectedLead.fullName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      {selectedLead.fullName}
                      {getChannelBadge(selectedLead.channel)}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedLead.phone} · {selectedLead.email}
                    </p>
                  </div>
                </div>

                {/* AI Takeover Switch Button */}
                <button
                  onClick={() => onToggleAi(selectedLead.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    selectedLead.aiPaused
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                      : 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  }`}
                  title={selectedLead.aiPaused ? 'Reanudar respuestas autónomas de IA' : 'Pausar IA y responder manualmente'}
                >
                  {selectedLead.aiPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Reanudar IA</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Tomar Control Humano</span>
                    </>
                  )}
                </button>
              </div>

              {/* Messages Timeline */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/30 dark:bg-slate-950/20">
                {leadMessages.map((msg) => {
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
                        <span>
                          {isUser ? selectedLead.fullName : isAssistant ? 'ChatNova IA' : 'Asesor Humano'}
                        </span>
                        <span>·</span>
                        <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>

                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs shadow-sm ${
                          isUser
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700'
                            : isAdvisor
                            ? 'bg-blue-600 text-white'
                            : 'bg-amber-500 text-slate-950 font-medium'
                        }`}
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                      </div>

                      {/* Tool Execution Pill */}
                      {msg.toolCall && (
                        <div className="mt-1.5 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-700 dark:text-emerald-300 flex items-center gap-2 max-w-[85%]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>
                            Acción ejecutada: <strong>{msg.toolCall.toolName}</strong>
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={
                    selectedLead.aiPaused
                      ? 'Escribe tu respuesta como asesor humano...'
                      : 'La IA está respondiendo automáticamente. Puedes escribir aquí para intervenir...'
                  }
                  className="flex-1 px-3.5 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold transition-all shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
              <MessageSquare className="w-12 h-12 mb-3 text-slate-300 dark:text-slate-700" />
              <p className="text-sm font-semibold">Selecciona una conversación</p>
              <p className="text-xs text-slate-400">Verás el historial y las acciones de cualificación en vivo.</p>
            </div>
          )}
        </div>

        {/* Right Column: Lead Dossier & ARM Actions (3 cols) */}
        <div className="lg:col-span-3 p-4 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/40 overflow-y-auto space-y-4">
          {selectedLead ? (
            <>
              {/* Dossier Header */}
              <div>
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2">
                  Dossier del Prospecto
                </h4>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Estado CRM:</span>
                    {getStageBadge(selectedLead.crmStage)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Canal:</span>
                    {getChannelBadge(selectedLead.channel)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Sincronizado:</span>
                    <span className={`text-xs font-bold ${selectedLead.crmSynced ? 'text-emerald-500' : 'text-slate-400'}`}>
                      {selectedLead.crmSynced ? '✓ En Odoo / Perfex' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Fast Stage Mover */}
              <div>
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2">
                  Cambiar Etapa de Venta
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['nuevo', 'cualificando', 'cita_agendada', 'en_asesor', 'ganado'] as CrmStage[]).map((stg) => (
                    <button
                      key={stg}
                      onClick={() => onUpdateStage(selectedLead.id, stg)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                        selectedLead.crmStage === stg
                          ? 'bg-amber-500 text-slate-950 font-bold border-amber-600'
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                      }`}
                    >
                      {stg.replace('_', ' ').toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Qualification Data */}
              <div>
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2">
                  Cualificación de IA
                </h4>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Presupuesto Detectado:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedLead.qualification.budget || 'En proceso de consulta'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Interés / Servicio:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedLead.qualification.interestService || 'Asesoría general'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Urgencia / Plazo:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedLead.qualification.urgency || 'Inmediata'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Appointment Card */}
              <div>
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2">
                  Cita en Calendario
                </h4>
                {selectedLead.appointment ? (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      <span>{new Date(selectedLead.appointment.startDateTime).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{new Date(selectedLead.appointment.startDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    {selectedLead.appointment.calendarLink && (
                      <a
                        href={selectedLead.appointment.calendarLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-blue-500 hover:underline pt-1"
                      >
                        <span>Abrir en Google Calendar</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-400 text-center">
                    Aún no ha agendado cita.
                  </div>
                )}
              </div>

              {/* Sync CRM Action Button */}
              <button
                onClick={() => onSyncCrm(selectedLead.id)}
                className="w-full mt-auto py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Re-enviar a Odoo / Perfex</span>
              </button>
            </>
          ) : null}
        </div>

      </div>
    </div>
  );
};
