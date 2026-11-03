import React, { useState } from 'react';
import {
  Home,
  Users,
  GitBranch,
  MessageSquare,
  Rocket,
  Megaphone,
  Settings,
  Building2,
  BookOpen,
  Download,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Instagram,
  Phone,
  Bot,
  FileCode2,
  Share2,
  Cpu,
  ShieldCheck,
} from 'lucide-react';

import { TenantInfo } from '../types/flow';

export type ManyChatTab =
  | 'home'
  | 'contacts'
  | 'automation'
  | 'live_chat'
  | 'growth_tools'
  | 'broadcasts'
  | 'settings';

export type SettingsSubTab =
  | 'channels'
  | 'training'
  | 'hsm'
  | 'integrations'
  | 'crm_rls'
  | 'architecture';

interface ManyChatSidebarProps {
  activeTab: ManyChatTab;
  setActiveTab: (tab: ManyChatTab) => void;
  activeSettingsSubTab: SettingsSubTab;
  setActiveSettingsSubTab: (sub: SettingsSubTab) => void;
  tenants: TenantInfo[];
  activeTenantId: string;
  setActiveTenantId: (id: string) => void;
  onExportClick: () => void;
  onQuickStartClick: () => void;
  unreadLiveChatCount?: number;
  contactsCount?: number;
}

