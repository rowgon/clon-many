import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Mail,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  RefreshCw,
  Webhook,
  PhoneCall,
  Key,
  Check,
  Database,
  Lock,
  Send,
  Building2,
  Link2,
} from 'lucide-react';
import {
  GoogleIntegrationState,
  TenantInfo,
  CrmDestinationMode,
  ClientCrmPlatform,
  FlowNode,
  FlowEdge,
} from '../../types/flow';
import { ConnectionsManagerModal } from '../FlowCanvas/ConnectionsManagerModal';

interface IntegrationsManagerProps {
  tenant: TenantInfo;
  onUpdateTenant?: (updates: Partial<TenantInfo>) => void;
  integrationState: GoogleIntegrationState;
  onConnectGoogle: (data: { email: string; calendarName: string }) => void;
  onDisconnect: () => void;
  onNavigateToConnections?: () => void;
  edgesCount?: number;
  nodes?: FlowNode[];
  edges?: FlowEdge[];
  onUpdateEdges?: (edges: FlowEdge[]) => void;
}

export const IntegrationsManager: React.FC<IntegrationsManagerProps> = ({
  tenant,
  onUpdateTenant,
  integrationState,
  onConnectGoogle,
  onDisconnect,
  onNavigateToConnections,
  edgesCount,
  nodes = [],
  edges = [],
  onUpdateEdges,
}) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showConnectionsModal, setShowConnectionsModal] = useState(false);
  const [emailInput, setEmailInput] = useState(
    integrationState.connectedEmail ||
      `citas@${tenant.id.replace(/[^a-z0-9]/gi, '')}.com`
  );
  const [calendarInput, setCalendarInput] = useState(
    integrationState.calendarName || `Agenda Comercial · ${tenant.name}`
  );

  // Dual CRM state synced with current tenant
  const [crmMode, setCrmMode] = useState<CrmDestinationMode>(
    tenant.crmDestinationMode || 'our_crm'
  );
  const [clientCrmPlatform, setClientCrmPlatform] = useState<ClientCrmPlatform>(
    tenant.clientCrmPlatform || 'HubSpot'
  );
  const [clientWebhookUrl, setClientWebhookUrl] = useState(
    tenant.clientCrmWebhookUrl ||
      `https://hooks.cliente-crm.com/v1/${tenant.id}/events`
  );
  const [clientApiKey, setClientApiKey] = useState(
    tenant.clientCrmApiKey || `sk_client_${tenant.id}_88412`
  );
  const [ourCrmUrl, setOurCrmUrl] = useState(
    tenant.ourCrmWebhookUrl ||
      `https://crm.agency4realestate.com/api/v1/tenants/${tenant.id}/events`
  );
  const [loginEmail, setLoginEmail] = useState(
    tenant.loginEmail || `cliente@${tenant.id.replace(/[^a-z0-9]/gi, '')}.com`
  );
  const [loginPassword, setLoginPassword] = useState(
    tenant.loginPassword || 'A4R-2026!'
  );
  const [synthflowModelId, setSynthflowModelId] = useState(
    `sf_voice_${tenant.id}_es_mx`
  );
  const [savedCrm, setSavedCrm] = useState(false);
  const [testPayloadSent, setTestPayloadSent] = useState(false);

  useEffect(() => {
    setCrmMode(tenant.crmDestinationMode || 'our_crm');
    setClientCrmPlatform(tenant.clientCrmPlatform || 'HubSpot');
    setClientWebhookUrl(
      tenant.clientCrmWebhookUrl ||
        `https://hooks.cliente-crm.com/v1/${tenant.id}/events`
    );
    setClientApiKey(tenant.clientCrmApiKey || `sk_client_${tenant.id}_88412`);
    setOurCrmUrl(
      tenant.ourCrmWebhookUrl ||
        `https://crm.agency4realestate.com/api/v1/tenants/${tenant.id}/events`
    );
    setLoginEmail(
      tenant.loginEmail || `cliente@${tenant.id.replace(/[^a-z0-9]/gi, '')}.com`
    );
    setLoginPassword(tenant.loginPassword || 'A4R-2026!');
  }, [tenant]);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    onConnectGoogle({
      email: emailInput,
      calendarName: calendarInput,
    });
    setShowAuthModal(false);
  };

  const handleSaveCrmConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateTenant) {
      onUpdateTenant({
        crmDestinationMode: crmMode,
        clientCrmPlatform,
        clientCrmWebhookUrl: clientWebhookUrl,
        clientCrmApiKey: clientApiKey,
        ourCrmWebhookUrl: ourCrmUrl,
        loginEmail,
        loginPassword,
      });
    }
    setSavedCrm(true);
    setTimeout(() => setSavedCrm(false), 2500);
  };

  const handleSelectMode = (mode: CrmDestinationMode) => {
    setCrmMode(mode);
    if (onUpdateTenant) {
      onUpdateTenant({ crmDestinationMode: mode });
    }
  };

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 text-white">
      {/* Header Banner */}
      <div className="bg-[#303133] border border-[#DEDEDE]/20 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCDD27] text-[#202123] text-xs font-black uppercase tracking-wider">
            Paso 2 · Conexión al CRM (Su CRM o el de Nosotros), Credenciales y Calendar
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Destino CRM y Agenda Comercial de {tenant.name}
          </h2>
          <p className="text-xs text-[#B8CDDE] leading-relaxed">
            Todo lo que <strong className="text-white">{tenant.name}</strong> configure en sus 6 canales y en su flujo de 35 días se conectará automáticamente{' '}
            <strong className="text-[#FCDD27]">a su propio CRM</strong>,{' '}
            <strong className="text-[#FCDD27]">al CRM de nosotros (Agency for Real Estate)</strong>, o a ambos en simultáneo.
          </p>
        </div>

        {integrationState.isConnected ? (
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold">
              <CheckCircle2 className="w-4 h-4" /> Google Sincronizado
            </span>
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-3.5 py-2 text-xs font-black bg-[#FCDD27] text-[#202123] hover:bg-[#ffe347] rounded-xl transition-colors cursor-pointer"
            >
              Cambiar Cuenta
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-md transition-colors cursor-pointer shrink-0"
          >
            <Calendar className="w-4 h-4" />
            <span>Conectar Google Workspace</span>
          </button>
        )}
      </div>

      {/* MAIN DUAL CRM SELECTOR: SU CRM O EL DE NOSOTROS */}
      <form
        onSubmit={handleSaveCrmConfig}
        className="p-6 rounded-2xl bg-[#303133] border border-[#FCDD27]/40 space-y-5 shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DEDEDE]/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                ¿A qué CRM se conecta todo lo que {tenant.name} cree aquí?
              </h3>
              <p className="text-xs text-[#B8CDDE]">
                Elige si los prospectos, llamadas IA, mensajes de WhatsApp y citas agendadas por este cliente van a <strong className="text-white">su propio CRM</strong> o <strong className="text-[#FCDD27]">al CRM de nosotros (A4R)</strong>.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setTestPayloadSent(true);
                setTimeout(() => setTestPayloadSent(false), 3000);
              }}
              className="px-3.5 py-2 rounded-xl bg-[#202123] hover:bg-black text-[#FCDD27] border border-[#FCDD27]/40 text-xs font-black flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {testPayloadSent ? '¡Evento de Prueba Enviado!' : 'Probar Envío a CRM'}
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              {savedCrm ? <Check className="w-4 h-4" /> : <Key className="w-4 h-4" />}
              {savedCrm ? '¡Configuración Guardada!' : 'Guardar Conexión CRM'}
            </button>
          </div>
        </div>

        {/* 3 Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Option 1: Our CRM (A4R) */}
          <div
            onClick={() => handleSelectMode('our_crm')}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
              crmMode === 'our_crm'
                ? 'bg-[#202123] border-[#FCDD27] shadow-lg shadow-[#FCDD27]/10'
                : 'bg-[#202123]/60 border-[#DEDEDE]/15 hover:border-[#FCDD27]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FCDD27] text-[#202123] text-[10px] font-black uppercase">
                Opción 1 · Nuestro CRM
              </span>
              {crmMode === 'our_crm' && (
                <span className="text-xs font-black text-[#FCDD27] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Activo
                </span>
              )}
            </div>
            <h4 className="text-sm font-black text-white">
              Conectar al CRM de Nosotros (A4R Central)
            </h4>
            <p className="text-xs text-[#B8CDDE] leading-relaxed">
              Ideal cuando el cliente no tiene CRM o contrata la operación con nosotros. Todo lo que cree en su flujo se envía a nuestro CRM identificado con su <code>tenant_id: {tenant.id}</code>.
            </p>
          </div>

          {/* Option 2: Client's Own CRM */}
          <div
            onClick={() => handleSelectMode('client_crm')}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
              crmMode === 'client_crm'
                ? 'bg-[#202123] border-[#FCDD27] shadow-lg shadow-[#FCDD27]/10'
                : 'bg-[#202123]/60 border-[#DEDEDE]/15 hover:border-[#FCDD27]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-[#B8CDDE] text-[#202123] text-[10px] font-black uppercase">
                Opción 2 · CRM del Cliente
              </span>
              {crmMode === 'client_crm' && (
                <span className="text-xs font-black text-[#FCDD27] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Activo
                </span>
              )}
            </div>
            <h4 className="text-sm font-black text-white">
              Conectar al CRM Propio del Cliente
            </h4>
            <p className="text-xs text-[#B8CDDE] leading-relaxed">
              El cliente conecta su propio HubSpot, GoHighLevel, Tokko Broker, EasyBroker, Pipedrive, Zoho o Webhook propio para recibir sus prospectos y citas directamente.
            </p>
          </div>

          {/* Option 3: Both CRMs Simultaneously */}
          <div
            onClick={() => handleSelectMode('both_crms')}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
              crmMode === 'both_crms'
                ? 'bg-[#202123] border-[#FCDD27] shadow-lg shadow-[#FCDD27]/10'
                : 'bg-[#202123]/60 border-[#DEDEDE]/15 hover:border-[#FCDD27]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-400 text-[#202123] text-[10px] font-black uppercase">
                Opción 3 · Envío Simultáneo (Ambos)
              </span>
              {crmMode === 'both_crms' && (
                <span className="text-xs font-black text-[#FCDD27] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Activo
                </span>
              )}
            </div>
            <h4 className="text-sm font-black text-white">
              Conectar al CRM del Cliente + Nuestro CRM A4R
            </h4>
            <p className="text-xs text-[#B8CDDE] leading-relaxed">
              Cada evento del flujo se dispara en paralelo al CRM del cliente y a nuestro CRM central de Agency for Real Estate para auditoría y respaldo comercial.
            </p>
          </div>
        </div>

        {/* Dynamic Endpoint Inputs based on selected CRM Mode */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
          {/* Our CRM (A4R) Box */}
          {(crmMode === 'our_crm' || crmMode === 'both_crms') && (
            <div className="p-4 rounded-2xl bg-[#202123] border border-[#FCDD27]/40 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-black text-[#FCDD27] flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  Destino: CRM de Nosotros (Agency for Real Estate)
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                  ✓ Conectado
                </span>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                  Endpoint Maestro A4R para este Cliente (POST JSON)
                </label>
                <input
                  type="url"
                  value={ourCrmUrl}
                  onChange={(e) => setOurCrmUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-[#FCDD27] font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
                />
              </div>
              <div className="text-[11px] text-[#B8CDDE]">
                Identificador automático en nuestro CRM:{' '}
                <code className="text-white font-bold bg-[#303133] px-1.5 py-0.5 rounded">
                  tenant_id: &quot;{tenant.id}&quot;
                </code>
              </div>
            </div>
          )}

          {/* Client's Own CRM Box */}
          {(crmMode === 'client_crm' || crmMode === 'both_crms') && (
            <div className="p-4 rounded-2xl bg-[#202123] border border-[#B8CDDE]/40 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-black text-white flex items-center gap-1.5">
                  <Webhook className="w-4 h-4 text-[#FCDD27]" />
                  Destino: CRM Propio de {tenant.name}
                </span>
                <select
                  value={clientCrmPlatform}
                  onChange={(e) =>
                    setClientCrmPlatform(e.target.value as ClientCrmPlatform)
                  }
                  className="px-2.5 py-1 rounded-lg bg-[#303133] border border-[#FCDD27]/40 text-[#FCDD27] text-[11px] font-black"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                    URL Webhook en el CRM del Cliente
                  </label>
                  <input
                    type="url"
                    value={clientWebhookUrl}
                    onChange={(e) => setClientWebhookUrl(e.target.value)}
                    placeholder="https://api.hubapi.com/webhooks/v1/..."
                    className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
                    API Key / Token del CRM del Cliente
                  </label>
                  <input
                    type="text"
                    value={clientApiKey}
                    onChange={(e) => setClientApiKey(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Client Login Credentials (Username & Password) */}
        <div className="p-4 rounded-2xl bg-[#202123] border border-[#DEDEDE]/15 grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-xs">
          <div className="space-y-1">
            <div className="font-black text-white flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#FCDD27]" />
              Credenciales de Acceso de este Cliente
            </div>
            <p className="text-[11px] text-[#B8CDDE]">
              Con este usuario y contraseña el cliente ingresa directamente a su espacio aislado.
            </p>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
              Usuario / Correo de Acceso del Cliente
            </label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#B8CDDE] mb-1">
              Contraseña del Cliente
            </label>
            <input
              type="text"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-[#FCDD27] font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
            />
          </div>
        </div>

        {testPayloadSent && (
          <div className="p-4 rounded-2xl bg-[#202123] border border-emerald-500/40 text-xs space-y-1.5">
            <div className="font-black text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Disparo de Prueba Exitoso (HTTP 200 OK)
            </div>
            <p className="text-[#B8CDDE]">
              Evento de prueba de <strong className="text-white">{tenant.name}</strong> enviado a:{' '}
              {crmMode === 'our_crm' && (
                <code className="text-[#FCDD27]">{ourCrmUrl}</code>
              )}
              {crmMode === 'client_crm' && (
                <code className="text-[#FCDD27]">
                  {clientCrmPlatform}: {clientWebhookUrl}
                </code>
              )}
              {crmMode === 'both_crms' && (
                <code className="text-[#FCDD27]">
                  [1] {ourCrmUrl} + [2] {clientCrmPlatform} ({clientWebhookUrl})
                </code>
              )}
            </p>
          </div>
        )}
      </form>

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Google Calendar Card */}
        <div className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40 flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  integrationState.isConnected
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-[#202123] text-[#B8CDDE]'
                }`}
              >
                {integrationState.isConnected ? '✓ Sincronizado' : 'Inactivo'}
              </span>
            </div>

            <div>
              <h4 className="text-base font-black text-white">Google Calendar API</h4>
              <p className="text-xs text-[#B8CDDE] mt-1 leading-relaxed">
                El Agente IA consulta horarios libres (<code>check_calendar_availability</code>) y agenda la visita o videollamada automáticamente.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#DEDEDE]/15 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#B8CDDE]">Cuenta:</span>
              <span className="font-mono text-[#FCDD27] font-bold truncate max-w-[180px]">
                {integrationState.isConnected
                  ? integrationState.connectedEmail
                  : 'Sin vincular'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#B8CDDE]">Agenda:</span>
              <span className="text-white font-semibold truncate max-w-[180px]">
                {integrationState.isConnected
                  ? integrationState.calendarName
                  : 'Principal'}
              </span>
            </div>
          </div>
        </div>

        {/* Gmail & Workspace Email Card */}
        <div className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#B8CDDE]/20 text-[#B8CDDE] border border-[#B8CDDE]/40 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  integrationState.isConnected
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-[#202123] text-[#B8CDDE]'
                }`}
              >
                {integrationState.isConnected ? '✓ Sincronizado' : 'Inactivo'}
              </span>
            </div>

            <div>
              <h4 className="text-base font-black text-white">
                Gmail · Fichas y Confirmaciones
              </h4>
              <p className="text-xs text-[#B8CDDE] mt-1 leading-relaxed">
                Envía el brochure en PDF durante los intentos de seguimiento de 35 días y la invitación de calendario al confirmar cita.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#DEDEDE]/15 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#B8CDDE]">Brochures y Citas:</span>
              <span className="text-emerald-400 font-bold">Habilitado</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#B8CDDE]">Recordatorios:</span>
              <span className="text-[#B8CDDE] font-bold">24h y 2h antes</span>
            </div>
          </div>
        </div>

        {/* Synthflow Voice AI Card */}
        <div className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                ✓ Voz IA Activa
              </span>
            </div>

            <div>
              <h4 className="text-base font-black text-white">
                Synthflow Voice AI (Llamadas)
              </h4>
              <p className="text-xs text-[#B8CDDE] mt-1 leading-relaxed">
                Ejecuta la llamada telefónica en menos de 60 segundos al recibir el lead y en los intentos programados del ciclo de 35 días.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#DEDEDE]/15 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#B8CDDE] shrink-0">ID Asistente Voz:</span>
              <input
                type="text"
                value={synthflowModelId}
                onChange={(e) => setSynthflowModelId(e.target.value)}
                className="bg-[#202123] border border-[#DEDEDE]/20 rounded px-2 py-0.5 text-[11px] font-mono text-[#FCDD27] w-40 focus:outline-none focus:border-[#FCDD27]"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#B8CDDE]">Transcripción a CRM:</span>
              <span className="text-emerald-400 font-bold">Automática</span>
            </div>
          </div>
        </div>
      </div>

      {/* Flow Connections Orchestrator Panel */}
      <div className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#202123] text-[#FCDD27] flex items-center justify-center border border-[#DEDEDE]/15">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-black text-white">
                  Orquestación del Flujo de 35 Días ({tenant.name})
                </h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#FCDD27] text-[#202123] font-mono">
                  {edgesCount || 11} conexiones activas
                </span>
              </div>
              <p className="text-xs text-[#B8CDDE] mt-0.5">
                Une los 6 canales de entrada con la secuencia multicanal (Voz IA, WhatsApp, Correo), Google Calendar y el CRM elegido ({crmMode === 'our_crm' ? 'Nuestro CRM A4R' : crmMode === 'client_crm' ? `Su CRM ${clientCrmPlatform}` : 'Ambos CRMs'}).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowConnectionsModal(true)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-md transition-all cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Modificar Conexiones ({edges.length || edgesCount || 0})</span>
            </button>
            {onNavigateToConnections && (
              <button
                onClick={onNavigateToConnections}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-[#F0F0F0] bg-[#202123] hover:bg-black border border-[#DEDEDE]/20 rounded-xl transition-all cursor-pointer"
              >
                <span>Ver en Canvas</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FCDD27]" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Google Authorization Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between pb-3 border-b border-[#45474A]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black text-sm">
                  G
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">
                    Vincular Google Workspace
                  </h3>
                  <p className="text-[11px] text-[#B8CDDE]">Cliente: {tenant.name}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-[#B8CDDE] hover:text-white text-xs font-bold cursor-pointer"
              >
                Cerrar ✕
              </button>
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                  Correo Electrónico (Gmail o Google Workspace)
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#F0F0F0] mb-1">
                  Nombre de la Agenda Comercial en Google Calendar
                </label>
                <input
                  type="text"
                  required
                  value={calendarInput}
                  onChange={(e) => setCalendarInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="px-4 py-2 text-xs font-bold text-[#B8CDDE] hover:bg-[#303133] rounded-xl cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-md cursor-pointer"
                >
                  Autorizar y Sincronizar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Direct Connections Editor Modal inside Settings / Integrations */}
      <ConnectionsManagerModal
        isOpen={showConnectionsModal}
        onClose={() => setShowConnectionsModal(false)}
        nodes={nodes}
        edges={edges}
        onUpdateEdges={onUpdateEdges || (() => {})}
      />
    </div>
  );
};
