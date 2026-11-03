import React, { useState } from 'react';
import {
  MessageSquare,
  Facebook,
  Instagram,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ShieldCheck,
  Zap,
  ArrowRight,
  RefreshCw,
  Phone,
} from 'lucide-react';
import { MetaChannelsState, TenantInfo } from '../../types/flow';

interface ChannelsManagerProps {
  tenant: TenantInfo;
  channelState: MetaChannelsState;
  onConnectFacebook: (data: {
    facebookPageName: string;
    instagramAccount: string;
    whatsappBusinessNumber: string;
  }) => void;
  onDisconnect: () => void;
}

export const ChannelsManager: React.FC<ChannelsManagerProps> = ({
  tenant,
  channelState,
  onConnectFacebook,
  onDisconnect,
}) => {
  const [showMetaModal, setShowMetaModal] = useState(false);
  const [pageName, setPageName] = useState(channelState.facebookPageName || `${tenant.name} Oficial`);
  const [igAccount, setIgAccount] = useState(channelState.instagramAccount || `@${tenant.id.replace('-', '_')}`);
  const [waNumber, setWaNumber] = useState(channelState.whatsappBusinessNumber || '+1 (555) 345-6789');

  const handleAuthorizeMeta = (e: React.FormEvent) => {
    e.preventDefault();
    onConnectFacebook({
      facebookPageName: pageName,
      instagramAccount: igAccount,
      whatsappBusinessNumber: waNumber,
    });
    setShowMetaModal(false);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6">
      {/* Step 1 Title & Description from Manual */}
      <div className="pb-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-400 uppercase tracking-wider">
              Paso 1 del Manual
            </span>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Conecta tu WhatsApp y Redes Sociales (Meta)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Para que tu asistente pueda leer y responder mensajes, debemos otorgarle permiso para acceder a tus cuentas oficiales de Meta (Facebook, Instagram y WhatsApp Business). Nosotros nos encargamos de los Webhooks y APIs por detrás.
          </p>
        </div>

        {channelState.isConnected ? (
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Conectado con Meta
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
            onClick={() => setShowMetaModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            <Facebook className="w-4 h-4" />
            <span>Conectar con Facebook</span>
          </button>
        )}
      </div>

      {/* Main Channel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* WhatsApp Business */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                channelState.isConnected
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {channelState.isConnected ? 'Activo' : 'No Conectado'}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">WhatsApp Business Cloud API</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Recepción y respuesta automática con Gemini 3.8 Flash, orquestación de la ventana de 24h y plantillas HSM.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-xs">
            <span className="text-slate-500 block text-[11px]">Número Vinculado:</span>
            <span className="font-mono text-slate-200 text-xs font-medium">
              {channelState.isConnected ? channelState.whatsappBusinessNumber : 'Pendiente de vincular'}
            </span>
          </div>
        </div>

        {/* Facebook Page */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Facebook className="w-5 h-5" />
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                channelState.isConnected
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {channelState.isConnected ? 'Activo' : 'No Conectado'}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Página de Facebook & Ads</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Atención directa a leads generados desde campañas de Facebook Ads con botón hacia WhatsApp.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-xs">
            <span className="text-slate-500 block text-[11px]">Página Conectada:</span>
            <span className="text-slate-200 text-xs font-medium">
              {channelState.isConnected ? channelState.facebookPageName : 'Pendiente de vincular'}
            </span>
          </div>
        </div>

        {/* Instagram Direct */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center">
              <Instagram className="w-5 h-5" />
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                channelState.isConnected
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {channelState.isConnected ? 'Activo' : 'No Conectado'}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Instagram Direct Messaging</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Perfilamiento automático de comentarios en historias y mensajes directos para llevarlos a cita.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-xs">
            <span className="text-slate-500 block text-[11px]">Cuenta Vinculada:</span>
            <span className="font-mono text-slate-200 text-xs font-medium">
              {channelState.isConnected ? channelState.instagramAccount : 'Pendiente de vincular'}
            </span>
          </div>
        </div>
      </div>

      {/* Technical Webhooks & Meta Security Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Infraestructura Técnica Automatizada en Cloud Run
          </h4>
          <span className="text-[11px] font-mono text-slate-400">
            Webhook: https://ais-dev.run.app/webhook
          </span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          <em>Nota del manual:</em> Nosotros nos encargamos de toda la configuración técnica por detrás. La plataforma verifica tokens con Meta mediante <code>hub.mode=subscribe</code> y <code>hub.verify_token</code>, despacha eventos hacia Cloud Pub/Sub en menos de 300 ms y previene caídas por saturación.
        </p>
      </div>

      {/* Meta Authorization Popup Simulator */}
      {showMetaModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  f
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Conexión Segura con Meta Business</h3>
                  <p className="text-[11px] text-slate-400">Paso 1: Selecciona tus activos digitales</p>
                </div>
              </div>
              <button
                onClick={() => setShowMetaModal(false)}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <form onSubmit={handleAuthorizeMeta} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  1. Página de Facebook Administrada
                </label>
                <input
                  type="text"
                  required
                  value={pageName}
                  onChange={(e) => setPageName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  2. Cuenta de Instagram Comercial
                </label>
                <input
                  type="text"
                  required
                  value={igAccount}
                  onChange={(e) => setIgAccount(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  3. Número de WhatsApp Business (Cloud API)
                </label>
                <input
                  type="tel"
                  required
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-800/40 text-[11px] text-blue-200">
                Al hacer clic en &quot;Autorizar y Conectar&quot;, se vincularán los permisos de lectura y respuesta para tu asistente virtual de Gemini.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowMetaModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Autorizar y Conectar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
