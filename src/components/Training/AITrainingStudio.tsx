import React, { useState } from 'react';
import {
  Brain,
  Save,
  Check,
  Sparkles,
  HelpCircle,
  Plus,
  Trash2,
  RefreshCw,
  MessageSquare,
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
      'Conversacional, empático y persuasivo. Máximo 2 párrafos cortos, adaptadas para lectura rápida en teléfonos móviles. Usa emojis con moderación.'
  );
  const [servicesPricing, setServicesPricing] = useState(
    tenant.servicesPricing ||
      'Servicios de asesoría y setup integral de automatizaciones de IA y WhatsApp desde $950 USD.'
  );

  const [faqList, setFaqList] = useState<FaqItem[]>(
    tenant.faqList && tenant.faqList.length > 0
      ? tenant.faqList
      : [
          {
            id: 'f1',
            question: '¿Qué garantía tengo con la implementación?',
            answer: 'Configuramos validaciones automáticas y acompañamiento técnico directo.',
          },
          {
            id: 'f2',
            question: '¿Cuánto dura la llamada inicial?',
            answer: 'Es una sesión rápida de 10 minutos para diagnosticar tu caso particular.',
          },
          {
            id: 'f3',
            question: '¿El bot agenda directamente en mi calendario?',
            answer: 'Sí, sincroniza en tiempo real con Google Calendar y bloquea el espacio.',
          },
          {
            id: 'f4',
            question: '¿Cumple con las políticas de Meta de 24 horas?',
            answer: 'Totalmente, alterna entre IA conversacional y plantillas oficiales HSM.',
          },
          {
            id: 'f5',
            question: '¿Cuál es el siguiente paso para empezar?',
            answer: 'Agendar la llamada de 10 minutos con nuestro asesor para revisar tu embudo.',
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
        question: 'Pregunta frecuente del cliente',
        answer: 'Respuesta que dará el asistente',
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
    <div className="flex-1 p-6 overflow-y-auto space-y-6 max-w-7xl mx-auto w-full">
      {/* Title & Description from Manual Paso 3 */}
      <div className="pb-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-400 uppercase tracking-wider">
              Paso 3 del Manual
            </span>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Entrena a tu Asistente (Base de Conocimientos)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Aquí es donde la magia ocurre. Le enseñamos a tu asistente cómo debe responder a tus clientes para que suene exactamente como tú quieres. Al guardar, puedes probarlo inmediatamente en la ventana de chat a la derecha.
          </p>
        </div>

        <button
          onClick={handleSaveKnowledge}
          className={`flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-lg shadow-md transition-all cursor-pointer ${
            saved
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white'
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
              <span>Guardar Conocimiento</span>
            </>
          )}
        </button>
      </div>

      {/* Two Column Grid: Form (Left) vs Real-Time Chat Tester (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Formulario de 4 campos del manual (7 columnas) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Campo 1: Nombre de la empresa */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold text-white">
              1. Nombre de tu empresa o negocio
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Ej. Inmobiliaria Prime Homes / Clínica Dental Sonrisas"
              className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
            />
            <span className="text-[11px] text-slate-500 block">
              El asistente usará este nombre para identificarse ante los prospectos.
            </span>
          </div>

          {/* Campo 2: Tono de voz */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold text-white">
              2. Tono de voz y estilo conversacional
            </label>
            <textarea
              rows={3}
              value={toneOfVoice}
              onChange={(e) => setToneOfVoice(e.target.value)}
              placeholder="Ej. Profesional, amigable, usa emojis, formal, empático, adaptado a WhatsApp..."
              className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
            <span className="text-[11px] text-slate-500 block">
              Regla estricta: Respuestas breves (máximo 2 párrafos cortos) adaptadas para pantallas móviles.
            </span>
          </div>

          {/* Campo 3: Precios y Servicios */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold text-white">
              3. Precios y Servicios ofrecidos
            </label>
            <textarea
              rows={3}
              value={servicesPricing}
              onChange={(e) => setServicesPricing(e.target.value)}
              placeholder="Ej. Consulta de valoración gratuita, diseño de sonrisa desde $500, planes desde $950 USD..."
              className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
            <span className="text-[11px] text-slate-500 block">
              La IA solo responderá lo indicado aquí. Si algo es muy técnico, ofrecerá agendar la llamada.
            </span>
          </div>

          {/* Campo 4: Preguntas Frecuentes (Las 5 cosas que más te preguntan) */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-bold text-white">
                  4. Preguntas Frecuentes (Las 5 cosas que más preguntan tus clientes)
                </label>
                <p className="text-[11px] text-slate-400">
                  Escribe cómo responderías tú a las dudas habituales de tus prospectos.
                </p>
              </div>

              {faqList.length < 8 && (
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="flex items-center gap-1 text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Añadir FAQ
                </button>
              )}
            </div>

            <div className="space-y-3 pt-1">
              {faqList.map((faq, idx) => (
                <div
                  key={faq.id || idx}
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-indigo-300">
                      Pregunta #{idx + 1}
                    </span>
                    {faqList.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteFaq(idx)}
                        className="text-slate-500 hover:text-rose-400 p-0.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
                    placeholder="Pregunta del cliente..."
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
                    placeholder="Respuesta que debe dar tu asistente..."
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded text-slate-300 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Simulador integrado en vivo (5 columnas, como indica el manual) */}
        <div className="lg:col-span-5 space-y-3 sticky top-4">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              ¡Prueba tu Asistente en Vivo!
            </span>
            <span className="text-[10px] text-slate-400">
              Sincronizado con tus cambios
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
