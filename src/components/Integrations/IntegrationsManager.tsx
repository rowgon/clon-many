import React, { useState } from 'react';
import {
  Calendar,
  Mail,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ExternalLink,
  RefreshCw,
  Clock,
  Sparkles,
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
    integrationState.connectedEmail || 'roman.gonzalez@mktndigital.agency'
  );
  const [calendarInput, setCalendarInput] = useState(
    integrationState.calendarName || 'Agenda Comercial Principal'
  );

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    onConnectGoogle({
      email: emailInput,
      calendarName: calendarInput,
    });
    setShowAuthModal(false);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6">
      {/* Title & Description from Manual Paso 2 */}
      <div className="pb-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-400 uppercase tracking-wider">
              Paso 2 del Manual
            </span>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Conecta tu Calendario y Correo (Google Workspace)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Tu asistente necesita ver cuándo estás libre para no agendar citas a la misma hora, consultar huecos disponibles en tiempo real y enviar correos de confirmación inmediatos a tus clientes.
          </p>
        </div>

        {integrationState.isConnected ? (
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Google Sincronizado
            </span>
            <button
              onClick={onDisconnect}
              className="px-3 py-1.5 text-xs text-slate-400 hover:text-rose-400 hover:bg-slate-900 border border-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Desconectar
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Iniciar sesión con Google</span>
          </button>
        )}
      </div>

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Google Calendar Card */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                integrationState.isConnected
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {integrationState.isConnected ? 'Sincronizado' : 'Inactivo'}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Google Calendar API</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Permite a Gemini ejecutar la función <code>check_calendar_availability</code> para leer tus horarios libres y <code>book_appointment</code> para bloquear el evento automáticamente.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Cuenta Conectada:</span>
              <span className="font-mono text-slate-200 text-xs font-medium">
                {integrationState.isConnected ? integrationState.connectedEmail : 'Sin cuenta'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Calendario Activo:</span>
              <span className="text-slate-300 text-xs">
                {integrationState.isConnected ? integrationState.calendarName : 'primary'}
              </span>
            </div>
          </div>
        </div>

        {/* Gmail & Workspace Email Card */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                integrationState.isConnected
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {integrationState.isConnected ? 'Sincronizado' : 'Inactivo'}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Gmail / Workspace Email Confirmations</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Envía el correo de confirmación de agendamiento con el enlace de Google Meet o mapa de ubicación de manera instantánea tras la confirmación de la cita.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Envío de Confirmaciones:</span>
              <span className="text-emerald-400 font-semibold text-xs">Habilitado</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Recordatorios Automáticos:</span>
              <span className="text-indigo-400 text-xs font-medium">24h y 2h antes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Flow Connections Orchestrator Panel */}
      <div className="p-5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
              <RefreshCw className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white">
                  Orquestación y Modificación de Conexiones
                </h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 font-mono">
                  {edgesCount || 8} cables activos
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Los cables conectan el origen de datos (Google Sheets) con los canales de IA (Synthflow, WhatsApp, Gmail) y el cierre de agenda.
              </p>
            </div>
          </div>

          {onNavigateToConnections && (
            <button
              onClick={onNavigateToConnections}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md transition-all cursor-pointer shrink-0"
            >
              <span>Modificar Conexiones</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Multi-channel Connections Schema Visualizer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-medium">1. Origen de Datos</span>
              <span className="text-emerald-400 font-bold">Activo</span>
            </div>
            <p className="text-xs font-semibold text-white truncate">Google Sheets: A4R México</p>
            <p className="text-[10px] text-slate-500">Mapeo Col A, C, D, E, F hacia variables de flujo</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-amber-900/40 space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-amber-400 font-medium">2. Enrutador Paralelo</span>
              <span className="text-amber-300 font-mono font-bold">3 Ramas</span>
            </div>
            <p className="text-xs font-semibold text-white">Llamada + WhatsApp + Email</p>
            <p className="text-[10px] text-slate-500">Synthflow AI, Gemini Flash y Gmail simultáneos</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-medium">3. Cierre CRM</span>
              <span className="text-sky-400 font-bold">Sincronizado</span>
            </div>
            <p className="text-xs font-semibold text-white truncate">Google Calendar + Sheets Update</p>
            <p className="text-[10px] text-slate-500">Bloqueo de horario y actualización de estado</p>
          </div>
        </div>
      </div>

      {/* Security & Permissions Info */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
        <h4 className="text-xs font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Permisos Seguros de Google Workspace
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Nuestra integración solicita únicamente los alcances estrictos de Calendar (<code>calendar.events</code>) y envío de notificaciones (<code>gmail.send</code>). La información permanece encriptada en tránsito y en reposo sobre la infraestructura de Google Cloud.
        </p>
      </div>

      {/* Google Authorization Dialog Simulator */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-white text-slate-900 flex items-center justify-center font-bold text-sm">
                  G
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Vincular Google Workspace</h3>
                  <p className="text-[11px] text-slate-400">Paso 2: Permisos de Calendario y Correo</p>
                </div>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Correo Electrónico (Gmail o Workspace)
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nombre de la Agenda o Calendario
                </label>
                <input
                  type="text"
                  required
                  value={calendarInput}
                  onChange={(e) => setCalendarInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2 text-[11px] text-slate-300">
                <span className="font-semibold text-white block">Permisos que otorgarás al asistente:</span>
                <div className="space-y-1 text-slate-400">
                  <div>✓ Ver tus bloques de horarios libres y ocupados</div>
                  <div>✓ Crear eventos de citas con el nombre y datos del prospecto</div>
                  <div>✓ Enviar correo de confirmación automático al prospecto</div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Permitir y Continuar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
