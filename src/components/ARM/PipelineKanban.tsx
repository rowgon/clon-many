import React from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  MessageSquare, 
  Phone,
  Clock,
  Check,
  CircleDot
} from 'lucide-react';
import { Lead, CrmStage, ChannelType } from '../../types/arm';

interface PipelineKanbanProps {
  leads: Lead[];
  onSelectLeadForChat: (leadId: string) => void;
  onUpdateStage: (leadId: string, stage: CrmStage) => void;
  onSyncCrm: (leadId: string) => void;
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
    dotColor: 'bg-amber-500', 
    badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' 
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
  google_ads: { label: 'Google Ads', classes: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' }
};

export const PipelineKanban: React.FC<PipelineKanbanProps> = ({
  leads,
  onSelectLeadForChat,
  onUpdateStage
}) => {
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
      {/* Unified Executive Summary Strip (No Hero-Metric Card Bloat) */}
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
            <span className="text-slate-400">Activos:</span>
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
            <span className="font-display font-extrabold text-base text-amber-500">{wonLeads}</span>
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

      {/* 5-Column Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-start">
        {STAGES.map((col) => {
          const colLeads = leads.filter((l) => l.crmStage === col.id);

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

              {/* Lead Cards List (Zero Nested Card Containers Inside) */}
              <div className="space-y-2.5 flex-1">
                {colLeads.map((lead) => {
                  const prev = getPrevStage(lead.crmStage);
                  const next = getNextStage(lead.crmStage);
                  const ch = CHANNEL_LABELS[lead.channel] || CHANNEL_LABELS.whatsapp;

                  return (
                    <div
                      key={lead.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-[#141C2B] border border-slate-200/80 dark:border-slate-800/90 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-2.5"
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

                      {/* Qualification Rows (Flat Divider Rows, Not Nested Box) */}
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
                              className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                              title="Etapa anterior"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            onClick={() => onSelectLeadForChat(lead.id)}
                            className="px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold flex items-center gap-1"
                          >
                            <MessageSquare className="w-3 h-3 text-amber-500" />
                            <span>Chat</span>
                          </button>

                          {next && (
                            <button
                              onClick={() => onUpdateStage(lead.id, next)}
                              className="p-1 rounded-md bg-amber-500/15 hover:bg-amber-500 text-amber-600 dark:text-amber-400 hover:text-slate-950 transition-colors"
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
                    <p className="text-xs font-medium text-slate-500">Sin prospectos en esta fase</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      La IA moverá tarjetas aquí automáticamente
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
