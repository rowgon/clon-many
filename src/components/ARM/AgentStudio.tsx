import React, { useState } from 'react';
import { 
  Sparkles, 
  Bot, 
  Building2, 
  HelpCircle, 
  Save, 
  Key, 
  CheckCircle2, 
  Send, 
  RefreshCw,
  Sliders,
  DollarSign,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { AgentTraining, TenantSettings } from '../../types/arm';

const PLAYBOOKS = [
  {
    id: 'real_estate',
    name: '🏢 Inmobiliaria / Bienes Raíces',
    agentName: 'Sofía',
    businessName: 'Inmobiliaria A4R',
    tone: 'consultivo' as const,
    catalogPricing: `• Asesoría de Adquisición Inmobiliaria: Sin costo inicial.
• Departamentos Residenciales: Unidades desde $150,000 USD con alta plusvalía.
• Locales y Oficinas Corporativas: Renta y venta en zonas prime.
• Agendamiento: Sesiones de 30 minutos vía Google Meet con un asesor senior.`,
    qualificationQuestions: [
      '¿Qué rango de presupuesto tienes contemplado para tu inversión?',
      '¿Buscas una propiedad para habitar o como inversión de renta?',
      '¿En qué plazo estimas tomar la decisión de compra?'
    ]
  },
  {
    id: 'dental_clinic',
    name: '🏥 Clínica / Salud / Dental',
    agentName: 'Valentina',
    businessName: 'Clínica Dental & Estética',
    tone: 'amable' as const,
    catalogPricing: `• Valoración Dental Integral: $25 USD (o gratis con tratamiento).
• Ortodoncia Invisible e Implantes: Planes desde $45 USD/mes con facilidades.
• Estética Dental: Blanqueamiento láser y carillas de porcelana.
• Agendamiento: Citas de valoración presenciales de 30 minutos.`,
    qualificationQuestions: [
      '¿Qué molestia o tratamiento dental deseas atender principalmente?',
      '¿Cuentas con seguro médico o prefieres plan de pagos directos?',
      '¿Prefieres tu cita en horario matutino o vespertino?'
    ]
  },
  {
    id: 'b2b_agency',
    name: '💼 Servicios B2B / SaaS',
    agentName: 'Mateo',
    businessName: 'Nova Growth Agencia B2B',
    tone: 'profesional' as const,
    catalogPricing: `• Setup de Agente IA & ARM Omnicanal: $850 USD (pago único de onboarding).
• Mensualidad de Mantenimiento y Soporte: $250 USD/mes.
• Integración a Odoo / Perfex CRM: Incluida en el plan pro.
• Agendamiento: Llamada de diagnóstico comercial de 20 minutos.`,
    qualificationQuestions: [
      '¿Cuántos prospectos o mensajes reciben mensualmente en promedio?',
      '¿Qué CRM o software de ventas utilizan actualmente?',
      '¿Cuál es el principal reto que buscan resolver con IA en este momento?'
    ]
  },
  {
    id: 'automotive',
    name: '🚗 Concesionario Autos',
    agentName: 'Diego',
    businessName: 'Prime Motors',
    tone: 'persuasivo' as const,
    catalogPricing: `• Seminuevos Certificados: Garantía de 1 año y financiamiento desde 15% de enganche.
• Modelos Nuevos 2026: Entrega inmediata con bonos de descuento.
• Pruebas de Manejo (Test Drive): A domicilio o en sucursal sin costo.`,
    qualificationQuestions: [
      '¿Buscas un vehículo sedán, SUV familiar o camioneta de trabajo?',
      '¿Te gustaría dejar un auto a cuenta como parte del enganche?',
      '¿Deseas que te agendemos la prueba de manejo para mañana?'
    ]
  }
];

interface AgentStudioProps {
  settings: TenantSettings;
  onSaveAgent: (agent: AgentTraining, apiKey?: string) => Promise<void>;
  onTestAgent: (message: string) => Promise<{ reply: string; toolCall?: any; latencyMs: number }>;
}

export const AgentStudio: React.FC<AgentStudioProps> = ({
  settings,
  onSaveAgent,
  onTestAgent
}) => {
  const [agentForm, setAgentForm] = useState<AgentTraining>(settings.agent);
  const [apiKey, setApiKey] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activePlaybookId, setActivePlaybookId] = useState<string | null>('real_estate');

  const applyPlaybook = (pb: typeof PLAYBOOKS[0]) => {
    setActivePlaybookId(pb.id);
    const updated: AgentTraining = {
      ...agentForm,
      agentName: pb.agentName,
      businessName: pb.businessName,
      tone: pb.tone,
      catalogPricing: pb.catalogPricing,
      qualificationQuestions: [...pb.qualificationQuestions]
    };
    setAgentForm(updated);
    setSandboxMessages([
      {
        role: 'assistant',
        text: `¡Plantilla "${pb.name}" cargada! Soy ${pb.agentName} de ${pb.businessName}. Estoy listo para cualificar prospectos y agendar citas.`
      }
    ]);
  };

  // Interactive Sandbox Chat State
  const [sandboxMessages, setSandboxMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string; tool?: any }>>([
    {
      role: 'assistant',
      text: `¡Hola! Soy ${settings.agent.agentName}, asistente de ${settings.agent.businessName}. Estoy listo para cualificar prospectos y agendar llamadas. Puedes hacerme preguntas como si fueras un cliente interesado.`
    }
  ]);
  const [sandboxInput, setSandboxInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [lastLatency, setLastLatency] = useState<number | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      await onSaveAgent(agentForm, apiKey || undefined);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSandboxSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sandboxInput.trim() || isThinking) return;

    const userText = sandboxInput.trim();
    setSandboxInput('');
    setSandboxMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setIsThinking(true);

    try {
      const res = await onTestAgent(userText);
      setLastLatency(res.latencyMs);
      setSandboxMessages((prev) => [
        ...prev,
        { role: 'assistant', text: res.reply, tool: res.toolCall }
      ]);
    } catch (err: any) {
      setSandboxMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Error al contactar a Gemini en Google AI Studio. Verifica tu API Key o conexión.' }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Estudio del Agente de IA · Google AI Studio
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Entrena a tu agente en 3 bloques esenciales. Sin configuraciones confusas ni parámetros abrumadores.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {saveSuccess && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Guardado con éxito
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Guardar Entrenamiento</span>
          </button>
        </div>
      </div>

      {/* 2-Column Layout: Form (7 cols) + Sandbox Live Chat (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Form: Training Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-6">

          {/* 1-Click Industry Playbooks Selector */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block">
              Plantillas de Industria en 1-Clic (Marca Blanca):
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PLAYBOOKS.map((pb) => (
                <button
                  type="button"
                  key={pb.id}
                  onClick={() => applyPlaybook(pb)}
                  className={`p-2.5 rounded-xl text-xs font-bold border text-left transition-all ${
                    activePlaybookId === pb.id
                      ? 'bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                  }`}
                >
                  <span className="block truncate">{pb.name}</span>
                  <span className="text-[10px] text-slate-400 font-normal block mt-0.5">
                    {pb.agentName} · {pb.tone}
                  </span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Block 1: Identity & Tone */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Bot className="w-4 h-4 text-blue-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                1. Identidad y Tono del Agente
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nombre del Agente
                </label>
                <input
                  type="text"
                  value={agentForm.agentName}
                  onChange={(e) => setAgentForm({ ...agentForm, agentName: e.target.value })}
                  placeholder="Ej: Sofía de Ventas"
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nombre de la Empresa
                </label>
                <input
                  type="text"
                  value={agentForm.businessName}
                  onChange={(e) => setAgentForm({ ...agentForm, businessName: e.target.value })}
                  placeholder="Ej: Inmobiliaria A4R"
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Tono de Conversación
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'amable', label: 'Amable y Cercano' },
                  { id: 'profesional', label: 'Profesional y Ejecutivo' },
                  { id: 'consultivo', label: 'Consultivo y Asesor' },
                  { id: 'persuasivo', label: 'Comercial y Directo' }
                ].map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setAgentForm({ ...agentForm, tone: t.id as any })}
                    className={`p-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                      agentForm.tone === t.id
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Block 2: Products, Services, Catalog & Company Brief */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                2. Servicios, Catálogo y Precios
              </h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Catálogo de Productos / Servicios y Rango de Precios
              </label>
              <textarea
                rows={4}
                value={agentForm.catalogPricing}
                onChange={(e) => setAgentForm({ ...agentForm, catalogPricing: e.target.value })}
                placeholder="Ejemplo:&#10;• Departamentos en Preventa: Desde $150,000 USD (Enganche 20%)&#10;• Casas Residenciales: Desde $280,000 USD con crédito bancario&#10;• Modalidad Airbnb: Unidades con administración incluida"
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Brief de la Empresa / Políticas Comerciales / Garantías
              </label>
              <textarea
                rows={4}
                value={agentForm.companyBrief || ''}
                onChange={(e) => setAgentForm({ ...agentForm, companyBrief: e.target.value })}
                placeholder="Pega aquí información de la empresa para que Gemini la conozca a fondo:&#10;• Desarrolladora con 12 años de trayectoria en México y EEUU.&#10;• Entregas garantizadas con fideicomiso bancario.&#10;• Aceptamos créditos Infonavit, bancarios y recursos propios."
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                La IA consultará este brief para resolver dudas complejas y argumentar objeciones con respaldo oficial.
              </p>
            </div>
          </div>

          {/* Block 3: Dynamic FAQs (Preguntas Frecuentes Ilimitadas) */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  3. Preguntas Frecuentes (FAQs) Dinámicas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newFaq = {
                    id: `faq-${Date.now()}`,
                    question: '',
                    answer: ''
                  };
                  setAgentForm({
                    ...agentForm,
                    faqList: [...(agentForm.faqList || []), newFaq]
                  });
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-xs border border-amber-500/20 flex items-center gap-1"
              >
                <span>+ Agregar FAQ</span>
              </button>
            </div>

            <div className="space-y-3">
              {(agentForm.faqList || []).map((faq, idx) => (
                <div key={faq.id || idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-400">Pregunta {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (agentForm.faqList || []).filter((_, i) => i !== idx);
                        setAgentForm({ ...agentForm, faqList: updated });
                      }}
                      className="text-red-500 hover:text-red-600 text-xs font-semibold"
                    >
                      Eliminar
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...(agentForm.faqList || [])];
                      updated[idx].question = e.target.value;
                      setAgentForm({ ...agentForm, faqList: updated });
                    }}
                    placeholder="Ej: ¿Qué formas de pago o enganche aceptan?"
                    className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const updated = [...(agentForm.faqList || [])];
                      updated[idx].answer = e.target.value;
                      setAgentForm({ ...agentForm, faqList: updated });
                    }}
                    placeholder="Respuesta recomendada para que la IA la adapte al cliente..."
                    className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              ))}

              {(!agentForm.faqList || agentForm.faqList.length === 0) && (
                <p className="text-xs text-slate-400 italic">
                  No hay preguntas frecuentes aún. Puedes agregar tantas como necesites (5, 10 o más).
                </p>
              )}
            </div>
          </div>

          {/* Block 4: Dynamic Qualification Flow */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-purple-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  4. Preguntas de Cualificación Obligatorias
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAgentForm({
                    ...agentForm,
                    qualificationQuestions: [...agentForm.qualificationQuestions, '']
                  });
                }}
                className="px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 font-bold text-xs border border-purple-500/20 flex items-center gap-1"
              >
                <span>+ Agregar Pregunta</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Antes de agendar una llamada con tu asesor, la IA le hará estas preguntas al prospecto para filtrar clientes calificados:
            </p>

            <div className="space-y-2">
              {agentForm.qualificationQuestions.map((q, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={q}
                    onChange={(e) => {
                      const updated = [...agentForm.qualificationQuestions];
                      updated[idx] = e.target.value;
                      setAgentForm({ ...agentForm, qualificationQuestions: updated });
                    }}
                    className="flex-1 px-3 py-1.5 rounded-lg border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  {agentForm.qualificationQuestions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const updated = agentForm.qualificationQuestions.filter((_, i) => i !== idx);
                        setAgentForm({ ...agentForm, qualificationQuestions: updated });
                      }}
                      className="p-1 text-slate-400 hover:text-red-500"
                      title="Eliminar pregunta"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Block 5: Google AI Studio API Key & Engine */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Key className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                5. Motor Google AI Studio (Gemini 2.5 Flash)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Modelo Seleccionado
                </label>
                <select
                  value={agentForm.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) => setAgentForm({ ...agentForm, geminiModel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Ultrarrápido y Recomendado)</option>
                  <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                  <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  GEMINI_API_KEY (Google AI Studio)
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy... (dejar vacío si ya está en .env)"
                  className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Sandbox: Interactive Test Playground (5 cols) */}
        <div className="lg:col-span-5 h-[700px] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden sticky top-24">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/60">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-amber-500" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Sandbox de Prueba en Vivo</h3>
                <p className="text-[11px] text-slate-400">Verifica cómo responderá a tus clientes reales</p>
              </div>
            </div>

            {lastLatency !== null && (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                {lastLatency} ms
              </span>
            )}
          </div>

          {/* Sandbox Messages Scroll */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/30 dark:bg-slate-950/20">
            {sandboxMessages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs shadow-xs ${
                    m.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                </div>

                {m.tool && (
                  <div className="mt-1 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>Llamada a función: <strong>{m.tool.toolName}</strong></span>
                  </div>
                )}
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2 text-xs text-amber-500 font-medium">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Gemini procesando y consultando agenda...</span>
              </div>
            )}
          </div>

          {/* Sandbox Input Form */}
          <div className="p-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between gap-2 text-[11px] px-3">
            <span className="text-slate-400 font-medium">Prueba rápida:</span>
            <button
              type="button"
              onClick={() => {
                const audioSample = "🎤 [Nota de Voz WhatsApp · 14s]: 'Hola, buenas tardes, voy manejando por eso les mando audio. Me interesa saber qué promociones o descuentos tienen vigentes y si podemos agendar una llamada mañana.'";
                setSandboxInput(audioSample);
              }}
              className="px-2 py-0.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold flex items-center gap-1 transition-all"
            >
              <span>🎤 Simular Audio / Nota de Voz</span>
            </button>
          </div>

          <form onSubmit={handleSandboxSubmit} className="p-3 flex items-center gap-2 bg-white dark:bg-slate-900">
            <input
              type="text"
              value={sandboxInput}
              onChange={(e) => setSandboxInput(e.target.value)}
              placeholder="Escribe o simula una nota de voz..."
              className="flex-1 px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="submit"
              disabled={isThinking}
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold transition-all shadow-sm disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
