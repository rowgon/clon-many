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
    <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto w-full text-white">
      {/* Header */}
      <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCDD27] text-[#202123] text-xs font-black uppercase tracking-wider">
            Meta WhatsApp Cloud API · Ventana 24h
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Plantillas Oficiales HSM de {tenant.name}
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Las plantillas HSM son obligatorias para recontactar compradores en los intentos 2 al 10 del ciclo de 35 días cuando han pasado más de 24 horas sin respuesta.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-md transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Nueva Plantilla HSM</span>
        </button>
      </div>

      {/* Ciclo de Vida Visual de una Plantilla HSM */}
      <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-3">
        <span className="text-xs font-black uppercase tracking-wider text-[#FCDD27]">
          Ciclo de Vida de una Plantilla HSM en la Secuencia de 35 Días
        </span>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-[#FCDD27] text-[#202123] flex items-center justify-center text-[10px] font-black">
                1
              </span>
              <span>Creación por Cliente</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Redacción con variables dinámicas tipo <code>{'{{1}}'}</code> y <code>{'{{2}}'}</code>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-[#B8CDDE] text-[#202123] flex items-center justify-center text-[10px] font-black">
                2
              </span>
              <span>Solicitud a Meta API</span>
            </div>
            <p className="text-[11px] text-slate-300">
              POST a <code>/message_templates</code> de Meta Cloud API. Estado: <code>PENDING</code>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-emerald-400 text-[#202123] flex items-center justify-center text-[10px] font-black">
                3
              </span>
              <span>Webhook de Aprobación</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Meta notifica estado <code>APPROVED</code> y queda disponible en el flujo de 35 días.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-5 h-5 rounded-full bg-[#FCDD27] text-[#202123] flex items-center justify-center text-[10px] font-black">
                4
              </span>
              <span>Guardia 24h Automático</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Si pasaron +24h sin respuesta, el sistema envía el HSM y reporta al CRM.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Templates List (Left) vs Payload & Live Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Templates Table / List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#FCDD27] flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Plantillas Registradas ({tenant.name})
            </h3>
            <button
              onClick={fetchTemplates}
              className="text-[#B8CDDE] hover:text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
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
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#303133] border-[#FCDD27] shadow-md'
                      : 'bg-[#202123] border-[#45474A] hover:border-[#B8CDDE]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#FCDD27]">
                        {tmpl.name}
                      </span>
                      <span className="text-[10px] text-[#B8CDDE] uppercase font-bold">
                        {tmpl.language} · {tmpl.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {tmpl.status === 'APPROVED' ? (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" /> Aprobada por Meta
                        </span>
                      ) : tmpl.status === 'PENDING' ? (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300">
                          <Clock className="w-3 h-3" /> Pendiente de Meta
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 border border-rose-500/30 text-rose-300">
                          <XCircle className="w-3 h-3" /> Rechazada
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                    {tmpl.bodyText}
                  </p>

                  <div className="pt-2.5 mt-2 border-t border-[#45474A] flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-mono text-[10px]">
                      Meta ID: {tmpl.metaTemplateId || 'Pendiente'}
                    </span>

                    <div className="flex items-center gap-2">
                      {tmpl.status === 'PENDING' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApproveMetaWebhook(tmpl.id);
                          }}
                          className="px-2.5 py-1 text-[10px] font-bold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 rounded-lg transition-colors"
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
                          className="px-2.5 py-1 text-[10px] font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-lg transition-colors flex items-center gap-1"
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
          <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-3">
            <span className="text-xs font-black text-white flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#FCDD27]" />
              Previsualización en WhatsApp del Comprador
            </span>

            {currentPreview && (
              <div className="p-4 rounded-xl bg-[#303133] border border-[#45474A] space-y-3">
                <div className="p-3.5 rounded-xl rounded-tl-none bg-[#202123] border border-[#FCDD27]/40 text-white text-xs shadow-md space-y-2">
                  <div className="flex items-center gap-1 text-[10px] font-black text-[#FCDD27] pb-1 border-b border-[#45474A]">
                    <Sparkles className="w-3 h-3" />
                    <span>Plantilla Oficial HSM ({currentPreview.name})</span>
                  </div>

                  <p className="whitespace-pre-wrap leading-relaxed text-slate-200">
                    {renderInterpolatedBody(
                      currentPreview.bodyText,
                      currentPreview.sampleVariables || ['Juan Pérez', '10 de Noviembre a las 4:00 PM']
                    )}
                  </p>

                  <div className="pt-2 border-t border-[#45474A] flex gap-2">
                    <button className="flex-1 py-1.5 rounded-lg bg-[#FCDD27] text-[#202123] text-[11px] font-black text-center">
                      📅 Confirmar Horario
                    </button>
                    <button className="flex-1 py-1.5 rounded-lg bg-[#303133] text-white text-[11px] font-bold text-center border border-[#45474A]">
                      💬 Hablar con Asesor
                    </button>
                  </div>
                </div>

                <div className="text-[10px] text-[#B8CDDE] flex items-center justify-between">
                  <span>Variables interpoladas:</span>
                  <span className="font-mono text-[#FCDD27] font-bold">
                    {currentPreview.sampleVariables?.join(', ') || 'N/A'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Exact Payload for Meta Cloud API */}
          <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-white flex items-center gap-1.5 font-mono">
                Payload JSON (WhatsApp Cloud API)
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(standardPayloadExample, null, 2));
                  setCopiedPayload(true);
                  setTimeout(() => setCopiedPayload(false), 2000);
                }}
                className="text-xs font-bold text-[#FCDD27] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar JSON</span>
              </button>
            </div>

            <pre className="p-3 bg-[#18191B] border border-[#45474A] rounded-xl font-mono text-[11px] text-[#B8CDDE] overflow-x-auto leading-relaxed">
              {JSON.stringify(standardPayloadExample, null, 2)}
            </pre>

            <div className="text-[11px] text-slate-400">
              Endpoint oficial: <code className="text-[#FCDD27]">https://graph.facebook.com/v19.0/{'{phone_number_id}'}/messages</code>
            </div>
          </div>

          {/* Dispatch Feedback Banner */}
          {dispatchedResult && (
            <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200 space-y-1">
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
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between pb-3 border-b border-[#45474A]">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#FCDD27]" />
                Crear Plantilla HSM para {tenant.name}
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
              >
                Cerrar ✕
              </button>
            </div>

            <form onSubmit={handleCreateTemplate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Nombre técnico en Meta (minúsculas y guiones bajos)
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="ej. seguimiento_inmobiliario_hsm_1"
                  className="w-full px-3 py-2 text-xs font-mono bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">
                    Categoría
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                  >
                    <option value="MARKETING">MARKETING</option>
                    <option value="UTILITY">UTILITY</option>
                    <option value="AUTHENTICATION">AUTHENTICATION</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">
                    Idioma
                  </label>
                  <input
                    type="text"
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Cuerpo del mensaje con variables
                </label>
                <textarea
                  rows={3}
                  required
                  value={newBodyText}
                  onChange={(e) => setNewBodyText(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
                <span className="text-[10px] text-[#B8CDDE] mt-1 block">
                  Usa {'{{1}}'} para Nombre y {'{{2}}'} para Desarrollo o Fecha de visita.
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">
                    Ejemplo para variable {'{{1}}'}
                  </label>
                  <input
                    type="text"
                    value={sampleVar1}
                    onChange={(e) => setSampleVar1(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">
                    Ejemplo para variable {'{{2}}'}
                  </label>
                  <input
                    type="text"
                    value={sampleVar2}
                    onChange={(e) => setSampleVar2(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-300 hover:bg-[#303133] rounded-xl cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-sm transition-colors cursor-pointer"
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
