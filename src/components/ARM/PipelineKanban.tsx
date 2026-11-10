import React, { useState, useMemo } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  MessageSquare, 
  Phone,
  Clock, 
  Check, 
  CircleDot,
  Tag,
  Search,
  X,
  Plus,
  SlidersHorizontal,
  RotateCcw
} from 'lucide-react';
import { Lead, CrmStage, ChannelType, LeadTagDefinition } from '../../types/arm';
import { getTagStyle } from '../../utils/tagColors';
import { TagManagerModal } from './TagManagerModal';

interface PipelineKanbanProps {
  leads: Lead[];
  onSelectLeadForChat: (leadId: string) => void;
  onUpdateStage: (leadId: string, stage: CrmStage) => void;
  onSyncCrm: (leadId: string) => void;
  availableTags?: LeadTagDefinition[];
  onSaveTag?: (tag: LeadTagDefinition) => Promise<void>;
  onDeleteTag?: (tagId: string) => Promise<void>;
  onToggleLeadTag?: (leadId: string, tagName: string) => Promise<void>;
}

const STAGES: { id: CrmStage; title: string; desc: string; dotColor: string; badgeBg: string }[] = [
  { 
    id: 'nuevo', 
    title: 'Nuevo Prospecto', 
    desc: 'Ingesta desde Ads, Web o Redes', 
    dotColor: 'bg-blue-500', 
    badgeBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' 
  },
  { 
    id: 'cualificando', 
    title: 'En Cualificación', 
    desc: 'IA validando presupuesto e interés', 
    dotColor: 'bg-blue-600', 
    badgeBg: 'bg-blue-600/10 text-blue-600 dark:text-blue-400' 
  },
  { 
    id: 'cita_agendada', 
    title: 'Cita Agendada', 
    desc: 'Confirmada en Google Calendar', 
    dotColor: 'bg-emerald-500', 
    badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
  },
  { 
    id: 'en_asesor', 
    title: 'En Asesor Humano', 
    desc: 'Asignado para llamada de cierre', 
    dotColor: 'bg-purple-500', 
    badgeBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' 
  },
  { 
    id: 'ganado', 
    title: 'Venta Ganada', 
    desc: 'Operación cerrada y sincronizada', 
    dotColor: 'bg-green-500', 
    badgeBg: 'bg-green-500/15 text-green-700 dark:text-green-300' 
  },
];

