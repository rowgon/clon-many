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
  Copy,
  Check,
  Smartphone,
  Sparkles,
  Zap,
  Clock,
  Key,
  Send,
  Lock,
  Layers,
  HelpCircle,
  Calendar,
  User,
  Activity,
  Flame,
} from 'lucide-react';

interface ChannelsManagerProps {
  tenant: TenantInfo;
  channelState: MetaChannelsState;
  onConnectFacebook: (data: Partial<MetaChannelsState>) => void;
  onDisconnect: () => void;
}

export const ChannelsManager: React.FC<ChannelsManagerProps> = ({
  tenant,
  channelState: channels,
  onConnectFacebook,
  onDisconnect,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Modals state
  const [activeModal, setActiveModal] = useState<'whatsapp' | 'instagram' | 'facebook' | null>(null);
  const [modalTab, setModalTab] = useState<'guide' | 'credentials' | 'test'>('guide');

  // WhatsApp form state
  const [waNumber, setWaNumber] = useState(channels.whatsappBusinessNumber || tenant.whatsappNumber || '');
  const [waPhoneNumberId, setWaPhoneNumberId] = useState(channels.whatsappPhoneNumberId || '');
  const [waWabaId, setWaWabaId] = useState(channels.whatsappWabaId || '');
  const [waAccessToken, setWaAccessToken] = useState(channels.whatsappAccessToken || '');
  const [waMode, setWaMode] = useState<'coexistence' | 'cloud_api' | 'ycloud'>(channels.whatsappMode || 'coexistence');
  const [isSavingWa, setIsSavingWa] = useState(false);

  // Instagram form state
  const [igHandle, setIgHandle] = useState(channels.instagramAccount || `@${tenant.id}`);
  const [igPageId, setIgPageId] = useState(channels.instagramPageId || '');
  const [igKeywords, setIgKeywords] = useState('PRECIO, INFO, CATÁLOGO, DISPONIBLE, QUIERO, PROMO');
  const [isSavingIg, setIsSavingIg] = useState(false);

  // Facebook form state
  const [fbPage, setFbPage] = useState(channels.facebookPageName || `${tenant.name} Oficial`);
  const [fbPageId, setFbPageId] = useState(channels.facebookPageId || '');
  const [fbAccessToken, setFbAccessToken] = useState(channels.facebookAccessToken || '');
  const [isSavingFb, setIsSavingFb] = useState(false);

  // Global & In-Modal Live AI Testing State
  const [testChannel, setTestChannel] = useState<'whatsapp' | 'instagram' | 'facebook'>('whatsapp');
  const [testSenderPhone, setTestSenderPhone] = useState('+584128013543');
  const [testSenderName, setTestSenderName] = useState('Carlos Mendoza');
  const [testMessageText, setTestMessageText] = useState('¡Hola! ¿Cuánto cuesta el servicio y tienen citas disponibles para mañana?');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    replyText: string;
    latencyMs: number;
    toolExecutions: any[];
    bookedAppointment: any;
    registeredLead: any;
  } | null>(null);
  const [testError, setTestError] = useState<string | null>(null);

  const webhookUrl = channels.webhookUrl || 'https://chatnova.gonrow.com/api/webhook/meta';
  const verifyToken = channels.verifyToken || 'chatnova_meta_verify_token_2026';

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Guardar WhatsApp
  const handleSaveWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingWa(true);
    await onConnectFacebook({
      whatsappBusinessNumber: waNumber,
      whatsappPhoneNumberId: waPhoneNumberId,
      whatsappWabaId: waWabaId,
      whatsappAccessToken: waAccessToken,
      whatsappMode: waMode,
      whatsappConnected: true,
      isConnected: true,
    });
    setIsSavingWa(false);
    setActiveModal(null);
  };

  // Guardar Instagram
  const handleSaveInstagram = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingIg(true);
    await onConnectFacebook({
      instagramAccount: igHandle.startsWith('@') ? igHandle : `@${igHandle}`,
      instagramPageId: igPageId,
      instagramConnected: true,
      isConnected: true,
    });
    setIsSavingIg(false);
    setActiveModal(null);
  };

  // Guardar Facebook
  const handleSaveFacebook = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingFb(true);
    await onConnectFacebook({
      facebookPageName: fbPage,
      facebookPageId: fbPageId,
      facebookAccessToken: fbAccessToken,
      facebookConnected: true,
      isConnected: true,
    });
    setIsSavingFb(false);
    setActiveModal(null);
  };

  // Desconectar canal individual
  const handleDisconnectChannel = async (channelKey: 'whatsapp' | 'instagram' | 'facebook') => {
    if (channelKey === 'whatsapp') {
      await onConnectFacebook({
        whatsappBusinessNumber: '',
        whatsappPhoneNumberId: '',
        whatsappAccessToken: '',
        whatsappConnected: false,
      });
      setWaNumber('');
    } else if (channelKey === 'instagram') {
      await onConnectFacebook({
        instagramAccount: '',
        instagramPageId: '',
        instagramConnected: false,
      });
      setIgHandle('');
    } else if (channelKey === 'facebook') {
      await onConnectFacebook({
        facebookPageName: '',
        facebookPageId: '',
        facebookAccessToken: '',
        facebookConnected: false,
      });
      setFbPage('');
    }
  };

  // Ejecutar prueba de mensaje en vivo con Gemini 3.8 Flash
  const handleRunAiTest = async (overrideMessage?: string) => {
    const textToSend = overrideMessage || testMessageText;
    if (!textToSend.trim()) return;

    setIsTesting(true);
    setTestError(null);
    setTestResult(null);

    try {
      const res = await fetch('/api/webhook/meta/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId: tenant.id,
          channel: testChannel,
          senderPhone: testSenderPhone,
          senderName: testSenderName,
          messageText: textToSend,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setTestResult({
          replyText: data.replyText,
          latencyMs: data.latencyMs,
          toolExecutions: data.toolExecutions || [],
          bookedAppointment: data.bookedAppointment,
          registeredLead: data.registeredLead,
        });
      } else {
        setTestError(data.error || 'No se pudo procesar la prueba');
      }
    } catch (err: any) {
      setTestError(err.message || 'Error de red al conectar con el motor de IA');
    } finally {
      setIsTesting(false);
    }
  };

  const isWaConnected = Boolean(channels.whatsappBusinessNumber || channels.whatsappConnected);
  const isIgConnected = Boolean(channels.instagramAccount || channels.instagramConnected);
  const isFbConnected = Boolean(channels.facebookPageName || channels.facebookConnected);

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-slate-800 dark:text-slate-100">
      {/* ================= HEADER PRINCIPAL ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#12141A] p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                <span>Paso 1: Conexión Oficial a Redes Sociales</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30">
                  META CLOUD API 2026
                </span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Conecta WhatsApp, Instagram y Facebook con la IA de <strong className="text-slate-700 dark:text-slate-200">{tenant.name}</strong>. Sin riesgos de baneo y con respuestas automáticas en tiempo real.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {channels.isConnected && (
            <button
              type="button"
              onClick={onDisconnect}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-rose-200 dark:border-rose-500/30 cursor-pointer transition-colors"
            >
              Desconectar Todo
            </button>
          )}
          <a
            href="https://developers.facebook.com/apps"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-white/10"
          >
            <span>Meta Developers Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* ================= BANNER EDUCATIVO: COEXISTENCIA OFICIAL VS CÓDIGOS QR PIRATAS ================= */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-indigo-50 dark:from-emerald-950/20 dark:via-teal-950/20 dark:to-indigo-950/20 border border-emerald-200 dark:border-emerald-500/30">
        <div className="flex flex-col sm:flex-row items-start gap-3.5">
          <div className="p-2 rounded-xl bg-emerald-600 text-white shrink-0 mt-0.5 shadow-sm">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-emerald-900 dark:text-emerald-300 font-extrabold text-sm">
                ¿Por qué ChatNova utiliza Coexistencia Oficial y NO códigos QR no oficiales?
              </strong>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white dark:bg-white/10 border border-emerald-300 dark:border-white/10 text-emerald-800 dark:text-emerald-200">
                Arquitectura Segura Anti-Baneo
              </span>
            </div>
            <p className="leading-relaxed">
              Escanear códigos QR con emuladores web piratas viola las políticas comerciales de Meta y causa la <strong>suspensión definitiva de tu número telefónico</strong>. En ChatNova implementamos la <strong>Coexistencia Oficial de Meta Cloud API / YCloud</strong>:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
              <div className="p-2.5 rounded-xl bg-white/80 dark:bg-black/30 border border-emerald-200/80 dark:border-white/10 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Tu teléfono físico sigue activo</strong> para atender llamadas, ver estados y contestar audios con tu app de WhatsApp Business.</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 dark:bg-black/30 border border-emerald-200/80 dark:border-white/10 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>La IA responde en paralelo 24/7</strong> atendiendo dudas, precios y agendando citas en menos de 10 segundos.</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 dark:bg-black/30 border border-emerald-200/80 dark:border-white/10 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>0% riesgo de baneo</strong> y sin caídas por desconexión de sesión web.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= DATOS GLOBALES DEL WEBHOOK (1-CLICK COPY) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Webhook URL */}
        <div className="bg-white dark:bg-[#12141A] p-4 rounded-xl border border-slate-200 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              URL de Webhook Oficial de Meta (Callback URL)
            </span>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-500/20">
              Activo en Coolify / SSL
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={webhookUrl}
              className="flex-1 px-3 py-1.5 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={() => handleCopy('webhookUrl', webhookUrl)}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer shadow-xs transition-colors"
            >
              {copiedKey === 'webhookUrl' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'webhookUrl' ? 'Copiado' : 'Copiar URL'}</span>
            </button>
          </div>
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/20 text-[11px] text-indigo-900 dark:text-indigo-200 flex items-start gap-1.5">
            <span className="font-bold shrink-0">📍 Callback URL:</span>
            <span>
              Es la dirección de nuestro servidor ChatNova. Cópiala y pégala en Meta for Developers en la casilla que dice <em>"URL de devolución de llamada"</em>.
            </span>
          </div>
        </div>

        {/* Verify Token */}
        <div className="bg-white dark:bg-[#12141A] p-4 rounded-xl border border-slate-200 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Token de Verificación (Verify Token)
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              hub.verify_token
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={verifyToken}
              className="flex-1 px-3 py-1.5 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={() => handleCopy('verifyToken', verifyToken)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 dark:bg-white/10 dark:hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer shadow-xs transition-colors"
            >
              {copiedKey === 'verifyToken' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'verifyToken' ? 'Copiado' : 'Copiar Token'}</span>
            </button>
          </div>
          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/20 text-[11px] text-emerald-900 dark:text-emerald-200 flex items-start gap-1.5">
            <span className="font-bold shrink-0">🔑 ¿De dónde sale este token?</span>
            <span>
              <strong>¡Es 100% de nosotros (ChatNova)!</strong> Es una clave secreta que definimos en nuestro servidor para validar que es Meta quien se conecta. <strong>No tienes que buscarlo en ningún lado</strong>: solo haz clic en <strong>"Copiar Token"</strong> y pégalo en la casilla de Meta Developers.
            </span>
          </div>
        </div>
      </div>

      {/* ================= LOS 3 CANALES PRINCIPALES ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* CARD 1: WHATSAPP BUSINESS */}
        <div className="bg-white dark:bg-[#12141A] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border flex items-center gap-1 ${
                  isWaConnected
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-500/30'
                    : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/10'
                }`}
              >
                {isWaConnected ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <AlertCircle className="w-3 h-3 text-slate-400" />}
                {isWaConnected ? 'Activo · Coexistencia' : 'Por Conectar'}
              </span>
            </div>

            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>WhatsApp Business</span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300">
                  Cero Baneo
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Coexistencia con tu teléfono móvil. La IA atiende en paralelo 24/7 sin que pierdas tu aplicación de WhatsApp Business.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B0C0E] border border-slate-200 dark:border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Número Comercial:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {channels.whatsappBusinessNumber || tenant.whatsappNumber || 'Sin configurar'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Phone Number ID:</span>
                <span className="font-mono text-[11px] text-slate-800 dark:text-slate-200">
                  {channels.whatsappPhoneNumberId ? `${channels.whatsappPhoneNumberId.slice(0, 8)}...` : 'No asignado'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Modo de Operación:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 text-[11px]">
                  Coexistencia Oficial
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveModal('whatsapp');
                setModalTab('guide');
              }}
              className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{isWaConnected ? 'Gestionar WhatsApp' : 'Conectar WhatsApp'}</span>
            </button>
            {isWaConnected && (
              <button
                type="button"
                onClick={() => handleDisconnectChannel('whatsapp')}
                className="px-3 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-slate-200 dark:border-white/10 cursor-pointer"
                title="Desconectar WhatsApp"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* CARD 2: INSTAGRAM PROFESIONAL */}
        <div className="bg-white dark:bg-[#12141A] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-pink-50 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-500/20 flex items-center justify-center text-pink-600 dark:text-pink-400">
                <Instagram className="w-6 h-6" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border flex items-center gap-1 ${
                  isIgConnected
                    ? 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-400 dark:border-pink-500/30'
                    : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/10'
                }`}
              >
                {isIgConnected ? <CheckCircle2 className="w-3 h-3 text-pink-600" /> : <AlertCircle className="w-3 h-3 text-slate-400" />}
                {isIgConnected ? 'Activo · OpenReply' : 'Por Conectar'}
              </span>
            </div>

            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>Instagram Profesional</span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-pink-100 dark:bg-pink-900/40 text-pink-800 dark:text-pink-300">
                  DMs & Reels
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Respuesta automática a DMs y conversión de comentarios en Reels a mensajes privados (Comment-to-DM).
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B0C0E] border border-slate-200 dark:border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Usuario Instagram:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {channels.instagramAccount || 'Sin configurar'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Auto-DM Comentarios:</span>
                <span className="text-pink-600 dark:text-pink-400 font-bold text-[11px]">
                  PRECIO, INFO, QUIERO
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Permisos de Mensajes:</span>
                <span className="text-slate-700 dark:text-slate-300 font-medium text-[11px]">
                  Habilitado en App
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveModal('instagram');
                setModalTab('guide');
              }}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-95 text-white text-xs font-bold shadow-xs cursor-pointer transition-opacity flex items-center justify-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{isIgConnected ? 'Gestionar Instagram' : 'Conectar Instagram'}</span>
            </button>
            {isIgConnected && (
              <button
                type="button"
                onClick={() => handleDisconnectChannel('instagram')}
                className="px-3 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-slate-200 dark:border-white/10 cursor-pointer"
                title="Desconectar Instagram"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* CARD 3: FACEBOOK FANPAGE */}
        <div className="bg-white dark:bg-[#12141A] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Facebook className="w-6 h-6" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border flex items-center gap-1 ${
                  isFbConnected
                    ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-500/30'
                    : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/10'
                }`}
              >
                {isFbConnected ? <CheckCircle2 className="w-3 h-3 text-blue-600" /> : <AlertCircle className="w-3 h-3 text-slate-400" />}
                {isFbConnected ? 'Activo · Messenger' : 'Por Conectar'}
              </span>
            </div>

            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>Facebook Fanpage</span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300">
                  Messenger & Ads
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Atención en Messenger y recepción de prospectos directos de campañas de anuncios Click-to-Message.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B0C0E] border border-slate-200 dark:border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Página Vinculada:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {channels.facebookPageName || `${tenant.name} Oficial`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Facebook Page ID:</span>
                <span className="font-mono text-[11px] text-slate-800 dark:text-slate-200">
                  {channels.facebookPageId || 'No asignado'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Tráfico de Anuncios:</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold text-[11px]">
                  Click-to-Messenger Listo
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveModal('facebook');
                setModalTab('guide');
              }}
              className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>{isFbConnected ? 'Gestionar Fanpage' : 'Conectar Fanpage'}</span>
            </button>
            {isFbConnected && (
              <button
                type="button"
                onClick={() => handleDisconnectChannel('facebook')}
                className="px-3 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-slate-200 dark:border-white/10 cursor-pointer"
                title="Desconectar Facebook"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ================= CONSOLA INTERACTIVA DE PRUEBA EN VIVO CON IA ================= */}
      <div className="bg-white dark:bg-[#12141A] rounded-2xl border border-slate-200 dark:border-white/10 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Consola de Verificación en Vivo del Asistente IA</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  GEMINI 3.8 FLASH + CALENDAR
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Prueba exactamente cómo responderá tu agente a los mensajes entrantes de cada red social, verifica la velocidad y el registro de citas.
              </p>
            </div>
          </div>

          {/* Selector de canal a simular */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 p-1 rounded-xl border border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setTestChannel('whatsapp')}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                testChannel === 'whatsapp'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <MessageCircle className="w-3 h-3" />
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => setTestChannel('instagram')}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                testChannel === 'instagram'
                  ? 'bg-pink-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Instagram className="w-3 h-3" />
              <span>Instagram</span>
            </button>
            <button
              type="button"
              onClick={() => setTestChannel('facebook')}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                testChannel === 'facebook'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Facebook className="w-3 h-3" />
              <span>Messenger</span>
            </button>
          </div>
        </div>

        {/* Botones de mensajes rápidos de prueba */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Mensajes Rápidos de Prueba (Haz clic para enviar):
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              '¿Tienen citas disponibles para mañana?',
              '¿Cuáles son sus precios y servicios?',
              'Hola, quiero informes de su atención',
              'Quiero agendar cita a las 11:00 AM mi nombre es Carlos Pérez correo carlos@ejemplo.com y teléfono +584128013543',
            ].map((quickText, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setTestMessageText(quickText);
                  handleRunAiTest(quickText);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-[11px] text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-white/10 cursor-pointer transition-colors text-left"
              >
                "{quickText}"
              </button>
            ))}
          </div>
        </div>

        {/* Input de mensaje personalizado */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
          <div className="md:col-span-1">
            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              Nombre de Prospecto
            </label>
            <input
              type="text"
              value={testSenderName}
              onChange={(e) => setTestSenderName(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              Teléfono / Identificador
            </label>
            <input
              type="text"
              value={testSenderPhone}
              onChange={(e) => setTestSenderPhone(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              Mensaje entrante del cliente
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={testMessageText}
                onChange={(e) => setTestMessageText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRunAiTest()}
                placeholder="Escribe lo que el cliente diría..."
                className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => handleRunAiTest()}
                disabled={isTesting}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs disabled:opacity-50 transition-colors"
              >
                {isTesting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>{isTesting ? 'Analizando...' : 'Enviar Prueba'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Error si ocurre */}
        {testError && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{testError}</span>
          </div>
        )}

        {/* Resultado del test */}
        {testResult && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0C0E] border border-slate-200 dark:border-white/10 space-y-3 animate-in fade-in duration-200">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  Respuesta Generada por IA ({tenant.name}):
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                  {testChannel.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-emerald-500" />
                  Latencia: <strong className="text-slate-800 dark:text-slate-200">{testResult.latencyMs}ms</strong>
                </span>
                {testResult.toolExecutions.length > 0 && (
                  <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-bold">
                    <Zap className="w-3 h-3" />
                    {testResult.toolExecutions.length} Herramientas ejecutadas
                  </span>
                )}
              </div>
            </div>

            {/* Texto de la respuesta */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#181B22] border border-slate-200 dark:border-white/10 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed shadow-xs">
              {testResult.replyText}
            </div>

            {/* Badges de Herramientas y CRM */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-medium">
                  <User className="w-3.5 h-3.5" />
                  Lead en CRM: <strong>{testResult.registeredLead?.fullName || testSenderName}</strong>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-200/60 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-200">
                  {testResult.registeredLead?.crmStage || 'Mensaje Entrante'}
                </span>
              </div>

              {testResult.bookedAppointment ? (
                <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-indigo-800 dark:text-indigo-300 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    ¡Cita Agendada en Calendario!
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-200/60 dark:bg-indigo-900/40 text-indigo-900 dark:text-indigo-200 font-mono">
                    {testResult.bookedAppointment.startDateTime}
                  </span>
                </div>
              ) : (
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Disponibilidad consultada
                  </span>
                  <span className="text-[10px] font-mono">
                    Slots listos
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ================= MODAL DEDICADO POR CANAL ================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#12141A] border border-slate-200 dark:border-white/15 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-slate-900 dark:text-white flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div
              className={`px-6 py-4 text-white flex items-center justify-between shadow-xs ${
                activeModal === 'whatsapp'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
                  : activeModal === 'instagram'
                  ? 'bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  {activeModal === 'whatsapp' && <MessageCircle className="w-5 h-5" />}
                  {activeModal === 'instagram' && <Instagram className="w-5 h-5" />}
                  {activeModal === 'facebook' && <Facebook className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-extrabold text-sm tracking-tight flex items-center gap-2">
                    <span>
                      {activeModal === 'whatsapp' && 'Conectar WhatsApp Business (Coexistencia Oficial)'}
                      {activeModal === 'instagram' && 'Conectar Instagram Profesional (DMs & Reels)'}
                      {activeModal === 'facebook' && 'Conectar Facebook Fanpage (Messenger & Ads)'}
                    </span>
                  </h3>
                  <p className="text-[11px] opacity-90">
                    {activeModal === 'whatsapp' && 'Conserva tu teléfono móvil activo y conecta la IA en paralelo'}
                    {activeModal === 'instagram' && 'Automatiza respuestas a DMs y comentarios en publicaciones'}
                    {activeModal === 'facebook' && 'Atención continua en Messenger y captación de anuncios'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-white/80 hover:text-white font-black text-sm px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-200 dark:border-white/10 px-6 pt-3 gap-3 bg-slate-50 dark:bg-[#0B0C0E]">
              <button
                type="button"
                onClick={() => setModalTab('guide')}
                className={`pb-2.5 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
                  modalTab === 'guide'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                1. Guía Paso a Paso
              </button>
              <button
                type="button"
                onClick={() => setModalTab('credentials')}
                className={`pb-2.5 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
                  modalTab === 'credentials'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                2. Configurar Credenciales
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalTab('test');
                  setTestChannel(activeModal);
                }}
                className={`pb-2.5 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
                  modalTab === 'test'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                3. Probar con IA en Vivo
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* TAB 1: GUÍA PASO A PASO */}
              {modalTab === 'guide' && (
                <div className="space-y-4">
                  {activeModal === 'whatsapp' && (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/20 text-emerald-900 dark:text-emerald-200 space-y-1">
                        <strong>¿Cómo funciona la Coexistencia Oficial?</strong>
                        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                          A diferencia de los códigos QR (que te desconectan o provocan que Meta bloquee tu chip), la Coexistencia Oficial se activa vinculando tu número en el portal de desarrolladores de Meta. Tu teléfono físico sigue sonando para llamadas y mensajes personales, mientras la IA responde a prospectos 24/7.
                        </p>
                      </div>

                      <ol className="list-decimal list-inside space-y-2.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                        <li>
                          Inicia sesión en{' '}
                          <a href="https://developers.facebook.com" target="_blank" rel="noreferrer" className="text-indigo-600 font-bold underline">
                            Meta for Developers
                          </a>{' '}
                          y crea una aplicación de tipo <strong>Negocios</strong>.
                        </li>
                        <li>
                          Agrega el producto <strong>WhatsApp</strong> en el menú lateral.
                        </li>
                        <li>
                          Ve a <strong>WhatsApp &rarr; Configuración &rarr; Webhook</strong> y haz clic en Editar:
                          <div className="mt-2 space-y-2 p-3 bg-slate-50 dark:bg-[#0B0C0E] rounded-xl border border-slate-200 dark:border-white/10 font-mono text-[11px]">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">URL del webhook:</span>
                              <button
                                type="button"
                                onClick={() => handleCopy('waUrl', webhookUrl)}
                                className="text-indigo-600 font-bold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedKey === 'waUrl' ? 'Copiado' : 'Copiar URL'}
                              </button>
                            </div>
                            <div className="text-slate-900 dark:text-white select-all">{webhookUrl}</div>
                            <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-white/10">
                              <span className="text-slate-500">Token de verificación:</span>
                              <button
                                type="button"
                                onClick={() => handleCopy('waToken', verifyToken)}
                                className="text-indigo-600 font-bold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedKey === 'waToken' ? 'Copiado' : 'Copiar Token'}
                              </button>
                            </div>
                            <div className="text-slate-900 dark:text-white select-all">{verifyToken}</div>
                          </div>
                        </li>
                        <li>
                          En los campos del Webhook, marca la casilla de suscripción <strong>messages</strong>.
                        </li>
                        <li>
                          Ve a la pestaña <strong>2. Configurar Credenciales</strong> de este modal y pega tu Número, Phone Number ID y Token de acceso.
                        </li>
                      </ol>
                    </div>
                  )}

                  {activeModal === 'instagram' && (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-pink-50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-500/20 text-pink-900 dark:text-pink-200 space-y-1">
                        <strong>Requisitos Previos de Meta para Instagram:</strong>
                        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                          Tu cuenta de Instagram debe ser <strong>Profesional (Empresa o Creador)</strong> y estar conectada a tu Fanpage de Facebook.
                        </p>
                      </div>

                      <ol className="list-decimal list-inside space-y-2.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                        <li>
                          <strong>Paso crítico en tu celular:</strong> Abre la app de Instagram en tu teléfono &rarr; Perfil &rarr; Menú (≡) &rarr; Configuración y Privacidad &rarr; <strong>Mensajes y respuestas a historias</strong> &rarr; <strong>Activar "Permitir acceso a mensajes"</strong>. (Sin este paso, Meta no enviará los mensajes a la IA).
                        </li>
                        <li>
                          En Meta for Developers, agrega el producto <strong>Instagram Graph API</strong> o <strong>Webhooks</strong>.
                        </li>
                        <li>
                          Configura la URL de Webhook y el Verify Token (iguales a los de arriba) y suscribe el campo <strong>messages</strong> y <strong>messaging_postbacks</strong>.
                        </li>
                        <li>
                          Pasa a la pestaña <strong>2. Configurar Credenciales</strong> para guardar tu @usuario.
                        </li>
                      </ol>
                    </div>
                  )}

                  {activeModal === 'facebook' && (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/20 text-blue-900 dark:text-blue-200 space-y-1">
                        <strong>Atención Directa en Messenger & Anuncios:</strong>
                        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                          Cada mensaje recibido en la Fanpage o proveniente de un anuncio publicitario de Facebook será atendido en tiempo real por el asistente de ChatNova.
                        </p>
                      </div>

                      <ol className="list-decimal list-inside space-y-2.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                        <li>
                          En Meta for Developers, agrega el producto <strong>Messenger</strong>.
                        </li>
                        <li>
                          En Configuración de Webhook de Messenger, pega la URL y el Token de verificación.
                        </li>
                        <li>
                          Selecciona tu Página de Facebook y haz clic en <strong>Suscribir</strong> al evento <strong>messages</strong>.
                        </li>
                        <li>
                          Guarda el nombre y Page ID en la pestaña <strong>2. Configurar Credenciales</strong>.
                        </li>
                      </ol>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setModalTab('credentials')}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer shadow-xs transition-colors"
                    >
                      Continuar a Configurar Credenciales &rarr;
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: CREDENCIALES */}
              {modalTab === 'credentials' && (
                <div>
                  {activeModal === 'whatsapp' && (
                    <form onSubmit={handleSaveWhatsApp} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          1. Número de WhatsApp Comercial
                        </label>
                        <input
                          type="text"
                          required
                          value={waNumber}
                          onChange={(e) => setWaNumber(e.target.value)}
                          placeholder="Ej: +58 412 801-3543"
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                        <p className="text-[10px] text-slate-500 mt-1">
                          Incluye el código de país (ej. +58 para Venezuela, +1 para EE.UU.).
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          2. Identificador de Número de Teléfono (Phone Number ID de Meta)
                        </label>
                        <input
                          type="text"
                          value={waPhoneNumberId}
                          onChange={(e) => setWaPhoneNumberId(e.target.value)}
                          placeholder="Ej: 104829104928374 (Encontrado en developers.facebook.com)"
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          3. Token de Acceso Permanente (Bearer Token)
                        </label>
                        <input
                          type="password"
                          value={waAccessToken}
                          onChange={(e) => setWaAccessToken(e.target.value)}
                          placeholder="EAA..."
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                        <p className="text-[10px] text-slate-500 mt-1">
                          Token de Usuario del Sistema generado en Meta Business Suite o YCloud API Key.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          4. Modo de Conexión
                        </label>
                        <select
                          value={waMode}
                          onChange={(e) => setWaMode(e.target.value as any)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        >
                          <option value="coexistence">Coexistencia Oficial (App en móvil + IA paralela en Cloud)</option>
                          <option value="cloud_api">Meta Cloud API Directa (Línea virtual dedicada)</option>
                          <option value="ycloud">Modo YCloud BSP (Conexión asistida)</option>
                        </select>
                      </div>

                      <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingWa}
                          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isSavingWa ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                          <span>Guardar y Conectar WhatsApp</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {activeModal === 'instagram' && (
                    <form onSubmit={handleSaveInstagram} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          1. Usuario de Instagram Profesional
                        </label>
                        <input
                          type="text"
                          required
                          value={igHandle}
                          onChange={(e) => setIgHandle(e.target.value)}
                          placeholder="Ej: @minegocio.ve"
                          className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          2. Identificador de Página Vinculada (Page ID)
                        </label>
                        <input
                          type="text"
                          value={igPageId}
                          onChange={(e) => setIgPageId(e.target.value)}
                          placeholder="Ej: 109283746591023"
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          3. Palabras Clave de Auto-Respuesta en Reels (Comment-to-DM)
                        </label>
                        <input
                          type="text"
                          value={igKeywords}
                          onChange={(e) => setIgKeywords(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                        <p className="text-[10px] text-slate-500 mt-1">
                          Cuando alguien comente estas palabras en tus publicaciones, la IA le enviará un DM privado de inmediato.
                        </p>
                      </div>

                      <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingIg}
                          className="px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isSavingIg ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                          <span>Guardar y Conectar Instagram</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {activeModal === 'facebook' && (
                    <form onSubmit={handleSaveFacebook} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          1. Nombre de la Página de Facebook (Fanpage)
                        </label>
                        <input
                          type="text"
                          required
                          value={fbPage}
                          onChange={(e) => setFbPage(e.target.value)}
                          placeholder="Ej: Clínica Dental Central"
                          className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          2. Identificador de Página de Facebook (Page ID)
                        </label>
                        <input
                          type="text"
                          value={fbPageId}
                          onChange={(e) => setFbPageId(e.target.value)}
                          placeholder="Ej: 9817234651928"
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          3. Token de Acceso de la Página (Page Access Token)
                        </label>
                        <input
                          type="password"
                          value={fbAccessToken}
                          onChange={(e) => setFbAccessToken(e.target.value)}
                          placeholder="EAA..."
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-[#0B0C0E] border border-slate-300 dark:border-white/10 rounded-xl"
                        />
                      </div>

                      <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingFb}
                          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isSavingFb ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                          <span>Guardar y Conectar Fanpage</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 3: PROBAR EN VIVO */}
              {modalTab === 'test' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B0C0E] border border-slate-200 dark:border-white/10 space-y-2">
                    <span className="font-bold text-slate-900 dark:text-white block">
                      Enviar mensaje simulado a través de {activeModal?.toUpperCase()}
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={testMessageText}
                        onChange={(e) => setTestMessageText(e.target.value)}
                        placeholder="Escribe tu consulta..."
                        className="flex-1 px-3 py-2 text-xs bg-white dark:bg-[#12141A] border border-slate-300 dark:border-white/10 rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => handleRunAiTest()}
                        disabled={isTesting}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {isTesting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                        <span>Probar</span>
                      </button>
                    </div>
                  </div>

                  {testResult && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0C0E] border border-slate-200 dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-bold text-emerald-600">✓ Respuesta de Gemini 3.8 Flash:</span>
                        <span>{testResult.latencyMs}ms</span>
                      </div>
                      <p className="p-3 rounded-lg bg-white dark:bg-[#12141A] border border-slate-200 dark:border-white/10 leading-relaxed text-slate-800 dark:text-slate-200">
                        {testResult.replyText}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
