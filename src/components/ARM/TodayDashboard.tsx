import React, { useState } from 'react';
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
  MapPin,
  CheckSquare,
  Plus,
  Headset
} from 'lucide-react';
import { Lead, OutboxDraft, CrmTask, TaskAutomationRule, TenantSubUser, CrmStage } from '../../types/arm';
import { ArmNavTab } from './Navbar';

interface TodayDashboardProps {
  leads: Lead[];
  unreadCount?: number;
  outboxDrafts: OutboxDraft[];
  tasks?: CrmTask[];
  taskRules?: TaskAutomationRule[];
  teamMembers?: TenantSubUser[];
  isManagerOrAdmin?: boolean;
  onToggleTask?: (taskId: string) => void;
  onCreateTask?: (payload: { title: string; assignedTo: string; priority: 'alta' | 'media' | 'baja' }) => void;
  onToggleRule?: (ruleId: string) => void;
  onNavigate: (tab: ArmNavTab) => void;
  onApproveDraft: (draftId: string) => void;
  onRejectDraft: (draftId: string) => void;
  agentName?: string;
  companyName?: string;
  specialization?: string;
  currency?: string;
  liveRoi?: {
    avgResponseSeconds: number;
    hoursSaved: number;
    qualifiedRatePercent: number;
  };
}

