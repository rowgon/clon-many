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
  Stethoscope,
  Briefcase,
  Wrench,
  Camera,
  Eye,
  Mic,
  Plus,
  Trash2,
  Database,
  Code2,
  Copy,
  Check,
  Download,
  X
} from 'lucide-react';
import { AgentTraining, TenantSettings, KnowledgeArticle } from '../../types/arm';

const PLAYBOOKS = [
  {
    id: 'real_estate',
    name: 'Inmobiliaria & Airbnb',
    icon: Building2,
    agentName: 'Sofía',
    businessName: 'A4R Inmobiliaria Cancún & CDMX',
    tone: 'consultivo' as const,
    catalogPricing: `• Preventa Departamentos Tulum Eco-Chic: Desde $185,000 USD (Alberca privada).
• Condominios Frente al Mar Cancún: Desde $340,000 USD (2 y 3 recámaras).
• Residencial Polanco & Roma Norte (CDMX): Desde $4,800,000 MXN.
• Agendamiento: Sesiones de 30 min vía Google Meet con broker senior.`,
    qualificationQuestions: [
      '¿Qué rango de presupuesto en USD o MXN tienes contemplado para tu inversión?',
      '¿Buscas la propiedad para habitar o como inversión para rentas en Airbnb?',
      '¿En qué plazo estimas tomar la decisión o agendar recorrido virtual?'
    ]
  },
  {
    id: 'dental_clinic',
    name: 'Consultorio Odontológico',
    icon: Stethoscope,
    agentName: 'Valentina',
    businessName: 'OdontoCenter Especialidades',
    tone: 'amable' as const,
    catalogPricing: `• Consulta de Valoración + Radiografía Panorámica: $25 USD.
• Limpieza Ultrasónica & Profilaxis: $35 USD.
• Ortodoncia Invisible e Implantes: Planes con financiamiento mensual.
• Agendamiento: Citas presenciales de 30 minutos de Lunes a Sábado.`,
    qualificationQuestions: [
      '¿Qué tratamiento o molestia dental deseas atender principalmente?',
      '¿Es para paciente adulto o odontopediatría?',
      '¿Prefieres agendar tu cita en horario de mañana o tarde?'
    ]
  },
  {
    id: 'optical_clinic',
    name: 'Óptica & Salud Visual',
    icon: Eye,
    agentName: 'Lucía',
    businessName: 'Óptica Visión Express',
    tone: 'amable' as const,
    catalogPricing: `• Examen de la Vista Computarizado: Gratis en la compra de tus cristales.
• Cristales Antirreflejo + Filtro Azul (Blue Block): Desde $45 USD.
• Lentes Progresivos Digitales + Montura de Marca: Desde $110 USD.`,
    qualificationQuestions: [
      '¿Ya cuentas con fórmula médica reciente o deseas agendar examen visual?',
      '¿Buscas cristales de visión sencilla, bifocales o progresivos?',
      '¿Qué día te queda cómodo pasar por nuestra sede para probarte monturas?'
    ]
  },
  {
    id: 'photo_events',
    name: 'Fotografía & Eventos',
    icon: Camera,
    agentName: 'Camila',
    businessName: 'Nova Studio Fotografía & Bodas',
    tone: 'consultivo' as const,
    catalogPricing: `• Cobertura de Bodas & Eventos (8 horas, foto + video 4K + drone): $950 USD.
• Sesión Fotográfica Corporativa / Marca Personal: $180 USD.
• Paquete Quinceaños & Eventos Sociales: Desde $550 USD.`,
    qualificationQuestions: [
      '¿Qué tipo de evento o sesión fotográfica estás planeando?',
      '¿Para qué fecha exacta y en qué ciudad se realizará el evento?',
      '¿Te gustaría agendar una videollamada de 15 minutos para ver el portafolio?'
    ]
  },
  {
    id: 'auto_workshop',
    name: 'Taller Mecánico',
    icon: Wrench,
    agentName: 'Diego',
    businessName: 'AutoPro Servicio Automotriz',
    tone: 'profesional' as const,
    catalogPricing: `• Diagnóstico Computarizado con Scanner Multimarca: $25 USD.
• Mantenimiento Preventivo (Cambio de aceite sintético + filtros + frenos): Desde $75 USD.
• Mecánica General, Suspensión y Aire Acondicionado: Presupuesto en 1 hora.`,
    qualificationQuestions: [
      '¿Qué marca, modelo y año es tu vehículo?',
      '¿Qué falla presenta o buscas mantenimiento preventivo por kilometraje?',
      '¿Deseas reservar un turno de recepción en el taller para mañana?'
    ]
  },
  {
    id: 'b2b_agency',
    name: 'Marketing & SaaS B2B',
    icon: Briefcase,
    agentName: 'Mateo',
    businessName: 'A4R ARM Growth',
    tone: 'profesional' as const,
    catalogPricing: `• Implementación Agente IA Omnicanal + CRM: Desde $150 USD/mes.
• Gestión de Campañas Meta Ads & Google Ads: Desde $300 USD/mes.
• Sincronización con Odoo / Perfex CRM: Incluida.`,
    qualificationQuestions: [
      '¿A qué sector pertenece tu empresa y cuántos mensajes reciben al día?',
      '¿Utilizan algún CRM actualmente (Odoo, Perfex u otro)?',
      '¿Te gustaría agendar una demo en vivo de 20 minutos?'
    ]
  }
];

