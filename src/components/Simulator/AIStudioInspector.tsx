import React, { useState } from 'react';
import {
  Code,
  Terminal,
  Layers,
  Copy,
  Check,
  Shield,
  Zap,
  Calendar,
  ExternalLink,
} from 'lucide-react';
import { TenantInfo } from '../../types/flow';

interface AIStudioInspectorProps {
  tenant: TenantInfo;
  toolExecutions: Array<{
    toolName: string;
    arguments: any;
    result: any;
    status: 'success' | 'failed';
    timestamp?: string;
  }>;
  systemPrompt: string;
  onUpdateSystemPrompt: (prompt: string) => void;
}

export const AIStudioInspector: React.FC<AIStudioInspectorProps> = ({
  tenant,
  toolExecutions,
  systemPrompt,
  onUpdateSystemPrompt,
}) => {
  const [activeInspectorTab, setActiveInspectorTab] = useState<
    'prompt' | 'tools' | 'logs'
  >('logs');

  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const toolsSchemaJson = JSON.stringify(
    [
      {
        name: 'check_calendar_availability',
        description:
          'Busca horarios disponibles en el calendario del asesor para una fecha específica.',
        parameters: {
          type: 'object',
          properties: {
            date: {
              type: 'string',
              description: 'La fecha en la que el usuario quiere la cita. Formato: YYYY-MM-DD',
            },
          },
          required: ['date'],
        },
      },
      {
        name: 'book_appointment',
        description:
          'Agenda la reunión en el calendario y guarda los datos en el CRM. Ejecutar solo cuando el usuario haya elegido una hora exacta y dado sus datos.',
        parameters: {
          type: 'object',
          properties: {
            full_name: { type: 'string', description: 'Nombre completo del prospecto' },
            email: { type: 'string', description: 'Correo electrónico del prospecto' },
            phone: { type: 'string', description: 'Número de teléfono con código de país' },
            datetime: {
              type: 'string',
              description: 'Fecha y hora confirmada para la cita. Formato ISO 8601: YYYY-MM-DDTHH:MM:SS',
            },
          },
          required: ['full_name', 'email', 'phone', 'datetime'],
        },
      },
    ],
    null,
    2
  );

  return (
    <div className="flex flex-col h-full bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl overflow-hidden shadow-xl">
      {/* AI Studio Header */}
      <div className="p-3.5 bg-[#202123] border-b border-[#DEDEDE]/15 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-indigo-500/20 text-[#FCDD27] flex items-center justify-center font-bold text-xs">
            <Zap className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-100">
              Google AI Studio · Prototipado & Function Calling
            </h3>
            <p className="text-[10px] text-[#B8CDDE]">
              Modelo: <span className="font-mono text-[#FCDD27]">gemini-3.8-flash</span> · Tools: 2 declaradas
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-[#303133] p-1 rounded-lg border border-[#DEDEDE]/15 text-xs">
          <button
            onClick={() => setActiveInspectorTab('logs')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
              activeInspectorTab === 'logs'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-slate-200'
            }`}
          >
            Live Logs ({toolExecutions.length})
          </button>
          <button
            onClick={() => setActiveInspectorTab('prompt')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
              activeInspectorTab === 'prompt'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-slate-200'
            }`}
          >
            System Prompt
          </button>
          <button
            onClick={() => setActiveInspectorTab('tools')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
              activeInspectorTab === 'tools'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-slate-200'
            }`}
          >
            Tools Schema
          </button>
        </div>
      </div>

      {/* Tab 1: Live Execution Logs */}
      {activeInspectorTab === 'logs' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs">
          {toolExecutions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#B8CDDE]/75">
              <Terminal className="w-8 h-8 mb-2 text-slate-600" />
              <p className="text-xs font-medium text-[#B8CDDE]">
                Esperando interacciones en el chat de WhatsApp...
              </p>
              <p className="text-[11px] text-[#B8CDDE]/75 mt-1 max-w-sm">
                Envía un mensaje como "¿Tienen citas mañana?" o escribe tus datos
                para observar cómo Gemini invoca las funciones en tiempo real.
              </p>
            </div>
          ) : (
            toolExecutions.map((exec, idx) => (
              <div
                key={idx}
                className="bg-[#202123] border border-[#DEDEDE]/15 rounded-xl p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between border-b border-[#DEDEDE]/15 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-semibold text-emerald-400 text-xs">
                      TOOL_CALL: {exec.toolName}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#B8CDDE]/75">
                    Turno #{toolExecutions.length - idx}
                  </span>
                </div>

                <div>
                  <div className="text-[11px] text-[#B8CDDE] mb-1">
                    Argumentos enviados por Gemini:
                  </div>
                  <pre className="p-2.5 rounded bg-[#303133] border border-[#DEDEDE]/15 text-[11px] text-sky-300 overflow-x-auto">
                    {JSON.stringify(exec.arguments, null, 2)}
                  </pre>
                </div>

                <div>
                  <div className="text-[11px] text-[#B8CDDE] mb-1">
                    Respuesta del servidor (Mock Calendar / CRM):
                  </div>
                  <pre className="p-2.5 rounded bg-[#303133] border border-[#DEDEDE]/15 text-[11px] text-emerald-300 overflow-x-auto">
                    {JSON.stringify(exec.result, null, 2)}
                  </pre>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: System Prompt */}
      {activeInspectorTab === 'prompt' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F0F0F0]">
              Instrucciones del Sistema (Cerebro del Bot):
            </span>
            <button
              onClick={() => handleCopy(systemPrompt, 'prompt')}
              className="flex items-center gap-1 text-[11px] text-[#FCDD27] hover:text-[#FCDD27]"
            >
              {copied === 'prompt' ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copiar para AI Studio
                </>
              )}
            </button>
          </div>
          <textarea
            rows={14}
            value={systemPrompt}
            onChange={(e) => onUpdateSystemPrompt(e.target.value)}
            className="w-full p-3 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/15 rounded-xl text-slate-200 focus:outline-none focus:border-[#FCDD27] resize-none leading-relaxed"
          />
          <p className="text-[11px] text-[#B8CDDE]">
            Puedes editar este prompt en vivo para probar cómo cambia el comportamiento conversacional de Gemini en el simulador contiguo.
          </p>
        </div>
      )}

      {/* Tab 3: Tools Schema */}
      {activeInspectorTab === 'tools' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F0F0F0]">
              Esquema JSON Oficial para Google AI Studio & Vertex AI:
            </span>
            <button
              onClick={() => handleCopy(toolsSchemaJson, 'schema')}
              className="flex items-center gap-1 text-[11px] text-[#FCDD27] hover:text-[#FCDD27] cursor-pointer"
            >
              {copied === 'schema' ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copiar JSON
                </>
              )}
            </button>
          </div>
          <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-[#F0F0F0] overflow-x-auto leading-relaxed">
            {toolsSchemaJson}
          </pre>
          <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-800/40 text-[11px] text-[#ECFBFE]">
            Pega este esquema en la sección <strong>Tools (Function Calling)</strong> en Google AI Studio o al configurar tus endpoints de <strong>Vertex AI</strong> en producción.
          </div>
        </div>
      )}
    </div>
  );
};