export const ManyChatSidebar: React.FC<ManyChatSidebarProps> = ({
  activeTab,
  setActiveTab,
  activeSettingsSubTab,
  setActiveSettingsSubTab,
  tenants,
  activeTenantId,
  setActiveTenantId,
  onExportClick,
  onQuickStartClick,
  unreadLiveChatCount = 3,
  contactsCount = 5,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems: {
    id: ManyChatTab;
    label: string;
    sublabel: string;
    icon: React.FC<{ className?: string }>;
    badge?: string | number;
    badgeColor?: string;
  }[] = [
    {
      id: 'home',
      label: 'Home',
      sublabel: 'Resumen & Insights',
      icon: Home,
    },
    {
      id: 'contacts',
      label: 'Contacts',
      sublabel: 'Audiencia, Tags & CRM',
      icon: Users,
      badge: contactsCount,
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
    },
    {
      id: 'automation',
      label: 'Automation',
      sublabel: 'ManyChat Flow Builder',
      icon: GitBranch,
      badge: 'AI',
      badgeColor: 'bg-[#0084FF]/20 text-[#38BDF8] border-[#0084FF]/40',
    },
    {
      id: 'live_chat',
      label: 'Live Chat',
      sublabel: 'Bandeja Omnicanal',
      icon: MessageSquare,
      badge: unreadLiveChatCount,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    },
    {
      id: 'growth_tools',
      label: 'Growth Tools',
      sublabel: 'IG Comment-to-DM & QR',
      icon: Rocket,
      badge: 'PRO',
      badgeColor: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    },
    {
      id: 'broadcasts',
      label: 'Broadcasting',
      sublabel: 'Campañas Masivas HSM',
      icon: Megaphone,
    },
    {
      id: 'settings',
      label: 'Settings',
      sublabel: 'Canales, IA & Cloud',
      icon: Settings,
    },
  ];

  const settingsShortcuts: {
    id: SettingsSubTab;
    label: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'channels', label: 'Canales Meta (IG/WA/FB)', icon: Share2 },
    { id: 'training', label: 'Entrenamiento IA Gemini', icon: Bot },
    { id: 'hsm', label: 'Plantillas HSM (24h)', icon: FileCode2 },
    { id: 'integrations', label: 'Integraciones Google', icon: Sparkles },
    { id: 'crm_rls', label: 'Citas & Cloud SQL RLS', icon: ShieldCheck },
    { id: 'architecture', label: 'Arquitectura Cloud', icon: Cpu },
  ];

  return (
    <aside
      className={`${
        collapsed ? 'w-[72px]' : 'w-[252px]'
      } shrink-0 bg-[#0B0F19] border-r border-slate-800/90 flex flex-col justify-between transition-all duration-200 select-none z-40`}
    >
      {/* Top Section: Brand + Workspace Switcher */}
      <div className="p-3 space-y-3">
        {/* ManyChat Brand Header (Official SVG Wordmark extracted via REA from manychat.com) */}
        <div className="flex items-center justify-between px-1.5 pt-1">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#fff100] text-[#0f0f0f] flex items-center justify-center shadow-lg shadow-[#fff100]/20 shrink-0 font-black text-base tracking-tighter border border-yellow-300">
              M
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <svg
                    className="h-4 w-auto text-white fill-current"
                    viewBox="0 0 151 28"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Manychat"
                  >
                    <path d="M26.323.443h-.215c-6.344 0-9.428 9.67-9.428 9.67v-7.42H0v20.391h6.666V9.49h3.556v13.595h7.154S21.05 6.947 24.49 8.154c2.319.886-4.22 14.916-4.22 14.916h9.446s1.31-9.138 1.33-12.3c.29-5.37-.542-10.332-4.73-10.332" />
                    <path d="M42.462 9.725a5.016 5.016 0 0 0-.662-.915 5.4 5.4 0 0 0-1.738-1.267 5.045 5.045 0 0 0-2.14-.475 5.32 5.32 0 0 0-2.996.844 5.421 5.421 0 0 0-1.997 2.59 11.465 11.465 0 0 0-.713 4.318v.957c-.042 1.472.19 2.938.684 4.322a5.326 5.326 0 0 0 1.942 2.569 5.28 5.28 0 0 0 2.997.835 5.136 5.136 0 0 0 2.156-.463 5.671 5.671 0 0 0 1.782-1.267c.251-.265.477-.554.676-.862v2.155h6.666V7.505h-6.666l.008 2.22Zm.165 5.925c.013.66-.054 1.32-.2 1.963a2.455 2.455 0 0 1-.58 1.16 1.334 1.334 0 0 1-.968.381 1.27 1.27 0 0 1-.945-.38 2.378 2.378 0 0 1-.58-1.155 8.607 8.607 0 0 1-.185-1.969v-.83a8.115 8.115 0 0 1 .194-1.951c.082-.423.278-.814.565-1.13a1.293 1.293 0 0 1 .94-.367c.357-.012.704.12.967.366.294.314.495.706.58 1.131.147.64.214 1.295.2 1.951l.012.83Z" />
                    <path d="M65.139 7.69a4.57 4.57 0 0 0-2.432-.61 5.649 5.649 0 0 0-2.405.498 5.538 5.538 0 0 0-1.823 1.344c-.342.387-.63.82-.855 1.287V7.516h-6.452v15.562h6.646v-9.33c-.013-.35.056-.699.2-1.018.11-.247.294-.454.524-.59a1.43 1.43 0 0 1 .71-.183 1.198 1.198 0 0 1 .934.366c.257.335.378.757.339 1.18v9.58h6.643V12.63a8.036 8.036 0 0 0-.516-3.082 3.87 3.87 0 0 0-1.513-1.852" />
                    <path d="M73.136 23.983a1.233 1.233 0 0 0-.22-.75 1.3 1.3 0 0 0-.643-.445 3.2 3.2 0 0 0-1.032-.148L67.688 7.516h6.918l2.072 12.972h-.632l2.168-12.972h6.78L81.632 22.64a3.368 3.368 0 0 0-1.099.148 1.125 1.125 0 0 0-.597.434c-.133.23-.198.494-.186.761v3.578h-6.614v-3.578Z" />
                    <path d="M95.305 16.946a3.396 3.396 0 0 1-.464 1.85 1.423 1.423 0 0 1-.532.474c-.214.11-.452.162-.691.153a1.433 1.433 0 0 1-1.02-.366 2.38 2.38 0 0 1-.58-1.21 10.819 10.819 0 0 1-.191-2.295v-.717c0-1.332.148-2.28.45-2.84a1.5 1.5 0 0 1 .575-.635c.249-.15.535-.223.824-.21.233-.016.465.03.675.134.21.103.39.26.522.457.294.529.435 1.132.406 1.739v.082h6.811a6.408 6.408 0 0 0-1.133-3.495 6.451 6.451 0 0 0-2.928-2.223 11.945 11.945 0 0 0-4.49-.768 11.017 11.017 0 0 0-4.477.865 6.854 6.854 0 0 0-3.093 2.657c-.755 1.181-1.133 2.663-1.133 4.446v.437c0 1.772.366 3.26 1.098 4.467a6.741 6.741 0 0 0 3.052 2.675c1.436.614 2.982.915 4.54.886 1.51.028 3.011-.232 4.428-.765a6.765 6.765 0 0 0 3.032-2.267 6.353 6.353 0 0 0 1.188-3.608h-6.87v.077Z" />
                    <path d="M117.436 7.691a4.554 4.554 0 0 0-2.432-.623 5.638 5.638 0 0 0-2.403.5 5.484 5.484 0 0 0-2.486 2.264V2.714h-6.646v20.353h6.646v-9.33c-.013-.35.056-.699.2-1.018.111-.247.294-.453.524-.59.218-.123.464-.186.713-.183.172-.01.345.018.505.08.161.064.307.16.429.286.254.336.374.758.336 1.18v9.58h6.646V12.62a8.036 8.036 0 0 0-.519-3.082 3.84 3.84 0 0 0-1.513-1.852" />
                    <path d="M131.225 9.724a4.97 4.97 0 0 0-.661-.915 5.387 5.387 0 0 0-1.739-1.267 5.042 5.042 0 0 0-2.121-.463 5.32 5.32 0 0 0-2.997.844 5.437 5.437 0 0 0-1.997 2.589 11.45 11.45 0 0 0-.713 4.32v.956c-.042 1.471.19 2.938.684 4.322a5.325 5.325 0 0 0 1.942 2.568 5.28 5.28 0 0 0 2.997.836 5.136 5.136 0 0 0 2.156-.464 5.678 5.678 0 0 0 2.458-2.128v2.155h6.666V7.515h-6.666l-.009 2.209Zm.168 5.925c.013.66-.055 1.32-.203 1.963a2.449 2.449 0 0 1-.579 1.16 1.332 1.332 0 0 1-.968.381 1.27 1.27 0 0 1-.945-.38 2.382 2.382 0 0 1-.58-1.155 8.624 8.624 0 0 1-.185-1.97v-.829a8.1 8.1 0 0 1 .194-1.951c.082-.423.278-.815.565-1.13a1.28 1.28 0 0 1 .939-.366c.358-.013.705.118.968.365.294.314.495.706.58 1.13.148.64.216 1.296.203 1.952l.011.83Z" />
                    <path d="M150.999 11.674V7.508h-2.846V2.717h-6.643v4.791h-2.336v4.166h2.319v6.79a4.926 4.926 0 0 0 .739 2.828 4.104 4.104 0 0 0 1.988 1.556 8.17 8.17 0 0 0 2.881.47 9.889 9.889 0 0 0 2.188-.219 7.508 7.508 0 0 0 1.707-.59v-3.673a4.483 4.483 0 0 1-1.423.24 1.619 1.619 0 0 1-1.055-.296c-.246-.2-.368-.555-.368-1.063v-6.049l2.849.006Z" />
                  </svg>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-[#ff007a]/20 text-[#ff4da6] rounded border border-[#ff007a]/40">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">
                  Meta &amp; TikTok Official Partner
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
            title={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Account / Tenant Switcher */}
        {!collapsed ? (
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-[#0084FF]" />
                Workspace Activo
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#0f0f0f] bg-[#fff100] px-1.5 py-0.5 rounded">
                <CheckCircle2 className="w-2.5 h-2.5" />
                PRO
              </span>
            </div>
            <select
              value={activeTenantId}
              onChange={(e) => setActiveTenantId(e.target.value)}
              aria-label="Cambiar Workspace o Cliente"
              className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white focus:outline-none focus:border-[#0084FF] cursor-pointer"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id} className="bg-slate-950 text-white">
                  {t.name}
                </option>
              ))}
            </select>

            {/* Connected Channels Mini Pills (IG, TikTok, WA, Messenger) */}
            <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[10px]">
              <span className="inline-flex items-center gap-1 text-pink-300 font-medium">
                <Instagram className="w-3 h-3 text-pink-400" />
                IG
              </span>
              <span className="inline-flex items-center gap-1 text-cyan-300 font-medium">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                TikTok
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                <Phone className="w-3 h-3 text-emerald-400" />
                WA
              </span>
              <span className="inline-flex items-center gap-1 text-sky-300 font-medium">
                <MessageSquare className="w-3 h-3 text-sky-400" />
                Msg
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1.5 py-1">
            <span
              className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-500/15"
              title="Canales Meta Conectados (IG, WA, Messenger)"
            />
          </div>
        )}

        {/* Primary ManyChat Navigation */}
        <nav className="space-y-1 pt-1" aria-label="Navegación Principal ManyChat">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={collapsed ? `${item.label} — ${item.sublabel}` : undefined}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer group ${
                  isActive
                    ? 'bg-[#0084FF] text-white shadow-md shadow-[#0084FF]/25 font-bold'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white font-medium'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                    }`}
                  />
                  {!collapsed && (
                    <div className="min-w-0">
                      <div className="text-xs leading-tight truncate">{item.label}</div>
                      <div
                        className={`text-[10px] truncate ${
                          isActive ? 'text-blue-100' : 'text-slate-500 group-hover:text-slate-400'
                        }`}
                      >
                        {item.sublabel}
                      </div>
                    </div>
                  )}
                </div>

                {!collapsed && item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-bold rounded-md border ${
                      isActive
                        ? 'bg-white/20 text-white border-white/30'
                        : item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sub-menu when Settings is active or quick shortcuts */}
        {!collapsed && (
          <div className="pt-2 border-t border-slate-800/80 space-y-1">
            <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Módulos de Configuración
            </div>
            {settingsShortcuts.map((sub) => {
              const SubIcon = sub.icon;
              const isSubActive =
                activeTab === 'settings' && activeSettingsSubTab === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    setActiveSettingsSubTab(sub.id);
                    setActiveTab('settings');
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[11px] transition-colors cursor-pointer ${
                    isSubActive
                      ? 'bg-slate-800 text-[#38BDF8] font-semibold border border-slate-700'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/70'
                  }`}
                >
                  <SubIcon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{sub.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Actions: Quick Start Guide & Export Stack */}
      <div className="p-3 border-t border-slate-800/90 space-y-2 bg-slate-950/60">
        {!collapsed ? (
          <>
            <button
              onClick={onQuickStartClick}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-amber-300 bg-amber-950/50 border border-amber-700/50 hover:bg-amber-900/50 rounded-xl transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Guía Rápida en 4 Pasos</span>
            </button>
            <button
              onClick={onExportClick}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span>Exportar Stack Cloud Run</span>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={onQuickStartClick}
              title="Guía Rápida en 4 Pasos"
              className="p-2 rounded-xl text-amber-300 bg-amber-950/50 border border-amber-700/50 hover:bg-amber-900/50 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
            </button>
            <button
              onClick={onExportClick}
              title="Exportar Stack Cloud Run"
              className="p-2 rounded-xl text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