interface AgentStudioProps {
  settings: TenantSettings;
  onSaveAgent: (agent: AgentTraining, apiKey?: string) => Promise<void>;
  onTestAgent: (message: string) => Promise<{ reply: string; toolCall?: any; latencyMs: number }>;
  isSuperAdmin?: boolean;
}

export const AgentStudio: React.FC<AgentStudioProps> = ({
  settings,
  onSaveAgent,
  onTestAgent,
  isSuperAdmin = false
}) => {
  const [agentForm, setAgentForm] = useState<AgentTraining>(settings.agent);
  const [apiKey, setApiKey] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activePlaybookId, setActivePlaybookId] = useState<string | null>(
    settings.specialization === 'real_estate_mexico' ? 'real_estate' : 'dental_clinic'
  );

  const [sandboxMessages, setSandboxMessages] = useState<
    Array<{ role: 'user' | 'assistant'; text: string; tool?: any }>
  >([
    {
      role: 'assistant',
      text: `¡Hola! Soy ${settings.agent.agentName}, asistente de ${settings.agent.businessName}. Estoy entrenado con tu catálogo, brief y FAQs. Escríbeme como si fueras un cliente para ponerme a prueba.`
    }
  ]);
  const [sandboxInput, setSandboxInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [lastLatency, setLastLatency] = useState<number | null>(null);
  const [showAgentKitModal, setShowAgentKitModal] = useState(false);
  const [agentKitCopied, setAgentKitCopied] = useState(false);

  const knowledgeArticles: KnowledgeArticle[] = agentForm.knowledgeBase || [];

  const buildLocalAgentKitJson = () => {
    const kbText = knowledgeArticles
      .map((a, idx) => `ARTÍCULO ${idx + 1} - ${a.title}:\n${a.content}`)
      .join('\n\n');
    const faqText = (agentForm.faqList || [])
      .map((f, idx) => `P${idx + 1}: ${f.question}\nR${idx + 1}: ${f.answer}`)
      .join('\n\n');

    return JSON.stringify(
      {
        version: '1.0',
        business: {
          tenantId: settings.id,
          name: agentForm.businessName,
          brief: agentForm.companyBrief,
          catalogPricing: agentForm.catalogPricing,
          tone: agentForm.tone
        },
        prompts: {
          agentName: agentForm.agentName,
          geminiModel: agentForm.geminiModel || 'gemini-2.5-flash',
          qualificationQuestions: agentForm.qualificationQuestions,
          customRules: agentForm.customRules,
          systemPromptPreview: `Eres ${agentForm.agentName} de ${agentForm.businessName}.\n\nBRIEF:\n${agentForm.companyBrief}\n\nCATÁLOGO:\n${agentForm.catalogPricing}\n\nFAQs:\n${faqText}\n\nBASE DE CONOCIMIENTO:\n${kbText}`
        },
        knowledge: {
          faqList: agentForm.faqList,
          articles: knowledgeArticles
        }
      },
      null,
      2
    );
  };

  const applyPlaybook = (pb: (typeof PLAYBOOKS)[0]) => {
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
        text: `Plantilla "${pb.name}" aplicada. Soy ${pb.agentName} de ${pb.businessName}. Hazme una consulta para probar el flujo.`
      }
    ]);
  };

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
    } catch {
      setSandboxMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Error al contactar a Gemini en Google AI Studio. Verifica tu API Key o conexión.'
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 py-5 space-y-5">
      {/* Top Action Bar */}
      <div className="px-5 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Estudio de Entrenamiento del Agente · Google AI Studio</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configura identidad, catálogo, brief corporativo, FAQs ilimitadas y reglas de cualificación.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {saveSuccess && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Entrenamiento guardado</span>
            </span>
          )}
          {isSuperAdmin && (
            <button
              type="button"
              onClick={() => setShowAgentKitModal(true)}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-500" />
              <span>Exportar / Ver AgentKit</span>
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 disabled:opacity-50 whitespace-nowrap shadow-2xs"
          >
            {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Guardar Configuración</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Column: Structured Training Sections (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Playbooks Selector */}
          <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Plantillas Pre-Entrenadas por Sector (1 Clic)
              </span>
              <span className="text-[11px] text-slate-400">Marca Blanca</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PLAYBOOKS.map((pb) => {
                const Icon = pb.icon;
                const active = activePlaybookId === pb.id;
                return (
                  <button
                    type="button"
                    key={pb.id}
                    onClick={() => applyPlaybook(pb)}
                    className={`p-2.5 rounded-lg text-xs border text-left transition-all flex items-start gap-2.5 ${
                      active
                        ? 'bg-amber-500/12 border-amber-500/50 text-slate-900 dark:text-white font-semibold'
                        : 'bg-slate-50/70 dark:bg-[#161F30] border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-amber-500' : 'text-slate-400'}`} />
                    <div className="min-w-0">
                      <span className="block truncate font-semibold">{pb.name}</span>
                      <span className="text-[10px] text-slate-400 block truncate mt-0.5">
                        {pb.agentName} · {pb.tone}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 1: Identity & Tone */}
          <div className="p-5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80">
              <Bot className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                Identidad y Tono Conversacional
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Nombre del Agente
                </label>
                <input
                  type="text"
                  value={agentForm.agentName}
                  onChange={(e) => setAgentForm({ ...agentForm, agentName: e.target.value })}
                  placeholder="Ej: Sofía"
                  className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Nombre Comercial del Negocio
                </label>
                <input
                  type="text"
                  value={agentForm.businessName}
                  onChange={(e) => setAgentForm({ ...agentForm, businessName: e.target.value })}
                  placeholder="Ej: A4R Inmobiliaria"
                  className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Personalidad del Agente
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'amable', label: 'Amable y Cercano' },
                  { id: 'profesional', label: 'Ejecutivo' },
                  { id: 'consultivo', label: 'Consultivo' },
                  { id: 'persuasivo', label: 'Comercial Directo' }
                ].map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setAgentForm({ ...agentForm, tone: t.id as any })}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${
                      agentForm.tone === t.id
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-500'
                        : 'bg-slate-50 dark:bg-[#161F30] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Catalog & Company Brief */}
          <div className="p-5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                Catálogo de Precios y Brief de la Empresa
              </h3>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Catálogo de Productos, Propiedades o Servicios
              </label>
              <textarea
                rows={4}
                value={agentForm.catalogPricing}
                onChange={(e) => setAgentForm({ ...agentForm, catalogPricing: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 font-mono leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Brief de la Empresa / Garantías / Métodos de Pago
              </label>
              <textarea
                rows={4}
                value={agentForm.companyBrief || ''}
                onChange={(e) => setAgentForm({ ...agentForm, companyBrief: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 leading-relaxed"
              />
            </div>
          </div>

          {/* Section 3: Unlimited Dynamic FAQs */}
          <div className="p-5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  Preguntas Frecuentes (FAQs Dinámicas · {(agentForm.faqList || []).length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newFaq = { id: `faq-${Date.now()}`, question: '', answer: '' };
                  setAgentForm({
                    ...agentForm,
                    faqList: [...(agentForm.faqList || []), newFaq]
                  });
                }}
                className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold text-xs border border-amber-500/20 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir FAQ</span>
              </button>
            </div>

            <div className="space-y-3">
              {(agentForm.faqList || []).map((faq, idx) => (
                <div
                  key={faq.id || idx}
                  className="p-3.5 rounded-lg bg-slate-50/70 dark:bg-[#161F30] border border-slate-200/70 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-400">
                      Pregunta Frecuente #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (agentForm.faqList || []).filter((_, i) => i !== idx);
                        setAgentForm({ ...agentForm, faqList: updated });
                      }}
                      className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                      title="Eliminar pregunta frecuente"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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
                    placeholder="Pregunta frecuente del cliente..."
                    className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const updated = [...(agentForm.faqList || [])];
                      updated[idx].answer = e.target.value;
                      setAgentForm({ ...agentForm, faqList: updated });
                    }}
                    placeholder="Respuesta oficial que dará el agente..."
                    className="w-full px-3 py-1.5 rounded-lg border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Qualification Questions & Gemini Engine */}
          <div className="p-5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-purple-500" />
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  Preguntas de Cualificación y Motor Google AI Studio
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  setAgentForm({
                    ...agentForm,
                    qualificationQuestions: [...agentForm.qualificationQuestions, '']
                  })
                }
                className="px-2.5 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 font-semibold text-xs border border-purple-500/20 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir Pregunta</span>
              </button>
            </div>

            <div className="space-y-2">
              {agentForm.qualificationQuestions.map((q, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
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
                    className="flex-1 px-3 py-1.5 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                  />
                  {agentForm.qualificationQuestions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const updated = agentForm.qualificationQuestions.filter((_, i) => i !== idx);
                        setAgentForm({ ...agentForm, qualificationQuestions: updated });
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Modelo Google AI Studio
                </label>
                <select
                  value={agentForm.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) => setAgentForm({ ...agentForm, geminiModel: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Recomendado)</option>
                  <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                  <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                  <Key className="w-3.5 h-3.5 text-amber-500" />
                  <span>GEMINI_API_KEY</span>
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy... (opcional si está en servidor)"
                  className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Knowledge Base (AgentKit Grounding) */}
          <div className="p-5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-500" />
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                    Base de Conocimiento (Grounding AgentKit)
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Artículos, políticas, garantías o fichas técnicas que el bot usa en WhatsApp y el simulador.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setAgentForm({
                    ...agentForm,
                    knowledgeBase: [
                      ...knowledgeArticles,
                      {
                        id: `kb-${Date.now()}`,
                        title: 'Nuevo Documento / Política',
                        content: ''
                      }
                    ]
                  })
                }
                className="px-2.5 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-semibold text-xs border border-indigo-500/20 flex items-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir Artículo</span>
              </button>
            </div>

            {knowledgeArticles.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2">
                Aún no hay artículos adicionales. Haz clic en &ldquo;Añadir Artículo&rdquo; para cargar información detallada del negocio.
              </p>
            ) : (
              <div className="space-y-3">
                {knowledgeArticles.map((article, idx) => (
                  <div
                    key={article.id}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-[#161F30] border border-slate-200/80 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={article.title}
                        onChange={(e) => {
                          const updated = [...knowledgeArticles];
                          updated[idx] = { ...updated[idx], title: e.target.value };
                          setAgentForm({ ...agentForm, knowledgeBase: updated });
                        }}
                        placeholder="Título del artículo (ej. Políticas de Envío o Financiamiento)"
                        className="flex-1 px-2.5 py-1.5 rounded-md border text-xs font-semibold bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setAgentForm({
                            ...agentForm,
                            knowledgeBase: knowledgeArticles.filter((a) => a.id !== article.id)
                          })
                        }
                        className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                        title="Eliminar artículo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={article.content}
                      onChange={(e) => {
                        const updated = [...knowledgeArticles];
                        updated[idx] = { ...updated[idx], content: e.target.value };
                        setAgentForm({ ...agentForm, knowledgeBase: updated });
                      }}
                      placeholder="Contenido detallado que el agente consultará al responder..."
                      className="w-full px-2.5 py-1.5 rounded-md border text-xs bg-white dark:bg-[#0D121C] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white resize-y"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Sticky Live Sandbox (5 cols) */}
        <div className="lg:col-span-5 h-[660px] flex flex-col rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] shadow-xs overflow-hidden lg:sticky lg:top-20">
          <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-[#0D121C]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950">
                <Bot className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  Simulador del Agente ({agentForm.agentName})
                </h3>
                <p className="text-[11px] text-slate-400">
                  Prueba respuestas y agendamiento antes de publicar
                </p>
              </div>
            </div>

            {lastLatency !== null && (
              <span className="text-[10px] font-mono tabular-nums px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                {lastLatency} ms
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/40 dark:bg-[#0B0F17]/50">
            {sandboxMessages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-[#161F30] text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>

                {m.tool && (
                  <div className="mt-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>
                      Tool: <strong className="font-mono">{m.tool.toolName}</strong>
                    </span>
                  </div>
                )}
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2 text-xs text-amber-500 font-medium">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Consultando base de conocimientos y calendario...</span>
              </div>
            )}
          </div>

          <div className="px-3 py-2 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#0D121C] flex items-center justify-between gap-2 text-[11px]">
            <span className="text-slate-400">Acción rápida:</span>
            <button
              type="button"
              onClick={() =>
                setSandboxInput(
                  'Nota de voz WhatsApp (14s): Hola, voy manejando, me interesa conocer los precios y agendar una videollamada para mañana a las 11:00 AM.'
                )
              }
              className="px-2.5 py-1 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1.5 transition-all"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Simular Nota de Voz WhatsApp</span>
            </button>
          </div>

          <form
            onSubmit={handleSandboxSubmit}
            className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2 bg-white dark:bg-[#111722]"
          >
            <input
              type="text"
              value={sandboxInput}
              onChange={(e) => setSandboxInput(e.target.value)}
              placeholder="Escribe un mensaje de prueba..."
              className="flex-1 px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button
              type="submit"
              disabled={isThinking}
              className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Probar</span>
            </button>
          </form>
        </div>

      </div>

      {/* AgentKit JSON Preview / Export Modal */}
      {showAgentKitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Estructura AgentKit ({agentForm.businessName})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAgentKitModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Representación unificada (<code className="font-mono">business</code>, <code className="font-mono">prompts</code>, <code className="font-mono">knowledge</code>) lista para tu bot de WhatsApp sin depender de Meta. También disponible en <code className="font-mono">GET /api/agent/agentkit</code>.
              </p>
              <pre className="p-3.5 rounded-xl bg-[#090D16] text-slate-200 text-[11px] font-mono overflow-auto max-h-96 border border-slate-800">
                {buildLocalAgentKitJson()}
              </pre>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(buildLocalAgentKitJson());
                    setAgentKitCopied(true);
                    setTimeout(() => setAgentKitCopied(false), 2000);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
                >
                  {agentKitCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{agentKitCopied ? 'Copiado' : 'Copiar JSON'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([buildLocalAgentKitJson()], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `agentkit-${settings.id}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar .json</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
