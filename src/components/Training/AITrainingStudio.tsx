import React, { useState } from 'react';
import {
  Save,
  Check,
  Sparkles,
  Plus,
  Trash2,
} from 'lucide-react';
import { TenantInfo, FaqItem, Appointment } from '../../types/flow';
import { WhatsAppSimulator } from '../Simulator/WhatsAppSimulator';

interface AITrainingStudioProps {
  tenant: TenantInfo;
  onUpdateTenant: (updatedTenant: Partial<TenantInfo>) => void;
  onAppointmentBooked: (apt: Appointment) => void;
  onToolExecuted: (exec: any) => void;
}

export const AITrainingStudio: React.FC<AITrainingStudioProps> = ({
  tenant,
  onUpdateTenant,
  onAppointmentBooked,
  onToolExecuted,
}) => {
  const [companyName, setCompanyName] = useState(tenant.name);
  const [toneOfVoice, setToneOfVoice] = useState(
    tenant.toneOfVoice ||
      'Consultivo, ejecutivo y cercano. Respuestas breves adaptadas para lectura rápida en WhatsApp enfocadas en calificar presupuesto y agendar visita.'
  );
  const [servicesPricing, setServicesPricing] = useState(
    tenant.servicesPricing ||
      'Preventas residenciales y patrimoniales desde $2,850,000 MXN con planes de financiamiento directo.'
  );

  const [faqList, setFaqList] = useState<FaqItem[]>(
    tenant.faqList && tenant.faqList.length > 0
      ? tenant.faqList
      : [
          {
            id: 'f1',
            question: '¿Cómo funciona el seguimiento de 35 días?',
            answer:
              'Realizamos hasta 10 intentos combinando Llamada IA, WhatsApp y Correo hasta lograr respuesta o agendar visita.',
          },
          {
            id: 'f2',
            question: '¿El asistente agenda directamente en Google Calendar?',
            answer:
              'Sí, verifica disponibilidad en tiempo real y envía confirmación inmediata.',
          },
          {
            id: 'f3',
            question: '¿Cómo se entera mi CRM de lo que hace la IA?',
            answer:
              'Cada llamada, mensaje, calificación o cita dispara un Webhook HTTP POST en tiempo real hacia tu CRM.',
          },
        ]
  );

  const [saved, setSaved] = useState(false);

  // Sync state if tenant changes
  React.useEffect(() => {
    setCompanyName(tenant.name);
    setToneOfVoice(tenant.toneOfVoice || '');
    setServicesPricing(tenant.servicesPricing || '');
    if (tenant.faqList) setFaqList(tenant.faqList);
  }, [tenant]);

  const handleFaqChange = (index: number, field: 'question' | 'answer', val: string) => {
    const updated = [...faqList];
    updated[index][field] = val;
    setFaqList(updated);
  };

  const handleAddFaq = () => {
    if (faqList.length >= 8) return;
    setFaqList([
      ...faqList,
      {
        id: `faq-${Date.now()}`,
        question: 'Pregunta frecuente del comprador',
        answer: 'Respuesta oficial del asistente para este cliente',
      },
    ]);
  };

  const handleDeleteFaq = (index: number) => {
    setFaqList(faqList.filter((_, i) => i !== index));
  };

  const handleSaveKnowledge = () => {
    onUpdateTenant({
      name: companyName,
      toneOfVoice,
      servicesPricing,
      faqList,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto w-full text-white">
      {/* Header Banner */}
      <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCDD27] text-[#202123] text-xs font-black uppercase tracking-wider">
            Paso 3 · Base de Conocimientos Multi-Cliente
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Entrena al Agente IA de {tenant.name}
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Cada cliente en la plataforma tiene su propio prompt, precios, desarrollos y preguntas frecuentes. Al guardar, pruébalo al instante en el simulador de la derecha.
          </p>
        </div>

        <button
          onClick={handleSaveKnowledge}
          className={`flex items-center gap-2 px-5 py-2.5 text-xs font-black rounded-xl shadow-md transition-all cursor-pointer shrink-0 ${
            saved
              ? 'bg-emerald-500 text-[#202123]'
              : 'bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123]'
          }`}
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" />
              <span>¡Conocimiento Guardado!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Guardar Conocimiento del Cliente</span>
            </>
          )}
        </button>
      </div>

      {/* Two Column Grid: Form (Left) vs Real-Time Chat Tester (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {/* Campo 1: Nombre de la empresa */}
          <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
            <label className="block text-xs font-black text-[#FCDD27] uppercase tracking-wider">
              1. Nombre del Cliente / Desarrolladora / Inmobiliaria
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Ej. A4R México / Grupo Inmobiliario Prime Homes"
              className="w-full px-3.5 py-2.5 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white font-bold focus:outline-none focus:border-[#FCDD27]"
            />
            <span className="text-[11px] text-[#B8CDDE] block">
              El asistente usará este nombre en las llamadas de voz IA, mensajes de WhatsApp y correos.
            </span>
          </div>

          {/* Campo 2: Tono de voz */}
          <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
            <label className="block text-xs font-black text-[#FCDD27] uppercase tracking-wider">
              2. Tono de voz y estilo conversacional
            </label>
            <textarea
              rows={3}
              value={toneOfVoice}
              onChange={(e) => setToneOfVoice(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27] leading-relaxed"
            />
            <span className="text-[11px] text-[#B8CDDE] block">
              Respuestas breves (máximo 2 párrafos cortos) optimizadas para WhatsApp y guiones de voz.
            </span>
          </div>

          {/* Campo 3: Precios y Servicios */}
          <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
            <label className="block text-xs font-black text-[#FCDD27] uppercase tracking-wider">
              3. Desarrollos, Precios, Enganches y Ubicaciones
            </label>
            <textarea
              rows={3}
              value={servicesPricing}
              onChange={(e) => setServicesPricing(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27] leading-relaxed"
            />
            <span className="text-[11px] text-[#B8CDDE] block">
              La IA calificará a los prospectos según estos montos antes de agendar en Google Calendar.
            </span>
          </div>

          {/* Campo 4: Preguntas Frecuentes */}
          <div className="p-5 rounded-2xl bg-[#202123] border border-[#45474A] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-black text-[#FCDD27] uppercase tracking-wider">
                  4. Preguntas Frecuentes del Cliente
                </label>
                <p className="text-[11px] text-[#B8CDDE]">
                  Respuestas oficiales para objeciones y dudas habituales.
                </p>
              </div>

              {faqList.length < 8 && (
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#FCDD27] text-[#202123] text-[11px] font-black cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Añadir FAQ
                </button>
              )}
            </div>

            <div className="space-y-3 pt-1">
              {faqList.map((faq, idx) => (
                <div
                  key={faq.id || idx}
                  className="p-3.5 rounded-xl bg-[#303133] border border-[#45474A] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-[#FCDD27]">
                      Pregunta #{idx + 1}
                    </span>
                    {faqList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteFaq(idx)}
                        className="text-slate-400 hover:text-rose-400 p-0.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
                    placeholder="Pregunta del comprador..."
                    className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#45474A] rounded-lg text-white font-bold focus:outline-none focus:border-[#FCDD27]"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
                    placeholder="Respuesta que debe dar tu asistente..."
                    className="w-full px-3 py-1.5 text-xs bg-[#202123] border border-[#45474A] rounded-lg text-slate-200 focus:outline-none focus:border-[#FCDD27] resize-none leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Simulador integrado en vivo (5 columnas) */}
        <div className="lg:col-span-5 space-y-3 sticky top-4">
          <div className="p-3.5 rounded-xl bg-[#202123] border border-[#45474A] flex items-center justify-between">
            <span className="text-xs font-black text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FCDD27]" />
              Probar Agente IA de {tenant.name}
            </span>
            <span className="text-[10px] font-bold text-[#B8CDDE]">
              En Tiempo Real
            </span>
          </div>

          <div className="h-[580px]">
            <WhatsAppSimulator
              tenant={tenant}
              onAppointmentBooked={onAppointmentBooked}
              systemPromptOverride={tenant.systemPrompt}
              onToolExecuted={onToolExecuted}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
