import React, { useState } from 'react';
import { TenantInfo, MetaChannelsState } from '../../types/flow';
import {
  Share2,
  CheckCircle2,
  RefreshCw,
  MessageCircle,
  Instagram,
  Facebook,
  ShieldCheck,
  ExternalLink,
  AlertCircle,
  Linkedin,
  Globe,
  Megaphone,
  Copy,
  Check,
  Building2,
  Code2,
  Webhook
} from 'lucide-react';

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
  channelState: channels,
  onConnectFacebook,
  onDisconnect,
}) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Additional channels state (LinkedIn, Web/AEO, Portals, Meta Ads, Google Ads)
  const [linkedinConnected, setLinkedinConnected] = useState(true);
  const [linkedinPage, setLinkedinPage] = useState('Agency for Real Estate · Inversiones');
  const [webConnected, setWebConnected] = useState(true);
  const [websiteDomain, setWebsiteDomain] = useState('https://agency4realestate.com');
  const [metaAdsConnected] = useState(true);
  const [googleAdsConnected] = useState(true);

  // Form states inside the simulated Meta OAuth modal
  const [fbPage, setFbPage] = useState(
    channels.facebookPageName || `${tenant.name} Oficial`
  );
  const [igHandle, setIgHandle] = useState(
    channels.instagramAccount ||
      `@${tenant.id.replace(/[^a-z0-9]/gi, '').toLowerCase()}_oficial`
  );
  const [waNumber, setWaNumber] = useState(
    channels.whatsappBusinessNumber || '+52 (55) 8920-4410'
  );

  const inboundWebhookUrl = `https://api.agency4realestate.com/v1/webhooks/inbound/${tenant.id}`;
  const googleAdsWebhookUrl = `https://api.agency4realestate.com/v1/webhooks/google-ads/${tenant.id}`;
  const googleAdsKey = `a4r_gads_key_${tenant.id.replace(/[^a-z0-9]/gi, '')}_2026`;
  const googleTrackingTemplate = `{lpurl}?utm_source=google_ads&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}&utm_term={keyword}&gclid={gclid}`;
  const webWidgetSnippet = `<script src="https://cdn.agency4realestate.com/widget.js" data-tenant="${tenant.id}" data-aeo-tracking="true" async></script>`;

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenOAuthPopup = () => {
    setIsModalOpen(true);
  };

  const handleCompleteOAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setTimeout(() => {
      onConnectFacebook({
        facebookPageName: fbPage,
        instagramAccount: igHandle.startsWith('@') ? igHandle : `@${igHandle}`,
        whatsappBusinessNumber: waNumber,
      });
      setIsConnecting(false);
      setIsModalOpen(false);
    }, 600);
  };

  const handleDisconnect = () => {
    onDisconnect();
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-white">
      {/* Header Banner A4R */}
      <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-6 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCDD27] text-[#202123] text-xs font-black uppercase tracking-wider">
            <Share2 className="w-3.5 h-3.5" />
            Paso 1 · Conexión de los 6 Canales y Campañas Ads
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Conecta Meta, LinkedIn, Página Web y tus Campañas (Meta & Google Ads)
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Todos los prospectos que entren por cualquiera de estos canales activan en{' '}
            <strong className="text-[#FCDD27]">menos de 60 segundos</strong> la secuencia multicanal de 35 días y conservan su origen exacto (<code className="text-[#B8CDDE]">utm_campaign</code> / <code className="text-[#B8CDDE]">gclid</code>) hasta la <strong>Firma</strong> en tu CRM.
          </p>
        </div>

        <div className="flex flex-col items-stretch sm:items-end gap-2 shrink-0 w-full lg:w-auto">
          {channels.isConnected ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                6 Canales Activos ({tenant.name})
              </span>
              <button
                onClick={handleOpenOAuthPopup}
                className="px-4 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#e5c71f] text-[#202123] text-xs font-black transition-colors"
              >
                Editar Cuentas Meta
              </button>
              <button
                onClick={handleDisconnect}
                className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-bold transition-colors"
              >
                Desconectar
              </button>
            </div>
          ) : (
            <button
              onClick={handleOpenOAuthPopup}
              className="px-6 py-3.5 rounded-xl bg-[#FCDD27] hover:bg-[#e5c71f] text-[#202123] font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Facebook className="w-5 h-5" />
              Conectar con Meta Business Suite
              <ExternalLink className="w-4 h-4 opacity-80" />
            </button>
          )}
        </div>
      </div>

      {/* BLOQUE 1: META OFICIAL (FB, IG, WA) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#FCDD27] flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#FCDD27] text-[#202123] inline-flex items-center justify-center text-xs font-black">
              1
            </span>
            Ecosistema Meta Oficial (Facebook, Instagram y WhatsApp Cloud API)
          </h3>
          <span className="text-xs text-[#B8CDDE] font-semibold">
            Conexión OAuth 2.0 + Ventana 24h / Plantillas HSM
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Facebook Page */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#1877F2]/20 border border-[#1877F2]/40 flex items-center justify-center text-[#60A5FA]">
                  <Facebook className="w-5 h-5" />
                </div>
                {channels.isConnected ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Conectado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
                    <AlertCircle className="w-3.5 h-3.5" /> Sin vincular
                  </span>
                )}
              </div>
              <h4 className="text-base font-black text-white mb-1">
                Página de Facebook
              </h4>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Recibe mensajes de Messenger, comentarios en publicaciones y formularios nativos de clientes potenciales.
              </p>
            </div>

            <div className="pt-3 border-t border-[#45474A]">
              {channels.isConnected ? (
                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Fanpage activa:</span>
                    <span className="font-bold text-white truncate max-w-[180px]">
                      {channels.facebookPageName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Permisos:</span>
                    <span className="text-[#FCDD27] font-semibold">Messenger + Lead Ads</span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleOpenOAuthPopup}
                  className="w-full py-2 rounded-lg bg-[#303133] hover:bg-[#3c3e42] text-xs font-bold text-white transition-colors"
                >
                  Conectar Facebook Page
                </button>
              )}
            </div>
          </div>

          {/* Card 2: Instagram Business */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400">
                  <Instagram className="w-5 h-5" />
                </div>
                {channels.isConnected ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Conectado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
                    <AlertCircle className="w-3.5 h-3.5" /> Sin vincular
                  </span>
                )}
              </div>
              <h4 className="text-base font-black text-white mb-1">
                Instagram Profesional
              </h4>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Atiende Mensajes Directos (DM), respuestas a Stories y envía brochures automáticos al comentar Reels (<code className="text-[#FCDD27]">Comment-to-DM</code>).
              </p>
            </div>

            <div className="pt-3 border-t border-[#45474A]">
              {channels.isConnected ? (
                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Cuenta vinculada:</span>
                    <span className="font-bold text-pink-400">
                      {channels.instagramAccount}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Automatización:</span>
                    <span className="text-emerald-400 font-semibold">DM + Reels Activo</span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleOpenOAuthPopup}
                  className="w-full py-2 rounded-lg bg-[#303133] hover:bg-[#3c3e42] text-xs font-bold text-white transition-colors"
                >
                  Vincular Instagram Business
                </button>
              )}
            </div>
          </div>

          {/* Card 3: WhatsApp Business Cloud API */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-5 h-5" />
                </div>
                {channels.isConnected ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Cloud API Activa
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
                    <AlertCircle className="w-3.5 h-3.5" /> Sin vincular
                  </span>
                )}
              </div>
              <h4 className="text-base font-black text-white mb-1">
                WhatsApp Business Cloud API
              </h4>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Conversación libre con IA dentro de las 24h y envío automático de <strong>Plantillas Oficiales HSM</strong> en los intentos 2 al 10.
              </p>
            </div>

            <div className="pt-3 border-t border-[#45474A]">
              {channels.isConnected ? (
                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Número oficial:</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {channels.whatsappBusinessNumber}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Plantillas HSM:</span>
                    <span className="text-[#FCDD27] font-semibold">Aprobadas (35 días)</span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleOpenOAuthPopup}
                  className="w-full py-2 rounded-lg bg-[#303133] hover:bg-[#3c3e42] text-xs font-bold text-white transition-colors"
                >
                  Conectar WhatsApp Cloud API
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BLOQUE 2: LINKEDIN + PÁGINA WEB (SEO / AEO) + PORTALES INMOBILIARIOS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#FCDD27] flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#FCDD27] text-[#202123] inline-flex items-center justify-center text-xs font-black">
              2
            </span>
            LinkedIn, Sitio Web (SEO + AEO) y Portales Inmobiliarios
          </h3>
          <span className="text-xs text-[#B8CDDE] font-semibold">
            Captación de Inversionistas, Formularios Web y Portales
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Card LinkedIn */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#0A66C2]/25 border border-[#0A66C2]/50 flex items-center justify-center text-[#60A5FA] shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">
                    LinkedIn Company Page & Lead Gen Forms
                  </h4>
                  <p className="text-xs text-[#B8CDDE]">
                    Conecta formularios nativos de LinkedIn Ads y mensajes de inversionistas
                  </p>
                </div>
              </div>
              <button
                onClick={() => setLinkedinConnected(!linkedinConnected)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors shrink-0 ${
                  linkedinConnected
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-[#303133] text-slate-300 border-[#45474A]'
                }`}
              >
                {linkedinConnected ? '✓ Conectado' : 'Conectar LinkedIn'}
              </button>
            </div>

            <div className="bg-[#303133] rounded-xl p-3.5 border border-[#45474A] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-semibold">Página Corporativa:</span>
                <input
                  type="text"
                  value={linkedinPage}
                  onChange={(e) => setLinkedinPage(e.target.value)}
                  className="bg-[#202123] border border-[#45474A] rounded-lg px-2.5 py-1 text-xs text-white font-bold w-60 focus:outline-none focus:border-[#FCDD27]"
                />
              </div>
              <p className="text-slate-300 leading-relaxed">
                <strong>¿Cómo conectarlo?</strong> En <em>LinkedIn Campaign Manager &rarr; Activos de cuenta &rarr; Formularios Lead Gen</em>, pega el Webhook de Entrada de abajo. Cada inversionista recibirá la Llamada IA + WhatsApp en menos de 60 segundos.
              </p>
            </div>
          </div>

          {/* Card Página Web + SEO/AEO + Portales */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#FCDD27]/20 border border-[#FCDD27]/40 flex items-center justify-center text-[#FCDD27] shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">
                    Página Web (Sitio + SEO / AEO) y Portales
                  </h4>
                  <p className="text-xs text-[#B8CDDE]">
                    Elementor / WordPress, Motores IA (ChatGPT/Perplexity) e Inmuebles24 / Lamudi
                  </p>
                </div>
              </div>
              <button
                onClick={() => setWebConnected(!webConnected)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors shrink-0 ${
                  webConnected
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-[#303133] text-slate-300 border-[#45474A]'
                }`}
              >
                {webConnected ? '✓ Activo' : 'Activar Web'}
              </button>
            </div>

            <div className="bg-[#303133] rounded-xl p-3.5 border border-[#45474A] space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-300 font-semibold shrink-0">Dominio Principal:</span>
                <input
                  type="text"
                  value={websiteDomain}
                  onChange={(e) => setWebsiteDomain(e.target.value)}
                  className="bg-[#202123] border border-[#45474A] rounded-lg px-2.5 py-1 text-xs text-[#FCDD27] font-mono w-60 focus:outline-none focus:border-[#FCDD27]"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-300 font-semibold flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5 text-[#FCDD27]" /> Snippet Widget Web + AEO:
                  </span>
                  <button
                    onClick={() => handleCopy('widget', webWidgetSnippet)}
                    className="text-[11px] font-bold text-[#FCDD27] hover:underline flex items-center gap-1"
                  >
                    {copiedKey === 'widget' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedKey === 'widget' ? 'Copiado' : 'Copiar código'}
                  </button>
                </div>
                <code className="block bg-[#18191B] text-[#B8CDDE] p-2 rounded border border-[#45474A] font-mono text-[11px] truncate">
                  {webWidgetSnippet}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BLOQUE 3: META ADS Y GOOGLE ADS (ATRIBUCIÓN COMPLETA) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#FCDD27] flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#FCDD27] text-[#202123] inline-flex items-center justify-center text-xs font-black">
              3
            </span>
            Conexión de Campañas Publicitarias: Meta Ads y Google Ads
          </h3>
          <span className="text-xs text-[#B8CDDE] font-semibold">
            Trazabilidad completa de campaña y anuncio hasta la Firma en el CRM
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Meta Ads */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">
                    Meta Ads (Facebook & Instagram Ads)
                  </h4>
                  <p className="text-xs text-[#B8CDDE]">
                    Click-to-WhatsApp Ads + Formularios Instantáneos (<code>leadgen</code>)
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {metaAdsConnected ? '✓ Sincronizado' : 'Pendiente'}
              </span>
            </div>

            <div className="bg-[#303133] rounded-xl p-4 border border-[#45474A] space-y-2.5 text-xs text-slate-200">
              <p className="font-bold text-[#FCDD27]">
                ¿Cómo se conectan tus campañas de Meta Ads?
              </p>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                <li>
                  <strong>Campañas Click-to-WhatsApp / IG DM</strong>: En el Administrador de Anuncios de Meta elige el número de WhatsApp o Instagram conectado arriba. El sistema captura automáticamente <code>ad_id</code>, <code>adset_name</code> y <code>campaign_name</code>.
                </li>
                <li>
                  <strong>Formularios Instantáneos (Meta Lead Ads)</strong>: Al conectar tu Fan Page en el Paso 1, el webhook <code>leadgen</code> escucha cada formulario enviado en Facebook o Instagram y dispara la <strong>Llamada IA en menos de 60s</strong>.
                </li>
              </ol>
              <div className="pt-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-300 font-semibold flex items-center gap-1">
                    <Webhook className="w-3.5 h-3.5 text-[#FCDD27]" /> Webhook General de Entrada (Web / Portales / Make):
                  </span>
                  <button
                    onClick={() => handleCopy('inbound', inboundWebhookUrl)}
                    className="text-[11px] font-bold text-[#FCDD27] hover:underline flex items-center gap-1"
                  >
                    {copiedKey === 'inbound' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedKey === 'inbound' ? 'Copiado' : 'Copiar URL'}
                  </button>
                </div>
                <code className="block bg-[#18191B] text-emerald-300 p-2 rounded border border-[#45474A] font-mono text-[11px] truncate">
                  {inboundWebhookUrl}
                </code>
              </div>
            </div>
          </div>

          {/* Google Ads */}
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8CDDE] text-[#202123] flex items-center justify-center font-black">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">
                    Google Ads (Search, PMax & Lead Form Assets)
                  </h4>
                  <p className="text-xs text-[#B8CDDE]">
                    Webhook directo de formularios Google Ads + Plantilla UTM / GCLID
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {googleAdsConnected ? '✓ Sincronizado' : 'Pendiente'}
              </span>
            </div>

            <div className="bg-[#303133] rounded-xl p-4 border border-[#45474A] space-y-2.5 text-xs text-slate-200">
              <p className="font-bold text-[#B8CDDE]">
                ¿Cómo conectar Google Ads en 2 pasos?
              </p>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-300 font-semibold">
                    1. Webhook para Extensión de Formulario Google Ads:
                  </span>
                  <button
                    onClick={() => handleCopy('gads-url', googleAdsWebhookUrl)}
                    className="text-[11px] font-bold text-[#FCDD27] hover:underline flex items-center gap-1"
                  >
                    {copiedKey === 'gads-url' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedKey === 'gads-url' ? 'Copiado' : 'Copiar Webhook'}
                  </button>
                </div>
                <code className="block bg-[#18191B] text-[#FCDD27] p-2 rounded border border-[#45474A] font-mono text-[11px] truncate">
                  {googleAdsWebhookUrl} (Google Key: {googleAdsKey})
                </code>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-300 font-semibold">
                    2. Plantilla de Seguimiento (Landing Pages Search / PMax):
                  </span>
                  <button
                    onClick={() => handleCopy('gads-utm', googleTrackingTemplate)}
                    className="text-[11px] font-bold text-[#B8CDDE] hover:underline flex items-center gap-1"
                  >
                    {copiedKey === 'gads-utm' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedKey === 'gads-utm' ? 'Copiado' : 'Copiar Plantilla UTM'}
                  </button>
                </div>
                <code className="block bg-[#18191B] text-[#B8CDDE] p-2 rounded border border-[#45474A] font-mono text-[11px] truncate">
                  {googleTrackingTemplate}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulated Meta OAuth Popup Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-white">
            <div className="bg-[#FCDD27] px-6 py-4 text-[#202123] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Facebook className="w-5 h-5" />
                <span className="font-black text-sm tracking-tight uppercase">
                  Meta Business Suite · OAuth 2.0
                </span>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#202123]/70 hover:text-[#202123] text-xs font-extrabold"
              >
                Cerrar ✕
              </button>
            </div>

            <form onSubmit={handleCompleteOAuth} className="p-6 space-y-4">
              <div className="p-3 rounded-xl bg-[#303133] border border-[#45474A] text-xs text-slate-200 leading-relaxed">
                Selecciona los activos comerciales que deseas vincular al cliente{' '}
                <strong className="text-[#FCDD27]">{tenant.name}</strong>:
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  1. Página de Facebook (Fanpage + Lead Ads)
                </label>
                <input
                  type="text"
                  required
                  value={fbPage}
                  onChange={(e) => setFbPage(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  2. Cuenta de Instagram Profesional (DM + Comment-to-DM)
                </label>
                <input
                  type="text"
                  required
                  value={igHandle}
                  onChange={(e) => setIgHandle(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  3. Número de WhatsApp Business Cloud API
                </label>
                <input
                  type="text"
                  required
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-[#303133]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isConnecting}
                  className="px-5 py-2.5 rounded-xl bg-[#FCDD27] hover:bg-[#e5c71f] text-[#202123] text-xs font-black shadow-md flex items-center gap-2"
                >
                  {isConnecting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Autorizando...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      Autorizar y Conectar
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
