import React, { useState } from 'react';
import { 
  Share2, 
  Smartphone, 
  Globe, 
  Copy, 
  Check, 
  ExternalLink, 
  Send, 
  Calendar, 
  RefreshCw,
  CheckCircle2,
  Database,
  Megaphone,
  Target,
  Video,
  QrCode,
  Zap,
  Clock,
  MapPin,
  Sparkles,
  Info
} from 'lucide-react';
import { 
  TenantSettings, 
  MetaSettings, 
  WhatsAppTransportSettings,
  WhatsAppProviderType,
  WidgetSettings, 
  ExternalCrmSettings, 
  CalendarSettings,
  QuickReplyTemplate,
  FollowUpSettings,
  AdsIntegrationsSettings
} from '../../types/arm';
import { WhatsAppQrGenerator } from './WhatsAppQrGenerator';
import { QuickRepliesManager } from './QuickRepliesManager';
import { FollowUpDripManager } from './FollowUpDripManager';

interface IntegrationsHubProps {
  settings: TenantSettings;
  onSaveMeta: (meta: MetaSettings) => Promise<void>;
  onSaveWhatsAppTransport?: (transport: WhatsAppTransportSettings) => Promise<void>;
  onSaveAds?: (ads: AdsIntegrationsSettings) => Promise<void>;
  onSaveWidget: (widget: WidgetSettings) => Promise<void>;
  onSaveCrm: (crm: ExternalCrmSettings) => Promise<void>;
  onSaveCalendar: (calendar: CalendarSettings) => Promise<void>;
  onTestCrmWebhook: (url: string) => Promise<{ success: boolean; status: number; message: string }>;
  onSaveQuickReply?: (item: QuickReplyTemplate) => Promise<void>;
  onDeleteQuickReply?: (id: string) => Promise<void>;
  onResetQuickReplies?: () => Promise<void>;
  onSaveFollowUp?: (settings: FollowUpSettings) => Promise<void>;
  onRunFollowUpCheck?: (forceSimulate?: boolean) => Promise<{ reactivatedCount: number; message?: string }>;
  onOpenMetaCopilot?: () => void;
  isSuperAdmin?: boolean;
  tenantHeaders?: () => Record<string, string>;
}

type IntegrationTab =
  | 'meta'
  | 'qr_generator'
  | 'quick_replies'
  | 'follow_up'
  | 'meta_ads'
  | 'google_ads'
  | 'google_maps'
  | 'tiktok_ads'
  | 'widget'
  | 'crm'
  | 'calendar';

