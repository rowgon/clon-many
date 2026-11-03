import React, { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
  Send,
  Sparkles,
  Copy,
  Check,
  ShieldAlert,
  ArrowRight,
  Eye,
  RefreshCw,
  MessageSquare,
} from 'lucide-react';
import { HsmTemplate, TenantInfo } from '../../types/flow';

interface HsmTemplateStudioProps {
  tenant: TenantInfo;
}

export const HsmTemplateStudio: React.FC<HsmTemplateStudioProps> = ({ tenant }) => {
  const [templates, setTemplates] = useState<HsmTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Template Form
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'MARKETING' | 'UTILITY' | 'AUTHENTICATION'>('MARKETING');
  const [newLanguage, setNewLanguage] = useState('es_MX');
  const [newBodyText, setNewBodyText] = useState(
    'Hola {{1}}, vimos que te interesó nuestra llamada de diagnóstico de 10 min. Tenemos 2 espacios libres el {{2}}. ¿Deseas reservar tu lugar?'
  );
  const [sampleVar1, setSampleVar1] = useState('Juan Pérez');
  const [sampleVar2, setSampleVar2] = useState('10 de Noviembre a las 4:00 PM');

  // Test Dispatch State
  const [testRecipient, setTestRecipient] = useState('+52 1 55 5555 5555');
  const [dispatchedResult, setDispatchedResult] = useState<any | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [activePreviewTemplate, setActivePreviewTemplate] = useState<HsmTemplate | null>(null);

  const fetchTemplates = () => {
    setLoading(true);
    fetch(`/api/hsm-templates?tenantId=${tenant.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.templates) {
          setTemplates(data.templates);
          if (data.templates.length > 0 && !activePreviewTemplate) {
            setActivePreviewTemplate(data.templates[0]);
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchTemplates();
  }, [tenant.id]);

  const handleCreateTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newBodyText.trim()) return;

    try {
      const res = await fetch('/api/hsm-templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId: tenant.id,
          name: newName,
          category: newCategory,
          language: newLanguage,
          bodyText: newBodyText,
          sampleVariables: [sampleVar1, sampleVar2],
        }),
      });
      const data = await res.json();
      if (data.success) {
        setShowCreateModal(false);
        setNewName('');
        fetchTemplates();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveMetaWebhook = async (templateId: string) => {
    try {
      const res = await fetch(`/api/hsm-templates/${templateId}/approve`, {
        method: 'POST',
      });
      const data = await res.json();
      if (data.success) {
        fetchTemplates();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendTestHsm = async (template: HsmTemplate) => {
    try {
      const res = await fetch('/api/hsm-templates/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateName: template.name,
          recipientPhone: testRecipient,
          parameters: template.sampleVariables || ['Juan Pérez', '10 de Noviembre a las 4:00 PM'],
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDispatchedResult(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const renderInterpolatedBody = (body: string, vars: string[]) => {
    let result = body;
    vars.forEach((v, idx) => {
      result = result.replace(new RegExp(`\\{\\{${idx + 1}\\}\\}`, 'g'), v);
    });
    return result;
  };

  const currentPreview = activePreviewTemplate || templates[0];

  const standardPayloadExample = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: testRecipient.replace(/[^0-9]/g, ''),
    type: 'template',
    template: {
      name: currentPreview?.name || 'reactivacion_cita_lead',
      language: {
        code: currentPreview?.language || 'es_MX',
      },
      components: [
        {
          type: 'body',
          parameters: (currentPreview?.sampleVariables || ['Juan Pérez', '10 de Noviembre a las 4:00 PM']).map(
            (val) => ({
              type: 'text',
              text: val,
            })
          ),
        },
      ],
    },
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="pb-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-400 uppercase tracking-wider">
              Meta WhatsApp API
            </span>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Gestión y Envío de Plantillas HSM (Highly Structured Messages)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Las plantillas HSM son obligatorias para recontactar leads o enviar recordatorios fuera de la ventana de 24 horas. El sistema gestiona su ciclo de vida completo: redacción con variables, solicitud a Meta, webhook de aprobación y despacho por el Guardia de las 24 horas.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 rounded-lg shadow-md transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Nueva Plantilla HSM</span>
        </button>
      </div>

      {/* Ciclo de Vida Visual de una Plantilla HSM */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Ciclo de Vida de una Plantilla HSM en el Sistema
        </span>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-purple-600/30 text-purple-300 flex items-center justify-center text-[10px]">
                1
              </span>
              <span>Creación en Dashboard</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Redacción con variables dinámicas tipo <code>{'{{1}}'}</code> y <code>{'{{2}}'}</code>.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-amber-600/30 text-amber-300 flex items-center justify-center text-[10px]">
                2
              </span>
              <span>Solicitud a Meta API</span>
            </div>
            <p className="text-[11px] text-slate-400">
              POST a <code>/message_templates</code> de Meta Cloud API. Estado: <code>PENDING</code>.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-emerald-600/30 text-emerald-300 flex items-center justify-center text-[10px]">
                3
              </span>
              <span>Webhook de Meta</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Meta notifica estado <code>APPROVED</code> y se habilita automáticamente en el Flow Builder.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-sky-600/30 text-sky-300 flex items-center justify-center text-[10px]">
                4
              </span>
              <span>Guardia 24h & Cloud Tasks</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Si <code>NOW() - last_message &gt; 24h</code>, bloquea IA libre y despacha el HSM.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Templates List (Left) vs Payload & Live Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Templates Table / List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-purple-400" />
              Plantillas del Cliente ({tenant.name})
            </h3>
            <button
              onClick={fetchTemplates}
              className="text-slate-400 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Actualizar
            </button>
          </div>

          <div className="space-y-2.5">
            {templates.map((tmpl) => {
              const isSelected = currentPreview?.id === tmpl.id;

              return (
                <div
                  key={tmpl.id}
                  onClick={() => setActivePreviewTemplate(tmpl)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-purple-500 shadow-md ring-1 ring-purple-500/50'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-slate-100">
                        {tmpl.name}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold">
                        {tmpl.language} · {tmpl.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {tmpl.status === 'APPROVED' ? (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 border border-emerald-800 text-emerald-400">
                          <CheckCircle2 className="w-3 h-3" /> Aprobada por Meta
                        </span>
                      ) : tmpl.status === 'PENDING' ? (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-950 border border-amber-800 text-amber-400">
                          <Clock className="w-3 h-3" /> Pendiente de Meta
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-rose-950 border border-rose-800 text-rose-400">
                          <XCircle className="w-3 h-3" /> Rechazada
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 mt-2 leading-relaxed font-sans">
                    {tmpl.bodyText}
                  </p>

                  <div className="pt-2.5 mt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-mono text-[10px]">
                      Meta ID: {tmpl.metaTemplateId || 'Pendiente'}
                    </span>

                    <div className="flex items-center gap-2">
                      {tmpl.status === 'PENDING' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApproveMetaWebhook(tmpl.id);
                          }}
                          className="px-2.5 py-1 text-[10px] font-semibold text-emerald-300 hover:text-white bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 rounded transition-colors"
                        >
                          Simular Aprobación Meta
                        </button>
                      )}

                      {tmpl.status === 'APPROVED' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSendTestHsm(tmpl);
                          }}
                          className="px-2.5 py-1 text-[10px] font-semibold text-purple-300 hover:text-white bg-purple-950 hover:bg-purple-900 border border-purple-800 rounded transition-colors flex items-center gap-1"
                        >
                          <Send className="w-3 h-3" /> Despachar Prueba
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live WhatsApp Bubble Preview & Payload Inspector (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* WhatsApp Preview Card */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-emerald-400" />
              Previsualización en WhatsApp del Prospecto
            </span>

            {currentPreview && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="p-3.5 rounded-xl rounded-tl-none bg-purple-950/80 border border-purple-800/80 text-purple-100 text-xs shadow-md space-y-2">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-purple-300 pb-1 border-b border-purple-800/40">
                    <Sparkles className="w-3 h-3" />
                    <span>Plantilla Oficial HSM ({currentPreview.name})</span>
                  </div>

                  <p className="whitespace-pre-wrap leading-relaxed">
                    {renderInterpolatedBody(
                      currentPreview.bodyText,
                      currentPreview.sampleVariables || ['Juan Pérez', '10 de Noviembre a las 4:00 PM']
                    )}
                  </p>

                  <div className="pt-2 border-t border-purple-800/40 flex gap-2">
                    <button className="flex-1 py-1.5 rounded-lg bg-purple-900/60 text-purple-200 text-[11px] font-semibold text-center border border-purple-700/60">
                      📅 Confirmar Horario
                    </button>
                    <button className="flex-1 py-1.5 rounded-lg bg-purple-900/60 text-purple-200 text-[11px] font-semibold text-center border border-purple-700/60">
                      💬 Hablar con Asesor
                    </button>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 flex items-center justify-between">
                  <span>Variables interpoladas en el payload:</span>
                  <span className="font-mono text-purple-400 font-semibold">
                    {currentPreview.sampleVariables?.join(', ') || 'N/A'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Exact Payload for Meta Cloud API */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-1.5 font-mono">
                Estructura del Payload (WhatsApp Cloud API)
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(standardPayloadExample, null, 2));
                  setCopiedPayload(true);
                  setTimeout(() => setCopiedPayload(false), 2000);
                }}
                className="text-xs text-indigo-400 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar JSON</span>
              </button>
            </div>

            <pre className="p-3 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-sky-300 overflow-x-auto leading-relaxed">
              {JSON.stringify(standardPayloadExample, null, 2)}
            </pre>

            <div className="text-[11px] text-slate-400">
              Endpoint oficial: <code>https://graph.facebook.com/v19.0/{'{phone_number_id}'}/messages</code>
            </div>
          </div>

          {/* Dispatch Feedback Banner */}
          {dispatchedResult && (
            <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-xs text-emerald-200 space-y-1 animate-fade-in">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ¡Plantilla HSM Despachada con Éxito!
              </div>
              <p className="text-[11px] text-emerald-300/80">
                El evento fue enviado hacia {dispatchedResult.dispatchedPayload?.to} mediante la API de Meta.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal: Create HSM Template */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-400" />
                Crear Plantilla HSM para Meta WhatsApp
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <form onSubmit={handleCreateTemplate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nombre técnico en Meta (minúsculas y guiones bajos)
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="ej. reactivacion_cita_lead"
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Categoría
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="MARKETING">MARKETING</option>
                    <option value="UTILITY">UTILITY</option>
                    <option value="AUTHENTICATION">AUTHENTICATION</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Idioma
                  </label>
                  <input
                    type="text"
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Cuerpo del mensaje con variables
                </label>
                <textarea
                  rows={3}
                  required
                  value={newBodyText}
                  onChange={(e) => setNewBodyText(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Usa {'{{1}}'} para Nombre y {'{{2}}'} para Fecha y hora de la cita.
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Ejemplo para variable {'{{1}}'}
                  </label>
                  <input
                    type="text"
                    value={sampleVar1}
                    onChange={(e) => setSampleVar1(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Ejemplo para variable {'{{2}}'}
                  </label>
                  <input
                    type="text"
                    value={sampleVar2}
                    onChange={(e) => setSampleVar2(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Enviar Solicitud a Meta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
