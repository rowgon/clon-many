import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Check,
  CheckCheck,
  Phone,
  Video,
  MoreVertical,
  Calendar,
  Sparkles,
  AlertCircle,
  RotateCcw,
  Bot,
  User,
  Copy,
  Code2,
  ShieldAlert,
} from 'lucide-react';
import { ChatMessage, Appointment, TenantInfo } from '../../types/flow';

interface WhatsAppSimulatorProps {
  tenant: TenantInfo;
  onAppointmentBooked: (apt: Appointment) => void;
  systemPromptOverride?: string;
  onToolExecuted: (exec: any) => void;
}

export const WhatsAppSimulator: React.FC<WhatsAppSimulatorProps> = ({
  tenant,
  onAppointmentBooked,
  systemPromptOverride,
  onToolExecuted,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      content: `¡Hola! Qué gusto saludarte. Soy el asistente de ${tenant.name}. Estamos aquí para ayudarte a automatizar tu prospección y agendamiento de citas con la tecnología de Google Cloud y Gemini.\n\n¿En qué podemos apoyarte hoy, o prefieres que agendemos una breve llamada de 10 minutos para revisar tu caso?`,
      timestamp: '09:00 AM',
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [is24hExpired, setIs24hExpired] = useState(false);
  const [latestMetaPayload, setLatestMetaPayload] = useState<any | null>(null);
  const [showPayloadModal, setShowPayloadModal] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [leadInfo, setLeadInfo] = useState({
    name: 'Carlos Mendoza',
    phone: '+52 55 9876 5432',
    email: 'carlos.mendoza@empresa.com',
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
          tenantId: tenant.id,
          customSystemPrompt: systemPromptOverride || tenant.systemPrompt,
          is24hExpired,
          leadData: leadInfo,
        }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.metaHsmPayload) {
          setLatestMetaPayload(data.metaHsmPayload);
        }

        if (data.toolExecutions && data.toolExecutions.length > 0) {
          data.toolExecutions.forEach((toolExec: any) => {
            onToolExecuted(toolExec);
          });
        }

        if (data.bookedAppointment) {
          onAppointmentBooked(data.bookedAppointment);
        }

        const botMsg: ChatMessage = {
          id: `msg-bot-${Date.now()}`,
          role: 'assistant',
          content: data.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isTemplate: data.templateTriggered,
          toolCall: data.toolExecutions?.[0]
            ? {
                name: data.toolExecutions[0].toolName,
                args: data.toolExecutions[0].arguments,
                result: data.toolExecutions[0].result,
              }
            : undefined,
        };

        setMessages((prev) => [...prev, botMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-err-${Date.now()}`,
            role: 'assistant',
            content: 'Lo siento, hubo un problema al procesar el mensaje.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: 'assistant',
          content: 'Error de conexión con el servidor de chat.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `m-init-${Date.now()}`,
        role: 'assistant',
        content: `¡Hola! Qué gusto saludarte. Soy el asistente de ${tenant.name}. ¿En qué podemos apoyarte hoy, o prefieres agendar una breve llamada de 10 minutos para revisar tu caso?`,
        timestamp: '09:00 AM',
      },
    ]);
  };

  const quickPrompts = [
    'Hola, ¿cuánto cuestan sus servicios de automatización?',
    'Me gustaría agendar una llamada de 10 minutos para mañana.',
    'Prefiero el horario de las 10:00 AM. Mi correo es carlos@empresa.com',
    '¿Qué garantía ofrecen en sus implementaciones con Gemini?',
  ];

  return (
    <div className="flex flex-col h-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl max-w-md mx-auto w-full">
      {/* WhatsApp App Header */}
      <div className="bg-emerald-900/90 text-white p-3.5 flex items-center justify-between border-b border-emerald-800/60 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-sm">
              <Bot className="w-5 h-5 text-emerald-100" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-900" />
          </div>
          <div>
            <h3 className="text-xs font-semibold leading-tight">{tenant.name}</h3>
            <p className="text-[10px] text-emerald-200/80">
              {isLoading ? 'Escribiendo...' : 'En línea · Gemini 3.8 Flash'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-emerald-200">
          <button
            onClick={handleResetChat}
            className="p-1.5 hover:text-white hover:bg-emerald-800/60 rounded transition-colors"
            title="Reiniciar chat"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 24-Hour Policy Window Toggle Bar */}
      <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-300">
          <span className="text-[11px] font-medium">Ventana Meta 24h:</span>
          <span
            className={`font-semibold text-[10px] ${
              is24hExpired ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {is24hExpired ? 'Expirada (>24h)' : 'Activa (<24h)'}
          </span>
        </div>

        <button
          onClick={() => setIs24hExpired(!is24hExpired)}
          className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
            is24hExpired
              ? 'bg-rose-900/60 text-rose-200 border border-rose-700/60'
              : 'bg-emerald-900/60 text-emerald-200 border border-emerald-700/60'
          }`}
        >
          {is24hExpired ? 'Simular < 24h' : 'Simular > 24h'}
        </button>
      </div>

      {/* Message Stream */}
      <div
        className="flex-1 p-3.5 overflow-y-auto space-y-3"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        {is24hExpired && (
          <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-800/50 text-[11px] text-rose-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong>Regla de Meta:</strong> La ventana de 24h cerró. El bot no
              puede enviar texto libre de IA; enviará una plantilla HSM de reactivación.
            </span>
          </div>
        )}

        {messages.map((msg) => {
          const isUser = msg.role === 'user';

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                  isUser
                    ? 'bg-emerald-800 text-emerald-50 rounded-tr-none'
                    : msg.isTemplate
                    ? 'bg-purple-950/80 border border-purple-800/80 text-purple-100 rounded-tl-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none'
                }`}
              >
                {/* HSM Template Header if applicable */}
                {msg.isTemplate && (
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-purple-300 mb-1.5 pb-1 border-b border-purple-800/40">
                    <Sparkles className="w-3 h-3" />
                    <span>Plantilla Oficial HSM de WhatsApp</span>
                  </div>
                )}

                <div className="whitespace-pre-wrap">{msg.content}</div>

                {/* Inspect Meta Cloud API payload if template */}
                {msg.isTemplate && (
                  <button
                    onClick={() => setShowPayloadModal(true)}
                    className="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-900/60 hover:bg-purple-800/80 border border-purple-700/60 text-[10px] text-purple-200 cursor-pointer transition-colors"
                  >
                    <Code2 className="w-3 h-3 text-purple-300" />
                    <span>Ver Payload WhatsApp Cloud API</span>
                  </button>
                )}

                {/* Tool Call Inline Chip */}
                {msg.toolCall && (
                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-indigo-300">
                    <span className="flex items-center gap-1 font-mono">
                      <Sparkles className="w-3 h-3 text-indigo-400" />
                      {msg.toolCall.name}
                    </span>
                    <span className="text-emerald-400 font-semibold">Ejecutada</span>
                  </div>
                )}

                <div
                  className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${
                    isUser ? 'text-emerald-300/70' : 'text-slate-400'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {isUser && <CheckCheck className="w-3 h-3 text-sky-400" />}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none px-3.5 py-2 w-28">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-150" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-300" />
            <span className="text-[10px]">Gemini...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Carousel */}
      <div className="p-2 bg-slate-900/60 border-t border-slate-800/80 overflow-x-auto flex gap-1.5 no-scrollbar">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] whitespace-nowrap transition-colors shrink-0 border border-slate-700/60 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message Input Box */}
      <div className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Escribe un mensaje de WhatsApp..."
          className="flex-1 px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-full text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputMessage.trim() || isLoading}
          className="w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Meta WhatsApp Cloud API Payload Modal */}
      {showPayloadModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Payload Oficial Meta WhatsApp Cloud API</h3>
              </div>
              <button
                onClick={() => setShowPayloadModal(false)}
                className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800 cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Este es el cuerpo JSON exacto que tu Cloud Run despacha a{' '}
              <code className="text-purple-300">https://graph.facebook.com/v19.0/messages</code>{' '}
              cuando la ventana de 24 horas expira:
            </p>

            <div className="relative">
              <pre className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-emerald-400 overflow-x-auto leading-relaxed max-h-72">
                {JSON.stringify(
                  latestMetaPayload || {
                    messaging_product: 'whatsapp',
                    recipient_type: 'individual',
                    to: '5215555555555',
                    type: 'template',
                    template: {
                      name: 'reactivacion_cita_lead',
                      language: { code: 'es_MX' },
                      components: [
                        {
                          type: 'body',
                          parameters: [
                            { type: 'text', text: 'Carlos Mendoza' },
                            { type: 'text', text: '10 de Noviembre a las 4:00 PM' },
                          ],
                        },
                      ],
                    },
                  },
                  null,
                  2
                )}
              </pre>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    JSON.stringify(
                      latestMetaPayload || {
                        messaging_product: 'whatsapp',
                        recipient_type: 'individual',
                        to: '5215555555555',
                        type: 'template',
                        template: {
                          name: 'reactivacion_cita_lead',
                          language: { code: 'es_MX' },
                          components: [
                            {
                              type: 'body',
                              parameters: [
                                { type: 'text', text: 'Carlos Mendoza' },
                                { type: 'text', text: '10 de Noviembre a las 4:00 PM' },
                              ],
                            },
                          ],
                        },
                      },
                      null,
                      2
                    )
                  );
                  setCopiedPayload(true);
                  setTimeout(() => setCopiedPayload(false), 2000);
                }}
                className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded bg-slate-800 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPayload ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

            <div className="p-3 rounded-lg bg-purple-950/40 border border-purple-800/40 text-xs text-purple-200">
              💡 <strong>Cumplimiento de Meta:</strong> Los nombres de variables se numeran secuencialmente como <code>{"{{1}}"}</code>, <code>{"{{2}}"}</code> y se mapean en <code>parameters</code> como objetos con <code>type: &quot;text&quot;</code>.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
