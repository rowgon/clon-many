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

          {/* Block 2: Products, Services & Pricing */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                2. Servicios, Catálogo y Precios
              </h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Información de lo que vendes (Planes, Rango de Precios y FAQs)
              </label>
              <textarea
                rows={5}
                value={agentForm.catalogPricing}
                onChange={(e) => setAgentForm({ ...agentForm, catalogPricing: e.target.value })}
                placeholder="Ejemplo:&#10;• Plan Inicial: $499 USD - Setup de agente IA y WhatsApp&#10;• Plan Pro: $950 USD - CRM omnicanal y agendamiento automático&#10;• Preguntas Frecuentes: Se implementa en 48 horas y no requiere conocimientos técnicos."
                className="w-full px-3 py-2 rounded-xl border text-xs bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Gemini usará esta base para responder dudas exactas sin inventar datos.
              </p>
            </div>
          </div>

          {/* Block 3: Qualification Flow */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Sliders className="w-4 h-4 text-purple-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                3. Preguntas de Cualificación Obligatorias
              </h3>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Antes de agendar una llamada con tu asesor, la IA le hará estas preguntas al prospecto para filtrar leads sin presupuesto o curiosos:
            </p>

            <div className="space-y-2">
              {agentForm.qualificationQuestions.map((q, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center">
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
                </div>
              ))}
            </div>
          </div>

          {/* Block 4: Google AI Studio API Key & Engine */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Key className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                4. Motor Google AI Studio (Gemini 2.5 Flash)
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
          <form onSubmit={handleSandboxSubmit} className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900">
            <input
              type="text"
              value={sandboxInput}
              onChange={(e) => setSandboxInput(e.target.value)}
              placeholder="Escribe como si fueras un cliente..."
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