export const TodayDashboard: React.FC<TodayDashboardProps> = ({
  leads,
  unreadCount = 0,
  outboxDrafts,
  tasks = [],
  taskRules = [],
  teamMembers = [],
  isManagerOrAdmin = true,
  onToggleTask,
  onCreateTask,
  onToggleRule,
  onNavigate,
  onApproveDraft,
  onRejectDraft,
  agentName = 'Sofía',
  companyName = 'Tu Empresa',
  currency = 'USD',
  liveRoi = { avgResponseSeconds: 0, hoursSaved: 0, qualifiedRatePercent: 0 }
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('Asesor Comercial');
  const [newTaskPriority, setNewTaskPriority] = useState<'alta' | 'media' | 'baja'>('media');
  const [showRules, setShowRules] = useState(false);

  const pendingTasks = tasks.filter((t) => t.status === 'pending');
  const aiManagedLeads = leads.filter((l) => !l.aiPaused && !l.assignedTo).length;
  const humanAssignedLeads = leads.filter((l) => Boolean(l.assignedTo) && l.assignedTo !== 'IA').length;

  const kanbanStages: { stage: CrmStage; label: string }[] = [
    { stage: 'nuevo', label: '1. Nuevo' },
    { stage: 'cualificando', label: '2. Cualificando' },
    { stage: 'cita_agendada', label: '3. Cita Agendada' },
    { stage: 'en_asesor', label: '4. En Asesor' },
    { stage: 'ganado', label: '5. Ganado' }
  ];

  const STAGE_LABELS: Record<CrmStage, { label: string; short: string; classes: string }> = {
    nuevo: { label: '1. Nuevo Prospecto', short: 'Nuevo', classes: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' },
    cualificando: { label: '2. En Cualificacion', short: 'Cualificando', classes: 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border-blue-600/20' },
    cita_agendada: { label: '3. Cita Agendada', short: 'Cita Agendada', classes: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
    en_asesor: { label: '4. En Asesor Humano', short: 'En Asesor', classes: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' },
    ganado: { label: '5. Venta Ganada', short: 'Ganado', classes: 'bg-green-500/15 text-green-700 dark:text-green-300 border-green-500/30' }
  };

  const advisorStats = (() => {
    const names = new Set<string>();
    teamMembers.forEach((m) => names.add(m.name));
    leads.forEach((l) => {
      if (l.assignedTo) names.add(l.assignedTo);
    });
    return Array.from(names).map((name) => {
      const assigned = leads.filter((l) => l.assignedTo === name);
      return {
        name,
        total: assigned.length,
        appointments: assigned.filter((l) => Boolean(l.appointment) || l.crmStage === 'cita_agendada').length,
        won: assigned.filter((l) => l.crmStage === 'ganado').length
      };
    });
  })();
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0D121C] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-500/15 text-blue-500 dark:text-blue-400 border border-blue-500/25">
              Escritorio de Operación
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              IA Activa ({agentName})
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Resumen comercial de hoy
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {companyName} &bull; Supervisión en tiempo real de prospección y conversaciones en vivo.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onNavigate('outbox')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Outbox ({pendingDrafts.length})</span>
          </button>
          <button
            onClick={() => onNavigate('prospector')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] hover:bg-slate-100 dark:hover:bg-[#1e293b] text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-blue-500" />
            <span>Buscar Empresas</span>
          </button>
        </div>
      </div>

      {/* Headline Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Metric 1: Leads en Pipeline */}
        <div
          onClick={() => onNavigate('pipeline')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-blue-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Leads en Pipeline</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-slate-900 dark:text-white">
              {leads.length}
            </span>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              +{wonLeads.length} ganados
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 truncate">
            Moneda: {currency} &bull; 5 fases activas
          </p>
        </div>

        {/* Metric 2: Outbox Pendiente */}
        <div
          onClick={() => onNavigate('outbox')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-amber-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Pendientes en Outbox</span>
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
            {approvedDrafts.length} aprobados hoy
          </p>
        </div>

        {/* Metric 3: Conversaciones en Vivo */}
        <div
          onClick={() => onNavigate('inbox')}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-emerald-500/50 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Chats en Vivo</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-slate-900 dark:text-white">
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
            <span className="text-xs font-semibold uppercase tracking-wider">Efectividad de Cierre</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-slate-900 dark:text-white">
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

      {/* Two Column Work Dashboard: Immediate Action vs Pipeline Mini-Kanban */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Lo que requiere tu decisión hoy */}
        <div className="lg:col-span-7 space-y-4">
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
                Todo al dia! No hay tareas pendientes
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                La IA ha procesado los mensajes y no tienes borradores esperando aprobacion. Puedes iniciar una nueva prospeccion con el buscador $0.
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
              {pendingDrafts.slice(0, 3).map((draft) => (
                <div
                  key={draft.id}
                  className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 dark:bg-[#151b28] hover:border-amber-500 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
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
                      {lead.phone} &bull; Ultimo mensaje hace unos minutos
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

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Kanban className="w-4 h-4 text-blue-500" />
                <span>Embudo de Ventas (Vista Rapida)</span>
              </h2>
              <button
                onClick={() => onNavigate('pipeline')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                Ver Embudo Completo
              </button>
            </div>
            <div className="p-2 grid grid-cols-5 gap-2">
              {kanbanStages.map((item) => {
                const stage = item.stage;
                const label = item.label;
                const count = leads.filter((l) => l.crmStage === stage).length;
                const stageCfg = STAGE_LABELS[stage];
                const pct = leads.length > 0 ? Math.round((count / leads.length) * 100) : 0;
                return (
                  <div key={stage} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${stageCfg.classes.replace('/10', '/20').replace('bg-', 'bg-')}`}>
                        {label}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                        {count}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-200 dark:bg-slate-700"
                        style={{ width: pct + '%' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onNavigate('prospector')}
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#161F30] hover:bg-slate-100 dark:hover:bg-[#1e293b] text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700 transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>Buscar Leads</span>
            </button>
            <button
              onClick={() => onNavigate('inbox')}
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#161F30] hover:bg-slate-100 dark:hover:bg-[#1e293b] text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700 transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
              <span>Ver Chats</span>
            </button>
          </div>
        </div>

        {/* Right Column: System Status & Quick Metrics */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Estado del Sistema</span>
              </h2>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-2.5 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
                <div className="min-w-0">
                  <span className="font-semibold block text-slate-800 dark:text-slate-200">Motor de Busqueda ($0)</span>
                  <span className="text-[10px] text-slate-400 block font-mono">OpenStreetMap habilitado sin costo</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs">
                <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5"></span>
                <div className="min-w-0">
                  <span className="font-semibold block text-slate-800 dark:text-slate-200">Escaner de Senales Web</span>
                  <span className="text-[10px] text-slate-400 block font-mono">WhatsApp, Agenda y Meta Pixel</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5"></span>
                <div className="min-w-0">
                  <span className="font-semibold block text-slate-800 dark:text-slate-200">Outbox Supervisado</span>
                  <span className="text-[10px] text-slate-400 block font-mono">Modo seguro con aprobacion manual</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Metricas Rapidas</span>
            </div>
            <div className="p-4 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-blue-50/10 border border-blue-50/20 text-center">
                <span className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400 block">Tiempo Respuesta IA</span>
                <span className="text-xl font-mono font-bold text-slate-900 dark:text-white">{liveRoi?.avgResponseSeconds || 0}s</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/10 border border-emerald-50/20 text-center">
                <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block">Horas Ahorradas</span>
                <span className="text-xl font-mono font-bold text-slate-900 dark:text-white">{liveRoi?.hoursSaved || 0}h</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* IA Plus: Tareas Automáticas + Vista Gerencial de Asesores */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Tareas Automáticas IA Plus */}
        <div className="lg:col-span-7 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] space-y-4 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-500" />
              <span>Tareas Automáticas (IA Plus)</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                {pendingTasks.length} pendientes
              </span>
            </h2>
            {isManagerOrAdmin && taskRules.length > 0 && (
              <button
                type="button"
                onClick={() => setShowRules((v) => !v)}
                className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {showRules ? 'Ocultar Reglas Automáticas' : '⚙️ Reglas Automáticas IA Plus'}
              </button>
            )}
          </div>

          {showRules && taskRules.length > 0 && (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Disparadores Automáticos por Etapa
              </span>
              {taskRules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between gap-2 text-xs py-1 border-b border-slate-200/60 dark:border-slate-800/60 last:border-0"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 block truncate">
                      {rule.name}
                    </span>
                    <span className="text-[10px] text-slate-500 truncate block">
                      Crea: &ldquo;{rule.taskTitleTemplate}&rdquo; ({rule.dueInHours}h)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleRule?.(rule.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                      rule.active
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {rule.active ? 'Activa' : 'Pausada'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {onCreateTask && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTaskTitle.trim()) return;
                onCreateTask({
                  title: newTaskTitle.trim(),
                  assignedTo: newTaskAssignee,
                  priority: newTaskPriority
                });
                setNewTaskTitle('');
              }}
              className="flex flex-wrap sm:flex-nowrap gap-2"
            >
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Nueva tarea manual (ej. Llamar a cliente VIP)..."
                className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              />
              <select
                value={newTaskAssignee}
                onChange={(e) => setNewTaskAssignee(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              >
                <option value="Asesor Comercial">Asesor Comercial</option>
                {teamMembers.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as 'alta' | 'media' | 'baja')}
                className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              >
                <option value="alta">Alta</option>
                <option value="media">Media</option>
                <option value="baja">Baja</option>
              </select>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar</span>
              </button>
            </form>
          )}

          {tasks.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
              No hay tareas pendientes. La IA creará tareas automáticas cuando lleguen leads o se agenden citas.
            </div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {tasks.slice(0, 8).map((task) => (
                <div
                  key={task.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                    task.status === 'completed'
                      ? 'border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 opacity-60'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161F30]'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleTask?.(task.id)}
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                        task.status === 'completed'
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-400 dark:border-slate-600'
                      }`}
                    >
                      {task.status === 'completed' && <CheckCircle2 className="w-3 h-3" />}
                    </button>
                    <div className="min-w-0">
                      <span
                        className={`text-xs font-semibold block truncate ${
                          task.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span className="text-[10px] text-slate-500 block flex items-center gap-1.5">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                          task.priority === 'alta'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/25'
                            : task.priority === 'media'
                            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25'
                            : 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border border-slate-500/25'
                        }`}>
                          {task.priority}
                        </span>
                        <span>Responsable: <strong>{task.assignedTo}</strong></span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Vista Gerencial: Seguimiento Asesores vs. IA */}
        {isManagerOrAdmin && (
          <div className="lg:col-span-5 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Headset className="w-4 h-4 text-purple-500" />
              <span>Vista Gerencial · Asesores vs. IA</span>
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <span className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400 block">
                  Atendidos por IA
                </span>
                <span className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                  {aiManagedLeads}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <span className="text-[10px] font-bold uppercase text-purple-600 dark:text-purple-400 block">
                  Con Asesor Humano
                </span>
                <span className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                  {humanAssignedLeads}
                </span>
              </div>
            </div>

            {advisorStats.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
                Agrega asesores en <strong>Equipo (Gerentes y Asesores)</strong> y asigna leads para ver el rendimiento individual aqui.
              </div>
            ) : (
              <div className="space-y-3">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase text-slate-400">
                      <th className="py-1.5 w-1/3">Asesor</th>
                      <th className="py-1.5 text-right w-1/6">Leads</th>
                      <th className="py-1.5 text-right w-1/6">Citas</th>
                      <th className="py-1.5 text-right w-1/6">Ganados</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                    {advisorStats.map((st) => {
                      const total = st.total || 1;
                      const winPct = Math.round((st.won / total) * 100);
                      return (
                        <tr key={st.name}>
                          <td className="py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></span>
                              {st.name}
                            </div>
                          </td>
                          <td className="py-2.5 text-right font-mono">{st.total}</td>
                          <td className="py-2.5 text-right font-mono text-blue-500 font-bold">{st.appointments}</td>
                          <td className="py-2.5 text-right font-mono text-emerald-500 font-bold">{st.won}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="space-y-2">
                  {advisorStats.map((st) => {
                    const total = st.total || 1;
                    const winPct = Math.round((st.won / total) * 100);
                    return (
                      <div key={`${st.name}-bar`} className="space-y-1">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {st.name}
                          </span>
                          <span className="font-mono text-slate-500 dark:text-slate-400">{winPct}% cierre</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 dark:bg-emerald-400 rounded-full transition-all duration-500"
                            style={{ width: Math.min(winPct, 100) + '%' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
