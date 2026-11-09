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
  Sparkles, 
  RefreshCw,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Database,
  Code2
} from 'lucide-react';
import { 
  TenantSettings, 
  MetaSettings, 
  WidgetSettings, 
  ExternalCrmSettings, 
  CalendarSettings 
} from '../../types/arm';

interface IntegrationsHubProps {
  settings: TenantSettings;
  onSaveMeta: (meta: MetaSettings) => Promise<void>;
  onSaveWidget: (widget: WidgetSettings) => Promise<void>;
  onSaveCrm: (crm: ExternalCrmSettings) => Promise<void>;
  onSaveCalendar: (calendar: CalendarSettings) => Promise<void>;
  onTestCrmWebhook: (url: string) => Promise<{ success: boolean; status: number; message: string }>;
}

export const IntegrationsHub: React.FC<IntegrationsHubProps> = ({
  settings,
  onSaveMeta,
  onSaveWidget,
  onSaveCrm,
  onSaveCalendar,
  onTestCrmWebhook
}) => {
  const [activeTab, setActiveTab] = useState<
    'meta' | 'meta_ads' | 'google_ads' | 'tiktok_ads' | 'widget' | 'crm' | 'calendar'
  >('meta');

  // Meta Form State
  const [metaForm, setMetaForm] = useState<MetaSettings>(settings.meta);
  const [metaCopied, setMetaCopied] = useState<string | null>(null);
  const [isSavingMeta, setIsSavingMeta] = useState(false);

  // Widget Form State
  const [widgetForm, setWidgetForm] = useState<WidgetSettings>(settings.widget);
  const [widgetCopied, setWidgetCopied] = useState(false);
  const [isSavingWidget, setIsSavingWidget] = useState(false);

  // CRM Form State
  const [crmForm, setCrmForm] = useState<ExternalCrmSettings>(settings.crm);
  const [isSavingCrm, setIsSavingCrm] = useState(false);
  const [crmTestResult, setCrmTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [isTestingCrm, setIsTestingCrm] = useState(false);

  // Calendar Form State
  const [calendarForm, setCalendarForm] = useState<CalendarSettings>(settings.calendar);
  const [isSavingCalendar, setIsSavingCalendar] = useState(false);

  const originUrl = typeof window !== 'undefined' ? window.location.origin : 'https://tudominio.com';
  const webhookCallbackUrl = `${originUrl}/api/webhook/meta`;
  const adsIngestUrl = `${originUrl}/api/leads/ingest`;
  const widgetScriptTag = `<script src="${originUrl}/widget.js" data-tenant="${settings.id}" async></script>`;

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Share2 className="w-5 h-5 text-emerald-500" />
          <span>Hub de Conexiones & Canales</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Conecta tus canales de entrada (WhatsApp, Instagram, Web, TikTok, Ads) y tus canales de salida (Odoo, Perfex CRM, Google Calendar).
        </p>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
          {[
            { id: 'meta', label: 'Meta & WhatsApp Oficial' },
            { id: 'meta_ads', label: 'Meta Lead Ads (FB/IG)' },
            { id: 'google_ads', label: 'Google Ads' },
            { id: 'tiktok_ads', label: 'TikTok Ads' },
            { id: 'widget', label: 'Widget & Botón Web' },
            { id: 'crm', label: 'Sincronizar CRM (Odoo / Perfex)' },
            { id: 'calendar', label: 'Google Calendar' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: META & WHATSAPP OFFICIAL */}
      {activeTab === 'meta' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-200">
            <h4 className="font-bold flex items-center gap-1.5 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Modo Coexistencia Oficial de WhatsApp Soportado</span>
            </h4>
            <p>
              Tu número sigue funcionando en la app móvil física de WhatsApp Business (para llamadas y atención humana), mientras que la API oficial de Meta y el Agente de IA atienden y agendan en paralelo. Cero riesgo de bloqueo o baneo.
            </p>
          </div>

          {/* Webhook URLs to copy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Callback URL (Pégalo en Meta Developers):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={webhookCallbackUrl}
                  className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
                />
                <button
                  onClick={() => copyToClipboard(webhookCallbackUrl, 'url')}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                >
                  {metaCopied === 'url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{metaCopied === 'url' ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Verify Token (Pégalo en Meta Developers):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={metaForm.verifyToken || 'chatnova_arm_token_2026'}
                  className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
                />
                <button
                  onClick={() => copyToClipboard(metaForm.verifyToken || 'chatnova_arm_token_2026', 'token')}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                >
                  {metaCopied === 'token' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{metaCopied === 'token' ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Form Credentials */}
          <form onSubmit={handleSaveMeta} className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">
              Credenciales de Meta Cloud API
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Phone Number ID
                </label>
                <input
                  type="text"
                  value={metaForm.phoneNumberId}
                  onChange={(e) => setMetaForm({ ...metaForm, phoneNumberId: e.target.value })}
                  placeholder="Ej: 104829105829102"
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Business Account ID (WABA ID)
                </label>
                <input
                  type="text"
                  value={metaForm.wabaId}
                  onChange={(e) => setMetaForm({ ...metaForm, wabaId: e.target.value })}
                  placeholder="Ej: 295819284910294"
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                System User Permanent Access Token (Token de Acceso Permanente)
              </label>
              <input
                type="password"
                value={metaForm.accessToken}
                onChange={(e) => setMetaForm({ ...metaForm, accessToken: e.target.value })}
                placeholder="EAA..."
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isSavingMeta}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all"
            >
              {isSavingMeta ? 'Guardando...' : 'Guardar Credenciales de Meta'}
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: WIDGET WEB & BOTÓN FLOTANTE */}
      {activeTab === 'widget' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
              Configurador del Script Web para Clientes
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Permite que tus clientes elijan si quieren un botón flotante directo a WhatsApp o una ventana de chat inteligente embebida en su web.
            </p>
          </div>

          {/* Mode Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              onClick={() => setWidgetForm({ ...widgetForm, mode: 'whatsapp_button' })}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                widgetForm.mode === 'whatsapp_button'
                  ? 'border-amber-500 bg-amber-500/10'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Smartphone className="w-5 h-5 text-emerald-500" />
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  Opción A: Botón Flotante a WhatsApp
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Al hacer clic, abre WhatsApp en el móvil o WhatsApp Web con un mensaje de apertura pre-configurado para que la IA tome el control de inmediato.
              </p>
            </div>

            <div
              onClick={() => setWidgetForm({ ...widgetForm, mode: 'web_chat' })}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                widgetForm.mode === 'web_chat'
                  ? 'border-amber-500 bg-amber-500/10'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  Opción B: Chat Web Interactivo Embebido
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Abre una ventana flotante de chat en la misma página web del cliente conectada en tiempo real a Gemini para responder y agendar.
              </p>
            </div>
          </div>

          {/* Copy-Paste Embed Script */}
          <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-amber-400">
                Código para pegar en WordPress, Shopify o HTML (&lt;head&gt; o antes de &lt;/body&gt;):
              </span>
              <button
                onClick={() => copyToClipboard(widgetScriptTag, 'widget')}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                {widgetCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{widgetCopied ? '¡Copiado!' : 'Copiar Código'}</span>
              </button>
            </div>
            <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 bg-slate-950/80 rounded-lg">
              {widgetScriptTag}
            </pre>
          </div>

          {/* Widget Settings Form */}
          <form onSubmit={handleSaveWidget} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Número de WhatsApp (con código de país)
              </label>
              <input
                type="text"
                value={widgetForm.whatsappNumber}
                onChange={(e) => setWidgetForm({ ...widgetForm, whatsappNumber: e.target.value })}
                placeholder="Ej: +52 55 1234 5678"
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Texto del Botón / Título
              </label>
              <input
                type="text"
                value={widgetForm.buttonText}
                onChange={(e) => setWidgetForm({ ...widgetForm, buttonText: e.target.value })}
                placeholder="Ej: Chatear con un Asesor"
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Mensaje de Bienvenida Inicial
              </label>
              <input
                type="text"
                value={widgetForm.greetingText}
                onChange={(e) => setWidgetForm({ ...widgetForm, greetingText: e.target.value })}
                placeholder="Ej: ¡Hola! ¿Cómo podemos ayudarte hoy?"
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Mensaje Pre-llenado de WhatsApp
              </label>
              <input
                type="text"
                value={widgetForm.prefilledMessage}
                onChange={(e) => setWidgetForm({ ...widgetForm, prefilledMessage: e.target.value })}
                placeholder="Ej: Hola, vi su web y deseo agendar una llamada..."
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="md:col-span-2 flex items-center justify-between pt-2">
              <button
                type="submit"
                disabled={isSavingWidget}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all"
              >
                {isSavingWidget ? 'Guardando...' : 'Guardar Ajustes del Widget'}
              </button>

              <a
                href={`${originUrl}/widget-demo.html`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-blue-500 hover:underline font-bold"
              >
                <span>Probar Widget en Página de Prueba</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: EXTERNAL CRM SYNC (ODOO / PERFEX) */}
      {activeTab === 'crm' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-500" />
              <span>Sincronización con CRMs de Clientes (Odoo, Perfex CRM o Webhook)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cada vez que la IA cualifique a un prospecto o agende una cita, el sistema enviará los datos automáticamente a tu CRM actual vía Webhook / API.
            </p>
          </div>

          <form onSubmit={handleSaveCrm} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Tipo de CRM
                </label>
                <select
                  value={crmForm.crmType}
                  onChange={(e) => setCrmForm({ ...crmForm, crmType: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                >
                  <option value="odoo">Odoo CRM (Vía Automatizaciones / Webhook)</option>
                  <option value="perfex">Perfex CRM (Vía Webhook / Módulo API)</option>
                  <option value="custom">Cualquier otro CRM (Webhook JSON Genérico)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  URL del Webhook de tu CRM
                </label>
                <input
                  type="url"
                  value={crmForm.webhookUrl}
                  onChange={(e) => setCrmForm({ ...crmForm, webhookUrl: e.target.value })}
                  placeholder="https://tu-odoo.com/api/v1/leads/webhook o https://tu-perfex.com/api/leads"
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={crmForm.syncOnBooking}
                  onChange={(e) => setCrmForm({ ...crmForm, syncOnBooking: e.target.checked })}
                  className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                />
                <span>Sincronizar al Agendar Cita</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={crmForm.syncOnQualification}
                  onChange={(e) => setCrmForm({ ...crmForm, syncOnQualification: e.target.checked })}
                  className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                />
                <span>Sincronizar al Completar Cualificación</span>
              </label>
            </div>

            {/* Test Button & Result */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={isSavingCrm}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all"
              >
                {isSavingCrm ? 'Guardando...' : 'Guardar Configuración CRM'}
              </button>

              <button
                type="button"
                onClick={handleTestCrm}
                disabled={isTestingCrm || !crmForm.webhookUrl}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-bold text-xs transition-all flex items-center gap-1.5 disabled:opacity-50"
              >
                {isTestingCrm ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Probar Envío a mi CRM</span>
              </button>
            </div>

            {crmTestResult && (
              <div className={`p-3 rounded-xl border text-xs ${
                crmTestResult.success 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-200' 
                  : 'bg-red-500/10 border-red-500/20 text-red-800 dark:text-red-200'
              }`}>
                {crmTestResult.message}
              </div>
            )}
          </form>

          {/* Quick Guide */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <h5 className="font-bold text-slate-800 dark:text-slate-200">
              ¿Cómo funciona con Odoo y Perfex CRM?
            </h5>
            <p>
              • <strong>En Odoo:</strong> Crea una acción automatizada en el módulo CRM activada por Webhook para crear un lead (oportunidad) cuando reciba el JSON.
            </p>
            <p>
              • <strong>En Perfex CRM:</strong> Puedes usar el módulo oficial de API o un webhook entrante para insertar contactos y notas de llamada automáticamente.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: CALENDAR */}
      {activeTab === 'calendar' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>Configuración de Google Calendar y Agendamiento</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Define tu enlace de Google Calendar / Calendly para que la IA confirme citas y genere los accesos automáticamente.
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onSaveCalendar(calendarForm); }} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Enlace a tu Calendario (Google Calendar Appointment Schedule, Cal.com o Calendly)
              </label>
              <input
                type="url"
                value={calendarForm.bookingUrl}
                onChange={(e) => setCalendarForm({ ...calendarForm, bookingUrl: e.target.value })}
                placeholder="https://calendar.google.com/calendar/u/0/appointments/schedules/... o https://calendly.com/tu-empresa"
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                La IA ofrecerá turnos libres y enviará este enlace de confirmación directa al prospecto por WhatsApp o chat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Horario de Atención
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={calendarForm.workingHours.start}
                    onChange={(e) => setCalendarForm({
                      ...calendarForm,
                      workingHours: { ...calendarForm.workingHours, start: e.target.value }
                    })}
                    className="px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                  <span className="text-xs text-slate-400">a</span>
                  <input
                    type="time"
                    value={calendarForm.workingHours.end}
                    onChange={(e) => setCalendarForm({
                      ...calendarForm,
                      workingHours: { ...calendarForm.workingHours, end: e.target.value }
                    })}
                    className="px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Duración de la Llamada de Diagnóstico
                </label>
                <select
                  value={calendarForm.meetingDurationMinutes}
                  onChange={(e) => setCalendarForm({ ...calendarForm, meetingDurationMinutes: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value={15}>15 Minutos (Llamada Rápida)</option>
                  <option value={30}>30 Minutos (Asesoría Estándar)</option>
                  <option value={45}>45 Minutos</option>
                  <option value={60}>60 Minutos (Sesión Completa)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all"
            >
              Guardar Configuración de Calendario
            </button>
          </form>
        </div>
      )}

      {/* TAB: META LEAD ADS (FACEBOOK & INSTAGRAM) */}
      {activeTab === 'meta_ads' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                f
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Meta Lead Ads · Formularios Instantáneos de Facebook & Instagram
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Conecta los formularios de anuncios de Meta para que la IA le envíe un WhatsApp de bienvenida y cualificación al prospecto en menos de 3 segundos tras enviar el anuncio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Webhook URL para Meta Lead Ads:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${adsIngestUrl}?source=meta_ads`}
                  className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
                />
                <button
                  onClick={() => copyToClipboard(`${adsIngestUrl}?source=meta_ads`, 'meta_ads_url')}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                >
                  {metaCopied === 'meta_ads_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Verify Token (Clave Secreta):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value="chatnova_meta_ads_2026"
                  className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
                />
                <button
                  onClick={() => copyToClipboard('chatnova_meta_ads_2026', 'meta_ads_tok')}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                >
                  {metaCopied === 'meta_ads_tok' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
            <h5 className="font-bold text-slate-900 dark:text-white">Paso a Paso en Meta Business Suite:</h5>
            <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-400">
              <li>Ingresa a <strong>Meta Business Suite ➔ Todos los clientes potenciales ➔ Configuración de CRM</strong>.</li>
              <li>O en tu App de Meta Developers, añade el producto <strong>Webhooks</strong> y suscríbete al campo <code>leadgen</code> de tu página.</li>
              <li>Pega la Webhook URL y el Verify Token arriba indicados.</li>
              <li>Al recibir el lead, ChatNova ARM creará el contacto en la columna <em>1. Nuevo Prospecto</em> y activará la cualificación automática.</li>
            </ol>
          </div>
        </div>
      )}

      {/* TAB: GOOGLE ADS LEAD FORMS */}
      {activeTab === 'google_ads' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black text-sm">
                G
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Google Ads · Extensión de Formulario de Clientes Potenciales
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Recibe automáticamente a los prospectos que completan formularios en anuncios de búsqueda de Google, YouTube o campañas Máximo Rendimiento (Performance Max).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                URL de Webhook de Google Ads:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${adsIngestUrl}?source=google_ads`}
                  className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
                />
                <button
                  onClick={() => copyToClipboard(`${adsIngestUrl}?source=google_ads`, 'gads_url')}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                >
                  {metaCopied === 'gads_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Clave de Webhook de Google Ads (Key):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value="chatnova_google_key_2026"
                  className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
                />
                <button
                  onClick={() => copyToClipboard('chatnova_google_key_2026', 'gads_key')}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                >
                  {metaCopied === 'gads_key' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
            <h5 className="font-bold text-slate-900 dark:text-white">Paso a Paso en Google Ads:</h5>
            <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-400">
              <li>En Google Ads, abre tu campaña y ve a <strong>Recursos (Assets) ➔ Formularios de clientes potenciales</strong>.</li>
              <li>Despliega la sección <em>"Exportar clientes potenciales a través de un webhook"</em>.</li>
              <li>Pega la <strong>URL del webhook</strong> y la <strong>Clave del webhook</strong>.</li>
              <li>Pulsa el botón <strong>"Enviar datos de prueba"</strong> en Google Ads: verás el lead llegar de inmediato a tu bandeja de ChatNova ARM.</li>
            </ol>
          </div>
        </div>
      )}

      {/* TAB: TIKTOK ADS */}
      {activeTab === 'tiktok_ads' && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center font-bold text-sm">
                TK
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                TikTok Ads · Lead Generation
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Captura prospectos de tus anuncios de TikTok y conviértelos en citas en Google Calendar al instante.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Webhook URL para TikTok Ads (o vía Zapier/Make):
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={`${adsIngestUrl}?source=tiktok`}
                className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 font-mono text-slate-800 dark:text-slate-200"
              />
              <button
                onClick={() => copyToClipboard(`${adsIngestUrl}?source=tiktok`, 'tk_url')}
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition-all flex items-center gap-1"
              >
                {metaCopied === 'tk_url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar</span>
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
            <span className="text-xs font-mono text-amber-400">
              Ejemplo de payload JSON enviado a este webhook:
            </span>
            <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 bg-slate-950/80 rounded-lg">
{`{
  "fullName": "Alejandro Torres",
  "phone": "+525588990011",
  "email": "alejandro@correo.com",
  "channel": "tiktok",
  "campaignName": "Campaña Departamentos Preventa",
  "customData": {
    "budget": "$180,000 USD",
    "interest": "Preventa Riviera Maya"
  }
}`}
            </pre>
          </div>
        </div>
      )}

    </div>
  );
};
