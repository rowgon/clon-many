import React, { useState } from 'react';
import { 
  Clock, 
  RotateCcw, 
  Plus, 
  Trash2, 
  Check, 
  Zap, 
  AlertCircle, 
  ShieldCheck, 
  Send,
  Calendar,
  UserCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { FollowUpSettings, FollowUpStep, CrmStage } from '../../types/arm';

interface FollowUpDripManagerProps {
  followUp: FollowUpSettings;
  onSaveFollowUp: (settings: FollowUpSettings) => Promise<void>;
  onRunCheck: (forceSimulate?: boolean) => Promise<{ reactivatedCount: number; message?: string }>;
  companyName?: string;
}

export const FollowUpDripManager: React.FC<FollowUpDripManagerProps> = ({
  followUp,
  onSaveFollowUp,
  onRunCheck,
  companyName = 'Tu Empresa'
}) => {
  const [localSettings, setLocalSettings] = useState<FollowUpSettings>(followUp);
  const [isSaving, setIsSaving] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [checkResult, setCheckResult] = useState<string | null>(null);

  const handleToggleMaster = () => {
    setLocalSettings((prev) => ({ ...prev, enabled: !prev.enabled }));
  };

  const handleUpdateStep = (index: number, updates: Partial<FollowUpStep>) => {
    setLocalSettings((prev) => {
      const newSteps = [...prev.steps];
      newSteps[index] = { ...newSteps[index], ...updates };
      return { ...prev, steps: newSteps };
    });
  };

  const handleAddStep = () => {
    const lastStep = localSettings.steps[localSettings.steps.length - 1];
    const newDelay = lastStep ? lastStep.delayHours * 2 : 24;
    const newStep: FollowUpStep = {
      id: `step-${Date.now()}`,
      delayHours: newDelay,
      message: 'Hola {primer_nombre}, ¿cómo estás? Quería ver si lograste revisar la propuesta que te compartimos.',
      active: true
    };
    setLocalSettings((prev) => ({ ...prev, steps: [...prev.steps, newStep] }));
  };

  const handleDeleteStep = (index: number) => {
    if (localSettings.steps.length <= 1) {
      alert('Debes mantener al menos 1 paso en la secuencia.');
      return;
    }
    setLocalSettings((prev) => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index)
    }));
  };

  const handleInsertVariable = (index: number, variable: string) => {
    const current = localSettings.steps[index].message;
    handleUpdateStep(index, { message: current + ' ' + variable });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSaveFollowUp(localSettings);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err: any) {
      alert('Error al guardar la configuración de reactivación.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTriggerRun = async (force: boolean) => {
    setIsChecking(true);
    setCheckResult(null);
    try {
      const res = await onRunCheck(force);
      setCheckResult(
        res.reactivatedCount > 0
          ? `¡Éxito! Se reactivaron ${res.reactivatedCount} prospecto(s) frío(s). Mensajes enviados al chat y WhatsApp.`
          : 'No se encontraron prospectos fríos que cumplan el tiempo de inactividad programado.'
      );
      setTimeout(() => setCheckResult(null), 6000);
    } catch {
      setCheckResult('Error al ejecutar la comprobación de inactividad.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Master Toggle */}
      <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Automatización de Reactivación de Leads Fríos (Follow-up Drip)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Secuencia inteligente escalonada para reenganchar prospectos que dejaron de responder.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {localSettings.enabled ? 'Motor Activo' : 'Motor Pausado'}
          </span>
          <button
            type="button"
            onClick={handleToggleMaster}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              localSettings.enabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                localSettings.enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Safety Guardrails Banner */}
      <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/20 text-xs space-y-2">
        <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Reglas de Seguridad Inteligentes (Zero Spam)</span>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          • <strong>Cancelación Inmediata por Respuesta:</strong> Si el prospecto escribe en cualquier momento, el goteo se detiene al instante automáticamente.<br />
          • <strong>Etapas Protegidas:</strong> Prospectos en etapas <span className="font-semibold text-emerald-700 dark:text-emerald-400">Cita Agendada</span>, <span className="font-semibold text-purple-700 dark:text-purple-400">En Asesor Humano</span> y <span className="font-semibold text-blue-700 dark:text-blue-400">Ganado</span> están excluidos por defecto.
        </p>
      </div>

      {/* Drip Sequence Steps */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <span>Pasos de la Secuencia ({localSettings.steps.length})</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500">
              Escalonado en Horas
            </span>
          </h4>
          <button
            type="button"
            onClick={handleAddStep}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Añadir Paso</span>
          </button>
        </div>

        <div className="space-y-3">
          {localSettings.steps.map((step, idx) => {
            const daysApprox = (step.delayHours / 24).toFixed(1).replace('.0', '');
            return (
              <div
                key={step.id}
                className={`p-4 rounded-xl border transition-all ${
                  step.active
                    ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722]'
                    : 'border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-[#0D131F]/50 opacity-70'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center font-mono">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      Toque #{idx + 1}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      ({step.delayHours} horas de inactividad · aprox. {daysApprox} día{daysApprox === '1' ? '' : 's'})
                    </span>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-slate-500">Demora:</span>
                      <select
                        value={step.delayHours}
                        onChange={(e) =>
                          handleUpdateStep(idx, { delayHours: Number(e.target.value) })
                        }
                        className="px-2 py-1 rounded-md text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161F30] text-slate-800 dark:text-slate-200 font-mono"
                      >
                        <option value={12}>12 horas</option>
                        <option value={24}>24 horas (1 día)</option>
                        <option value={48}>48 horas (2 días)</option>
                        <option value={72}>72 horas (3 días)</option>
                        <option value={120}>120 horas (5 días)</option>
                        <option value={168}>168 horas (7 días)</option>
                        <option value={336}>336 horas (14 días)</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={step.active}
                        onChange={(e) => handleUpdateStep(idx, { active: e.target.checked })}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Activo</span>
                    </label>

                    {localSettings.steps.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteStep(idx)}
                        className="p-1 rounded text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        title="Eliminar este toque"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Mensaje enviado al prospecto:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400">Insertar:</span>
                      <button
                        type="button"
                        onClick={() => handleInsertVariable(idx, '{primer_nombre}')}
                        className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-600/10 hover:text-blue-600 dark:hover:text-blue-400 text-slate-600 dark:text-slate-400 font-mono transition-colors cursor-pointer"
                      >
                        +{'{primer_nombre}'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInsertVariable(idx, '{nombre}')}
                        className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-600/10 hover:text-blue-600 dark:hover:text-blue-400 text-slate-600 dark:text-slate-400 font-mono transition-colors cursor-pointer"
                      >
                        +{'{nombre}'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInsertVariable(idx, '{empresa}')}
                        className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-600/10 hover:text-blue-600 dark:hover:text-blue-400 text-slate-600 dark:text-slate-400 font-mono transition-colors cursor-pointer"
                      >
                        +{'{empresa}'}
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={step.message}
                    onChange={(e) => handleUpdateStep(idx, { message: e.target.value })}
                    className="w-full p-2.5 rounded-lg border text-xs bg-slate-50/50 dark:bg-[#161F30]/60 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/50 resize-y"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Check Result Banner */}
      {checkResult && (
        <div className="p-3.5 rounded-xl border border-blue-500/25 bg-blue-500/10 text-xs text-blue-700 dark:text-blue-300 animate-fade-in flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500 shrink-0" />
            <span>{checkResult}</span>
          </div>
          <button
            type="button"
            onClick={() => setCheckResult(null)}
            className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Action Buttons Bar */}
      <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0D131F]/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isChecking}
            onClick={() => handleTriggerRun(false)}
            className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-xs"
          >
            <Zap className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : 'text-amber-400'}`} />
            <span>{isChecking ? 'Escaneando Leads...' : 'Ejecutar Chequeo de Inactividad'}</span>
          </button>

          <button
            type="button"
            disabled={isChecking}
            onClick={() => handleTriggerRun(true)}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Fuerza el disparo del siguiente toque a los prospectos elegibles sin esperar las 24 horas"
          >
            <RotateCcw className="w-3.5 h-3.5 text-blue-500" />
            <span>Simular Disparo Inmediato</span>
          </button>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={handleSave}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-xs ml-auto"
        >
          {saveSuccess ? (
            <>
              <Check className="w-4 h-4 text-emerald-300 stroke-[3]" />
              <span>¡Guardado con Éxito!</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Guardando...' : 'Guardar Secuencia Drip'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
