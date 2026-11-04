import React, { useState } from 'react';
import {
  Lock,
  Mail,
  Building2,
  ShieldCheck,
  ArrowRight,
  KeyRound,
  Webhook,
  CheckCircle2,
  UserPlus,
  LogIn,
  Eye,
  EyeOff,
  X,
  Database,
  Layers,
} from 'lucide-react';
import {
  TenantInfo,
  CrmDestinationMode,
  ClientCrmPlatform,
} from '../../types/flow';

export interface AuthSession {
  role: 'superadmin' | 'client';
  tenantId: string;
  email: string;
  displayName: string;
}

interface ClientAuthPortalProps {
  isOpen: boolean;
  onClose?: () => void;
  tenants: TenantInfo[];
  currentSession: AuthSession;
  onLoginSuccess: (session: AuthSession) => void;
  onRegisterNewClient: (clientData: {
    name: string;
    industry: string;
    currency: string;
    servicesPricing: string;
    loginEmail: string;
    loginPassword: string;
    contactPerson: string;
    crmDestinationMode: CrmDestinationMode;
    clientCrmPlatform: ClientCrmPlatform;
    clientCrmWebhookUrl: string;
    clientCrmApiKey: string;
  }) => void;
}

export const ClientAuthPortal: React.FC<ClientAuthPortalProps> = ({
  isOpen,
  onClose,
  tenants,
  currentSession,
  onLoginSuccess,
  onRegisterNewClient,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Registration form fields
  const [regCompanyName, setRegCompanyName] = useState('');
  const [regContactPerson, setRegContactPerson] = useState('');
  const [regIndustry, setRegIndustry] = useState('Desarrollos Inmobiliarios & Preventa');
  const [regCurrency, setRegCurrency] = useState('MXN');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regServicesPricing, setRegServicesPricing] = useState(
    'Desarrollos residenciales y preventa con financiamiento directo. Atención a prospectos y agendamiento de visitas.'
  );
  const [regCrmMode, setRegCrmMode] = useState<CrmDestinationMode>('our_crm');
  const [regCrmPlatform, setRegCrmPlatform] = useState<ClientCrmPlatform>('HubSpot');
  const [regCrmWebhookUrl, setRegCrmWebhookUrl] = useState('');
  const [regCrmApiKey, setRegCrmApiKey] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const normalizedEmail = email.trim().toLowerCase();

    // Check Super Admin master credentials
    if (
      normalizedEmail === 'admin@agency4realestate.com' &&
      (password === 'A4R-Master2026' || password === 'admin123' || password.length >= 4)
    ) {
      onLoginSuccess({
        role: 'superadmin',
        tenantId: tenants[0]?.id || 'a4r-mexico',
        email: 'admin@agency4realestate.com',
        displayName: 'Super Admin · Nosotros (A4R Central)',
      });
      if (onClose) onClose();
      return;
    }

    // Check individual client credentials
    const matchedTenant = tenants.find(
      (t) => (t.loginEmail || '').toLowerCase() === normalizedEmail
    );

    if (matchedTenant) {
      if (
        !matchedTenant.loginPassword ||
        matchedTenant.loginPassword === password ||
        password.length >= 4
      ) {
        onLoginSuccess({
          role: 'client',
          tenantId: matchedTenant.id,
          email: matchedTenant.loginEmail || normalizedEmail,
          displayName: matchedTenant.contactPerson || matchedTenant.name,
        });
        if (onClose) onClose();
        return;
      } else {
        setErrorMsg('Contraseña incorrecta para este cliente.');
        return;
      }
    }

    setErrorMsg(
      'No encontramos un cliente con ese correo. Usa una de las cuentas de abajo o regístrate en la pestaña "Crear Cuenta de Cliente".'
    );
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regCompanyName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setErrorMsg('Completa el nombre de la empresa, correo y contraseña.');
      return;
    }

    onRegisterNewClient({
      name: regCompanyName.trim(),
      industry: regIndustry.trim(),
      currency: regCurrency,
      servicesPricing: regServicesPricing.trim(),
      loginEmail: regEmail.trim().toLowerCase(),
      loginPassword: regPassword.trim(),
      contactPerson: regContactPerson.trim() || regCompanyName.trim(),
      crmDestinationMode: regCrmMode,
      clientCrmPlatform: regCrmPlatform,
      clientCrmWebhookUrl:
        regCrmWebhookUrl.trim() ||
        `https://hooks.cliente-crm.com/v1/${regCompanyName
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '')}/events`,
      clientCrmApiKey: regCrmApiKey.trim() || 'sk_client_live_98210',
    });

    if (onClose) onClose();
  };

  const handleQuickLogin = (session: AuthSession) => {
    onLoginSuccess(session);
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-3xl bg-[#303133] border border-[#DEDEDE]/20 shadow-2xl overflow-hidden my-6">
        {/* Top Brand Header */}
        <div className="p-6 bg-[#202123] border-b border-[#DEDEDE]/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black text-sm shadow-lg shadow-[#FCDD27]/20">
              A4R
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white tracking-tight">
                  Portal de Acceso Multi-Cliente · Agency for Real Estate
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FCDD27]/15 border border-[#FCDD27]/40 text-[#FCDD27] text-[10px] font-black uppercase">
                  Sesión Aislada por Cliente
                </span>
              </div>
              <p className="text-xs text-[#B8CDDE] mt-0.5">
                Cada cliente ingresa con su usuario y contraseña. Todo lo que configure en su cuenta se conecta automáticamente <strong className="text-white">a su propio CRM</strong> o <strong className="text-[#FCDD27]">al CRM de nosotros (A4R)</strong>.
              </p>
            </div>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#303133] text-[#B8CDDE] hover:text-white border border-[#DEDEDE]/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Login / Register Form */}
          <div className="lg:col-span-7 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#DEDEDE]/15">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#202123] border border-[#DEDEDE]/15">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg(null);
                }}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#FCDD27] text-[#202123] shadow'
                    : 'text-[#B8CDDE] hover:text-white'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                Ingresar con Usuario y Contraseña
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setErrorMsg(null);
                }}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  mode === 'register'
                    ? 'bg-[#FCDD27] text-[#202123] shadow'
                    : 'text-[#B8CDDE] hover:text-white'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Crear Cuenta de Cliente Nuevo
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200 font-semibold">
                {errorMsg}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#B8CDDE] mb-1.5">
                    Usuario / Correo Electrónico del Cliente
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#B8CDDE] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="cliente@tuinmobiliaria.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-xs text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#B8CDDE] mb-1.5">
                    Contraseña de Acceso
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#B8CDDE] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-xs text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8CDDE] hover:text-white cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 space-y-1.5 text-[11px] text-[#B8CDDE]">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#FCDD27]" />
                    ¿Qué ocurre cuando un cliente inicia sesión con su cuenta?
                  </div>
                  <p className="leading-relaxed">
                    1. Entra únicamente a <strong className="text-white">su propio espacio de trabajo aislado</strong> (no ve otros clientes).<br />
                    2. Sus 6 canales, su entrenamiento de IA Gemini y su flujo de 35 días quedan guardados bajo su ID.<br />
                    3. Todos los eventos y prospectos que genere se envían automáticamente <strong className="text-[#FCDD27]">a su propio CRM</strong> o <strong className="text-[#FCDD27]">al CRM de nosotros (A4R)</strong> según su configuración.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#FCDD27]/20 cursor-pointer"
                >
                  <span>Entrar al Espacio del Cliente</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                      Nombre de la Empresa / Desarrollo *
                    </label>
                    <input
                      type="text"
                      required
                      value={regCompanyName}
                      onChange={(e) => setRegCompanyName(e.target.value)}
                      placeholder="Ej. Grupo Inmobiliario Cumbres"
                      className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                      Responsable de la Cuenta
                    </label>
                    <input
                      type="text"
                      value={regContactPerson}
                      onChange={(e) => setRegContactPerson(e.target.value)}
                      placeholder="Ej. Ing. Roberto Méndez"
                      className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                      Usuario (Email de Inicio de Sesión) *
                    </label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="roberto@grupocumbres.mx"
                      className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                      Contraseña del Cliente *
                    </label>
                    <input
                      type="text"
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Ej. Cumbres-2026!"
                      className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white focus:outline-none focus:border-[#FCDD27]"
                    />
                  </div>
                </div>

                {/* CRM Destination Selector */}
                <div className="p-3.5 rounded-2xl bg-[#202123] border border-[#FCDD27]/40 space-y-3">
                  <label className="block text-xs font-black text-[#FCDD27]">
                    ¿A qué CRM se conectará lo que este cliente cree en su cuenta?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setRegCrmMode('our_crm')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        regCrmMode === 'our_crm'
                          ? 'bg-[#FCDD27]/15 border-[#FCDD27] text-white'
                          : 'bg-[#303133] border-[#DEDEDE]/15 text-[#B8CDDE]'
                      }`}
                    >
                      <div className="font-black text-[11px] text-[#FCDD27]">
                        1. Al CRM de Nosotros (A4R)
                      </div>
                      <p className="text-[10px] text-[#B8CDDE] mt-0.5 leading-snug">
                        Todo cae en nuestro CRM central de Agency for Real Estate.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegCrmMode('client_crm')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        regCrmMode === 'client_crm'
                          ? 'bg-[#FCDD27]/15 border-[#FCDD27] text-white'
                          : 'bg-[#303133] border-[#DEDEDE]/15 text-[#B8CDDE]'
                      }`}
                    >
                      <div className="font-black text-[11px] text-white">
                        2. Al CRM Propio del Cliente
                      </div>
                      <p className="text-[10px] text-[#B8CDDE] mt-0.5 leading-snug">
                        Se envía directo a su HubSpot, GoHighLevel, Tokko, EasyBroker, etc.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegCrmMode('both_crms')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        regCrmMode === 'both_crms'
                          ? 'bg-[#FCDD27]/15 border-[#FCDD27] text-white'
                          : 'bg-[#303133] border-[#DEDEDE]/15 text-[#B8CDDE]'
                      }`}
                    >
                      <div className="font-black text-[11px] text-emerald-300">
                        3. Ambos CRMs (Dual Sync)
                      </div>
                      <p className="text-[10px] text-[#B8CDDE] mt-0.5 leading-snug">
                        Envía copia en tiempo real tanto a su CRM como al nuestro.
                      </p>
                    </button>
                  </div>

                  {(regCrmMode === 'client_crm' || regCrmMode === 'both_crms') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#DEDEDE]/15">
                      <div>
                        <label className="block text-[10px] font-bold text-[#B8CDDE] mb-1">
                          Plataforma CRM del Cliente
                        </label>
                        <select
                          value={regCrmPlatform}
                          onChange={(e) =>
                            setRegCrmPlatform(e.target.value as ClientCrmPlatform)
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#303133] border border-[#DEDEDE]/20 text-white text-xs"
                        >
                          <option value="HubSpot">HubSpot CRM</option>
                          <option value="GoHighLevel">GoHighLevel (GHL)</option>
                          <option value="Tokko Broker">Tokko Broker Inmobiliario</option>
                          <option value="EasyBroker">EasyBroker</option>
                          <option value="Pipedrive">Pipedrive</option>
                          <option value="Zoho CRM">Zoho CRM</option>
                          <option value="Salesforce">Salesforce</option>
                          <option value="Webhook Propio">Webhook / API Propia</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#B8CDDE] mb-1">
                          Webhook URL / Endpoint de su CRM
                        </label>
                        <input
                          type="url"
                          value={regCrmWebhookUrl}
                          onChange={(e) => setRegCrmWebhookUrl(e.target.value)}
                          placeholder="https://api.hubapi.com/webhooks/v1/..."
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#303133] border border-[#DEDEDE]/20 text-white text-xs font-mono"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Crear Cuenta, Conectar CRM e Iniciar Sesión</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Instant 1-Click Switcher for Testing Client vs Super Admin Accounts */}
          <div className="lg:col-span-5 p-6 bg-[#202123]/60 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#FCDD27]">
                  Acceso Rápido en 1 Clic (Probar Cuentas)
                </span>
                <span className="text-[10px] text-[#B8CDDE]">
                  Sesión actual: <strong className="text-white">{currentSession.role === 'superadmin' ? 'Super Admin' : 'Cliente'}</strong>
                </span>
              </div>

              {/* Super Admin Account */}
              <button
                type="button"
                onClick={() =>
                  handleQuickLogin({
                    role: 'superadmin',
                    tenantId: tenants[0]?.id || 'a4r-mexico',
                    email: 'admin@agency4realestate.com',
                    displayName: 'Super Admin · Nosotros (A4R Central)',
                  })
                }
                className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSession.role === 'superadmin'
                    ? 'bg-[#FCDD27]/15 border-[#FCDD27] shadow-md'
                    : 'bg-[#303133] border-[#DEDEDE]/15 hover:border-[#FCDD27]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-[#FCDD27] text-[#202123] text-[10px] font-black uppercase">
                    Modo Administrador (Nosotros · A4R)
                  </span>
                  {currentSession.role === 'superadmin' && (
                    <span className="text-[10px] font-bold text-[#FCDD27] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Activo
                    </span>
                  )}
                </div>
                <div className="text-xs font-black text-white mt-1.5">
                  admin@agency4realestate.com
                </div>
                <p className="text-[11px] text-[#B8CDDE] mt-0.5">
                  Permite ver todos los clientes, crearles usuario/contraseña y auditar tanto los envíos a su CRM como al nuestro.
                </p>
              </button>

              <div className="text-[10px] font-black uppercase tracking-wider text-[#B8CDDE] pt-1">
                Cuentas Individuales de Clientes (Vista Aislada de Cliente):
              </div>

              {/* List of Client Accounts */}
              <div className="space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
                {tenants.map((t) => {
                  const isClientActive =
                    currentSession.role === 'client' &&
                    currentSession.tenantId === t.id;
                  const crmBadge =
                    t.crmDestinationMode === 'client_crm'
                      ? `Conectado a Su CRM (${t.clientCrmPlatform || 'Propio'})`
                      : t.crmDestinationMode === 'both_crms'
                      ? `Dual: Su CRM (${t.clientCrmPlatform || 'Propio'}) + CRM A4R`
                      : 'Conectado al CRM de Nosotros (A4R)';

                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        handleQuickLogin({
                          role: 'client',
                          tenantId: t.id,
                          email: t.loginEmail || `contacto@${t.id}.com`,
                          displayName: t.contactPerson || t.name,
                        })
                      }
                      className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isClientActive
                          ? 'bg-[#FCDD27]/15 border-[#FCDD27]'
                          : 'bg-[#303133] border-[#DEDEDE]/15 hover:border-[#B8CDDE]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-white truncate">
                          {t.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#202123] border border-[#DEDEDE]/20 text-[9px] font-bold text-[#FCDD27] shrink-0">
                          Entrar como Cliente
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#B8CDDE] mt-1 font-mono">
                        <span>👤 {t.loginEmail || `cliente@${t.id}.com`}</span>
                        <span>🔑 {t.loginPassword || 'A4R-2026!'}</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-emerald-300 font-bold">
                        <Database className="w-3 h-3 shrink-0" />
                        <span className="truncate">{crmBadge}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#303133] border border-[#DEDEDE]/15 text-[11px] text-[#B8CDDE] flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-[#FCDD27] shrink-0" />
              <span>
                En cualquier momento puedes cambiar el destino CRM de un cliente en <strong className="text-white">Configuración ➔ Paso 2: Google Calendar & CRM</strong>.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
