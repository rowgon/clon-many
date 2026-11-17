import React from 'react';
import {
  Lock,
  Sparkles,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Compass,
  Share2,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { TenantPlanId, PLAN_PRESETS } from '../../types/arm';
import { ArmNavTab } from './Navbar';

interface UpgradeRequiredViewProps {
  tab: ArmNavTab;
  currentPlan?: TenantPlanId;
  clientName: string;
  onGoToInbox: () => void;
  onRequestUpgrade?: (planName: string, moduleName: string) => void;
}

const MODULE_DETAILS: Record<
  ArmNavTab,
  {
    title: string;
    subtitle: string;
    requiredPlan: TenantPlanId;
    icon: React.FC<{ className?: string }>;
    benefits: string[];
  }
> = {
  inbox: {
    title: 'Bandeja Omnicanal (Live Inbox)',
    subtitle: 'Atención unificada de WhatsApp y Web con modo híbrido Asesor + IA',
    requiredPlan: 'starter',
    icon: MessageSquare,
    benefits: [
      'Conexión oficial WhatsApp Cloud API y Coexistencia',
      'Widget web personalizable para generación de prospectos',
      'Historial sincronizado y respuestas rápidas de 1-click',
      'Etiquetado en tiempo real y asignación de asesores'
    ]
  },
  pipeline: {
    title: 'Pipeline Comercial Kanban',
    subtitle: 'Gestión visual de prospectos, cotizaciones y etapas de cierre',
    requiredPlan: 'starter',
    icon: Layers,
    benefits: [
      'Tablero Kanban con etapas configurables (Nuevo, Cualificado, Cita, Ganado)',
      'Filtros por canal de procedencia y nivel de cualificación',
      'Sincronización bidireccional con webhook CRM',
      'Métricas en vivo de pipeline acumulado'
    ]
  },
  prospector: {
    title: 'Prospectador Web & Outbound Automático',
    subtitle: 'Reactivación de bases de datos, búsqueda B2B en Google Maps y guiones de venta',
    requiredPlan: 'pro',
    icon: Compass,
    benefits: [
      'Búsqueda en vivo de negocios B2B con Google Maps Places API',
      'Reactivador masivo de bases de datos pasadas (CSV, Excel o texto plano)',
      'Generador y biblioteca de guiones de ventas personalizados por nicho',
      'Envíos programados inteligentes con jitter anti-bloqueo (45s - 120s)',
      'Transferencia automática de prospectos interesados a tu Pipeline Inbound'
    ]
  },
  agent: {
    title: 'Estudio del Agente IA (Gemini 2.5 Flash)',
    subtitle: 'Entrenamiento profundo, reglas de negocio y calibración de respuestas',
    requiredPlan: 'pro',
    icon: Sparkles,
    benefits: [
      'Modelo Google Gemini 2.5 Flash con latencia ultra-baja',
      'Preguntas de cualificación autónoma (presupuesto, urgencia, perfil)',
      'Biblioteca de preguntas frecuentes (FAQs) con auto-aprendizaje',
      'Modo simulador en vivo para probar el agente antes de lanzarlo a clientes'
    ]
  },
  integrations: {
    title: 'Hub de Conexiones & Pauta Publicitaria',
    subtitle: 'Conexión con Meta Ads, Google Ads, TikTok Ads y Webhooks CRM',
    requiredPlan: 'enterprise',
    icon: Share2,
    benefits: [
      'Captura instantánea de leads desde formularios de Meta Ads (Facebook & Instagram)',
      'Recepción de conversiones de Google Ads y TikTok Lead Generation',
      'Sincronización nativa con CRM externo (Odoo, Perfex, Zoho o Webhook)',
      'Configuración de Google Maps API Key con saldo mensual gratuito de $200 USD'
    ]
  },
  tenants: {
    title: 'Gestión Multi-Tenant & Clientes',
    subtitle: 'Acceso reservado exclusivamente para Super Administradores',
    requiredPlan: 'enterprise',
    icon: ShieldCheck,
    benefits: [
      'Administración de bases de datos físicas independientes por cliente',
      'Asignación de planes comerciales y activación selectiva de módulos',
      'Marca blanca (White-Label) y personalización visual'
    ]
  }
};

export const UpgradeRequiredView: React.FC<UpgradeRequiredViewProps> = ({
  tab,
  currentPlan = 'starter',
  clientName,
  onGoToInbox,
  onRequestUpgrade
}) => {
  const mod = MODULE_DETAILS[tab] || MODULE_DETAILS.prospector;
  const targetPlanPreset = PLAN_PRESETS[mod.requiredPlan] || PLAN_PRESETS.pro;
  const currentPlanPreset = PLAN_PRESETS[currentPlan] || PLAN_PRESETS.starter;
  const ModIcon = mod.icon;

  const handleContact = () => {
    if (onRequestUpgrade) {
      onRequestUpgrade(targetPlanPreset.name, mod.title);
      return;
    }
    const message = encodeURIComponent(
      `Hola, soy de la empresa ${clientName}. Deseo activar el módulo "${mod.title}" actualizando al ${targetPlanPreset.name}. ¿Me pueden compartir los detalles?`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="p-6 sm:p-10 max-w-4xl mx-auto animate-fade-in">
      <div className="bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        {/* Glow background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative z-10">
          {/* Header Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 font-bold text-xs">
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              <span>Módulo no incluido en tu suscripción actual</span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Plan actual:</span>
              <span className="font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {currentPlanPreset.name}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                Requiere {targetPlanPreset.name}
              </span>
            </div>
          </div>

          {/* Module Presentation */}
          <div className="flex items-start gap-4 mb-8">
            <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 shrink-0">
              <ModIcon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {mod.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {mod.subtitle}
              </p>
            </div>
          </div>

          {/* What this unlocks */}
          <div className="bg-slate-50 dark:bg-[#0A0E17] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Capacidades que desbloqueas con este módulo:
            </h3>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {mod.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
            <button
              onClick={onGoToInbox}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors cursor-pointer"
            >
              Volver a la Bandeja Omnicanal
            </button>

            <button
              onClick={handleContact}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Solicitar Actualización a {targetPlanPreset.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
