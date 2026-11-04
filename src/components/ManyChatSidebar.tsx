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
  Bot,
  FileCode2,
  Share2,
  Plus,
  X,
  Lock,
  Database,
  LogOut,
  KeyRound,
} from 'lucide-react';

import {
  TenantInfo,
  CrmDestinationMode,
  ClientCrmPlatform,
} from '../types/flow';
import { AuthSession } from './Auth/ClientAuthPortal';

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
  onAddTenant?: (newTenant: {
    name: string;
    industry: string;
    currency: string;
    servicesPricing: string;
    loginEmail?: string;
    loginPassword?: string;
    contactPerson?: string;
    crmDestinationMode?: CrmDestinationMode;
    clientCrmPlatform?: ClientCrmPlatform;
    clientCrmWebhookUrl?: string;
    clientCrmApiKey?: string;
  }) => void;
  currentSession?: AuthSession;
  onOpenAuthPortal?: () => void;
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
  onAddTenant,
  currentSession,
  onOpenAuthPortal,
  onExportClick,
  onQuickStartClick,
  unreadLiveChatCount = 3,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientIndustry, setClientIndustry] = useState('Desarrollos Inmobiliarios');
  const [clientCurrency, setClientCurrency] = useState('MXN');
  const [clientPricing, setClientPricing] = useState(
    'Preventas y propiedades desde $2,500,000 MXN. Citas en desarrollo de lunes a sábado.'
  );
  const [clientEmail, setClientEmail] = useState('');
  const [clientPassword, setClientPassword] = useState('Cliente-2026!');
  const [crmMode, setCrmMode] = useState<CrmDestinationMode>('our_crm');
  const [crmPlatform, setCrmPlatform] = useState<ClientCrmPlatform>('HubSpot');
  const [crmWebhookUrl, setCrmWebhookUrl] = useState('');

  const activeTenant = tenants.find((t) => t.id === activeTenantId) || tenants[0];
  const isClientSession = currentSession?.role === 'client';

  const crmModeLabel =
    activeTenant?.crmDestinationMode === 'client_crm'
      ? `Su CRM (${activeTenant.clientCrmPlatform || 'Propio'})`
      : activeTenant?.crmDestinationMode === 'both_crms'
      ? `Dual: Su CRM + Nuestro CRM`
      : 'CRM de Nosotros (A4R)';

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    const slug = clientName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 18);
    if (onAddTenant) {
      onAddTenant({
        name: clientName.trim(),
        industry: clientIndustry.trim() || 'Inmobiliaria / Comercial',
        currency: clientCurrency,
        servicesPricing: clientPricing.trim(),
        loginEmail: clientEmail.trim() || `admin@${slug || 'cliente'}.com`,
        loginPassword: clientPassword.trim() || 'A4R-2026!',
        contactPerson: clientName.trim(),
        crmDestinationMode: crmMode,
        clientCrmPlatform: crmPlatform,
        clientCrmWebhookUrl:
          crmWebhookUrl.trim() ||
          `https://hooks.cliente-crm.com/v1/${slug || 'cliente'}/events`,
        clientCrmApiKey: `sk_client_${slug || 'live'}_901`,
      });
    }
    setClientName('');
    setClientEmail('');
    setCrmWebhookUrl('');
    setIsNewClientModalOpen(false);
  };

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
      label: 'Flujo de Seguimiento',
      sublabel: 'Personalizar Ciclo 35 Días',
      icon: GitBranch,
      badge: '35D',
      badgeColor: 'bg-[#FCDD27]/20 text-[#FCDD27] border-[#FCDD27]/40',
    },
    {
      id: 'contacts',
      label: 'Eventos al CRM',
      sublabel: 'Su CRM o el de Nosotros',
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
      label: 'Configurar Cliente',
      sublabel: 'Canales, CRM, Ads e IA',
      icon: Settings,
    },
  ];

  const settingsShortcuts: {
    id: SettingsSubTab;
    label: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'channels', label: '1. Conectar Canales y Ads', icon: Share2 },
    { id: 'integrations', label: '2. Conectar su CRM o el Nuestro', icon: Sparkles },
    { id: 'training', label: '3. Entrenar IA del Cliente', icon: Bot },
    { id: 'hsm', label: '4. Plantillas WhatsApp (24h)', icon: FileCode2 },
  ];

  return (
    <>
      <aside
        className={`${
          collapsed ? 'w-[72px]' : 'w-[272px]'
        } shrink-0 bg-[#202123] border-r border-[#45474A] flex flex-col justify-between transition-all duration-200 select-none z-40`}
      >
        {/* Top Section: Brand + Client Session + Multi-Client Switcher */}
        <div className="p-3 space-y-2.5 overflow-y-auto">
          {/* Brand Header */}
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
                    Portal Multi-Cliente · IA & CRM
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

          {/* Client / Admin Login Session Box */}
          {!collapsed ? (
            <div className="p-2.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-2">
              {/* Session Role & Login Switcher */}
              <div className="flex items-center justify-between gap-1 pb-2 border-b border-[#45474A]">
                <div className="min-w-0">
                  <div className="text-[9px] font-black uppercase tracking-wider text-[#FCDD27] flex items-center gap-1">
                    <KeyRound className="w-3 h-3" />
                    {isClientSession ? 'Sesión Cliente (Aislada)' : 'Modo Super Admin A4R'}
                  </div>
                  <div className="text-[11px] font-mono text-white truncate">
                    {currentSession?.email || activeTenant?.loginEmail || 'admin@agency4realestate.com'}
                  </div>
                </div>
                {onOpenAuthPortal && (
                  <button
                    onClick={onOpenAuthPortal}
                    className="px-2 py-1 rounded-lg bg-[#202123] hover:bg-[#FCDD27] text-[#FCDD27] hover:text-[#202123] border border-[#FCDD27]/40 text-[10px] font-black transition-colors shrink-0 cursor-pointer flex items-center gap-1"
                    title="Iniciar sesión con otro usuario/contraseña de cliente"
                  >
                    <LogOut className="w-2.5 h-2.5" />
                    Acceso
                  </button>
                )}
              </div>

              {/* Client Selector (Locked if logged in as a single Client, unlocked for Super Admin) */}
              {isClientSession ? (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold text-[#B8CDDE] flex items-center justify-between">
                    <span>Mi Cuenta Activa:</span>
                    <span className="text-emerald-300 font-black">✓ Autenticado</span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#202123] border border-[#FCDD27]/40 text-xs font-black text-white truncate">
                    {activeTenant?.name}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8CDDE] flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-[#FCDD27]" />
                      Cliente ({tenants.length} cuentas)
                    </span>
                    <button
                      onClick={() => setIsNewClientModalOpen(true)}
                      className="inline-flex items-center gap-1 text-[10px] font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] px-2 py-0.5 rounded transition-colors cursor-pointer"
                      title="Crear nuevo cliente con su usuario, contraseña y CRM"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      Nuevo Cliente
                    </button>
                  </div>
                  <select
                    value={activeTenantId}
                    onChange={(e) => setActiveTenantId(e.target.value)}
                    aria-label="Cambiar Cliente"
                    className="w-full bg-[#202123] border border-[#45474A] hover:border-[#FCDD27] rounded-lg px-2.5 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-[#FCDD27] cursor-pointer"
                  >
                    {tenants.map((t) => (
                      <option key={t.id} value={t.id} className="bg-[#202123] text-white">
                        {t.name}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {/* Active Client CRM Destination Status Badge */}
              <button
                type="button"
                onClick={() => {
                  setActiveSettingsSubTab('integrations');
                  setActiveTab('settings');
                }}
                className="w-full px-2 py-1.5 rounded-lg bg-[#202123] hover:border-[#FCDD27] border border-[#45474A] flex items-center justify-between text-[10px] transition-colors cursor-pointer"
                title="Haz clic para cambiar si este cliente envía eventos a su propio CRM o al CRM de nosotros (A4R)"
              >
                <span className="text-[#B8CDDE] flex items-center gap-1 truncate">
                  <Database className="w-3 h-3 text-[#FCDD27] shrink-0" />
                  <strong className="text-white truncate">{crmModeLabel}</strong>
                </span>
                <span className="text-[#FCDD27] font-black shrink-0 ml-1">Cambiar</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 py-1">
              {onOpenAuthPortal && (
                <button
                  onClick={onOpenAuthPortal}
                  className="w-8 h-8 rounded-lg bg-[#303133] hover:bg-[#FCDD27] text-[#FCDD27] hover:text-[#202123] flex items-center justify-center transition-colors cursor-pointer"
                  title="Portal de Acceso de Clientes (Usuario / Contraseña)"
                >
                  <Lock className="w-4 h-4" />
                </button>
              )}
              {!isClientSession && (
                <button
                  onClick={() => setIsNewClientModalOpen(true)}
                  className="w-8 h-8 rounded-lg bg-[#303133] hover:bg-[#FCDD27] text-[#FCDD27] hover:text-[#202123] flex items-center justify-center transition-colors cursor-pointer"
                  title="Agregar Nuevo Cliente"
                >
                  <Plus className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* Primary Navigation */}
          <nav className="space-y-1 pt-1" aria-label="Navegación Principal">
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
                            isActive
                              ? 'text-[#303133] font-semibold'
                              : 'text-[#B8CDDE]/75 group-hover:text-[#B8CDDE]'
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
                          : item.badgeColor || 'bg-[#303133] text-[#B8CDDE] border-[#45474A]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Simplified Client Setup Shortcuts */}
          {!collapsed && (
            <div className="pt-2 border-t border-[#45474A] space-y-1">
              <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FCDD27]">
                Configuración del Cliente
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

        {/* Bottom Actions: Manual & Export */}
        <div className="p-3 border-t border-[#45474A] space-y-2 bg-[#18191B]">
          {!collapsed ? (
            <>
              <button
                onClick={onQuickStartClick}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-extrabold text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl transition-colors cursor-pointer shadow-sm"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#202123] shrink-0" />
                <span>Manual del Usuario</span>
              </button>
              <button
                onClick={onExportClick}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#F0F0F0] bg-[#303133] hover:bg-[#3c3d40] border border-[#45474A] rounded-xl transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#B8CDDE] shrink-0" />
                <span>Exportar Configuración</span>
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={onQuickStartClick}
                title="Manual del Usuario"
                className="p-2 rounded-xl text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
              </button>
              <button
                onClick={onExportClick}
                title="Exportar Configuración"
                className="p-2 rounded-xl text-[#F0F0F0] bg-[#303133] border border-[#45474A] cursor-pointer"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Modal para Agregar Nuevo Cliente con Usuario, Contraseña y Destino CRM */}
      {isNewClientModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl text-white my-6">
            <div className="bg-[#18191B] px-6 py-4 border-b border-[#45474A] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wide">
                    Alta de Nuevo Cliente + Credenciales y CRM
                  </h3>
                  <p className="text-[11px] text-[#B8CDDE]">
                    El cliente podrá ingresar con su usuario/contraseña y conectarse a su CRM o al nuestro
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsNewClientModalOpen(false)}
                className="text-[#B8CDDE] hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateClient} className="p-6 space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                  Nombre de la Empresa / Desarrollo / Cliente *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Grupo Inmobiliario Cumbres / Desarrollos Cancún"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                    Usuario (Email del Cliente) *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="cliente@inmobiliaria.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                    Contraseña de Acceso *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientPassword}
                    onChange={(e) => setClientPassword(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white font-mono focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>
              </div>

              {/* Selector de Destino CRM */}
              <div className="p-3 rounded-xl bg-[#303133] border border-[#FCDD27]/40 space-y-2.5">
                <label className="block text-xs font-black text-[#FCDD27]">
                  ¿A dónde se conectará todo lo que este cliente cree en su cuenta?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setCrmMode('our_crm')}
                    className={`p-2 rounded-lg border text-left cursor-pointer ${
                      crmMode === 'our_crm'
                        ? 'bg-[#FCDD27]/15 border-[#FCDD27] text-white font-bold'
                        : 'bg-[#202123] border-[#45474A] text-[#B8CDDE]'
                    }`}
                  >
                    <div className="text-[11px] font-black text-[#FCDD27]">1. Nuestro CRM (A4R)</div>
                    <div className="text-[9px] text-[#B8CDDE] mt-0.5">Cae en el CRM de nosotros</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCrmMode('client_crm')}
                    className={`p-2 rounded-lg border text-left cursor-pointer ${
                      crmMode === 'client_crm'
                        ? 'bg-[#FCDD27]/15 border-[#FCDD27] text-white font-bold'
                        : 'bg-[#202123] border-[#45474A] text-[#B8CDDE]'
                    }`}
                  >
                    <div className="text-[11px] font-black text-white">2. CRM del Cliente</div>
                    <div className="text-[9px] text-[#B8CDDE] mt-0.5">HubSpot, Tokko, GHL, etc.</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCrmMode('both_crms')}
                    className={`p-2 rounded-lg border text-left cursor-pointer ${
                      crmMode === 'both_crms'
                        ? 'bg-[#FCDD27]/15 border-[#FCDD27] text-white font-bold'
                        : 'bg-[#202123] border-[#45474A] text-[#B8CDDE]'
                    }`}
                  >
                    <div className="text-[11px] font-black text-emerald-300">3. Ambos CRMs</div>
                    <div className="text-[9px] text-[#B8CDDE] mt-0.5">Su CRM + Nuestro CRM</div>
                  </button>
                </div>

                {(crmMode === 'client_crm' || crmMode === 'both_crms') && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <label className="block text-[10px] font-bold text-[#B8CDDE] mb-1">
                        Su Plataforma CRM
                      </label>
                      <select
                        value={crmPlatform}
                        onChange={(e) => setCrmPlatform(e.target.value as ClientCrmPlatform)}
                        className="w-full px-2 py-1.5 rounded-lg bg-[#202123] border border-[#45474A] text-white text-xs"
                      >
                        <option value="HubSpot">HubSpot CRM</option>
                        <option value="GoHighLevel">GoHighLevel (GHL)</option>
                        <option value="Tokko Broker">Tokko Broker</option>
                        <option value="EasyBroker">EasyBroker</option>
                        <option value="Pipedrive">Pipedrive</option>
                        <option value="Zoho CRM">Zoho CRM</option>
                        <option value="Salesforce">Salesforce</option>
                        <option value="Webhook Propio">Webhook Propio</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#B8CDDE] mb-1">
                        URL Webhook del CRM del Cliente
                      </label>
                      <input
                        type="url"
                        placeholder="https://api.su-crm.com/webhook"
                        value={crmWebhookUrl}
                        onChange={(e) => setCrmWebhookUrl(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg bg-[#202123] border border-[#45474A] text-white text-xs font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                    Giro / Industria
                  </label>
                  <input
                    type="text"
                    value={clientIndustry}
                    onChange={(e) => setClientIndustry(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                    Moneda
                  </label>
                  <select
                    value={clientCurrency}
                    onChange={(e) => setClientCurrency(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                  >
                    <option value="MXN">MXN ($)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="COP">COP ($)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                  Oferta Comercial / Precios Base (Para el Agente IA)
                </label>
                <textarea
                  rows={2}
                  value={clientPricing}
                  onChange={(e) => setClientPricing(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewClientModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#B8CDDE] hover:bg-[#303133] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black shadow-md cursor-pointer"
                >
                  Crear Cliente y Conectar CRM
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
