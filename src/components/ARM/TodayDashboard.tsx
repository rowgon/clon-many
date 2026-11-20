import React from 'react';
import {
  Users,
  Send,
  MessageSquare,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Clock,
  Compass,
  Kanban,
  Inbox,
  ShieldCheck,
  Bot,
  ExternalLink,
  Zap,
  Globe,
  MapPin
} from 'lucide-react';
import { Lead, OutboxDraft } from '../../types/arm';
import { ArmNavTab } from './Navbar';

interface TodayDashboardProps {
  leads: Lead[];
  unreadCount?: number;
  outboxDrafts: OutboxDraft[];
  onNavigate: (tab: ArmNavTab) => void;
  onApproveDraft: (draftId: string) => void;
  onRejectDraft: (draftId: string) => void;
  agentName?: string;
  companyName?: string;
  specialization?: string;
  currency?: string;
}

export const TodayDashboard: React.FC<TodayDashboardProps> = ({
  leads,
  unreadCount = 0,
  outboxDrafts,
  onNavigate,
  onApproveDraft,
  onRejectDraft,
  agentName = 'Sofía',
  companyName = 'Tu Empresa',
  currency = 'USD'
}) => {
  const pendingDrafts = outboxDrafts.filter((d) => d.status === 'pending_approval');
  const approvedDrafts = outboxDrafts.filter((d) => d.status === 'approved' || d.status === 'sent');
  const requiresAdvisorLeads = leads.filter(
    (l) => l.aiPaused || l.crmStage === 'en_asesor'
  );

  const wonLeads = leads.filter((l) => l.crmStage === 'ganado');
  const conversionRate = leads.length > 0 ? Math.round((wonLeads.length / leads.length) * 100) : 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in text-slate-900 dark:text-slate-100">
      {/* Top Welcome & Executive Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-[#111827] to-[#1E293B] text-white border border-slate-800 shadow-lg">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Escritorio de Operación Diaria
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Agente IA Activo ({agentName})
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Hola, este es tu resumen comercial de hoy
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {companyName} &bull; Supervisión en tiempo real de prospección autónoma $0 y conversaciones en vivo.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onNavigate('outbox')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Revisar Outbox ({pendingDrafts.length})</span>
          </button>
          <button
            onClick={() => onNavigate('prospector')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/15 transition-all cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span>Buscar Empresas $0</span>
          </button>
        </div>
      </div>

      {/* 4 Headline Metrics Cards (Inspired by Sellbird Today) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Metric 1: Leads Activos */}
        <div
          onClick={() => onNavigate('pipeline')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-blue-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Leads en Pipeline</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono">
              {leads.length}
            </span>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              +{wonLeads.length} ganados
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 truncate">
            Moneda: {currency} &bull; 6 fases activas
          </p>
        </div>

        {/* Metric 2: Outbox Pendiente */}
        <div
          onClick={() => onNavigate('outbox')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-amber-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Pendientes en Outbox</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
              <Send className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-amber-600 dark:text-amber-400">
              {pendingDrafts.length}
            </span>
            <span className="text-[11px] text-slate-500">esperando</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 truncate">
            {approvedDrafts.length} aprobados / listos hoy
          </p>
        </div>

        {/* Metric 3: Conversaciones en Vivo */}
        <div
          onClick={() => onNavigate('inbox')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-emerald-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Chats en Vivo</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono">
              {leads.length}
            </span>
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white animate-pulse">
                {unreadCount} sin leer
              </span>
            )}
          </div>
          <p className="mt-1 text-[11px] text-slate-400 truncate">
            {requiresAdvisorLeads.length} requieren asesor
          </p>
        </div>

        {/* Metric 4: Tasa de Conversión */}
        <div
          onClick={() => onNavigate('pipeline')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-purple-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Efectividad Cierre</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono">
              {conversionRate}%
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
              Cierre
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 truncate">
            Objetivo mensual: 15%
          </p>
        </div>
      </div>

      {/* Two Column Work Dashboard: Immediate Action vs Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Lo que requiere tu decisión hoy */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Requiere tu Atención Inmediata</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                {pendingDrafts.length + requiresAdvisorLeads.length}
              </span>
            </h2>
            <button
              onClick={() => onNavigate('outbox')}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Ver todo en Outbox</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {pendingDrafts.length === 0 && requiresAdvisorLeads.length === 0 ? (
            <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                ¡Todo al día! No hay tareas pendientes
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                La IA ha procesado los mensajes y no tienes borradores esperando aprobación. Puedes iniciar una nueva prospección con el buscador $0.
              </p>
              <button
                onClick={() => onNavigate('prospector')}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold text-xs"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Buscar Nuevos Prospectos ($0)</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {/* List of Pending Outbox Drafts */}
              {pendingDrafts.slice(0, 3).map((draft) => (
                <div
                  key={draft.id}
                  className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 dark:bg-[#151b28] hover:border-amber-500 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {draft.companyName}
                      </span>
                      {draft.city && (
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
                          <MapPin className="w-2.5 h-2.5" />
                          {draft.city}
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 uppercase">
                        Borrador {draft.channel}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        Fit {draft.fitScore}%
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 italic line-clamp-2">
                      "{draft.generatedMessage}"
                    </p>

                    {draft.signals && draft.signals.length > 0 && (
                      <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                        {draft.signals.slice(0, 2).map((sig, idx) => (
                          <span
                            key={idx}
                            className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                          >
                            {sig.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      onClick={() => onApproveDraft(draft.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Aprobar</span>
                    </button>
                    <button
                      onClick={() => onRejectDraft(draft.id)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-500 hover:border-rose-500 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Descartar
                    </button>
                  </div>
                </div>
              ))}

              {/* List of Leads needing human attention */}
              {requiresAdvisorLeads.slice(0, 2).map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/5 dark:bg-[#1f151c] flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {lead.fullName}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-500/20 text-rose-600 dark:text-rose-400 uppercase">
                        Requiere Asesor
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {lead.phone} &bull; Último mensaje hace unos minutos
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate('inbox')}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Abrir Chat</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column (1 Col): Live Heartbeat Feed & Shortcuts */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-500" />
            <span>Registro de Actividad (Heartbeat)</span>
          </h2>

          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] space-y-3 shadow-xs">
            <div className="flex items-start gap-2.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-slate-200">
                  Motor OpenStreetMap $0 en línea
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">
                  Búsquedas geográficas habilitadas sin costo
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5"></span>
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-slate-200">
                  Escáner de Señales Web activo
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">
                  Detección determinista de WhatsApp, Agenda y Meta Pixel
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5"></span>
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-slate-200">
                  Escritorio Outbox supervisado
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">
                  Piloto automático pausado (modo seguro con aprobación)
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-2">
                Accesos Directos Rápidos
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onNavigate('prospector')}
                  className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-500" />
                  <span>Buscar Leads</span>
                </button>
                <button
                  onClick={() => onNavigate('pipeline')}
                  className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Kanban className="w-3.5 h-3.5 text-purple-500" />
                  <span>Ver Kanban</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
