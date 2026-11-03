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
        {/* ManyChat Brand Header */}
        <div className="flex items-center justify-between px-1.5 pt-1">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0084FF] via-indigo-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-[#0084FF]/25 shrink-0 font-black text-white text-base tracking-tighter">
              MC
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm tracking-tight text-white truncate">
                    ManyChat
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-[#0084FF]/20 text-[#38BDF8] rounded border border-[#0084FF]/40">
                    AI Studio
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 truncate">
                  Meta Business Partner · Cloud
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
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-700/40">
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

            {/* Connected Channels Mini Pills */}
            <div className="flex items-center justify-between pt-0.5 text-[10px]">
              <span className="inline-flex items-center gap-1 text-pink-300 font-medium">
                <Instagram className="w-3 h-3 text-pink-400" />
                IG Live
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                <Phone className="w-3 h-3 text-emerald-400" />
                WA API
              </span>
              <span className="inline-flex items-center gap-1 text-sky-300 font-medium">
                <MessageSquare className="w-3 h-3 text-sky-400" />
                FB Msg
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
