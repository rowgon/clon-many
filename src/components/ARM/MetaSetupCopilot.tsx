import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  CheckCircle2,
  Copy,
  KeyRound,
  Smartphone,
  Webhook,
  ShieldCheck
} from 'lucide-react';

interface MetaSetupCopilotProps {
  isOpen: boolean;
  onClose: () => void;
  brandName?: string;
  verifyToken?: string;
  metaAdsVerifyToken?: string;
}

interface CopilotMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  engine?: string;
}

const QUICK_QUESTIONS = [
  '¿Dónde saco el Phone Number ID y WABA ID?',
  '¿Cómo genero un Token Permanente que no expire?',
  '¿Cómo funciona el Modo Coexistencia en mi celular?',
  '¿Cómo configuro el Webhook en Meta Developers?',
  'Me da Error 190 o el Webhook no verifica'
];

function getLocalMetaCopilotReply(
  question: string,
  verifyToken: string,
  metaAdsVerifyToken: string,
  brandName: string
): string {
  const q = question.toLowerCase();

  if (q.includes('phone number') || q.includes('waba') || q.includes('id')) {
    return [
      'Para obtener tu **Phone Number ID** y **WABA ID** en Meta:',
      '1. Entra a **developers.facebook.com** e inicia sesión con el Facebook administrador del negocio.',
      '2. Haz clic en **Mis Apps ➔ Crear App** ➔ Selecciona tipo **Negocios (Business)**.',
      '3. En el menú izquierdo agrega el producto **WhatsApp** y entra a **Configuración de la API**.',
      '4. Ahí verás dos códigos numéricos largos: **Identificador de número de teléfono (Phone Number ID)** e **Identificador de la cuenta de WhatsApp Business (WABA ID)**.',
      `5. Cópialos y pégalos en **Hub de Conexiones ➔ WhatsApp Cloud API** dentro de ${brandName}.`
    ].join('\n');
  }

  if (q.includes('token') || q.includes('permanente') || q.includes('190') || q.includes('expir')) {
    return [
      'El token temporal de prueba expira cada 24 horas (Error 190). Para generar un **Token Permanente**:',
      '1. Entra a **business.facebook.com** ➔ **Configuración del negocio** (ícono de engranaje).',
      '2. Ve a **Usuarios ➔ Usuarios del sistema** y haz clic en **Agregar** (rol **Administrador**).',
      '3. Haz clic en **Agregar activos** ➔ selecciona tu **App** y tu **Cuenta de WhatsApp Business** con control total.',
      '4. Pulsa **Generar nuevo token**, selecciona tu App, marca vencimiento **Nunca** y activa los permisos `whatsapp_business_messaging` y `whatsapp_business_management`.',
      '5. Copia ese token (`EAAG...`) y pégalo en **Token de Acceso Permanente**.'
    ].join('\n');
  }

  if (q.includes('coexist') || q.includes('celular') || q.includes('teléfono') || q.includes('qr')) {
    return [
      'El **Modo Coexistencia Oficial de Meta** evita bloqueos (cero códigos QR piratas) y funciona así:',
      '• La IA responde textos y agenda citas 24/7 directamente desde la API oficial de Meta.',
      '• Tú o tu equipo mantienen la app oficial **WhatsApp Business** abierta en el teléfono para ver chats, enviar notas de voz humanas o contestar llamadas.',
      '• En **Hub de Conexiones ➔ WhatsApp Cloud API**, asegúrate de dejar activo el switch **Modo Coexistencia Móvil**.'
    ].join('\n');
  }

  if (q.includes('webhook') || q.includes('verifica') || q.includes('callback') || q.includes('ads')) {
    return [
      'Para conectar el **Webhook** en Meta Developers:',
      '1. En tu App de `developers.facebook.com`, ve a **WhatsApp ➔ Configuración ➔ Webhook ➔ Editar**.',
      '2. En **URL de devolución de llamada (Callback URL)** pega tu dominio HTTPS terminado en `/api/webhook/whatsapp` (o `/api/webhook/meta-ads` para formularios de Meta Lead Ads).',
      `3. En **Token de verificación (Verify Token)** pega exactamente: \`${verifyToken}\` (para Meta Ads: \`${metaAdsVerifyToken}\`).`,
      '4. Guarda y haz clic en **Administrar** para suscribir el campo **`messages`** (y **`leadgen`** en Meta Ads).'
    ].join('\n');
  }

  return [
    `Soy tu **Copiloto de Configuración Meta & WhatsApp** en ${brandName}.`,
    'Puedo guiarte paso a paso en:',
    '• Cómo crear tu App en `developers.facebook.com` y sacar el **Phone Number ID** / **WABA ID**.',
    '• Cómo generar un **Token Permanente** en `business.facebook.com` para evitar el Error 190.',
    '• Cómo configurar **Webhooks** de WhatsApp y Meta Lead Ads.',
    '• Cómo usar el **Modo Coexistencia** sin perder WhatsApp Business en tu celular.',
    '',
    'Haz clic en cualquiera de los botones rápidos de arriba o escríbeme tu duda exacta.'
  ].join('\n');
}

