import React from 'react';
import { Users, UserPlus, ShieldCheck, CheckCircle2, XCircle, Bot } from 'lucide-react';
import { Lead, CrmTask, TenantSubUser } from '../../types/arm';

interface TeamRolesViewProps {
  teamMembers: TenantSubUser[];
  leads: Lead[];
  tasks: CrmTask[];
  onOpenTeamModal: () => void;
  canManageTeam: boolean;
}

export const TeamRolesView: React.FC<TeamRolesViewProps> = ({
  teamMembers,
  leads,
  tasks,
  onOpenTeamModal,
  canManageTeam
}) => {
  const aiLeads = leads.filter((l) => !l.assignedTo || l.assignedTo === 'IA');
  const aiApts = aiLeads.filter((l) => Boolean(l.appointment) || l.crmStage === 'cita_agendada').length;

  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span>Equipo, Roles & Rendimiento de Asesores</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Crea asesores y gerentes con acceso propio, asigna leads y supervisa sus métricas de cierre.
          </p>
        </div>

        {canManageTeam && (
          <button
            type="button"
            onClick={onOpenTeamModal}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Crear / Administrar Asesores y Roles</span>
          </button>
        )}
      </div>

      {/* Roles & Permissions Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-amber-500/30 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Dueño / Administrador</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Control total de la cuenta: crea gerentes y asesores, entrena la IA, ve analítica completa, conexiones y pipeline.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-blue-500/30 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400">
            <Users className="w-4 h-4" />
            <span>Gerente (Manager)</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Supervisa la Vista Gerencial (Asesores vs. IA), asigna leads, gestiona tareas y revisa el rendimiento de todo el equipo.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-emerald-500/30 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Asesor Comercial (Advisor)</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Atiende chats en el Inbox en Vivo, hace takeover humano, mueve etapas en el Pipeline y completa sus tareas asignadas.
          </p>
        </div>
      </div>

      {/* Team Performance Table */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Miembros del Equipo y Estadísticas ({teamMembers.length} asesores + IA)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
                <th className="py-2 pr-3">Nombre / Acceso</th>
                <th className="py-2 pr-3">Rol</th>
                <th className="py-2 pr-3">Estado</th>
                <th className="py-2 pr-3">Leads Asignados</th>
                <th className="py-2 pr-3">Citas</th>
                <th className="py-2 pr-3">Ventas Cerradas</th>
                <th className="py-2 pr-3">Tareas (Hechas / Total)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {/* AI Row */}
              <tr className="bg-indigo-500/5">
                <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Bot className="w-4 h-4 text-indigo-500" />
                  <span>Agente IA (Automático)</span>
                </td>
                <td className="py-3 pr-3">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold">
                    IA 24/7
                  </span>
                </td>
                <td className="py-3 pr-3 text-emerald-600 dark:text-emerald-400 font-semibold">Activo</td>
                <td className="py-3 pr-3 font-mono font-bold">{aiLeads.length}</td>
                <td className="py-3 pr-3 font-mono">{aiApts}</td>
                <td className="py-3 pr-3 font-mono">
                  {aiLeads.filter((l) => l.crmStage === 'ganado').length}
                </td>
                <td className="py-3 pr-3 font-mono">-</td>
              </tr>

              {teamMembers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Aún no has creado asesores o gerentes. Haz clic en{' '}
                    <strong>&ldquo;Crear / Administrar Asesores y Roles&rdquo;</strong> para agregar a tu equipo.
                  </td>
                </tr>
              ) : (
                teamMembers.map((m) => {
                  const mLeads = leads.filter((l) => l.assignedTo === m.name);
                  const mApts = mLeads.filter(
                    (l) => Boolean(l.appointment) || l.crmStage === 'cita_agendada'
                  ).length;
                  const mWon = mLeads.filter((l) => l.crmStage === 'ganado').length;
                  const mTasks = tasks.filter((t) => t.assignedTo === m.name);
                  const mDone = mTasks.filter((t) => t.status === 'completed').length;

                  return (
                    <tr key={m.id}>
                      <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-white">
                        {m.name}
                        <div className="text-[10px] font-mono text-slate-400">{m.email}</div>
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            m.role === 'manager'
                              ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400'
                              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          {m.role === 'manager' ? 'Gerente' : 'Asesor'}
                        </span>
                      </td>
                      <td className="py-3 pr-3">
                        {m.active ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Activo
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-500 font-semibold">
                            <XCircle className="w-3.5 h-3.5" /> Inactivo
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-3 font-mono font-bold">{mLeads.length}</td>
                      <td className="py-3 pr-3 font-mono">{mApts}</td>
                      <td className="py-3 pr-3 font-mono">{mWon}</td>
                      <td className="py-3 pr-3 font-mono">
                        {mDone} / {mTasks.length}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
