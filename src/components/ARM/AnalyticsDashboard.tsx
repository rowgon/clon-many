import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  CheckCircle2,
  MessageSquare,
  Bot
} from 'lucide-react';
import { Lead, CrmTask, TenantSubUser, CrmStage } from '../../types/arm';

interface AnalyticsDashboardProps {
  leads: Lead[];
  tasks: CrmTask[];
  teamMembers: TenantSubUser[];
  currency?: string;
}

const STAGE_META: Array<{ id: CrmStage; label: string; color: string }> = [
  { id: 'nuevo', label: 'Nuevos', color: 'bg-slate-500' },
  { id: 'cualificando', label: 'Cualificando (IA)', color: 'bg-blue-500' },
  { id: 'cita_agendada', label: 'Cita Agendada', color: 'bg-amber-500' },
  { id: 'en_asesor', label: 'En Asesor Humano', color: 'bg-purple-500' },
  { id: 'ganado', label: 'Ganados / Cerrados', color: 'bg-emerald-500' }
];

const CHANNEL_COLORS: Record<string, { label: string; hex: string }> = {
  whatsapp: { label: 'WhatsApp', hex: '#10B981' },
  web: { label: 'Web / Widget', hex: '#3B82F6' },
  instagram: { label: 'Instagram', hex: '#EC4899' },
  facebook: { label: 'Facebook', hex: '#6366F1' },
  tiktok: { label: 'TikTok', hex: '#F59E0B' }
};

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  leads,
  tasks,
  teamMembers
}) => {
  const totalLeads = leads.length;
  const appointmentsCount = leads.filter((l) => Boolean(l.appointment) || l.crmStage === 'cita_agendada').length;
  const wonCount = leads.filter((l) => l.crmStage === 'ganado').length;
  const conversionRate = totalLeads > 0 ? Math.round(((appointmentsCount + wonCount) / totalLeads) * 100) : 0;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;

  // Channel distribution for Donut Chart
  const channelCounts = leads.reduce<Record<string, number>>((acc, l) => {
    const ch = l.channel || 'web';
    acc[ch] = (acc[ch] || 0) + 1;
    return acc;
  }, {});

  const channelEntries = Object.entries(channelCounts).sort((a, b) => b[1] - a[1]);
  const donutSegments = (() => {
    let offset = 0;
    const total = Math.max(1, totalLeads);
    return channelEntries.map(([ch, count]) => {
      const pct = (count / total) * 100;
      const seg = {
        channel: ch,
        label: CHANNEL_COLORS[ch]?.label || ch.toUpperCase(),
        hex: CHANNEL_COLORS[ch]?.hex || '#64748B',
        count,
        pct: Math.round(pct),
        dasharray: `${pct} ${100 - pct}`,
        dashoffset: -offset
      };
      offset += pct;
      return seg;
    });
  })();

  // Last 7 days bar chart
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000);
    const iso = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString('es-ES', { weekday: 'short' });
    const count = leads.filter((l) => (l.createdAt || '').startsWith(iso)).length;
    const apts = leads.filter(
      (l) => l.appointment && (l.appointment.createdAt || '').startsWith(iso)
    ).length;
    return { iso, dayLabel, count, apts };
  });
  const maxDayVal = Math.max(1, ...last7Days.map((d) => Math.max(d.count, d.apts)));

  // Advisor vs AI breakdown
  const advisorNames = Array.from(
    new Set([
      'IA',
      ...teamMembers.map((m) => m.name),
      ...leads.map((l) => l.assignedTo || 'IA')
    ])
  );
  const advisorStats = advisorNames.map((name) => {
    const assigned = leads.filter((l) => (l.assignedTo || 'IA') === name);
    const apts = assigned.filter((l) => Boolean(l.appointment) || l.crmStage === 'cita_agendada').length;
    const won = assigned.filter((l) => l.crmStage === 'ganado').length;
    return { name, total: assigned.length, apts, won };
  });
  const maxAdvisorTotal = Math.max(1, ...advisorStats.map((a) => a.total));

  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-amber-500" />
          <span>Analítica & Gráficas del CRM</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Embudo de conversión, distribución por canal, actividad semanal y rendimiento comparativo de asesores vs. IA.
        </p>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total de Prospectos</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">{totalLeads}</div>
          <p className="text-[11px] text-slate-400">En todas las etapas del embudo</p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Citas Agendadas</span>
            <Calendar className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">{appointmentsCount}</div>
          <p className="text-[11px] text-amber-600 dark:text-amber-400">Agendadas por IA o asesores</p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tasa de Conversión</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
            {conversionRate}%
          </div>
          <p className="text-[11px] text-slate-400">{wonCount} ventas cerradas</p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tareas CRM Completadas</span>
            <CheckCircle2 className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {completedTasks} / {tasks.length}
          </div>
          <p className="text-[11px] text-slate-400">Seguimientos automáticos y manuales</p>
        </div>
      </div>

      {/* Charts Row 1: Funnel + Channels Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Funnel */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Embudo de Ventas por Etapa
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">{totalLeads} leads</span>
          </div>
          <div className="space-y-3">
            {STAGE_META.map((stage) => {
              const count = leads.filter((l) => l.crmStage === stage.id).length;
              const pct = totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0;
              return (
                <div key={stage.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-200">{stage.label}</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${stage.color}`}
                      style={{ width: `${Math.max(pct, count > 0 ? 4 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Channel Donut */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-emerald-500" />
            <span>Leads por Canal de Entrada</span>
          </h3>
          {totalLeads === 0 ? (
            <p className="text-xs text-slate-400 py-10 text-center">
              Aún no hay leads registrados para graficar canales.
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
              <div className="relative w-36 h-36 shrink-0">
                <svg viewBox="0 0 42 42" className="w-full h-full -rotate-90">
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="5"
                    className="text-slate-100 dark:text-slate-800"
                  />
                  {donutSegments.map((seg) => (
                    <circle
                      key={seg.channel}
                      cx="21"
                      cy="21"
                      r="15.915"
                      fill="transparent"
                      stroke={seg.hex}
                      strokeWidth="5"
                      strokeDasharray={seg.dasharray}
                      strokeDashoffset={seg.dashoffset}
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                    {totalLeads}
                  </span>
                  <span className="text-[10px] text-slate-400">Leads</span>
                </div>
              </div>

              <div className="flex-1 w-full space-y-2">
                {donutSegments.map((seg) => (
                  <div key={seg.channel} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.hex }} />
                      <span className="text-slate-700 dark:text-slate-200 font-medium">{seg.label}</span>
                    </div>
                    <span className="font-mono text-slate-500">
                      {seg.count} ({seg.pct}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Row 2: 7-day Activity + Advisor Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Actividad de los Últimos 7 Días
            </h3>
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-blue-500 inline-block" /> Leads
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" /> Citas
              </span>
            </div>
          </div>

          <div className="h-44 flex items-end justify-between gap-2 pt-4 border-b border-slate-100 dark:border-slate-800 pb-2">
            {last7Days.map((d) => (
              <div key={d.iso} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="flex items-end gap-1 w-full justify-center h-32">
                  <div
                    className="w-3.5 rounded-t bg-blue-500 transition-all"
                    style={{ height: `${Math.max(4, Math.round((d.count / maxDayVal) * 100))}%` }}
                    title={`${d.count} leads`}
                  />
                  <div
                    className="w-3.5 rounded-t bg-amber-500 transition-all"
                    style={{ height: `${Math.max(4, Math.round((d.apts / maxDayVal) * 100))}%` }}
                    title={`${d.apts} citas`}
                  />
                </div>
                <span className="text-[10px] font-mono uppercase text-slate-400">{d.dayLabel}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Bot className="w-4 h-4 text-indigo-500" />
            <span>Rendimiento Comparativo: Asesores vs. IA</span>
          </h3>
          <div className="space-y-3">
            {advisorStats.map((adv) => {
              const barPct = Math.round((adv.total / maxAdvisorTotal) * 100);
              return (
                <div key={adv.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {adv.name === 'IA' ? '🤖 Agente IA' : `👤 ${adv.name}`}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {adv.total} leads · {adv.apts} citas · {adv.won} cerrados
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        adv.name === 'IA' ? 'bg-indigo-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.max(adv.total > 0 ? 6 : 0, barPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
