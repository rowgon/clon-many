import React from 'react';
import { 
  Inbox, 
  Kanban, 
  Sparkles, 
  Share2, 
  Sun, 
  Moon, 
  Bot, 
  Building2,
  Layers,
  BookOpen,
  Zap,
  Send,
  Clock,
  CheckCircle2,
  Database,
  ShieldCheck,
  KeyRound,
  Scale,
  Compass,
  Lock,
  UserPlus,
  Users,
  ArrowLeft,
  BarChart3
} from 'lucide-react';
import { TenantSettings, AuthSession, TenantAccountSummary, PLAN_PRESETS } from '../../types/arm';

export type ArmNavTab =
  | 'today'
  | 'outbox'
  | 'inbox'
  | 'pipeline'
  | 'analytics'
  | 'prospector'
  | 'agent'
  | 'team'
  | 'integrations'
  | 'tenants';

interface NavbarProps {
  activeTab: ArmNavTab;
  setActiveTab: (tab: ArmNavTab) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  settings: TenantSettings;
  leadsCount: number;
  unreadCount?: number;
  outboxPendingCount?: number;
  liveRoi?: {
    avgResponseSeconds: number;
    hoursSaved: number;
    qualifiedRatePercent: number;
  };
  session: AuthSession;
  tenants: TenantAccountSummary[];
  onSwitchTenant: (tenantId: string) => void;
  onOpenManual?: () => void;
  onOpenOnboarding?: () => void;
  onOpenLogin?: () => void;
  onOpenChangePassword?: () => void;
  onOpenTeam?: () => void;
  onBackToGlobalConsole?: () => void;
  onLogout?: () => void;
  onOpenLegal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isDark,
  setIsDark,
  settings,
  leadsCount,
  unreadCount = 0,
  outboxPendingCount = 0,
  liveRoi,
  session,
  tenants,
  onSwitchTenant,
  onOpenManual,
  onOpenOnboarding,
  onOpenLogin,
  onOpenChangePassword,
  onOpenTeam,
  onBackToGlobalConsole,
  onLogout,
  onOpenLegal
}) => {
  const isRealEstate = settings.specialization === 'real_estate_mexico';
  const isSuperAdmin = session.role === 'super_admin';
  const wl = settings.whiteLabel;
  const displayBrandName = wl?.enabled && wl.brandName ? wl.brandName : 'A4R';
  const displaySubtitle =
    wl?.enabled && wl.brandSubtitle ? wl.brandSubtitle : 'Agentic Relationship Mgmt';
  const brandColor = wl?.enabled && wl.accentColor ? wl.accentColor : '#F59E0B';

  const crmLabel =
    settings.crm.crmType === 'odoo'
      ? 'Odoo CRM'
      : settings.crm.crmType === 'perfex'
      ? 'Perfex CRM'
      : 'Webhook API';

  const isModuleActive = (tabId: ArmNavTab): boolean => {
    if (tabId === 'tenants') return isSuperAdmin;
    if (tabId === 'today') return true;
    const mods = settings.modules;
    if (!mods) return true;
    switch (tabId) {
      case 'outbox':
        return mods.outbox !== false && (mods.prospector !== false || mods.inbox !== false);
      case 'inbox':
        return mods.inbox !== false;
      case 'pipeline':
        return mods.pipeline !== false;
      case 'prospector':
        return mods.prospector !== false;
      case 'agent':
        return mods.agentStudio !== false;
      case 'integrations':
        return mods.integrations !== false;
      default:
        return true;
    }
  };

  const prospectorActive = isModuleActive('prospector');
  const agentActive = isModuleActive('agent');
  const integrationsActive = isModuleActive('integrations');
  const inboxActive = isModuleActive('inbox');
  const pipelineActive = isModuleActive('pipeline');
  const outboxActive = isModuleActive('outbox');

  const navSections: Array<{
    id: string;
    title: string;
    items: Array<{
      id: ArmNavTab;
      label: string;
      shortLabel: string;
      subtext?: string;
      icon: React.FC<{ className?: string }>;
      badge: string;
      badgeHighlight?: boolean;
      badgeColor?: string;
      isLocked?: boolean;
    }>;
  }> = [
    {
      id: 'work',
      title: 'OPERACIÓN DIARIA (WORK)',
      items: [
        {
          id: 'today',
          label: 'Hoy (Resumen)',
          shortLabel: 'Hoy',
          subtext: 'Prioridades & Métricas',
          icon: Zap,
          badge: 'En Vivo',
          badgeHighlight: true
        },
        {
          id: 'outbox',
          label: 'Aprobación Outbox',
          shortLabel: 'Outbox',
          subtext: 'Borradores & Decisiones IA',
          icon: Send,
          badge: outboxPendingCount > 0 ? `${outboxPendingCount} Pend.` : 'Al día',
          badgeHighlight: outboxPendingCount > 0,
          badgeColor: outboxPendingCount > 0
            ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold border border-amber-500/30'
            : undefined,
          isLocked: !outboxActive && !isSuperAdmin
        },
        {
          id: 'inbox',
          label: 'Bandeja Omnicanal',
          shortLabel: 'Chats',
          subtext: 'WhatsApp, Web & Redes',
          icon: Inbox,
          badge: !inboxActive && !isSuperAdmin
            ? '🔒 Bloqueado'
            : !inboxActive && isSuperAdmin
            ? 'Inactivo'
            : unreadCount > 0
            ? String(unreadCount)
            : 'En Vivo',
          badgeHighlight: unreadCount > 0 && inboxActive,
          badgeColor: !inboxActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 font-normal' : undefined,
          isLocked: !inboxActive && !isSuperAdmin
        }
      ]
    },
    {
      id: 'pipeline_group',
      title: 'PROSPECCIÓN & PIPELINE',
      items: [
        {
          id: 'prospector',
          label: 'Prospectador $0 & Señales',
          shortLabel: 'Prospectador',
          subtext: 'OpenStreetMap $0, Web, Redes',
          icon: Compass,
          badge: !prospectorActive && !isSuperAdmin
            ? '🔒 Plan Pro'
            : !prospectorActive && isSuperAdmin
            ? 'Off (Pro)'
            : 'Motor $0',
          badgeHighlight: prospectorActive,
          badgeColor: !prospectorActive
            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20'
            : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/25',
          isLocked: !prospectorActive && !isSuperAdmin
        },
        {
          id: 'pipeline',
          label: 'Pipeline Comercial',
          shortLabel: 'Pipeline',
          subtext: '6 Fases & Cotizaciones',
          icon: Kanban,
          badge: !pipelineActive && !isSuperAdmin
            ? '🔒 Bloqueado'
            : !pipelineActive && isSuperAdmin
            ? 'Inactivo'
            : String(leadsCount),
          badgeHighlight: false,
          badgeColor: !pipelineActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 font-normal' : undefined,
          isLocked: !pipelineActive && !isSuperAdmin
        },
        {
          id: 'analytics',
          label: 'Analítica & Gráficas',
          shortLabel: 'Gráficas',
          subtext: 'Embudo, Canales & Asesores',
          icon: BarChart3,
          badge: 'CRM',
          badgeHighlight: false
        }
      ]
    },
    {
      id: 'config',
      title: 'CONFIGURACIÓN & IA',
      items: [
        {
          id: 'agent',
          label: 'Estudio del Agente',
          shortLabel: 'Estudio IA',
          icon: Sparkles,
          badge: !agentActive && !isSuperAdmin
            ? '🔒 Plan Pro'
            : !agentActive && isSuperAdmin
            ? 'Off'
            : 'Gemini 2.5',
          badgeHighlight: false,
          badgeColor: !agentActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : undefined,
          isLocked: !agentActive && !isSuperAdmin
        },
        {
          id: 'integrations',
          label: 'Hub de Conexiones',
          shortLabel: 'Conexiones',
          icon: Share2,
          badge: !integrationsActive && !isSuperAdmin
            ? '🔒 Enterprise'
            : !integrationsActive && isSuperAdmin
            ? 'Off'
            : '7 Canales',
          badgeHighlight: false,
          badgeColor: !integrationsActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : undefined,
          isLocked: !integrationsActive && !isSuperAdmin
        },
        ...(isSuperAdmin || session.subRole !== 'advisor'
          ? [
              {
                id: 'team' as const,
                label: 'Equipo & Roles',
                shortLabel: 'Equipo',
                subtext: 'Asesores, Gerentes & Metas',
                icon: Users,
                badge: 'Roles',
                badgeHighlight: false
              }
            ]
          : []),
        ...(isSuperAdmin
          ? [
              {
                id: 'tenants' as const,
                label: 'Clientes & Planes BD',
                shortLabel: 'Clientes BD',
                icon: Database,
                badge: `${tenants.length} Clientes`,
                badgeHighlight: true
              }
            ]
          : [])
      ]
    }
  ];

  const isAdvisorOnly = !isSuperAdmin && session.subRole === 'advisor';
  const canManageTeam =
    isSuperAdmin || session.subRole === 'owner' || session.subRole === 'manager' || !session.subRole;

  const visibleNavSections = navSections
    .filter((section) => !(isAdvisorOnly && section.id === 'config'))
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        if (isSuperAdmin) return true;
        return isModuleActive(item.id);
      })
    }))
    .filter((section) => section.items.length > 0);

  const allNavItems = visibleNavSections.flatMap((s) => s.items);

  return (
    <>
      {/* Desktop Vertical Sidebar Navigation */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 z-40 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0D121C] select-none">
        {/* Top Brand Identity (Dynamic White-Label Capable) */}
        <div className="px-4 pt-5 pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {wl?.enabled && wl.logoUrl ? (
                <img
                  src={wl.logoUrl}
                  alt={displayBrandName}
                  className="w-9 h-9 rounded-xl object-contain bg-slate-100 dark:bg-[#131B2A] p-1 border border-slate-200 dark:border-slate-800 shrink-0"
                />
              ) : (
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-950 shadow-sm shrink-0"
                  style={{ backgroundColor: brandColor }}
                >
                  <Bot className="w-5 h-5 stroke-[2.2]" />
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white truncate">
                    {displayBrandName}
                  </span>
                  {!wl?.enabled && (
                    <span className="font-display font-extrabold text-xs px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 whitespace-nowrap">
                      ARM
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {displaySubtitle}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors shrink-0 cursor-pointer"
              title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>

          {/* Active Workspace / Isolated DB Switcher Card */}
          <div className="mt-3.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#131B2A] border border-slate-200/80 dark:border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                {isRealEstate ? (
                  <Building2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                ) : (
                  <Layers className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                )}
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  {isSuperAdmin ? 'BD Cliente Activa' : 'Espacio de Trabajo'}
                </span>
              </div>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold whitespace-nowrap">
                {settings.currency || 'USD'}
              </span>
            </div>

            {isSuperAdmin && tenants.length > 0 ? (
              <select
                value={session.activeTenantId}
                onChange={(e) => onSwitchTenant(e.target.value)}
                aria-label="Cambiar base de datos de cliente activa"
                className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-[#090D16] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.id})
                  </option>
                ))}
              </select>
            ) : (
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {settings.agent.businessName || settings.name}
              </div>
            )}

            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              <span className="truncate">
                {isSuperAdmin ? `data/tenants/${settings.id}.db.json` : 'Base de Datos Dedicada'}
              </span>
              <span className="text-emerald-500 font-semibold shrink-0">Aislada</span>
            </div>

            {isSuperAdmin && (
              <button
                type="button"
                onClick={onBackToGlobalConsole || (() => setActiveTab('tenants'))}
                className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] shadow-xs transition-all cursor-pointer"
              >
                {onBackToGlobalConsole ? (
                  <>
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span>Volver a Consola Global</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5 shrink-0" />
                    <span>+ Agregar / Gestionar Clientes</span>
                  </>
                )}
              </button>
            )}

            {canManageTeam && onOpenTeam && (
              <button
                type="button"
                onClick={onOpenTeam}
                className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-bold text-[11px] transition-all cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>Equipo (Gerentes &amp; Asesores)</span>
              </button>
            )}
          </div>
        </div>

        {/* Primary Vertical Navigation */}
        <div className="flex-1 px-3 py-3 space-y-4 overflow-y-auto">
          {visibleNavSections.map((section) => (
            <div key={section.id} className="space-y-1">
              <div className="px-2.5 pb-1 text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
                {section.title}
              </div>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      style={isActive ? { backgroundColor: brandColor } : undefined}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'text-slate-950 shadow-xs font-bold'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                      }`}
                      title={`${item.label}${item.subtext ? ` (${item.subtext})` : ''}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-slate-950 stroke-[2.2]' : 'text-slate-400 dark:text-slate-400'
                            }`}
                          />
                          {item.isLocked && (
                            <Lock className="w-2.5 h-2.5 text-amber-500 absolute -bottom-1 -right-1 bg-white dark:bg-[#0D121C] rounded-full" />
                          )}
                        </div>
                        <div className="min-w-0 text-left">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate block">{item.label}</span>
                            {item.isLocked && (
                              <Lock className="w-3 h-3 text-amber-500/80 shrink-0" />
                            )}
                          </div>
                          {item.subtext && (
                            <span
                              className={`text-[9px] truncate block font-normal leading-tight ${
                                isActive ? 'text-slate-900/80 font-medium' : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {item.subtext}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-md tabular-nums font-mono shrink-0 ${
                          isActive
                            ? 'bg-slate-950/15 text-slate-950 font-bold'
                            : item.badgeColor
                            ? item.badgeColor
                            : item.badgeHighlight
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Speed-to-Lead & ROI Telemetry Panel */}
          <div className="pt-4">
            <div className="px-2.5 pb-2 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              Rendimiento en Vivo
            </div>
            <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-[#131B2A]/70 border border-slate-200/70 dark:border-slate-800/80 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Speed-to-Lead</span>
                </span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {(liveRoi?.avgResponseSeconds ?? settings.roi?.avgResponseSeconds ?? 0) > 0
                    ? `${liveRoi?.avgResponseSeconds ?? settings.roi?.avgResponseSeconds}s`
                    : '—'}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-500" />
                  <span>Tiempo Ahorrado</span>
                </span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                  {liveRoi?.hoursSaved ?? settings.roi?.hoursSaved ?? 0}h/mes
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-500" />
                  <span>Tasa Cualificación</span>
                </span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                  {liveRoi?.qualifiedRatePercent ?? settings.roi?.qualifiedRatePercent ?? 0}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Footer: Role Session, Manual Guide, Legal/AI & System Status */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2 bg-slate-50/50 dark:bg-[#0A0E17]">
          {isSuperAdmin && (
            <div className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#131B2A] border border-slate-200/80 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                <div className="text-left min-w-0">
                  <span className="font-bold text-slate-900 dark:text-white block text-[11px] truncate">
                    Modo Super Admin
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate block">
                    {session.userEmail}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {onOpenChangePassword && (
                  <button
                    onClick={onOpenChangePassword}
                    className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    title="Cambiar correo o contraseña de Super Admin"
                  >
                    Clave
                  </button>
                )}
                {onOpenLogin && (
                  <button
                    onClick={onOpenLogin}
                    className="text-[10px] font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    Cambiar
                  </button>
                )}
                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="text-[10px] font-semibold text-slate-400 hover:text-rose-500 cursor-pointer"
                    title="Cerrar sesión"
                  >
                    Salir
                  </button>
                )}
              </div>
            </div>
          )}

          {!isSuperAdmin && (
            <div className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100/70 dark:bg-[#131B2A]/70 border border-slate-200/70 dark:border-slate-800/70 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-xs shrink-0">
                  {session.userName?.[0] || 'C'}
                </div>
                <div className="text-left min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 dark:text-white block text-[11px] truncate">
                      {session.userName || 'Portal Cliente'}
                    </span>
                    {settings.plan && (
                      <span className="px-1 py-0.2 rounded text-[8px] font-extrabold uppercase bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25">
                        {settings.plan}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate block">
                    {session.userEmail}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-1">
                {onOpenChangePassword && (
                  <button
                    onClick={onOpenChangePassword}
                    className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    title="Cambiar mi contraseña"
                  >
                    Clave
                  </button>
                )}
                {(onLogout || onOpenLogin) && (
                  <button
                    onClick={onLogout || onOpenLogin}
                    className="text-[10px] font-semibold text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    title="Cerrar sesión"
                  >
                    Salir
                  </button>
                )}
              </div>
            </div>
          )}

          {onOpenOnboarding && (
            <button
              onClick={onOpenOnboarding}
              className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>Guía Inicial Paso a Paso</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            {onOpenManual && (
              <button
                onClick={onOpenManual}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-[11px] font-semibold border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-all whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Manual</span>
              </button>
            )}

            {onOpenLegal && (
              <button
                onClick={onOpenLegal}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-[11px] font-semibold border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2A] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all whitespace-nowrap cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Legal &amp; IA</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between px-2 py-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
              <span className="truncate font-medium">IA Activa</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 shrink-0">
              <Database className="w-3 h-3" />
              <span className="font-mono text-[10px]">{crmLabel}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile & Tablet Compact Header (lg:hidden) */}
      <header className="lg:hidden sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D121C]/95 backdrop-blur-md">
        <div className="px-3 sm:px-4 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {wl?.enabled && wl.logoUrl ? (
              <img
                src={wl.logoUrl}
                alt={displayBrandName}
                className="w-8 h-8 rounded-lg object-contain bg-slate-100 dark:bg-[#131B2A] p-0.5 border border-slate-200 dark:border-slate-800 shrink-0"
              />
            ) : (
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-950 shrink-0"
                style={{ backgroundColor: brandColor }}
              >
                <Bot className="w-4 h-4 stroke-[2.2]" />
              </div>
            )}
            <span className="font-display font-extrabold text-sm text-slate-900 dark:text-white truncate">
              {displayBrandName}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {isSuperAdmin && onOpenLogin && (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
              >
                <KeyRound className="w-3 h-3 text-amber-500" />
                <span>Admin</span>
              </button>
            )}
            {onOpenManual && (
              <button
                onClick={onOpenManual}
                className="flex items-center gap-1 px-2 py-1.5 rounded-lg border text-[11px] font-semibold border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 whitespace-nowrap"
              >
                <BookOpen className="w-3 h-3" />
                <span>Guía</span>
              </button>
            )}
            {onOpenLegal && (
              <button
                onClick={onOpenLegal}
                className="p-2 rounded-lg text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Centro Legal, Cookies y Transparencia IA"
              >
                <Scale className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </div>

        {/* Super Admin Mobile Tenant Switcher */}
        {isSuperAdmin && tenants.length > 0 && (
          <div className="px-3 sm:px-4 pb-2 flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase text-slate-400 shrink-0">BD Activa:</span>
            <select
              value={session.activeTenantId}
              onChange={(e) => onSwitchTenant(e.target.value)}
              aria-label="Cambiar cliente activo en móvil"
              className="flex-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-[#131B2A] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.id})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Scrollable Single-Line Navigation Pills for Mobile/Tablet */}
        <nav className="flex items-center gap-1 px-3 sm:px-4 pb-2.5 overflow-x-auto">
          {allNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={isActive ? { backgroundColor: brandColor } : undefined}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  isActive
                    ? 'text-slate-950 font-bold'
                    : 'bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.shortLabel}</span>
                {item.isLocked && <Lock className="w-2.5 h-2.5 text-amber-500 shrink-0" />}
                <span className="text-[10px] opacity-80 font-mono tabular-nums">({item.badge})</span>
              </button>
            );
          })}
        </nav>
      </header>
    </>
  );
};
