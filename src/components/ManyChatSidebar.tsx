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
      label: 'Inicio & Esquema',
      sublabel: '6 Canales → 1 Operación',
      icon: Home,
    },
    {
      id: 'automation',
      label: 'Flujo de Atención',
      sublabel: 'Personalizar Ciclo 35 Días',
      icon: GitBranch,
      badge: 'A4R',
      badgeColor: 'bg-[#FCDD27]/20 text-[#FCDD27] border-[#FCDD27]/40',
    },
    {
      id: 'contacts',
      label: 'Envío a tu CRM',
      sublabel: 'Eventos enviados al CRM',
      icon: Users,
      badge: 'SYNC',
      badgeColor: 'bg-[#B8CDDE]/20 text-[#ECFBFE] border-[#B8CDDE]/40',
    },
    {
      id: 'live_chat',
      label: 'Simulador & Chat',
      sublabel: 'Probar Agente IA en vivo',
      icon: MessageSquare,
      badge: unreadLiveChatCount,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    },
    {
      id: 'growth_tools',
      label: 'Captación Redes',
      sublabel: 'IG Comentarios & QR',
      icon: Rocket,
    },
    {
      id: 'broadcasts',
      label: 'Reactivación HSM',
      sublabel: 'Plantillas WhatsApp 24h',
      icon: Megaphone,
    },
    {
      id: 'settings',
      label: 'Configurar en 3 Pasos',
      sublabel: 'Canales, Calendario e IA',
      icon: Settings,
    },
  ];

  const settingsShortcuts: {
    id: SettingsSubTab;
    label: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'channels', label: 'Paso 1: Conectar Canales', icon: Share2 },
    { id: 'integrations', label: 'Paso 2: Calendar & CRM', icon: Sparkles },
    { id: 'training', label: 'Paso 3: Entrenar IA', icon: Bot },
    { id: 'hsm', label: 'Plantillas WhatsApp (24h)', icon: FileCode2 },
  ];

  return (
    <aside
      className={`${
        collapsed ? 'w-[72px]' : 'w-[258px]'
      } shrink-0 bg-[#202123] border-r border-[#DEDEDE]/15 flex flex-col justify-between transition-all duration-200 select-none z-40`}
    >
      {/* Top Section: A4R Brand + Client Switcher */}
      <div className="p-3 space-y-3">
        {/* Agency for Real Estate (A4R) Brand Header */}
        <div className="flex items-center justify-between px-1.5 pt-1">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center shadow-lg shadow-[#FCDD27]/20 shrink-0 font-black text-xs tracking-tighter border border-[#fff085]">
              A4R
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm tracking-tight text-white truncate">
                    AGENCY 4 REAL ESTATE
                  </span>
                </div>
                <p className="text-[10px] text-[#FCDD27] font-semibold truncate mt-0.5">
                  Construyendo juntos · IA Comercial
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-[#B8CDDE] hover:text-white hover:bg-[#303133] transition-colors cursor-pointer shrink-0"
            title={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Client / Account Switcher */}
        {!collapsed ? (
          <div className="p-2.5 rounded-xl bg-[#303133] border border-[#DEDEDE]/15 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8CDDE] flex items-center gap-1">
                <Building2 className="w-3 h-3 text-[#FCDD27]" />
                Cliente Activo
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[#202123] bg-[#FCDD27] px-1.5 py-0.5 rounded">
                <CheckCircle2 className="w-2.5 h-2.5" />
                ACTIVO
              </span>
            </div>
            <select
              value={activeTenantId}
              onChange={(e) => setActiveTenantId(e.target.value)}
              aria-label="Cambiar Cliente"
              className="w-full bg-[#202123] border border-[#DEDEDE]/20 hover:border-[#FCDD27] rounded-lg px-2.5 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-[#FCDD27] cursor-pointer"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id} className="bg-[#202123] text-white">
                  {t.name}
                </option>
              ))}
            </select>

            {/* 6 Active Channels Summary */}
            <div className="flex items-center justify-between pt-0.5 text-[10px] text-[#B8CDDE]">
              <span className="font-semibold">6 Canales Conectados</span>
              <span className="text-[#FCDD27] font-bold">● CRM Sync</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1.5 py-1">
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#FCDD27] ring-4 ring-[#FCDD27]/20"
              title="6 Canales Activos + Sync CRM"
            />
          </div>
        )}

        {/* Primary Navigation */}
        <nav className="space-y-1 pt-1" aria-label="Navegación Principal A4R">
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
                    ? 'bg-[#FCDD27] text-[#202123] shadow-md shadow-[#FCDD27]/20 font-extrabold'
                    : 'text-[#F0F0F0] hover:bg-[#303133] hover:text-white font-semibold'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#202123]' : 'text-[#B8CDDE] group-hover:text-[#FCDD27]'
                    }`}
                  />
                  {!collapsed && (
                    <div className="min-w-0">
                      <div className="text-xs leading-tight truncate">{item.label}</div>
                      <div
                        className={`text-[10px] truncate ${
                          isActive ? 'text-[#303133] font-semibold' : 'text-[#B8CDDE]/75 group-hover:text-[#B8CDDE]'
                        }`}
                      >
                        {item.sublabel}
                      </div>
                    </div>
                  )}
                </div>

                {!collapsed && item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-extrabold rounded-md border ${
                      isActive
                        ? 'bg-[#202123] text-[#FCDD27] border-[#202123]'
                        : item.badgeColor || 'bg-[#303133] text-[#B8CDDE] border-[#DEDEDE]/20'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Simplified 3-Step Client Setup Shortcuts */}
        {!collapsed && (
          <div className="pt-2 border-t border-[#DEDEDE]/15 space-y-1">
            <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FCDD27]">
              Configuración Fácil (3 Pasos)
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
                      ? 'bg-[#303133] text-[#FCDD27] font-bold border border-[#FCDD27]/40'
                      : 'text-[#B8CDDE] hover:text-white hover:bg-[#303133]/70'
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
      <div className="p-3 border-t border-[#DEDEDE]/15 space-y-2 bg-[#161719]">
        {!collapsed ? (
          <>
            <button
              onClick={onQuickStartClick}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-extrabold text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl transition-colors cursor-pointer shadow-sm"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#202123] shrink-0" />
              <span>Guía del Cliente en 4 Pasos</span>
            </button>
            <button
              onClick={onExportClick}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#F0F0F0] bg-[#303133] hover:bg-[#3c3d40] border border-[#DEDEDE]/20 rounded-xl transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#B8CDDE] shrink-0" />
              <span>Exportar Proyecto</span>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={onQuickStartClick}
              title="Guía del Cliente en 4 Pasos"
              className="p-2 rounded-xl text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
            </button>
            <button
              onClick={onExportClick}
              title="Exportar Proyecto"
              className="p-2 rounded-xl text-[#F0F0F0] bg-[#303133] border border-[#DEDEDE]/20 cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
