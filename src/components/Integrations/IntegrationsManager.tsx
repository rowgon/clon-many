import React, { useState } from 'react';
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
  Check
} from 'lucide-react';
import { GoogleIntegrationState, TenantInfo } from '../../types/flow';

interface IntegrationsManagerProps {
  tenant: TenantInfo;
  integrationState: GoogleIntegrationState;
  onConnectGoogle: (data: { email: string; calendarName: string }) => void;
  onDisconnect: () => void;
  onNavigateToConnections?: () => void;
  edgesCount?: number;
}

export const IntegrationsManager: React.FC<IntegrationsManagerProps> = ({
  tenant,
  integrationState,
  onConnectGoogle,
  onDisconnect,
  onNavigateToConnections,
  edgesCount,
}) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [emailInput, setEmailInput] = useState(
    integrationState.connectedEmail || `citas@${tenant.id.replace(/[^a-z0-9]/gi, '')}.com`
  );
  const [calendarInput, setCalendarInput] = useState(
    integrationState.calendarName || `Agenda Comercial · ${tenant.name}`
  );
  const [crmWebhookUrl, setCrmWebhookUrl] = useState(
    `https://crm.agency4realestate.com/api/v1/tenants/${tenant.id}/events`
  );
  const [crmSecretToken, setCrmSecretToken] = useState(`a4r_live_sk_${tenant.id}_99281`);
  const [synthflowModelId, setSynthflowModelId] = useState(`sf_voice_${tenant.id}_es_mx`);
  const [savedCrm, setSavedCrm] = useState(false);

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
    setSavedCrm(true);
    setTimeout(() => setSavedCrm(false), 2000);
  };

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 text-white">
      {/* Header Banner */}
      <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCDD27] text-[#202123] text-xs font-black uppercase tracking-wider">
            Paso 2 · Google Calendar, Voz IA y Webhook de tu CRM
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Calendario, Correo y Conexión al CRM de {tenant.name}
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Conecta Google Calendar para agendar visitas reales sin choques de horario y configura el{' '}
            <strong className="text-[#FCDD27]">Webhook Saliente</strong> hacia el CRM de este cliente.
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
            <button
              onClick={onDisconnect}
              className="px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/20 border border-rose-500/30 rounded-xl transition-colors cursor-pointer font-bold"
            >
              Desconectar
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

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Google Calendar Card */}
        <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40 flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  integrationState.isConnected
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-[#303133] text-slate-300'
                }`}
              >
                {integrationState.isConnected ? '✓ Sincronizado' : 'Inactivo'}
              </span>
            </div>

            <div>
              <h4 className="text-base font-black text-white">Google Calendar API</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                El Agente IA consulta horarios libres (<code>check_calendar_availability</code>) y agenda la visita o videollamada automáticamente.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#45474A] space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Cuenta:</span>
              <span className="font-mono text-[#FCDD27] font-bold truncate max-w-[180px]">
                {integrationState.isConnected ? integrationState.connectedEmail : 'Sin vincular'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Agenda:</span>
              <span className="text-white font-semibold truncate max-w-[180px]">
                {integrationState.isConnected ? integrationState.calendarName : 'Principal'}
              </span>
            </div>
          </div>
        </div>

        {/* Gmail & Workspace Email Card */}
        <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#B8CDDE]/20 text-[#B8CDDE] border border-[#B8CDDE]/40 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  integrationState.isConnected
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-[#303133] text-slate-300'
                }`}
              >
                {integrationState.isConnected ? '✓ Sincronizado' : 'Inactivo'}
              </span>
            </div>

            <div>
              <h4 className="text-base font-black text-white">Gmail · Fichas y Confirmaciones</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Envía el brochure en PDF durante los intentos de seguimiento de 35 días y la invitación de calendario al confirmar cita.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#45474A] space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Brochures y Citas:</span>
              <span className="text-emerald-400 font-bold">Habilitado</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Recordatorios:</span>
              <span className="text-[#B8CDDE] font-bold">24h y 2h antes</span>
            </div>
          </div>
        </div>

        {/* Synthflow Voice AI Card */}
        <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-4 flex flex-col justify-between">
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
              <h4 className="text-base font-black text-white">Synthflow Voice AI (Llamadas)</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Ejecuta la llamada telefónica en menos de 60 segundos al recibir el lead y en los intentos programados del ciclo de 35 días.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#45474A] space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400 shrink-0">ID Asistente Voz:</span>
              <input
                type="text"
                value={synthflowModelId}
                onChange={(e) => setSynthflowModelId(e.target.value)}
                className="bg-[#303133] border border-[#45474A] rounded px-2 py-0.5 text-[11px] font-mono text-[#FCDD27] w-40 focus:outline-none focus:border-[#FCDD27]"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Transcripción a CRM:</span>
              <span className="text-emerald-400 font-bold">Automática</span>
            </div>
          </div>
        </div>
      </div>

      {/* Outbound CRM Webhook Configuration per Client */}
      <form
        onSubmit={handleSaveCrmConfig}
        className="p-6 rounded-2xl bg-[#202123] border border-[#45474A] space-y-4 shadow-xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#45474A] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black">
              <Webhook className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                Webhook Saliente hacia el CRM del Cliente ({tenant.name})
              </h3>
              <p className="text-xs text-[#B8CDDE]">
                Cada evento (nuevo lead, llamada IA, mensaje WhatsApp, cita agendada o cambio de etapa) se envía por HTTP POST JSON a esta URL.
              </p>
            </div>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            {savedCrm ? <Check className="w-4 h-4" /> : <Key className="w-4 h-4" />}
            {savedCrm ? '¡Guardado!' : 'Guardar Webhook CRM'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-200 mb-1.5">
              URL del Endpoint en el CRM del Cliente (POST)
            </label>
            <input
              type="url"
              value={crmWebhookUrl}
              onChange={(e) => setCrmWebhookUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#303133] border border-[#45474A] text-[#FCDD27] font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-200 mb-1.5">
              Token de Seguridad (Authorization Bearer / Header)
            </label>
            <input
              type="text"
              value={crmSecretToken}
              onChange={(e) => setCrmSecretToken(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#303133] border border-[#45474A] text-white font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
            />
          </div>
        </div>
      </form>

      {/* Flow Connections Orchestrator Panel */}
      <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#303133] text-[#FCDD27] flex items-center justify-center border border-[#45474A]">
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
              <p className="text-xs text-slate-300 mt-0.5">
                Une los 6 canales de entrada con la secuencia multicanal (Voz IA, WhatsApp, Correo), Google Calendar y el Webhook del CRM.
              </p>
            </div>
          </div>

          {onNavigateToConnections && (
            <button
              onClick={onNavigateToConnections}
              className="flex items-center gap-2 px-4 py-2 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-md transition-all cursor-pointer shrink-0"
            >
              <span>Ver Tabla de Conexiones</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#B8CDDE] font-bold">1. Captación Omnicanal</span>
              <span className="text-emerald-400 font-bold">6 Canales</span>
            </div>
            <p className="text-xs font-black text-white truncate">
              Meta, LinkedIn, Web/AEO, Portales y Ads
            </p>
            <p className="text-[11px] text-slate-300">
              Conserva atribución UTM y GCLID de cada campaña
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#FCDD27]/40 space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#FCDD27] font-bold">2. Seguimiento 35 Días</span>
              <span className="text-[#FCDD27] font-mono font-bold">10 Intentos</span>
            </div>
            <p className="text-xs font-black text-white">Llamada IA + WhatsApp + Correo</p>
            <p className="text-[11px] text-slate-300">
              Cadencia adaptable (1d, 2d, 3d, 5d) con plantillas HSM
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#B8CDDE] font-bold">3. Cita y Reporte a CRM</span>
              <span className="text-emerald-400 font-bold">En Tiempo Real</span>
            </div>
            <p className="text-xs font-black text-white truncate">
              Google Calendar + Webhook POST JSON
            </p>
            <p className="text-[11px] text-slate-300">
              Sincroniza etapa, resumen IA y cita confirmada
            </p>
          </div>
        </div>
      </div>

      {/* Security Info */}
      <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-[#FCDD27] shrink-0" />
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong className="text-white">Aislamiento Multi-Cliente:</strong> Las credenciales de Google Workspace, WhatsApp Cloud API y el Webhook del CRM de{' '}
          <strong className="text-[#FCDD27]">{tenant.name}</strong> están aisladas de las demás cuentas de la plataforma.
        </p>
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
                  <h3 className="text-sm font-black text-white">Vincular Google Workspace</h3>
                  <p className="text-[11px] text-[#B8CDDE]">Cliente: {tenant.name}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
              >
                Cerrar ✕
              </button>
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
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
                <label className="block text-xs font-bold text-slate-200 mb-1">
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
                  className="px-4 py-2 text-xs font-bold text-slate-300 hover:bg-[#303133] rounded-xl cursor-pointer"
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
    </div>
  );
};
