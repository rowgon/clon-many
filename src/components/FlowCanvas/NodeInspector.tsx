import React from 'react';
import {
  X,
  Bot,
  Clock,
  MessageSquare,
  Save,
  Check,
  FileSpreadsheet,
  PhoneCall,
  Shuffle,
  Send,
  Calendar,
  Mail,
  Database,
  Info,
  Zap,
  Plus,
  Trash2,
  Tag,
  Split,
  GitBranch,
} from 'lucide-react';
import { FlowNode, StartingTriggerItem, MessageButton } from '../../types/flow';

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

  const handleAddTrigger = () => {
    const current = data.triggers || [];
    const newTrigger: StartingTriggerItem = {
      id: `trig-${Date.now()}`,
      channel: 'instagram',
      type: 'ig_comment',
      label: 'Instagram Comment ("INFO", "QUIERO")',
      keywords: ['INFO', 'QUIERO'],
    };
    setData({ ...data, triggers: [...current, newTrigger] });
  };

  const handleRemoveTrigger = (id: string) => {
    setData({
      ...data,
      triggers: (data.triggers || []).filter((t) => t.id !== id),
    });
  };

  const handleAddButton = () => {
    const current = data.buttons || [];
    const newBtn: MessageButton = {
      id: `btn-${Date.now()}`,
      label: `Botón #${current.length + 1}`,
      type: 'reply',
    };
    setData({ ...data, buttons: [...current, newBtn] });
  };

  const handleRemoveButton = (id: string) => {
    setData({
      ...data,
      buttons: (data.buttons || []).filter((b) => b.id !== id),
    });
  };

  return (
    <div className="w-96 border-l border-[#DEDEDE]/15 bg-[#303133]/95 backdrop-blur-md flex flex-col h-full z-40 shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#DEDEDE]/15 flex items-center justify-between bg-[#202123]/60">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-white">
            Configurador de Paso A4R
          </span>
          <span className="text-[10px] text-[#B8CDDE] font-mono bg-[#45474A] px-1.5 py-0.5 rounded">
            {node.id}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-[#B8CDDE] hover:text-white hover:bg-[#45474A] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-[#F0F0F0] mb-1">
            Nombre del Bloque (Step Name)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-[#FCDD27]"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-[#F0F0F0] mb-1">
            Descripción / Vista Previa
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-[#FCDD27] resize-none"
          />
        </div>

        {/* 0A. Canal de Captación (Muchos canales. Una sola operación.) */}
        {node.type === 'channel_source' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-[#e5b84b]">
              <Zap className="w-4 h-4" /> Canal de Captación · Origen Conservado
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Fuente de Adquisición (6 Canales Oficiales)
              </label>
              <select
                value={data.sourceChannelName || 'Meta / Google Ads'}
                onChange={(e) => {
                  const val = e.target.value as any;
                  setTitle(val);
                  setData({ ...data, sourceChannelName: val });
                }}
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              >
                <option value="Meta / Google Ads">Meta / Google Ads</option>
                <option value="Sitio + SEO / AEO">Sitio + SEO / AEO</option>
                <option value="Portales inmobiliarios">Portales inmobiliarios</option>
                <option value="Redes sociales">Redes sociales</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Llamadas">Llamadas</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Etiqueta de Trazabilidad hasta la Firma (Tag)
              </label>
              <input
                type="text"
                value={data.attributionTag || 'Origen_Conservado_CRM'}
                onChange={(e) =>
                  setData({ ...data, attributionTag: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-[#e5b84b]"
              />
            </div>
          </div>
        )}

        {/* 0B. Sistema comercial impulsado por IA (Hub Central Dorado) */}
        {node.type === 'ai_commercial_hub' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-[#e5b84b]">
              <Bot className="w-4 h-4" /> Sistema Comercial Impulsado por IA
            </div>
            <p className="text-[11px] text-[#F0F0F0] leading-relaxed">
              Unifica CRM, agentes de IA y dashboard en una sola operación. Cada comprador conserva su origen y su historia hasta la firma.
            </p>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Módulos Activos del Hub (separados por coma)
              </label>
              <input
                type="text"
                value={(
                  data.hubSubmodules || ['CRM', 'agentes de IA', 'dashboard']
                ).join(', ')}
                onChange={(e) =>
                  setData({
                    ...data,
                    hubSubmodules: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-[#e5b84b] font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Directriz Maestra de IA (Marketing + Ventas)
              </label>
              <textarea
                rows={3}
                value={data.systemPrompt || ''}
                onChange={(e) =>
                  setData({ ...data, systemPrompt: e.target.value })
                }
                className="w-full px-3 py-2 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-200"
              />
            </div>
          </div>
        )}

        {/* 0C. Embudo de Cierre Comercial (Citas → Visitas / Apartados → Firmas) */}
        {node.type === 'closing_funnel' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-[#e5b84b]">
              <Database className="w-4 h-4" /> Citas → Visitas / Apartados → Firmas
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-[#F0F0F0] mb-1">
                  Citas Agendadas
                </label>
                <input
                  type="number"
                  value={data.citasCount ?? 642}
                  onChange={(e) =>
                    setData({ ...data, citasCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#F0F0F0] mb-1">
                  Visitas Realizadas
                </label>
                <input
                  type="number"
                  value={data.visitasCount ?? 318}
                  onChange={(e) =>
                    setData({ ...data, visitasCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#F0F0F0] mb-1">
                  Apartados
                </label>
                <input
                  type="number"
                  value={data.apartadosCount ?? 114}
                  onChange={(e) =>
                    setData({ ...data, apartadosCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#F0F0F0] mb-1">
                  Firmas Cerradas
                </label>
                <input
                  type="number"
                  value={data.firmasCount ?? 48}
                  onChange={(e) =>
                    setData({ ...data, firmasCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-emerald-400 font-mono font-bold"
                />
              </div>
            </div>
          </div>
        )}

        {/* 0. ManyChat Starting Step (Triggers) */}
        {node.type === 'trigger_whatsapp' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <Zap className="w-4 h-4" /> Starting Step Triggers
              </div>
              <button
                type="button"
                onClick={handleAddTrigger}
                className="flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold hover:bg-emerald-600/30 cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Add Trigger
              </button>
            </div>

            <div className="space-y-2">
              {(data.triggers || []).map((t, idx) => (
                <div
                  key={t.id}
                  className="p-2.5 rounded-lg bg-[#202123] border border-[#DEDEDE]/15 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      Trigger #{idx + 1} · {t.channel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTrigger(t.id)}
                      className="text-[#B8CDDE]/75 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <select
                    value={t.channel}
                    onChange={(e) => {
                      const next = [...(data.triggers || [])];
                      next[idx] = { ...t, channel: e.target.value as any };
                      setData({ ...data, triggers: next });
                    }}
                    className="w-full px-2.5 py-1.5 text-xs bg-[#303133] border border-[#DEDEDE]/20 rounded text-slate-200"
                  >
                    <option value="instagram">Instagram (Post/Reel Comment o Story Reply)</option>
                    <option value="whatsapp">WhatsApp (Keyword o Link wa.me)</option>
                    <option value="messenger">Facebook Messenger (Ad Click o Comentario)</option>
                  </select>
                  <input
                    type="text"
                    value={t.label}
                    onChange={(e) => {
                      const next = [...(data.triggers || [])];
                      next[idx] = { ...t, label: e.target.value };
                      setData({ ...data, triggers: next });
                    }}
                    className="w-full px-2.5 py-1.5 text-xs bg-[#303133] border border-[#DEDEDE]/20 rounded text-slate-100"
                    placeholder="Ej. Comentario en Post con palabra INFO"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ManyChat Action Node */}
        {node.type === 'manychat_action' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <Tag className="w-4 h-4" /> ManyChat Action Block
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Tipo de Acción
              </label>
              <select
                value={data.actionType || 'add_tag'}
                onChange={(e) =>
                  setData({ ...data, actionType: e.target.value as any })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              >
                <option value="add_tag">Add Tag (Añadir Etiqueta)</option>
                <option value="remove_tag">Remove Tag (Quitar Etiqueta)</option>
                <option value="set_custom_field">Set Custom User Field</option>
                <option value="notify_admin">Notify Assignees (Live Chat)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Etiqueta (Tag Name)
              </label>
              <input
                type="text"
                value={data.tagName || 'IG_Reel_OptIn'}
                onChange={(e) => setData({ ...data, tagName: e.target.value })}
                className="w-full px-3 py-1.5 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-amber-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Custom Field (Clave = Valor)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={data.customFieldKey || 'acquisition_source'}
                  onChange={(e) =>
                    setData({ ...data, customFieldKey: e.target.value })
                  }
                  placeholder="Campo (ej. budget)"
                  className="px-2.5 py-1.5 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-200"
                />
                <input
                  type="text"
                  value={data.customFieldValue || 'Instagram Reel'}
                  onChange={(e) =>
                    setData({ ...data, customFieldValue: e.target.value })
                  }
                  placeholder="Valor"
                  className="px-2.5 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-200"
                />
              </div>
            </div>
          </div>
        )}

        {/* ManyChat Randomizer (A/B Split Test) */}
        {node.type === 'randomizer' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-fuchsia-400">
              <Split className="w-4 h-4" /> Randomizer (A/B Split Testing)
            </div>
            <p className="text-[11px] text-[#F0F0F0]">
              Divide aleatoriamente el tráfico de contactos para probar qué flujo convierte más citas.
            </p>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-fuchsia-400">
                  Variante A: {data.randomizerRatioA ?? 50}%
                </span>
                <span className="text-sky-400">
                  Variante B: {100 - (data.randomizerRatioA ?? 50)}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                step={5}
                value={data.randomizerRatioA ?? 50}
                onChange={(e) => {
                  const valA = Number(e.target.value);
                  setData({
                    ...data,
                    randomizerRatioA: valA,
                    randomizerRatioB: 100 - valA,
                  });
                }}
                className="w-full accent-fuchsia-500 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* ManyChat Condition Block */}
        {node.type === 'router_condition' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
              <GitBranch className="w-4 h-4" /> ManyChat Condition (If / Else)
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Regla a Evaluar
              </label>
              <select
                value={data.conditionType || 'appointment_booked'}
                onChange={(e) =>
                  setData({ ...data, conditionType: e.target.value as any })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              >
                <option value="appointment_booked">¿Tiene Cita Agendada en Cloud SQL?</option>
                <option value="has_tag">Tag is (Contacto tiene Etiqueta)</option>
                <option value="custom_field_equals">Custom Field equals (Campo personalizado)</option>
                <option value="within_24h_window">Ventana 24h Meta está Activa (&lt;24h)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Valor de Condición
              </label>
              <input
                type="text"
                value={data.conditionValue || 'Tag = Cita_Agendada'}
                onChange={(e) =>
                  setData({ ...data, conditionValue: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-cyan-300"
              />
            </div>
          </div>
        )}

        {/* Smart Delay */}
        {node.type === 'cloud_tasks_wait' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <Clock className="w-4 h-4" /> Smart Delay (Cloud Tasks)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-[#F0F0F0] mb-1">Duración</label>
                <input
                  type="number"
                  min={1}
                  value={data.delayValue || 2}
                  onChange={(e) =>
                    setData({ ...data, delayValue: Number(e.target.value) })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#F0F0F0] mb-1">Unidad</label>
                <select
                  value={data.delayUnit || 'days'}
                  onChange={(e) =>
                    setData({ ...data, delayUnit: e.target.value as any })
                  }
                  className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white"
                >
                  <option value="minutes">Minutos</option>
                  <option value="hours">Horas</option>
                  <option value="days">Días</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 1. Google Sheets Watch Rows Trigger (Blueprint Make) */}
        {node.type === 'trigger_google_sheets' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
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
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Hoja de Cálculo (Spreadsheet)
              </label>
              <input
                type="text"
                value={data.sheetName || 'A4R México'}
                onChange={(e) => setData({ ...data, sheetName: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Google Shared Drive
              </label>
              <input
                type="text"
                value={data.sharedDrive || 'MARKETING & COMERCIAL'}
                onChange={(e) => setData({ ...data, sharedDrive: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-emerald-500 font-mono text-[11px]"
              />
            </div>
          </div>
        )}

        {/* 2. Basic Router Multi-channel (Make.com Router) */}
        {node.type === 'basic_router' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
              <Shuffle className="w-4 h-4" /> Router Multicanal (builtin:BasicRouter)
            </div>

            <p className="text-[11px] text-[#F0F0F0] leading-relaxed">
              Bifurca la atención del lead de forma simultánea en múltiples canales para maximizar la tasa de conversión y respuesta inmediata.
            </p>
          </div>
        )}

        {/* 3. Synthflow AI Phone Calling (Canal 1) */}
        {node.type === 'synthflow_ai_call' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <PhoneCall className="w-4 h-4" /> Synthflow AI (makeCall)
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Model ID (Asistente de Voz en Synthflow)
              </label>
              <input
                type="text"
                value={data.synthflowModelId || 'assistant-a4r-mexico-voice-v1'}
                onChange={(e) =>
                  setData({ ...data, synthflowModelId: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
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
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        )}

        {/* 4. Gemini Agent (AI Step) */}
        {node.type === 'gemini_agent' && (
          <div className="space-y-4 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#FCDD27] flex items-center gap-1.5">
                <Bot className="w-4 h-4" /> ManyChat AI Step · Gemini 3.8 Flash
              </span>
              <span className="text-[10px] font-mono text-emerald-400">
                Function Calling
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F0F0F0] mb-1">
                Objetivo del AI Step (Goal)
              </label>
              <input
                type="text"
                value={data.aiGoal || 'Calificar al prospecto y agendar cita en Google Calendar'}
                onChange={(e) => setData({ ...data, aiGoal: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F0F0F0] mb-1">
                System Prompt del Agente
              </label>
              <textarea
                rows={4}
                value={data.systemPrompt || ''}
                onChange={(e) =>
                  setData({ ...data, systemPrompt: e.target.value })
                }
                className="w-full px-3 py-2 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-200 focus:outline-none focus:border-[#FCDD27]"
                placeholder="Instrucciones para el asistente..."
              />
            </div>
          </div>
        )}

        {/* 5. ManyChat Send Message (WhatsApp / Instagram / Messenger) */}
        {node.type === 'whatsapp_send_message' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
                <Send className="w-4 h-4" /> Send Message Block
              </div>
              <select
                value={data.channel || 'whatsapp'}
                onChange={(e) =>
                  setData({ ...data, channel: e.target.value as any })
                }
                className="px-2 py-1 text-[11px] bg-[#202123] border border-[#DEDEDE]/20 rounded text-slate-200"
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="instagram">Instagram DM</option>
                <option value="messenger">Messenger</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Texto del Mensaje
              </label>
              <textarea
                rows={3}
                value={data.waMessageBody || '{{choices[].message.content}}'}
                onChange={(e) =>
                  setData({ ...data, waMessageBody: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 focus:outline-none focus:border-[#FCDD27]"
              />
            </div>

            {/* Interactive Buttons Editor */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-semibold text-[#F0F0F0]">
                  Botones Interactivos / Quick Replies
                </label>
                <button
                  type="button"
                  onClick={handleAddButton}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#FCDD27]/20 border border-[#FCDD27]/40 text-[#ffe347] text-[10px] font-semibold hover:bg-[#FCDD27]/30 cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Añadir Botón
                </button>
              </div>
              <div className="space-y-1.5">
                {(data.buttons || []).map((btn, idx) => (
                  <div key={btn.id} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={btn.label}
                      onChange={(e) => {
                        const next = [...(data.buttons || [])];
                        next[idx] = { ...btn, label: e.target.value };
                        setData({ ...data, buttons: next });
                      }}
                      className="flex-1 px-2.5 py-1 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveButton(btn.id)}
                      className="p-1 text-[#B8CDDE]/75 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. Google Sheets Update Row */}
        {node.type === 'google_sheets_update' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <FileSpreadsheet className="w-4 h-4" /> Google Sheets (updateRow)
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Valor a Actualizar
              </label>
              <input
                type="text"
                value={data.updateStatusValue || 'Contactado & Cita Agendada'}
                onChange={(e) =>
                  setData({ ...data, updateStatusValue: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100 font-mono text-[11px]"
              />
            </div>
          </div>
        )}

        {/* 7. Gmail / Workspace Email */}
        {node.type === 'workspace_email' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-400">
              <Mail className="w-4 h-4" /> Google Workspace (ActionSendEmail)
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Asunto del Correo
              </label>
              <input
                type="text"
                value={data.emailSubject || ''}
                onChange={(e) =>
                  setData({ ...data, emailSubject: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              />
            </div>
          </div>
        )}

        {/* 8. Google Calendar */}
        {node.type === 'google_calendar' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <Calendar className="w-4 h-4" /> Google Calendar (createAnEvent)
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Calendario Objetivo
              </label>
              <input
                type="text"
                value={data.calendarId || 'citas@agency4realestate.com'}
                onChange={(e) =>
                  setData({ ...data, calendarId: e.target.value })
                }
                className="w-full px-3 py-1.5 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              />
            </div>
          </div>
        )}

        {/* 9. Meta HSM Template */}
        {node.type === 'meta_template_hsm' && (
          <div className="space-y-4 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-400">
              <MessageSquare className="w-4 h-4" /> Plantilla Meta HSM (Fuera de 24h)
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F0F0F0] mb-1">
                Nombre de Plantilla Meta
              </label>
              <input
                type="text"
                value={data.templateName || ''}
                onChange={(e) =>
                  setData({ ...data, templateName: e.target.value })
                }
                className="w-full px-3 py-2 text-xs font-mono bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F0F0F0] mb-1">
                Cuerpo del Mensaje (con variables)
              </label>
              <textarea
                rows={3}
                value={data.templateBody || ''}
                onChange={(e) =>
                  setData({ ...data, templateBody: e.target.value })
                }
                className="w-full px-3 py-2 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              />
            </div>
          </div>
        )}

        {/* 10. Cloud SQL CRM */}
        {node.type === 'cloud_sql_crm' && (
          <div className="space-y-3.5 pt-3 border-t border-[#DEDEDE]/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <Database className="w-4 h-4" /> Cloud SQL CRM & Tagging
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#F0F0F0] mb-1">
                Etapa del Embudo CRM
              </label>
              <input
                type="text"
                value={data.crmStage || 'Cita Agendada'}
                onChange={(e) => setData({ ...data, crmStage: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-slate-100"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer / Save Button */}
      <div className="p-4 border-t border-[#DEDEDE]/15 bg-[#202123]/70">
        <button
          onClick={handleSave}
          className={`w-full py-2 px-4 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            saved
              ? 'bg-emerald-600 text-white'
              : 'bg-[#FCDD27] hover:bg-[#0073e6] text-white'
          }`}
        >
          {saved ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>¡Cambios Guardados!</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>Guardar Paso</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