export const MetaSetupCopilot: React.FC<MetaSetupCopilotProps> = ({
  isOpen,
  onClose,
  brandName = 'A4R ARM',
  verifyToken = 'a4r_arm_token_2026',
  metaAdsVerifyToken = 'a4r_meta_ads_2026'
}) => {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `¡Hola! Soy tu **Copiloto de Configuración Meta & WhatsApp**.\n\nDime en qué paso estás dentro de \`developers.facebook.com\` o \`business.facebook.com\` y te guío al instante.`,
      engine: 'Asistente Meta/WhatsApp'
    }
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showMuseConfig, setShowMuseConfig] = useState(false);
  const [museApiKey, setMuseApiKey] = useState(() => {
    try {
      return localStorage.getItem('meta_muse_api_key') || '';
    } catch {
      return '';
    }
  });
  const [copiedToken, setCopiedToken] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSaveMuseKey = (val: string) => {
    setMuseApiKey(val);
    try {
      localStorage.setItem('meta_muse_api_key', val.trim());
    } catch {
      // ignore
    }
  };

  const handleCopyVerifyToken = () => {
    navigator.clipboard.writeText(verifyToken);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 1800);
  };

  const handleAsk = async (questionText?: string) => {
    const q = (questionText ?? input).trim();
    if (!q || isSending) return;

    const userMsg: CopilotMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setIsSending(true);

    try {
      const resp = await fetch('/api/assistant/meta-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          brandName,
          verifyToken,
          metaAdsVerifyToken,
          museApiKey: museApiKey.trim() || undefined,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text }))
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data.reply) {
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              text: data.reply,
              engine: data.engine || 'Asistente IA'
            }
          ]);
          setIsSending(false);
          return;
        }
      }
    } catch {
      // fallback to deterministic local guide
    }

    const localReply = getLocalMetaCopilotReply(q, verifyToken, metaAdsVerifyToken, brandName);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: localReply,
        engine: 'Guía Inteligente $0'
      }
    ]);
    setIsSending(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/70 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Copiloto de Configuración Meta y WhatsApp"
    >
      <div className="w-full max-w-md h-full bg-white dark:bg-[#0D121C] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-3 bg-gradient-to-r from-emerald-500/10 via-blue-500/5 to-transparent">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                Copiloto Meta &amp; WhatsApp
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Guía instantánea para API, Tokens y Webhooks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowMuseConfig((v) => !v)}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                museApiKey.trim()
                  ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
              title="Configurar motor Meta Muse (muse.ai) o Gemini"
            >
              {museApiKey.trim() ? 'Meta Muse Activo' : 'Motor IA'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Optional Meta Muse (muse.ai) API Key Panel */}
        {showMuseConfig && (
          <div className="px-4 py-3 bg-blue-50/70 dark:bg-blue-950/25 border-b border-blue-200/80 dark:border-blue-800/40 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                <span>API Key de Meta Muse (muse.ai) — Opcional</span>
              </span>
              <span className="text-[10px] text-slate-500">Auto: Gemini / Guía $0</span>
            </div>
            <input
              type="password"
              value={museApiKey}
              onChange={(e) => handleSaveMuseKey(e.target.value)}
              placeholder="Pega tu Meta Model API Key (api.meta.ai/v1)..."
              className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#090D16] border border-blue-200 dark:border-blue-800 text-xs text-slate-900 dark:text-white focus:outline-hidden"
            />
          </div>
        )}

        {/* Quick Reference Bar */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0A0E17] border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 min-w-0">
            <Webhook className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="text-slate-500 dark:text-slate-400 truncate">Verify Token:</span>
            <code className="font-mono font-bold text-slate-800 dark:text-slate-200 truncate">
              {verifyToken}
            </code>
          </div>
          <button
            type="button"
            onClick={handleCopyVerifyToken}
            className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-1 shrink-0 cursor-pointer"
          >
            {copiedToken ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            <span>{copiedToken ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>

        {/* Quick Questions */}
        <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-slate-800/80 flex gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleAsk(q)}
              className="px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-[#131B2A] hover:bg-emerald-500/15 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200/80 dark:border-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-xs'
                    : 'bg-slate-100 dark:bg-[#131B2A] text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-800 rounded-bl-xs'
                }`}
              >
                {m.text}
              </div>
              {m.engine && m.role === 'assistant' && (
                <span className="mt-1 text-[10px] text-slate-400 flex items-center gap-1 px-1">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-500" />
                  <span>{m.engine}</span>
                </span>
              )}
            </div>
          ))}
          {isSending && (
            <div className="flex items-start">
              <div className="px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-[#131B2A] text-xs text-slate-500 animate-pulse">
                Consultando guía técnica de Meta...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk();
          }}
          className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0A0E17] flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ej. ¿Cómo paso mi app de Meta a modo En Vivo?"
            className="flex-1 px-3 py-2 text-xs rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white transition-colors cursor-pointer"
            aria-label="Enviar pregunta"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="px-4 py-1.5 bg-slate-100/80 dark:bg-[#090D16] border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400">
          <span className="flex items-center gap-1">
            <Smartphone className="w-3 h-3 text-emerald-500" />
            <span>WhatsApp Cloud API</span>
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-blue-500" />
            <span>Meta Developers Copilot</span>
          </span>
        </div>
      </div>
    </div>
  );
};