const CHANNEL_LABELS: Record<ChannelType, { label: string; classes: string }> = {
  whatsapp: { label: 'WhatsApp', classes: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  instagram: { label: 'Instagram', classes: 'bg-pink-500/10 text-pink-600 dark:text-pink-400' },
  facebook: { label: 'Messenger', classes: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  tiktok: { label: 'TikTok', classes: 'bg-slate-500/10 text-slate-700 dark:text-slate-300' },
  web: { label: 'Web', classes: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' },
  meta_ads: { label: 'Meta Ads', classes: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
  google_ads: { label: 'Google Ads', classes: 'bg-blue-600/10 text-blue-600 dark:text-blue-400' }
};

export const PipelineKanban: React.FC<PipelineKanbanProps> = ({
  leads,
  onSelectLeadForChat,
  onUpdateStage,
  availableTags = [],
  onSaveTag,
  onDeleteTag,
  onToggleLeadTag
}) => {
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [channelFilter, setChannelFilter] = useState<string>('all');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string>('all');
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [tagPickerLeadId, setTagPickerLeadId] = useState<string | null>(null);

  // Filtered Leads logic
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesChannel = channelFilter === 'all' || lead.channel === channelFilter;
      const matchesTag =
        selectedTagFilter === 'all' ||
        (Array.isArray(lead.tags) &&
          lead.tags.some((t) => t.toLowerCase() === selectedTagFilter.toLowerCase()));

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.phone.includes(q) ||
        (lead.qualification.budget && lead.qualification.budget.toLowerCase().includes(q)) ||
        (lead.qualification.interestService && lead.qualification.interestService.toLowerCase().includes(q)) ||
        (Array.isArray(lead.tags) && lead.tags.some((t) => t.toLowerCase().includes(q)));

      return matchesChannel && matchesTag && matchesSearch;
    });
  }, [leads, channelFilter, selectedTagFilter, searchQuery]);

  const hasActiveFilters = searchQuery !== '' || channelFilter !== 'all' || selectedTagFilter !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setChannelFilter('all');
    setSelectedTagFilter('all');
  };

  const totalLeads = leads.length;
  const bookedLeads = leads.filter((l) => l.crmStage === 'cita_agendada').length;
  const advisorLeads = leads.filter((l) => l.crmStage === 'en_asesor').length;
  const wonLeads = leads.filter((l) => l.crmStage === 'ganado').length;
  const syncedLeads = leads.filter((l) => l.crmSynced).length;

  const getNextStage = (current: CrmStage): CrmStage | null => {
    switch (current) {
      case 'nuevo': return 'cualificando';
      case 'cualificando': return 'cita_agendada';
      case 'cita_agendada': return 'en_asesor';
      case 'en_asesor': return 'ganado';
      case 'ganado': return null;
    }
  };

  const getPrevStage = (current: CrmStage): CrmStage | null => {
    switch (current) {
      case 'nuevo': return null;
      case 'cualificando': return 'nuevo';
      case 'cita_agendada': return 'cualificando';
      case 'en_asesor': return 'cita_agendada';
      case 'ganado': return 'en_asesor';
    }
  };

  return (
    <div className="px-4 sm:px-6 py-5 space-y-5">
      {/* Unified Executive Summary Strip */}
      <div className="px-5 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] flex flex-wrap items-center justify-between gap-6 shadow-2xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Embudo de Conversión Agéntico (Pipeline ARM)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Los prospectos avanzan automáticamente cuando Gemini valida presupuesto o agenda una cita.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs tabular-nums">
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">Total Leads:</span>
            <span className="font-display font-extrabold text-base text-slate-900 dark:text-white">{totalLeads}</span>
          </div>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">Citas IA:</span>
            <span className="font-display font-extrabold text-base text-emerald-600 dark:text-emerald-400">{bookedLeads}</span>
          </div>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">En Asesor:</span>
            <span className="font-display font-extrabold text-base text-purple-600 dark:text-purple-400">{advisorLeads}</span>
          </div>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">Ganados:</span>
            <span className="font-display font-extrabold text-base text-blue-600">{wonLeads}</span>
          </div>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">Sync CRM:</span>
            <span className="font-mono font-bold text-xs text-slate-700 dark:text-slate-300">
              {syncedLeads}/{totalLeads}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Filters & Tag Management Bar */}
      <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3 shadow-2xs">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar por nombre, teléfono, presupuesto o #etiqueta..."
              className="w-full pl-9 pr-8 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161F30] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Action: Manage Tags & Filter status */}
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="px-2.5 py-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Restablecer filtros"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Limpiar Filtros ({filteredLeads.length} leads)</span>
              </button>
            )}

            <button
              onClick={() => setIsTagModalOpen(true)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Tag className="w-3.5 h-3.5 text-blue-500" />
              <span>Gestionar Etiquetas ({availableTags.length})</span>
            </button>
          </div>
        </div>

        {/* Dual Filter Pills (Channels & Tags) */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          {/* Channel selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-slate-400 shrink-0 mr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" />
              <span>Canal:</span>
            </span>
            <button
              onClick={() => setChannelFilter('all')}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
                channelFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              Todos ({leads.length})
            </button>
            {(['whatsapp', 'meta_ads', 'google_ads', 'tiktok', 'web'] as ChannelType[]).map((ch) => {
              const label = CHANNEL_LABELS[ch]?.label || ch;
              const count = leads.filter((l) => l.channel === ch).length;
              if (count === 0 && channelFilter !== ch) return null;
              return (
                <button
                  key={ch}
                  onClick={() => setChannelFilter(ch)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
                    channelFilter === ch
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          {/* Tags filter pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-slate-400 shrink-0 mr-1 flex items-center gap-1">
              <Tag className="w-3 h-3 text-amber-500" />
              <span>Etiqueta:</span>
            </span>
            <button
              onClick={() => setSelectedTagFilter('all')}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
                selectedTagFilter === 'all'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              Todas
            </button>
            {availableTags.map((t) => {
              const active = selectedTagFilter.toLowerCase() === t.name.toLowerCase();
              const style = getTagStyle(t.color);
              const count = leads.filter(
                (l) => Array.isArray(l.tags) && l.tags.some((tag) => tag.toLowerCase() === t.name.toLowerCase())
              ).length;

              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTagFilter(active ? 'all' : t.name)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer shrink-0 flex items-center gap-1 border ${
                    active
                      ? `${style.bg} ${style.text} ${style.border} ring-2 ring-blue-500/40 font-bold`
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                  <span>#{t.name}</span>
                  <span className="text-[10px] opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5-Column Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-start">
        {STAGES.map((col) => {
          const colLeads = filteredLeads.filter((l) => l.crmStage === col.id);

          return (
            <div
              key={col.id}
              className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#0D121C] p-3 flex flex-col min-h-[540px]"
            >
              {/* Column Header */}
              <div className="px-1 pb-3 mb-2 border-b border-slate-200/70 dark:border-slate-800/70">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${col.dotColor}`} />
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {col.title}
                    </h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold tabular-nums shrink-0 ${col.badgeBg}`}>
                    {colLeads.length}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                  {col.desc}
                </p>
              </div>

              {/* Lead Cards List */}
              <div className="space-y-2.5 flex-1">
                {colLeads.map((lead) => {
                  const prev = getPrevStage(lead.crmStage);
                  const next = getNextStage(lead.crmStage);
                  const ch = CHANNEL_LABELS[lead.channel] || CHANNEL_LABELS.whatsapp;

                  return (
                    <div
                      key={lead.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-[#141C2B] border border-slate-200/80 dark:border-slate-800/90 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-2.5 relative group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                            {lead.fullName}
                          </h4>
                          <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                            <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                            {lead.phone}
                          </span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${ch.classes}`}>
                          {ch.label}
                        </span>
                      </div>

                      {/* Tags Badges Strip */}
                      <div className="flex flex-wrap items-center gap-1">
                        {Array.isArray(lead.tags) && lead.tags.length > 0 ? (
                          lead.tags.map((tag) => {
                            const def = availableTags.find((t) => t.name.toLowerCase() === tag.toLowerCase());
                            const style = getTagStyle(def?.color || 'blue');
                            return (
                              <span
                                key={tag}
                                className={`px-1.5 py-0.5 rounded text-[9px] font-bold border flex items-center gap-1 ${style.bg} ${style.text} ${style.border}`}
                              >
                                <span className={`w-1 h-1 rounded-full ${style.dot}`} />
                                <span>#{tag}</span>
                              </span>
                            );
                          })
                        ) : null}

                        {/* Quick Tag Adder Button */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setTagPickerLeadId(tagPickerLeadId === lead.id ? null : lead.id)
                            }
                            className="p-0.5 rounded text-slate-400 hover:text-blue-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Gestionar etiquetas de este lead"
                          >
                            <Plus className="w-3 h-3" />
                          </button>

                          {/* Tag Picker Popover */}
                          {tagPickerLeadId === lead.id && (
                            <div className="absolute left-0 bottom-full mb-1.5 w-44 bg-white dark:bg-[#111722] rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-2 z-30 space-y-1 animate-fade-in text-xs">
                              <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
                                <span>Etiquetas disponibles:</span>
                                <button
                                  type="button"
                                  onClick={() => setTagPickerLeadId(null)}
                                  className="text-slate-400 hover:text-slate-600"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                              <div className="max-h-36 overflow-y-auto space-y-0.5">
                                {availableTags.map((t) => {
                                  const isAssigned = Array.isArray(lead.tags) && lead.tags.some((tag) => tag.toLowerCase() === t.name.toLowerCase());
                                  const style = getTagStyle(t.color);
                                  return (
                                    <button
                                      key={t.id}
                                      type="button"
                                      onClick={async () => {
                                        await onToggleLeadTag?.(lead.id, t.name);
                                      }}
                                      className={`w-full text-left px-2 py-1 rounded-md text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                                        isAssigned
                                          ? `${style.bg} ${style.text} font-bold`
                                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                                      }`}
                                    >
                                      <span className="flex items-center gap-1.5">
                                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                                        <span>#{t.name}</span>
                                      </span>
                                      {isAssigned && <Check className="w-3 h-3 shrink-0" />}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Qualification Rows */}
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-400">Presupuesto:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 tabular-nums truncate">
                            {lead.qualification.budget || 'Por definir'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-400">Interés:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[130px]">
                            {lead.qualification.interestService || 'General'}
                          </span>
                        </div>
                      </div>

                      {lead.appointment && (
                        <div className="pt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>
                            {new Date(lead.appointment.startDateTime).toLocaleDateString()} ·{' '}
                            {new Date(lead.appointment.startDateTime).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      )}

                      {/* Footer Controls */}
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
                            lead.crmSynced ? 'text-emerald-500' : 'text-slate-400'
                          }`}
                        >
                          {lead.crmSynced ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>CRM Sync</span>
                            </>
                          ) : (
                            <>
                              <CircleDot className="w-3 h-3" />
                              <span>Local</span>
                            </>
                          )}
                        </span>

                        <div className="flex items-center gap-1">
                          {prev && (
                            <button
                              onClick={() => onUpdateStage(lead.id, prev)}
                              className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                              title="Etapa anterior"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            onClick={() => onSelectLeadForChat(lead.id)}
                            className="px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3 text-blue-600" />
                            <span>Chat</span>
                          </button>

                          {next && (
                            <button
                              onClick={() => onUpdateStage(lead.id, next)}
                              className="p-1 rounded-md bg-blue-600/15 hover:bg-blue-600 text-blue-600 dark:text-blue-400 hover:text-white transition-colors cursor-pointer"
                              title="Avanzar etapa"
                            >
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {colLeads.length === 0 && (
                  <div className="h-36 flex flex-col items-center justify-center text-slate-400 text-center p-4 border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl">
                    <p className="text-xs font-medium text-slate-500">
                      {hasActiveFilters ? 'Ningún lead coincide con el filtro' : 'Sin prospectos en esta fase'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {hasActiveFilters ? 'Prueba cambiando o limpiando los filtros' : 'La IA moverá tarjetas aquí automáticamente'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tag Manager Modal */}
      {isTagModalOpen && (
        <TagManagerModal
          isOpen={isTagModalOpen}
          onClose={() => setIsTagModalOpen(false)}
          availableTags={availableTags}
          leads={leads}
          onSaveTag={onSaveTag || (async () => {})}
          onDeleteTag={onDeleteTag || (async () => {})}
        />
      )}
    </div>
  );
};
