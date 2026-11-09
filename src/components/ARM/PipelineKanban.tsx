import React from 'react';
import { 
  Users, 
  CalendarCheck, 
  UserCheck, 
  Trophy, 
  ArrowRight, 
  ArrowLeft, 
  ExternalLink, 
  MessageSquare, 
  Sparkles,
  Phone,
  Clock
} from 'lucide-react';
import { Lead, CrmStage, ChannelType } from '../../types/arm';

interface PipelineKanbanProps {
  leads: Lead[];
  onSelectLeadForChat: (leadId: string) => void;
  onUpdateStage: (leadId: string, stage: CrmStage) => void;
  onSyncCrm: (leadId: string) => void;
}

const STAGES: { id: CrmStage; title: string; desc: string; color: string; badgeBg: string }[] = [
  { 
    id: 'nuevo', 
    title: '1. Nuevo Prospecto', 
    desc: 'Recibido de Ads, Web o Redes', 
    color: 'border-blue-500', 
    badgeBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' 
  },
  { 
    id: 'cualificando', 
    title: '2. En Cualificación', 
    desc: 'IA preguntando presupuesto y necesidad', 
    color: 'border-amber-500', 
    badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' 
  },
  { 
    id: 'cita_agendada', 
    title: '3. Cita Agendada', 
    desc: 'Turno confirmado en Google Calendar', 
    color: 'border-emerald-500', 
    badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
  },
  { 
    id: 'en_asesor', 
    title: '4. En Asesor Humano', 
    desc: 'Traspaso para llamada o cierre', 
    color: 'border-purple-500', 
    badgeBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' 
  },
  { 
    id: 'ganado', 
    title: '5. Venta Ganada', 
    desc: 'Negocio cerrado y registrado', 
    color: 'border-green-600', 
    badgeBg: 'bg-green-500/20 text-green-700 dark:text-green-300 font-bold' 
  },
];

export const PipelineKanban: React.FC<PipelineKanbanProps> = ({
  leads,
  onSelectLeadForChat,
  onUpdateStage,
  onSyncCrm
}) => {
  const totalLeads = leads.length;
  const bookedLeads = leads.filter((l) => l.crmStage === 'cita_agendada').length;
  const advisorLeads = leads.filter((l) => l.crmStage === 'en_asesor').length;
  const wonLeads = leads.filter((l) => l.crmStage === 'ganado').length;

  const getChannelBadge = (channel: ChannelType) => {
    switch (channel) {
      case 'whatsapp':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">WhatsApp</span>;
      case 'instagram':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-pink-500/10 text-pink-600 dark:text-pink-400">Instagram</span>;
      case 'facebook':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400">Messenger</span>;
      case 'tiktok':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-900/10 dark:bg-white/10 text-slate-800 dark:text-slate-200">TikTok</span>;
      case 'web':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400">Web</span>;
      case 'meta_ads':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400">Meta Ads</span>;
      case 'google_ads':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">Google Ads</span>;
    }
  };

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Leads Activos</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalLeads}</p>
          <span className="text-[11px] text-slate-400">Ingesta omnicanal continua</span>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Citas Agendadas (IA)</span>
            <CalendarCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{bookedLeads}</p>
          <span className="text-[11px] text-slate-400">Confirmadas en Google Calendar</span>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">En Manos de Asesor</span>
            <UserCheck className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-black text-purple-600 dark:text-purple-400">{advisorLeads}</p>
          <span className="text-[11px] text-slate-400">Requieren llamada / cierre</span>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Ventas Ganadas</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-amber-500">{wonLeads}</p>
          <span className="text-[11px] text-slate-400">Sincronizadas con Odoo / Perfex</span>
        </div>
      </div>

      {/* 5-Column Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
        {STAGES.map((col) => {
          const colLeads = leads.filter((l) => l.crmStage === col.id);

          return (
            <div
              key={col.id}
              className={`rounded-2xl border bg-slate-50/50 dark:bg-slate-900/60 p-3.5 space-y-3 min-h-[520px] flex flex-col ${col.color}`}
            >
              {/* Column Header */}
              <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                    {col.title}
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-black ${col.badgeBg}`}>
                    {colLeads.length}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-tight">{col.desc}</p>
              </div>

              {/* Cards List */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {colLeads.map((lead) => {
                  const prev = getPrevStage(lead.crmStage);
                  const next = getNextStage(lead.crmStage);

                  return (
                    <div
                      key={lead.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs hover:shadow-md transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-snug">
                            {lead.fullName}
                          </h4>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-slate-400" />
                            {lead.phone}
                          </span>
                        </div>
                        {getChannelBadge(lead.channel)}
                      </div>

                      {/* Qualification Snippet */}
                      <div className="text-[11px] p-2 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 space-y-1">
                        <div className="flex justify-between text-slate-500 dark:text-slate-400">
                          <span>Presupuesto:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {lead.qualification.budget || 'Por definir'}
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-500 dark:text-slate-400">
                          <span>Interés:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[100px]">
                            {lead.qualification.interestService || 'General'}
                          </span>
                        </div>
                      </div>

                      {/* Appointment Highlight if exists */}
                      {lead.appointment && (
                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                          <Clock className="w-3 h-3 text-emerald-500" />
                          <span>
                            {new Date(lead.appointment.startDateTime).toLocaleDateString()} · {new Date(lead.appointment.startDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      )}

                      {/* Sync Badge */}
                      <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60 text-[10px]">
                        <span className={lead.crmSynced ? 'text-emerald-500 font-bold' : 'text-slate-400'}>
                          {lead.crmSynced ? '✓ Sync Odoo/Perfex' : '○ Local ARM'}
                        </span>
                        
                        <button
                          onClick={() => onSelectLeadForChat(lead.id)}
                          className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-0.5 font-semibold"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>Ver Chat</span>
                        </button>
                      </div>

                      {/* Action arrows to move stage */}
                      <div className="flex items-center justify-between gap-1 pt-1">
                        {prev ? (
                          <button
                            onClick={() => onUpdateStage(lead.id, prev)}
                            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700"
                            title="Regresar etapa anterior"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        ) : <div />}

                        {next && (
                          <button
                            onClick={() => onUpdateStage(lead.id, next)}
                            className="px-2 py-1 rounded-md bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-bold flex items-center gap-1 ml-auto shadow-xs"
                            title="Avanzar siguiente etapa"
                          >
                            <span>Avanzar</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {colLeads.length === 0 && (
                  <div className="h-32 flex flex-col items-center justify-center text-slate-400 text-center p-3">
                    <p className="text-xs">Sin prospectos aquí</p>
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
