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
    'Hola, ¿qué precios tienen los desarrollos en preventa?',
    'Me gustaría agendar una visita o llamada para mañana.',
    'Prefiero el horario de las 10:00 AM. Mi correo es carlos@empresa.com',
    '¿Cuáles son los planes de financiamiento directo?',
  ];

  return (
    <div className="flex flex-col h-full bg-[#202123] border border-[#45474A] rounded-2xl overflow-hidden shadow-2xl max-w-md mx-auto w-full text-white">
      {/* WhatsApp App Header */}
      <div className="bg-[#303133] text-white p-3.5 flex items-center justify-between border-b border-[#45474A] shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black text-sm">
              <Bot className="w-5 h-5" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#303133]" />
          </div>
          <div>
            <h3 className="text-xs font-black leading-tight text-white">{tenant.name}</h3>
            <p className="text-[10px] text-[#B8CDDE]">
              {isLoading ? 'Escribiendo...' : 'En línea · Agente IA Comercial'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[#B8CDDE]">
          <button
            onClick={handleResetChat}
            className="p-1.5 hover:text-white hover:bg-[#202123] rounded-lg transition-colors"
            title="Reiniciar chat"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 24-Hour Policy Window Toggle Bar */}
      <div className="bg-[#262729] px-3 py-2 border-b border-[#45474A] flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-200">
          <span className="text-[11px] font-bold">Ventana Meta 24h:</span>
          <span
            className={`font-black text-[10px] ${
              is24hExpired ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {is24hExpired ? 'Expirada (>24h)' : 'Activa (<24h)'}
          </span>
        </div>

        <button
          onClick={() => setIs24hExpired(!is24hExpired)}
          className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
            is24hExpired
              ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40'
              : 'bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40'
          }`}
        >
          {is24hExpired ? 'Simular < 24h' : 'Simular > 24h'}
        </button>
      </div>

      {/* Message Stream */}
      <div
        className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#18191B]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(252,221,39,0.05) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        {is24hExpired && (
          <div className="p-2.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-[11px] text-rose-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong>Regla de Meta:</strong> La ventana de 24h cerró. El asistente enviará una Plantilla Oficial HSM para reabrir la conversación.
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
                    ? 'bg-[#FCDD27] text-[#202123] font-medium rounded-tr-none'
                    : msg.isTemplate
                    ? 'bg-[#303133] border border-[#FCDD27] text-white rounded-tl-none'
                    : 'bg-[#303133] border border-[#45474A] text-slate-100 rounded-tl-none'
                }`}
              >
                {/* HSM Template Header if applicable */}
                {msg.isTemplate && (
                  <div className="flex items-center gap-1 text-[10px] font-black text-[#FCDD27] mb-1.5 pb-1 border-b border-[#45474A]">
                    <Sparkles className="w-3 h-3" />
                    <span>Plantilla Oficial HSM de WhatsApp</span>
                  </div>
                )}

                <div className="whitespace-pre-wrap">{msg.content}</div>

                {/* Inspect Meta Cloud API payload if template */}
                {msg.isTemplate && (
                  <button
                    onClick={() => setShowPayloadModal(true)}
                    className="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#202123] hover:bg-black border border-[#FCDD27]/40 text-[10px] font-bold text-[#FCDD27] cursor-pointer transition-colors"
                  >
                    <Code2 className="w-3 h-3" />
                    <span>Ver Payload WhatsApp Cloud API</span>
                  </button>
                )}

                {/* Tool Call Inline Chip */}
                {msg.toolCall && (
                  <div className="mt-2 pt-2 border-t border-[#45474A] flex items-center justify-between text-[10px] text-[#FCDD27]">
                    <span className="flex items-center gap-1 font-mono font-bold">
                      <Sparkles className="w-3 h-3" />
                      {msg.toolCall.name}
                    </span>
                    <span className="text-emerald-400 font-bold">Ejecutada</span>
                  </div>
                )}

                <div
                  className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${
                    isUser ? 'text-[#202123]/75 font-bold' : 'text-slate-400'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {isUser && <CheckCheck className="w-3 h-3 text-[#202123]" />}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-[#FCDD27] bg-[#303133] border border-[#45474A] rounded-2xl rounded-tl-none px-3.5 py-2 w-32">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FCDD27] animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#FCDD27] animate-pulse delay-150" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#FCDD27] animate-pulse delay-300" />
            <span className="text-[10px] font-bold">Agente IA...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Carousel */}
      <div className="p-2 bg-[#262729] border-t border-[#45474A] overflow-x-auto flex gap-1.5 no-scrollbar">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="px-2.5 py-1 rounded-full bg-[#303133] hover:bg-[#3c3e42] text-[#B8CDDE] hover:text-white text-[10px] font-semibold whitespace-nowrap transition-colors shrink-0 border border-[#45474A] cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message Input Box */}
      <div className="p-2.5 bg-[#303133] border-t border-[#45474A] flex items-center gap-2">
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
          placeholder={`Escribe a ${tenant.name}...`}
          className="flex-1 px-3.5 py-2 text-xs bg-[#202123] border border-[#45474A] rounded-full text-white placeholder-slate-400 focus:outline-none focus:border-[#FCDD27]"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputMessage.trim() || isLoading}
          className="w-8 h-8 rounded-full bg-[#FCDD27] hover:bg-[#ffe347] disabled:opacity-40 text-[#202123] flex items-center justify-center transition-colors shrink-0 cursor-pointer font-black"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Meta WhatsApp Cloud API Payload Modal */}
      {showPayloadModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-[#45474A] pb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#FCDD27]" />
                <h3 className="text-sm font-black text-white">Payload Oficial Meta WhatsApp Cloud API</h3>
              </div>
              <button
                onClick={() => setShowPayloadModal(false)}
                className="text-slate-300 hover:text-white text-xs px-2.5 py-1 rounded-lg bg-[#303133] cursor-pointer font-bold"
              >
                Cerrar ✕
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Este es el cuerpo JSON exacto que el sistema despacha a{' '}
              <code className="text-[#FCDD27]">https://graph.facebook.com/v19.0/messages</code>{' '}
              cuando la ventana de 24 horas expira:
            </p>

            <div className="relative">
              <pre className="p-3.5 bg-[#18191B] border border-[#45474A] rounded-xl font-mono text-[11px] text-[#B8CDDE] overflow-x-auto leading-relaxed max-h-72">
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
                className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#303133] text-xs font-bold text-[#FCDD27] hover:text-white cursor-pointer"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPayload ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