export const IntegrationsHub: React.FC<IntegrationsHubProps> = ({
  settings,
  onSaveMeta,
  onSaveWhatsAppTransport,
  onSaveAds,
  onSaveWidget,
  onSaveCrm,
  onSaveCalendar,
  onTestCrmWebhook,
  onSaveQuickReply,
  onDeleteQuickReply,
  onResetQuickReplies,
  onSaveFollowUp,
  onRunFollowUpCheck,
  onOpenMetaCopilot,
  isSuperAdmin = false,
  tenantHeaders
}) => {
  const [activeTab, setActiveTab] = useState<IntegrationTab>('meta');

  // Google Maps Places API State
  const [mapsApiKey, setMapsApiKey] = useState<string>(() => {
    try {
      return (
        settings.ads?.googleMapsApiKey ||
        localStorage.getItem('google_maps_api_key') ||
        ''
      );
    } catch {
      return settings.ads?.googleMapsApiKey || '';
    }
  });
  const [showMapsKey, setShowMapsKey] = useState(false);
  const [isSavingMapsKey, setIsSavingMapsKey] = useState(false);
  const [mapsKeyFeedback, setMapsKeyFeedback] = useState<string | null>(null);

  const handleSaveMapsApiKey = async () => {
    setIsSavingMapsKey(true);
    try {
      const cleanKey = mapsApiKey.trim();
      try {
        localStorage.setItem('google_maps_api_key', cleanKey);
      } catch {
        // ignore
      }
      if (onSaveAds) {
        await onSaveAds({
          ...settings.ads,
          googleMapsApiKey: cleanKey
        });
      }
      setMapsKeyFeedback('✓ Clave de Google Maps guardada correctamente en el sistema.');
      setTimeout(() => setMapsKeyFeedback(null), 4000);
    } catch (err: any) {
      setMapsKeyFeedback('Error al guardar: ' + (err.message || 'Error desconocido'));
    } finally {
      setIsSavingMapsKey(false);
    }
  };

  const [metaForm, setMetaForm] = useState<MetaSettings>(settings.meta);
  const [metaCopied, setMetaCopied] = useState<string | null>(null);
  const [isSavingMeta, setIsSavingMeta] = useState(false);

  const [transportForm, setTransportForm] = useState<WhatsAppTransportSettings>(
    settings.whatsappTransport || {
      provider: 'whatsapp_mcp_bridge',
      bridgeUrl: 'http://localhost:8080',
      bridgeToken: '',
      senderPhone: '',
      webhookSecret: ''
    }
  );
  const [isSavingTransport, setIsSavingTransport] = useState(false);
  const [transportSaved, setTransportSaved] = useState(false);

  const [qrStatus, setQrStatus] = useState<'disconnected' | 'connecting' | 'qr' | 'connected'>('disconnected');
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrPhone, setQrPhone] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);
  const [isConnectingQr, setIsConnectingQr] = useState(false);

  const fetchQrStatus = React.useCallback(async () => {
    try {
      const headers = tenantHeaders ? tenantHeaders() : { 'x-tenant-id': settings.id };
      const res = await fetch('/api/whatsapp/qr/status', { headers });
      if (res.ok) {
        const data = await res.json();
        setQrStatus(data.status || 'disconnected');
        setQrDataUrl(data.qrDataUrl || null);
        setQrPhone(data.phoneNumber || null);
        setQrError(data.lastError || null);
      }
    } catch {
      // ignore
    }
  }, [settings.id, tenantHeaders]);

  React.useEffect(() => {
    if (!isSuperAdmin || activeTab !== 'meta') return;
    fetchQrStatus();
  }, [isSuperAdmin, activeTab, fetchQrStatus]);

  React.useEffect(() => {
    if (!isSuperAdmin || (qrStatus !== 'connecting' && qrStatus !== 'qr')) return;
    const timer = setInterval(fetchQrStatus, 2500);
    return () => clearInterval(timer);
  }, [isSuperAdmin, qrStatus, fetchQrStatus]);

  const handleConnectQr = async () => {
    setIsConnectingQr(true);
    setQrError(null);
    try {
      const headers = tenantHeaders ? tenantHeaders() : { 'x-tenant-id': settings.id };
      const res = await fetch('/api/whatsapp/qr/connect', { method: 'POST', headers });
      if (res.ok) {
        const data = await res.json();
        setQrStatus(data.status || 'connecting');
        setQrDataUrl(data.qrDataUrl || null);
        setQrPhone(data.phoneNumber || null);
        setQrError(data.lastError || null);
      }
    } finally {
      setIsConnectingQr(false);
    }
  };

  const handleDisconnectQr = async () => {
    const headers = tenantHeaders ? tenantHeaders() : { 'x-tenant-id': settings.id };
    await fetch('/api/whatsapp/qr/disconnect', { method: 'POST', headers });
    setQrStatus('disconnected');
    setQrDataUrl(null);
    setQrPhone(null);
  };

  const [widgetForm, setWidgetForm] = useState<WidgetSettings>(settings.widget);
  const [widgetCopied, setWidgetCopied] = useState(false);
  const [isSavingWidget, setIsSavingWidget] = useState(false);

  const [crmForm, setCrmForm] = useState<ExternalCrmSettings>(settings.crm);
  const [isSavingCrm, setIsSavingCrm] = useState(false);
  const [crmTestResult, setCrmTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [isTestingCrm, setIsTestingCrm] = useState(false);

  const [calendarForm, setCalendarForm] = useState<CalendarSettings>(settings.calendar);

  const originUrl = typeof window !== 'undefined' ? window.location.origin : 'https://tudominio.com';
  const webhookCallbackUrl = `${originUrl}/api/webhook/meta`;
  const genericWhatsAppWebhookUrl = `${originUrl}/api/webhook/whatsapp/${settings.id}`;
  const metaAdsWebhookUrl = `${originUrl}/api/webhook/meta-ads`;
  const googleAdsWebhookUrl = `${originUrl}/api/webhook/google-ads`;
  const tiktokAdsWebhookUrl = `${originUrl}/api/webhook/tiktok-ads`;
  const widgetScriptTag = `<script src="${originUrl}/widget.js" data-tenant="${settings.id}" async></script>`;
  const embedFormHtml = `<form id="arm-embed-form" style="max-width:420px;display:flex;flex-direction:column;gap:10px;font-family:sans-serif">
  <input name="name" placeholder="Tu nombre completo" required style="padding:10px;border:1px solid #cbd5e1;border-radius:8px" />
  <input name="phone" placeholder="WhatsApp (ej. +52 55...)" required style="padding:10px;border:1px solid #cbd5e1;border-radius:8px" />
  <input name="email" type="email" placeholder="Correo electrónico (opcional)" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px" />
  <textarea name="message" placeholder="¿En qué podemos ayudarte?" rows="3" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px"></textarea>
  <button type="submit" style="padding:12px;background:${widgetForm.primaryColor || '#2563eb'};color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">Solicitar Información</button>
  <p id="arm-embed-msg" style="margin:0;font-size:13px;display:none"></p>
</form>
<script>
document.getElementById('arm-embed-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  var f = e.target, msg = document.getElementById('arm-embed-msg');
  var body = Object.fromEntries(new FormData(f).entries());
  var res = await fetch('${originUrl}/api/leads/embed-form/${settings.id}', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  var data = await res.json();
  msg.style.display = 'block';
  msg.style.color = res.ok ? '#059669' : '#dc2626';
  msg.textContent = data.message || (res.ok ? '¡Recibido! Un asesor te contactará pronto.' : 'Error al enviar.');
  if (res.ok) f.reset();
});
</script>`;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    if (id === 'widget') {
      setWidgetCopied(true);
      setTimeout(() => setWidgetCopied(false), 2000);
    } else {
      setMetaCopied(id);
      setTimeout(() => setMetaCopied(null), 2000);
    }
  };

  const handleSaveMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingMeta(true);
    try {
      await onSaveMeta(metaForm);
    } finally {
      setIsSavingMeta(false);
    }
  };

  const handleSaveWidget = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingWidget(true);
    try {
      await onSaveWidget(widgetForm);
    } finally {
      setIsSavingWidget(false);
    }
  };

  const handleSaveCrm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingCrm(true);
    try {
      await onSaveCrm(crmForm);
    } finally {
      setIsSavingCrm(false);
    }
  };

  const handleTestCrm = async () => {
    if (!crmForm.webhookUrl) return;
    setIsTestingCrm(true);
    setCrmTestResult(null);
    try {
      const res = await onTestCrmWebhook(crmForm.webhookUrl);
      setCrmTestResult({
        success: res.success,
        message: `HTTP ${res.status}: ${res.message}`
      });
    } catch (err: any) {
      setCrmTestResult({
        success: false,
        message: err.message || 'Error de conexión con el webhook externo.'
      });
    } finally {
      setIsTestingCrm(false);
    }
  };

  const inboundChannels = [
    {
      id: 'meta' as const,
      label: 'WhatsApp & Meta Cloud API',
      sub: 'Coexistencia móvil + IA 24/7',
      icon: Smartphone,
      status: 'Conectado'
    },
    {
      id: 'qr_generator' as const,
      label: 'Generador QR & Enlaces',
      sub: 'wa.me + Códigos QR imprimibles',
      icon: QrCode,
      status: 'Herramienta'
    },
    {
      id: 'quick_replies' as const,
      label: 'Respuestas Rápidas (/)',
      sub: 'Atajos de teclado y plantillas',
      icon: Zap,
      status: `${(settings.quickReplies || []).length} Atajos`
    },
    {
      id: 'meta_ads' as const,
      label: 'Meta Lead Ads (FB & IG)',
      sub: 'Formularios instantáneos',
      icon: Megaphone,
      status: 'Webhook'
    },
    {
      id: 'google_ads' as const,
      label: 'Google Ads Lead Forms',
      sub: 'Búsqueda y Performance Max',
      icon: Target,
      status: 'Webhook'
    },
    {
      id: 'google_maps' as const,
      label: 'Google Maps Places API',
      sub: 'Prospección B2B ($200 USD/mes)',
      icon: MapPin,
      status: (mapsApiKey || settings.ads?.googleMapsApiKey) ? 'Conectado' : 'Configurar'
    },
    {
      id: 'tiktok_ads' as const,
      label: 'TikTok Lead Generation',
      sub: 'Formularios de video Ads',
      icon: Video,
      status: 'Webhook'
    },
    {
      id: 'widget' as const,
      label: 'Widget & Botón Web',
      sub: 'Script embebido en 1 línea',
      icon: Globe,
      status: 'Activo'
    }
  ];

  const outboundSystems = [
    {
      id: 'crm' as const,
      label: 'CRM Externo (Odoo / Perfex)',
      sub: 'Sincronización vía Webhook',
      icon: Database,
      status: settings.crm.crmType.toUpperCase()
    },
    {
      id: 'calendar' as const,
      label: 'Google Calendar & Citas',
      sub: 'Reserva automática de llamadas',
      icon: Calendar,
      status: `${settings.calendar.meetingDurationMinutes}m`
    },
    {
      id: 'follow_up' as const,
      label: 'Reactivación Fríos (Drip)',
      sub: 'Secuencias escalonadas 24h-7d',
      icon: Clock,
      status: settings.followUp?.enabled ? 'Activo' : 'Pausado'
    }
  ];

  return (
    <div className="px-4 sm:px-6 py-5 space-y-5">
      {/* Top Header Strip */}
      <div className="px-5 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Share2 className="w-4 h-4 text-emerald-500" />
            <span>Hub de Conexiones Omnicanal & CRM Externo</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Conecta tus fuentes de tráfico (WhatsApp, Meta Ads, Google Ads, TikTok, Web) y tus destinos (Odoo, Perfex CRM, Google Calendar).
          </p>
        </div>

        {onOpenMetaCopilot && (
          <button
            type="button"
            onClick={onOpenMetaCopilot}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Copiloto Meta &amp; WhatsApp (IA)</span>
          </button>
        )}
      </div>

      {/* Master-Detail Grid (4 cols directory + 8 cols configuration) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Column: Categorized Connector Directory */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
            <div className="px-2 pb-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              Canales de Captación & Ads
            </div>
            {inboundChannels.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full p-2.5 rounded-lg text-left transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-2xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-slate-950 stroke-[2.2]' : 'text-slate-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <span className="text-xs block truncate">{item.label}</span>
                      <span
                        className={`text-[10px] block truncate ${
                          active ? 'text-slate-900/80 font-medium' : 'text-slate-400'
                        }`}
                      >
                        {item.sub}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0 ${
                      active
                        ? 'bg-slate-950/15 text-slate-950 font-bold'
                        : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </button>
              );
            })}

            <div className="pt-3 px-2 pb-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800/80 mt-2">
              Sistemas de Destino & Agenda
            </div>
            {outboundSystems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full p-2.5 rounded-lg text-left transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-2xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-slate-950 stroke-[2.2]' : 'text-slate-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <span className="text-xs block truncate">{item.label}</span>
                      <span
                        className={`text-[10px] block truncate ${
                          active ? 'text-slate-900/80 font-medium' : 'text-slate-400'
                        }`}
                      >
                        {item.sub}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0 ${
                      active
                        ? 'bg-slate-950/15 text-slate-950 font-bold'
                        : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Connector Configuration */}
        <div className="lg:col-span-8">
          
          {/* 1. WHATSAPP TRANSPORT & META */}
          {activeTab === 'meta' && (
            <div className="space-y-6">
              {/* Non-Meta WhatsApp Bridge Configurator (Super Admin Only) */}
              {isSuperAdmin && (
              <div className="p-6 rounded-xl border border-indigo-500/30 bg-white dark:bg-[#111722] space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-indigo-500" />
                      <span>Transporte WhatsApp Desacoplado (Solo Super Admin)</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Vincula WhatsApp por QR directo en la web, usa <code className="font-mono">whatsapp-mcp</code>, un webhook propio o modo simulado sin depender de Meta Cloud API.
                    </p>
                  </div>
                  {transportSaved && (
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Transporte guardado</span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  {(
                    [
                      { id: 'whatsapp_web_qr', label: 'QR Web Directo', desc: 'Escanea aquí sin terminal' },
                      { id: 'whatsapp_mcp_bridge', label: 'whatsapp-mcp (Go)', desc: 'Puente Go en :8080' },
                      { id: 'custom_bridge', label: 'Webhook / Bridge Propio', desc: 'HTTP POST genérico' },
                      { id: 'simulated', label: 'Modo Simulado', desc: 'Pruebas locales sin red' },
                      { id: 'meta_cloud', label: 'Meta Cloud API', desc: 'API oficial de Meta' }
                    ] as Array<{ id: WhatsAppProviderType; label: string; desc: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setTransportForm((prev) => ({
                          ...prev,
                          provider: opt.id,
                          bridgeUrl:
                            opt.id === 'whatsapp_mcp_bridge' && !prev.bridgeUrl
                              ? 'http://localhost:8080'
                              : prev.bridgeUrl
                        }))
                      }
                      className={`p-3 rounded-xl border text-left transition-all ${
                        transportForm.provider === opt.id
                          ? 'border-indigo-500 bg-indigo-500/10'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161F30]'
                      }`}
                    >
                      <div className="font-bold text-xs text-slate-900 dark:text-white">{opt.label}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.desc}</div>
                    </button>
                  ))}
                </div>

                {transportForm.provider === 'whatsapp_web_qr' && (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#161F30] border border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row items-center gap-5">
                    <div className="w-44 h-44 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                      {qrStatus === 'connected' ? (
                        <div className="text-center p-3 space-y-1.5">
                          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                          <div className="text-xs font-bold text-slate-900">WhatsApp Conectado</div>
                          {qrPhone && <div className="text-[11px] font-mono text-slate-500">{qrPhone}</div>}
                        </div>
                      ) : qrDataUrl ? (
                        <img src={qrDataUrl} alt="WhatsApp QR" className="w-full h-full object-contain p-1" />
                      ) : (
                        <div className="text-center p-3 text-slate-400 space-y-1">
                          <QrCode className="w-8 h-8 mx-auto opacity-50" />
                          <div className="text-[11px]">
                            {qrStatus === 'connecting' ? 'Generando QR...' : 'Sin QR activo'}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-2.5 text-xs">
                      <div className="font-bold text-slate-900 dark:text-white">
                        Vinculación Directa por Código QR (WhatsApp Web)
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                        Haz clic en <strong>Generar QR</strong>, abre WhatsApp en tu teléfono → <em>Dispositivos vinculados</em> → <em>Vincular un dispositivo</em> y escanea el código aquí mismo.
                      </p>
                      {qrError && <p className="text-rose-500 font-medium">{qrError}</p>}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {qrStatus !== 'connected' ? (
                          <button
                            type="button"
                            onClick={handleConnectQr}
                            disabled={isConnectingQr}
                            className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>{isConnectingQr ? 'Iniciando...' : 'Generar / Conectar QR'}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleDisconnectQr}
                            className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
                          >
                            Desconectar Sesión
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={fetchQrStatus}
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Actualizar Estado</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {(transportForm.provider === 'whatsapp_mcp_bridge' ||
                  transportForm.provider === 'custom_bridge') && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        URL del Puente Saliente ({transportForm.provider === 'whatsapp_mcp_bridge' ? 'whatsapp-mcp' : 'Webhook HTTP'})
                      </label>
                      <input
                        type="text"
                        value={transportForm.bridgeUrl || ''}
                        onChange={(e) => setTransportForm({ ...transportForm, bridgeUrl: e.target.value })}
                        placeholder="http://localhost:8080"
                        className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        Token / Bearer del Puente (opcional)
                      </label>
                      <input
                        type="password"
                        value={transportForm.bridgeToken || ''}
                        onChange={(e) => setTransportForm({ ...transportForm, bridgeToken: e.target.value })}
                        placeholder="WHATSAPP_BRIDGE_TOKEN"
                        className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Webhook Entrante Genérico (para tu puente)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={genericWhatsAppWebhookUrl}
                        className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                      />
                      <button
                        type="button"
                        onClick={() => copyToClipboard(genericWhatsAppWebhookUrl, 'wa_generic_url')}
                        className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold transition-all flex items-center gap-1 shrink-0"
                      >
                        {metaCopied === 'wa_generic_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{metaCopied === 'wa_generic_url' ? 'Copiado' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Secret del Webhook Entrante (opcional: header <code className="font-mono">x-webhook-token</code>)
                    </label>
                    <input
                      type="password"
                      value={transportForm.webhookSecret || ''}
                      onChange={(e) => setTransportForm({ ...transportForm, webhookSecret: e.target.value })}
                      placeholder="Opcional: protege /api/webhook/whatsapp"
                      className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                {onSaveWhatsAppTransport && (
                  <button
                    type="button"
                    disabled={isSavingTransport}
                    onClick={async () => {
                      setIsSavingTransport(true);
                      try {
                        await onSaveWhatsAppTransport(transportForm);
                        setTransportSaved(true);
                        setTimeout(() => setTransportSaved(false), 2500);
                      } finally {
                        setIsSavingTransport(false);
                      }
                    }}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all"
                  >
                    {isSavingTransport ? 'Guardando...' : 'Guardar Transporte WhatsApp'}
                  </button>
                )}
              </div>
              )}

              <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-6">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-900 dark:text-emerald-200">
                <h3 className="font-bold flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Modo Coexistencia Oficial de WhatsApp Business</span>
                </h3>
                <p className="leading-relaxed text-emerald-800/90 dark:text-emerald-200/80">
                  Tu número continúa operando en tu teléfono físico con WhatsApp Business para llamadas y notas de voz, mientras el agente de IA responde y agenda automáticamente vía Meta Cloud API sin riesgo de bloqueo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Callback URL (Meta Developers)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={webhookCallbackUrl}
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={() => copyToClipboard(webhookCallbackUrl, 'url')}
                      className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold transition-all flex items-center gap-1 shrink-0"
                    >
                      {metaCopied === 'url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{metaCopied === 'url' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Verify Token (Meta Developers)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={metaForm.verifyToken || 'a4r_arm_token_2026'}
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={() => copyToClipboard(metaForm.verifyToken || 'a4r_arm_token_2026', 'token')}
                      className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold transition-all flex items-center gap-1 shrink-0"
                    >
                      {metaCopied === 'token' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{metaCopied === 'token' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSaveMeta} className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      WhatsApp Phone Number ID
                    </label>
                    <input
                      type="text"
                      value={metaForm.phoneNumberId}
                      onChange={(e) => setMetaForm({ ...metaForm, phoneNumberId: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      WhatsApp Business Account ID (WABA)
                    </label>
                    <input
                      type="text"
                      value={metaForm.wabaId}
                      onChange={(e) => setMetaForm({ ...metaForm, wabaId: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    System User Permanent Access Token
                  </label>
                  <input
                    type="password"
                    value={metaForm.accessToken}
                    onChange={(e) => setMetaForm({ ...metaForm, accessToken: e.target.value })}
                    placeholder="EAA..."
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSavingMeta}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all"
                >
                  {isSavingMeta ? 'Guardando...' : 'Guardar Credenciales Meta'}
                </button>
              </form>
              </div>
            </div>
          )}

          {/* QR CODE & LINK GENERATOR TAB */}
          {activeTab === 'qr_generator' && (
            <WhatsAppQrGenerator
              defaultPhone={settings.meta.phoneNumberId || '584128013543'}
              brandName={settings.whiteLabel?.brandName || settings.name}
              accentColor={settings.whiteLabel?.accentColor || '#2563EB'}
            />
          )}

          {/* 2. META LEAD ADS */}
          {activeTab === 'meta_ads' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-sky-500" />
                  <span>Meta Lead Ads (Formularios Instantáneos de Facebook & Instagram)</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Conecta tus campañas de clientes potenciales de Meta para que el agente contacte al prospecto por WhatsApp en menos de 4 segundos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Webhook URL para Meta Lead Ads
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={metaAdsWebhookUrl}
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={() => copyToClipboard(metaAdsWebhookUrl, 'meta_ads_url')}
                      className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold flex items-center gap-1 shrink-0"
                    >
                      {metaCopied === 'meta_ads_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copiar</span>
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Verify Token de Meta Ads
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={settings.ads?.metaAdsVerifyToken || 'a4r_meta_ads_2026'}
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={() => copyToClipboard(settings.ads?.metaAdsVerifyToken || 'a4r_meta_ads_2026', 'meta_ads_tok')}
                      className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold flex items-center gap-1 shrink-0"
                    >
                      {metaCopied === 'meta_ads_tok' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copiar</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800 text-xs space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white">Cómo activarlo en Meta Business Suite:</h4>
                <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 dark:text-slate-300">
                  <li>Ve a <strong>Meta Business Suite ➔ Todos los clientes potenciales ➔ Configuración de CRM</strong>.</li>
                  <li>O desde Meta Developers, suscribe el campo <code>leadgen</code> de tu Página al Webhook URL de arriba.</li>
                  <li>Cada formulario enviado aparecerá en la bandeja con la etiqueta <strong>Meta Ads</strong> y activará el saludo por WhatsApp.</li>
                </ol>
              </div>
            </div>
          )}

          {/* 3. GOOGLE ADS */}
          {activeTab === 'google_ads' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span>Google Ads · Extensión de Formulario de Clientes Potenciales</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Conecta tus anuncios de Google Search, YouTube y Performance Max directamente con el agente calificativo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    URL de Webhook en Google Ads
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={googleAdsWebhookUrl}
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={() => copyToClipboard(googleAdsWebhookUrl, 'gads_url')}
                      className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold flex items-center gap-1 shrink-0"
                    >
                      {metaCopied === 'gads_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copiar</span>
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Clave de Webhook (Google Key)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={settings.ads?.googleAdsKey || 'a4r_google_key_2026'}
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                    />
                    <button
                      onClick={() => copyToClipboard(settings.ads?.googleAdsKey || 'a4r_google_key_2026', 'gads_key')}
                      className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold flex items-center gap-1 shrink-0"
                    >
                      {metaCopied === 'gads_key' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copiar</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800 text-xs space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white">Cómo configurarlo en Google Ads:</h4>
                <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 dark:text-slate-300">
                  <li>En tu campaña de Google Ads, entra a <strong>Recursos (Assets) ➔ Formularios de clientes potenciales</strong>.</li>
                  <li>En la sección inferior <em>"Exportar clientes potenciales con un webhook"</em>, pega la URL y la Clave de arriba.</li>
                  <li>Haz clic en <strong>"Enviar datos de prueba"</strong> para verificar la recepción instantánea en tu Pipeline ARM.</li>
                </ol>
              </div>
            </div>
          )}

          {/* 3.1. GOOGLE MAPS PLACES API */}
          {activeTab === 'google_maps' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    <span>Google Maps Places API · Prospección B2B y Negocios Locales</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Conecta tu clave de Google Cloud para que el <strong>Prospectador Web</strong> extraiga barberías, clínicas, inmobiliarias y comercios en tiempo real.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                      mapsApiKey
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${mapsApiKey ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span>{mapsApiKey ? 'Clave Configurada (Places API)' : 'Modo B2B Local (Sin Clave)'}</span>
                  </span>
                </div>
              </div>

              {/* $200 USD Credit Highlight */}
              <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 dark:bg-blue-950/20 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>Crédito Gratuito Recurrente de $200 USD Mensuales en Google Cloud</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold">
                      Gratis cada mes
                    </span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Google Cloud otorga <strong>$200 USD de crédito libre cada mes</strong> a todas las cuentas de facturación activas. Para la API <em>Places API (New)</em>, esto equivale a entre <strong>5,000 y 10,000 búsquedas de negocios mensuales gratuitas</strong>. Puedes prospectar todo el mes sin incurrir en ningún costo extra.
                  </p>
                </div>
              </div>

              {/* API Key Form */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-3">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Google Cloud Places API Key (Clave de API)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showMapsKey ? 'text' : 'password'}
                      placeholder="AIzaSy..."
                      value={mapsApiKey}
                      onChange={(e) => setMapsApiKey(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D121C] font-mono text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                    />
                    <button
                      type="button"
                      onClick={() => setShowMapsKey(!showMapsKey)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer text-[11px]"
                    >
                      {showMapsKey ? 'Ocultar' : 'Ver'}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveMapsApiKey}
                    disabled={isSavingMapsKey}
                    className="px-4 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                  >
                    {isSavingMapsKey ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                    <span>Guardar Clave</span>
                  </button>
                </div>
                {mapsKeyFeedback && (
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{mapsKeyFeedback}</span>
                  </p>
                )}
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Esta clave se almacena de forma segura en tu base de datos y en tu navegador para alimentar automáticamente las búsquedas en el <strong>Prospectador Web</strong>.
                </p>
              </div>

              {/* Step-by-step Tutorial */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800 text-xs space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-500" />
                  <span>Guía paso a paso: Cómo obtener tu clave en Google Cloud Console</span>
                </h4>
                <ol className="list-decimal pl-4 space-y-2 text-slate-600 dark:text-slate-300">
                  <li>
                    Ingresa a <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">console.cloud.google.com</a> con tu cuenta de Google e inicia sesión.
                  </li>
                  <li>
                    Crea un nuevo proyecto o selecciona uno existente (ej: <em>"Prospección Comercial A4R"</em>).
                  </li>
                  <li>
                    En el menú lateral, ve a <strong>APIs y servicios ➔ Biblioteca</strong>, busca <strong>"Places API (New)"</strong> y haz clic en <strong>Habilitar</strong>.
                  </li>
                  <li>
                    Ve a <strong>APIs y servicios ➔ Credenciales</strong>, haz clic en <strong>+ Crear credenciales ➔ Clave de API</strong>.
                  </li>
                  <li>
                    Copia la clave que empieza por <code className="font-mono bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded">AIzaSy...</code> y pégala en el campo de arriba.
                  </li>
                  <li>
                    <em>(Recomendado por seguridad)</em>: Haz clic en <strong>Restringir clave</strong> y selecciona únicamente <strong>Places API</strong> para evitar usos no autorizados.
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* 4. TIKTOK ADS */}
          {activeTab === 'tiktok_ads' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Video className="w-4 h-4 text-pink-500" />
                  <span>TikTok Ads · Formularios Instantáneos de Generación de Leads</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Recibe en tiempo real los prospectos captados en tus videos promocionales de TikTok.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Endpoint Webhook para TikTok Ads
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={tiktokAdsWebhookUrl}
                    className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200"
                  />
                  <button
                    onClick={() => copyToClipboard(tiktokAdsWebhookUrl, 'tk_url')}
                    className="px-2.5 py-1.5 rounded-md bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 text-xs font-semibold flex items-center gap-1 shrink-0"
                  >
                    {metaCopied === 'tk_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copiar</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#090D16] text-slate-200 border border-slate-800 space-y-2">
                <span className="text-[11px] font-mono text-blue-400 block">
                  Estructura JSON esperada por el Webhook:
                </span>
                <pre className="text-xs font-mono text-slate-300 overflow-x-auto">
{`{
  "fullName": "Carlos Mendoza",
  "phone": "+525511223344",
  "email": "carlos@empresa.com",
  "interestService": "Preventa Residencial"
}`}
                </pre>
              </div>
            </div>
          )}

          {/* 5. WEB WIDGET */}
          {activeTab === 'widget' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Configurador del Widget & Botón Web
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Instala con una sola línea de código un botón flotante a WhatsApp o un chat web asistido por IA.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setWidgetForm({ ...widgetForm, mode: 'whatsapp_button' })}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    widgetForm.mode === 'whatsapp_button'
                      ? 'border-blue-600 bg-blue-600/10'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161F30]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      Modo A: Botón Flotante a WhatsApp
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Redirige al visitante a WhatsApp con un mensaje pre-configurado para iniciar la cualificación.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setWidgetForm({ ...widgetForm, mode: 'web_chat' })}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    widgetForm.mode === 'web_chat'
                      ? 'border-blue-600 bg-blue-600/10'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161F30]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Globe className="w-4 h-4 text-blue-500" />
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      Modo B: Chat Web Interactivo
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Despliega una ventana de chat embebida en el sitio web conectada en vivo con Gemini.
                  </p>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#090D16] text-white border border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-blue-400">
                    Script HTML (WordPress, Elementor, Shopify, Webflow):
                  </span>
                  <button
                    onClick={() => copyToClipboard(widgetScriptTag, 'widget')}
                    className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
                  >
                    {widgetCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{widgetCopied ? 'Copiado' : 'Copiar Script'}</span>
                  </button>
                </div>
                <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 bg-black/40 rounded-lg">
                  {widgetScriptTag}
                </pre>
              </div>

              <form onSubmit={handleSaveWidget} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    Número de WhatsApp Oficial
                  </label>
                  <input
                    type="text"
                    value={widgetForm.whatsappNumber}
                    onChange={(e) => setWidgetForm({ ...widgetForm, whatsappNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    Texto del Botón Flotante
                  </label>
                  <input
                    type="text"
                    value={widgetForm.buttonText}
                    onChange={(e) => setWidgetForm({ ...widgetForm, buttonText: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    Saludo Inicial del Agente
                  </label>
                  <input
                    type="text"
                    value={widgetForm.greetingText}
                    onChange={(e) => setWidgetForm({ ...widgetForm, greetingText: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    Mensaje Pre-llenado de WhatsApp
                  </label>
                  <input
                    type="text"
                    value={widgetForm.prefilledMessage}
                    onChange={(e) => setWidgetForm({ ...widgetForm, prefilledMessage: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2 flex items-center justify-between pt-2">
                  <button
                    type="submit"
                    disabled={isSavingWidget}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all"
                  >
                    {isSavingWidget ? 'Guardando...' : 'Guardar Configuración del Widget'}
                  </button>
                  <a
                    href={`${originUrl}/widget-demo.html`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                  >
                    <span>Abrir Página Demo del Widget</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Formulario Embebido para Landing Pages (Sin Redirección)</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Pega este bloque HTML en WordPress, Elementor, Shopify o cualquier landing page para capturar leads directo en el Inbox y disparar la automatización por WhatsApp sin sacar al usuario de tu web.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#090D16] text-white border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-indigo-400">
                      POST {originUrl}/api/leads/embed-form/{settings.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(embedFormHtml, 'embed_form')}
                      className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
                    >
                      {metaCopied === 'embed_form' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{metaCopied === 'embed_form' ? 'Copiado' : 'Copiar Formulario HTML'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-300 overflow-x-auto max-h-48 p-2.5 bg-black/40 rounded-lg leading-relaxed">
                    {embedFormHtml}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* 6. EXTERNAL CRM (ODOO / PERFEX) */}
          {activeTab === 'crm' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Database className="w-4 h-4 text-purple-500" />
                  <span>Sincronización con Odoo, Perfex CRM o API Externa</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Envía automáticamente los datos del prospecto cualificado y la cita confirmada al CRM del cliente.
                </p>
              </div>

              <form onSubmit={handleSaveCrm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Plataforma Destino
                    </label>
                    <select
                      value={crmForm.crmType}
                      onChange={(e) => setCrmForm({ ...crmForm, crmType: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                    >
                      <option value="odoo">Odoo CRM</option>
                      <option value="perfex">Perfex CRM</option>
                      <option value="custom">Webhook REST Genérico</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      URL del Endpoint / Webhook Receptor
                    </label>
                    <input
                      type="url"
                      value={crmForm.webhookUrl}
                      onChange={(e) => setCrmForm({ ...crmForm, webhookUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={crmForm.syncOnBooking}
                      onChange={(e) => setCrmForm({ ...crmForm, syncOnBooking: e.target.checked })}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                    />
                    <span>Disparar al agendar cita en calendario</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={crmForm.syncOnQualification}
                      onChange={(e) => setCrmForm({ ...crmForm, syncOnQualification: e.target.checked })}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                    />
                    <span>Disparar al completar cualificación</span>
                  </label>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSavingCrm}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all"
                  >
                    {isSavingCrm ? 'Guardando...' : 'Guardar Conexión CRM'}
                  </button>
                  <button
                    type="button"
                    onClick={handleTestCrm}
                    disabled={isTestingCrm || !crmForm.webhookUrl}
                    className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs transition-all flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {isTestingCrm ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                    <span>Enviar Ping de Prueba</span>
                  </button>
                </div>

                {crmTestResult && (
                  <div
                    className={`p-3 rounded-lg border text-xs ${
                      crmTestResult.success
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {crmTestResult.message}
                  </div>
                )}
              </form>
            </div>
          )}

          {/* 7. GOOGLE CALENDAR */}
          {activeTab === 'calendar' && (
            <div className="p-6 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-500" />
                  <span>Configuración de Google Calendar & Disponibilidad</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  El agente verifica los horarios hábiles configurados aquí antes de confirmar una videollamada o visita presencial.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveCalendar(calendarForm);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    URL de Reserva (Google Calendar Appointment Schedule o Calendly)
                  </label>
                  <input
                    type="url"
                    value={calendarForm.bookingUrl}
                    onChange={(e) => setCalendarForm({ ...calendarForm, bookingUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Ventana Horaria de Atención
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="time"
                        value={calendarForm.workingHours.start}
                        onChange={(e) =>
                          setCalendarForm({
                            ...calendarForm,
                            workingHours: { ...calendarForm.workingHours, start: e.target.value }
                          })
                        }
                        className="px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                      />
                      <span className="text-xs text-slate-400">a</span>
                      <input
                        type="time"
                        value={calendarForm.workingHours.end}
                        onChange={(e) =>
                          setCalendarForm({
                            ...calendarForm,
                            workingHours: { ...calendarForm.workingHours, end: e.target.value }
                          })
                        }
                        className="px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Duración por Cita
                    </label>
                    <select
                      value={calendarForm.meetingDurationMinutes}
                      onChange={(e) =>
                        setCalendarForm({
                          ...calendarForm,
                          meetingDurationMinutes: Number(e.target.value)
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                    >
                      <option value={15}>15 Minutos</option>
                      <option value={30}>30 Minutos</option>
                      <option value={45}>45 Minutos</option>
                      <option value={60}>60 Minutos</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all"
                >
                  Guardar Horarios de Calendario
                </button>
              </form>
            </div>
          )}

          {activeTab === 'quick_replies' && (
            <QuickRepliesManager
              quickReplies={settings.quickReplies || []}
              onSaveQuickReply={onSaveQuickReply || (async () => {})}
              onDeleteQuickReply={onDeleteQuickReply || (async () => {})}
              onResetDefaults={onResetQuickReplies || (async () => {})}
              sampleLeadName="Roberto Martínez"
              sampleCompanyName={settings.name || 'Tu Empresa'}
            />
          )}

          {activeTab === 'follow_up' && (
            <FollowUpDripManager
              followUp={settings.followUp || {
                enabled: true,
                excludedStages: ['cita_agendada', 'en_asesor', 'ganado'],
                steps: [
                  { id: 'step-1', delayHours: 24, message: '¡Hola {primer_nombre}! 👋 Noté que nos quedamos conversando ayer. ¿Pudiste revisar la información o te quedó alguna duda?', active: true },
                  { id: 'step-2', delayHours: 72, message: 'Hola {primer_nombre}, quería compartirte un dato rápido: varios de nuestros clientes empezaron con las mismas consultas y hoy automatizan el 80% de su atención con nosotros. ¿Te gustaría agendar una demo corta de 15 min sin compromiso?', active: true },
                  { id: 'step-3', delayHours: 168, message: 'Hola {primer_nombre}, no quiero ser invasivo. ¿Prefieres que pausemos tu consulta por ahora o te gustaría que conversemos la próxima semana? Un saludo cordial de parte del equipo de {empresa}.', active: true }
                ]
              }}
              onSaveFollowUp={onSaveFollowUp || (async () => {})}
              onRunCheck={onRunFollowUpCheck || (async () => ({ reactivatedCount: 0 }))}
              companyName={settings.name || 'Tu Empresa'}
            />
          )}

        </div>

      </div>
    </div>
  );
};
