import React, { useState } from 'react';
import {
  Sparkles,
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Bot,
  Compass,
  Send,
  Share2,
  Rocket,
  Sun
} from 'lucide-react';
import { ArmNavTab } from './Navbar';

interface OnboardingWizardModalProps {
  isOpen: boolean;
  onClose: (dontShowAgain: boolean) => void;
  onNavigate: (tab: ArmNavTab) => void;
  brandName?: string;
  userName?: string;
  companyName?: string;
}

export const OnboardingWizardModal: React.FC<OnboardingWizardModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  brandName = 'A4R ARM',
  userName = 'Bienvenido',
  companyName = 'tu empresa'
}) => {
  const [step, setStep] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(true);

  if (!isOpen) return null;

  const steps = [
    {
      badge: 'Paso 1 de 5 · Bienvenida',
      title: `¡Hola ${userName}! Configura ${brandName} en 4 minutos`,
      subtitle: `Prepara el espacio de trabajo de ${companyName} para captar, calificar y agendar clientes en piloto automático.`,
      icon: Sparkles,
      accent: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
      highlights: [
        'Todo funciona en un solo flujo: Prospección $0 ➔ Aprobación Outbox ➔ Chat IA ➔ Cita en Pipeline.',
        'Tus datos y conversaciones están 100% aislados en tu propia base de datos independiente.',
        'Puedes seguir esta guía paso a paso o saltar directamente a cualquier módulo.'
      ],
      actionLabel: 'Ir a entrenar mi Agente IA',
      actionTab: 'agent' as ArmNavTab
    },
    {
      badge: 'Paso 2 de 5 · Entrenamiento IA',
      title: 'Enséñale a tu Agente IA qué vendes y tus precios',
      subtitle: 'Antes de responder mensajes o redactar campañas, la IA necesita conocer tu negocio.',
      icon: Bot,
      accent: 'bg-purple-500/15 text-purple-500 border-purple-500/30',
      highlights: [
        'Abre "Estudio del Agente IA" en el menú lateral.',
        'Define el nombre de tu asistente (ej. Sofía), el giro de tu negocio, catálogo de servicios y reglas de calificación.',
        'Usa el simulador integrado para probar cómo responde antes de activarlo con clientes reales.'
      ],
      actionLabel: 'Abrir Estudio del Agente IA',
      actionTab: 'agent' as ArmNavTab
    },
    {
      badge: 'Paso 3 de 5 · Prospección $0',
      title: 'Busca empresas por Nicho y Código Postal (ZIP)',
      subtitle: 'Encuentra prospectos B2B en cualquier ciudad del mundo gratis con OpenStreetMap.',
      icon: Compass,
      accent: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
      highlights: [
        'Ve a "Prospectador Web" y escribe libremente el nicho (ej. Clínicas Dentales, Gimnasios, Inmobiliarias).',
        'Escribe cualquier dirección, ciudad, estado o ZIP (ej. 33139 Miami, Cancún, 28001 Madrid) y elige de la lista.',
        'Ejecuta el Escáner de Señales Web ($0 tokens) para detectar si les falta WhatsApp o agenda online y envíalos al Outbox.'
      ],
      actionLabel: 'Probar Prospectador Web $0',
      actionTab: 'prospector' as ArmNavTab
    },
    {
      badge: 'Paso 4 de 5 · Control y Decisión',
      title: 'Revisa y aprueba mensajes en "Hoy" y "Outbox"',
      subtitle: 'Ningún mensaje frío se envía a ciegas: tú tienes la última palabra en 1 clic.',
      icon: Send,
      accent: 'bg-blue-500/15 text-blue-500 border-blue-500/30',
      highlights: [
        'En "Outbox" verás los borradores redactados por la IA con las señales encontradas en la web del prospecto.',
        'Puedes [Aprobar y Enviar], [Editar] el texto o [Descartar] al instante.',
        'Tu vista inicial "Hoy" te muestra cada mañana los KPIs clave, aprobaciones pendientes y chats que piden asesor.'
      ],
      actionLabel: 'Ver Bandeja Outbox',
      actionTab: 'outbox' as ArmNavTab
    },
    {
      badge: 'Paso 5 de 5 · Canales y Lanzamiento',
      title: 'Conecta WhatsApp, Ads, Calendario y CRM',
      subtitle: 'Activa la recepción automática de leads desde tus campañas y agenda citas reales.',
      icon: Share2,
      accent: 'bg-cyan-500/15 text-cyan-500 border-cyan-500/30',
      highlights: [
        'En "Hub de Conexiones" configura WhatsApp Cloud API (con Modo Coexistencia para seguir usando tu celular).',
        'Conecta Meta Ads, Google Ads, TikTok Ads, Google Calendar, Odoo/Perfex y opcionalmente tu API Key de Google Maps.',
        '¡Listo! Ya puedes recibir prospectos en "Chats en Vivo" y mover oportunidades en el "Pipeline Kanban".'
      ],
      actionLabel: 'Ir a Hub de Conexiones',
      actionTab: 'integrations' as ArmNavTab
    }
  ];

  const current = steps[step];
  const Icon = current.icon;
  const isLast = step === steps.length - 1;

  const handleGoToModule = () => {
    onNavigate(current.actionTab);
    onClose(dontShowAgain);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-wizard-title"
    >
      <div className="bg-white dark:bg-[#0D121C] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col">
        {/* Top Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-blue-600 transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`p-2.5 rounded-xl border shrink-0 ${current.accent}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Sun className="w-3 h-3" />
                <span>{current.badge}</span>
              </span>
              <h3
                id="onboarding-wizard-title"
                className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 leading-snug"
              >
                {current.title}
              </h3>
            </div>
          </div>

          <button
            onClick={() => onClose(dontShowAgain)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Cerrar guía"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {current.subtitle}
          </p>

          <div className="space-y-2.5 bg-slate-50 dark:bg-[#131B2A] border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-4">
            {current.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          {/* Direct Action Shortcut */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleGoToModule}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>{current.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStep(idx)}
                  aria-label={`Ir al paso ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === step
                      ? 'w-5 bg-amber-500'
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-[#0A0E17] border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500"
            />
            <span>No volver a mostrar automáticamente</span>
          </label>

          <div className="flex items-center justify-end gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </button>
            )}

            {!isLast ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onClose(dontShowAgain)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Comenzar a Trabajar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
