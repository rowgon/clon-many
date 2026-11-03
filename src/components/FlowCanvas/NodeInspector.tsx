import React from 'react';
import {
  X,
  Bot,
  Clock,
  MessageSquare,
  AlertCircle,
  Save,
  Check,
  FileSpreadsheet,
  PhoneCall,
  Shuffle,
  Send,
  Calendar,
  Mail,
  Database,
  ArrowRight,
  Info,
} from 'lucide-react';
import { FlowNode } from '../../types/flow';

interface NodeInspectorProps {
  node: FlowNode | null;
  onClose: () => void;
  onUpdate: (updatedNode: FlowNode) => void;
}

export const NodeInspector: React.FC<NodeInspectorProps> = ({
  node,
  onClose,
  onUpdate,
}) => {
  if (!node) return null;

  const [title, setTitle] = React.useState(node.title);
  const [description, setDescription] = React.useState(node.description);
  const [data, setData] = React.useState({ ...node.data });
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    setTitle(node.title);
    setDescription(node.description);
    setData({ ...node.data });
    setSaved(false);
  }, [node]);

  const handleSave = () => {
    onUpdate({
      ...node,
      title,
      description,
      data,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="w-96 border-l border-slate-800 bg-slate-900/95 backdrop-blur-md flex flex-col h-full z-40 shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-200">
            Inspector de Nodo
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            {node.id}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Título del Nodo
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Descripción / Propósito
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        {/* 1. Google Sheets Watch Rows Trigger (Blueprint Make) */}
        {node.type === 'trigger_google_sheets' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <FileSpreadsheet className="w-4 h-4" /> Google Sheets: Origen de Datos (Watch Rows)
            </div>

            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-[11px] text-emerald-300 flex items-start gap-2">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Monitorea nuevas filas en tiempo real. Extrae variables del lead para usarlas en llamadas, WhatsApp y correos.
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Hoja de Cálculo (Spreadsheet)
              </label>
              <input
                type="text"
                value={data.sheetName || 'A4R México'}
                onChange={(e) => setData({ ...data, sheetName: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Google Shared Drive
              </label>
              <input
                type="text"
                value={data.sharedDrive || 'MARKETING & COMERCIAL'}
                onChange={(e) => setData({ ...data, sharedDrive: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-emerald-500 font-mono text-[11px]"
              />
            </div>

            {/* Column Mappings Table */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">
                Mapeo de Columnas Específicas
              </label>
              <div className="space-y-1.5 bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px]">
                <div className="flex items-center justify-between text-slate-300 pb-1 border-b border-slate-800">
                  <span className="font-semibold text-slate-400">Columna en Sheet</span>
                  <span className="font-semibold text-slate-400">Variable en el Flujo</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-mono font-medium">Columna A</span>
                  <span className="text-slate-200">Plataforma de origen</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-mono font-medium">Columna C</span>
                  <span className="text-slate-200">Nombre del Lead (name)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-mono font-medium">Columna D</span>
                  <span className="text-slate-200">Teléfono (phone / wa_id)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-mono font-medium">Columna E</span>
                  <span className="text-slate-200">Correo Electrónico (email)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-mono font-medium">Columna F</span>
                  <span className="text-slate-200">Empresa (company)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Basic Router Multi-channel (Make.com Router) */}
        {node.type === 'basic_router' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
              <Shuffle className="w-4 h-4" /> Router Multicanal (builtin:BasicRouter)
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              Bifurca la atención del lead de forma simultánea en múltiples canales para maximizar la tasa de conversión y respuesta inmediata.
            </p>

            <div className="space-y-2">
              <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/40 text-[11px] flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-300 font-medium">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Ruta 1: Llamada IA</span>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">Synthflow AI</span>
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-800/40 text-[11px] flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-300 font-medium">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Ruta 2: WhatsApp</span>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">Cloud API + Gemini</span>
              </div>

              <div className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-800/40 text-[11px] flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-300 font-medium">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Ruta 3: Email Notif</span>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">Gmail Workspace</span>
              </div>
            </div>
          </div>
        )}

        {/* 3. Synthflow AI Phone Calling (Canal 1) */}
        {node.type === 'synthflow_ai_call' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <PhoneCall className="w-4 h-4" /> Canal 1: Synthflow AI (makeCall)
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Model ID (Asistente de Voz en Synthflow)
              </label>
              <input
                type="text"
                value={data.synthflowModelId || 'assistant-a4r-mexico-voice-v1'}
                onChange={(e) =>
                  setData({ ...data, synthflowModelId: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Mensaje de Saludo Inicial (greeting)
              </label>
              <textarea
                rows={2}
                value={
                  data.synthflowGreeting ||
                  'Hola {{Col C: Nombre}}, te llamamos de Agency for Real Estate México para revisar tu consulta...'
                }
                onChange={(e) =>
                  setData({ ...data, synthflowGreeting: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Prompt General de la Llamada Telefónica
              </label>
              <textarea
                rows={3}
                value={
                  data.synthflowPrompt ||
                  'Eres un asesor de ventas de A4R México. Tu objetivo es perfilar el presupuesto y agendar una llamada con un broker senior.'
                }
                onChange={(e) =>
                  setData({ ...data, synthflowPrompt: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] space-y-1">
              <span className="font-semibold text-slate-300 block">Mapeo de Datos Enviados:</span>
              <div className="flex items-center justify-between text-slate-400">
                <span>name:</span>
                <span className="text-amber-400 font-mono">{'{{16.`2`}}'} (Col C: Nombre)</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>phone:</span>
                <span className="text-amber-400 font-mono">{'{{16.`3`}}'} (Col D: Teléfono)</span>
              </div>
            </div>
          </div>
        )}

        {/* 4. Gemini Agent (Canal 2 Redacción) */}
        {node.type === 'gemini_agent' && (
          <div className="space-y-4 pt-3 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
                <Bot className="w-4 h-4" /> Configuración Gemini 3.8 Flash
              </span>
              <span className="text-[10px] font-mono text-emerald-400">
                Adaptado de Make
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Instrucción del Blueprint Make
              </label>
              <textarea
                rows={4}
                value={data.systemPrompt || ''}
                onChange={(e) =>
                  setData({ ...data, systemPrompt: e.target.value })
                }
                className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
                placeholder="Por favor, redacte una respuesta detallada a este mensaje..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Function Calling (Tools Activas)
              </label>
              <div className="space-y-1.5 bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-mono text-[11px]">
                    check_calendar_availability(date)
                  </span>
                  <span className="text-emerald-400 text-[10px]">Activo</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-mono text-[11px]">
                    book_appointment(name, email, phone, slot)
                  </span>
                  <span className="text-emerald-400 text-[10px]">Activo</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. WhatsApp Send Message (Cloud API) */}
        {node.type === 'whatsapp_send_message' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <Send className="w-4 h-4" /> WhatsApp Business Cloud (sendMessage)
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Destinatario (to wa_id)
              </label>
              <input
                type="text"
                value={data.waRecipientPhone || '{{16.Col D: Teléfono}}'}
                onChange={(e) =>
                  setData({ ...data, waRecipientPhone: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Cuerpo del Mensaje (text)
              </label>
              <textarea
                rows={3}
                value={data.waMessageBody || '{{choices[].message.content}}'}
                onChange={(e) =>
                  setData({ ...data, waMessageBody: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Mapea la respuesta generada por Gemini directamente al contacto de WhatsApp.
              </span>
            </div>
          </div>
        )}

        {/* 6. Google Sheets Update Row (Cierre CRM) */}
        {node.type === 'google_sheets_update' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <FileSpreadsheet className="w-4 h-4" /> Cierre CRM: Google Sheets (updateRow)
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Hoja a Actualizar
              </label>
              <input
                type="text"
                value={data.updateSheetName || 'A4R México'}
                onChange={(e) =>
                  setData({ ...data, updateSheetName: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Columna de Estado / Etapa
              </label>
              <input
                type="text"
                value={data.updateStatusColumn || 'Estado (Col J)'}
                onChange={(e) =>
                  setData({ ...data, updateStatusColumn: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Valor a Actualizar
              </label>
              <input
                type="text"
                value={data.updateStatusValue || 'Contactado & Cita Agendada'}
                onChange={(e) =>
                  setData({ ...data, updateStatusValue: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 font-mono text-[11px]"
              />
            </div>
          </div>
        )}

        {/* 7. Gmail / Workspace Email */}
        {node.type === 'workspace_email' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-400">
              <Mail className="w-4 h-4" /> Canal 3: Google Workspace (ActionSendEmail)
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Destinatario (To)
              </label>
              <input
                type="text"
                value={data.emailTo || '{{16.Col E: Mail}}'}
                onChange={(e) => setData({ ...data, emailTo: e.target.value })}
                className="w-full px-3 py-1.5 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Asunto del Correo
              </label>
              <input
                type="text"
                value={data.emailSubject || ''}
                onChange={(e) =>
                  setData({ ...data, emailSubject: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Cuerpo del Correo
              </label>
              <textarea
                rows={3}
                value={data.emailBody || ''}
                onChange={(e) => setData({ ...data, emailBody: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>
        )}

        {/* 8. Google Calendar */}
        {node.type === 'google_calendar' && (
          <div className="space-y-3.5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <Calendar className="w-4 h-4" /> Google Calendar (createAnEvent)
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Calendario Objetivo
              </label>
              <input
                type="text"
                value={data.calendarId || 'citas@agency4realestate.com'}
                onChange={(e) =>
                  setData({ ...data, calendarId: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Duración del Bloque (minutos)
              </label>
              <select
                value={data.slotDuration || 30}
                onChange={(e) =>
                  setData({ ...data, slotDuration: Number(e.target.value) })
                }
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-sky-500"
              >
                <option value={15}>15 minutos</option>
                <option value={30}>30 minutos (Recomendado)</option>
                <option value={45}>45 minutos</option>
                <option value={60}>60 minutos</option>
              </select>
            </div>
          </div>
        )}

        {/* 9. Meta HSM Template */}
        {node.type === 'meta_template_hsm' && (
          <div className="space-y-4 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-400">
              <MessageSquare className="w-4 h-4" /> Plantilla Meta HSM (Fuera de 24h)
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Nombre de Plantilla Meta
              </label>
              <input
                type="text"
                value={data.templateName || ''}
                onChange={(e) =>
                  setData({ ...data, templateName: e.target.value })
                }
                className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Cuerpo del Mensaje (con variables)
              </label>
              <textarea
                rows={3}
                value={data.templateBody || ''}
                onChange={(e) =>
                  setData({ ...data, templateBody: e.target.value })
                }
                className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Usa {'{{1}}'} para nombre del prospecto y {'{{2}}'} para fecha.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Save Button */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60">
        <button
          onClick={handleSave}
          className={`w-full py-2 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            saved
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white'
          }`}
        >
          {saved ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>¡Guardado con Éxito!</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>Guardar Cambios</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
