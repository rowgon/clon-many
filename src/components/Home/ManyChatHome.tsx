import React, { useState } from 'react';
import {
  Instagram,
  Phone,
  MessageSquare,
  Users,
  GitBranch,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Rocket,
  Megaphone,
  TrendingUp,
  Calendar,
  Zap,
  Play,
  Mail,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import { ManyChatTab, SettingsSubTab } from '../ManyChatSidebar';
import { PRESET_TEMPLATES } from '../../data/defaultFlow';

interface ManyChatHomeProps {
  activeTenantId: string;
  activeTenantName?: string;
  nodesCount: number;
  edgesCount: number;
  onNavigateTab: (tab: ManyChatTab) => void;
  onNavigateSettings: (sub: SettingsSubTab) => void;
  onSelectTemplateAndOpenBuilder: (templateId: string) => void;
}

const MANYCHAT_QUICK_AUTOMATIONS = [
  {
    id: 'say-hi-followers',
    title: 'Say hi to new followers (Follow to DM)',
    description:
      'Automatically DM new followers — say hi, share a freebie, or make an offer. Turn followers into fans, and fans into customers.',
    useCaseTag: 'Follow to DM',
    channel: 'Instagram & TikTok',
    sampleUserMsg: '👋 Started following @mktn.official',
    sampleBotReply:
      '¡Hola! Gracias por seguirnos 🙌 Aquí tienes un 15% OFF o acceso directo a nuestra guía gratuita. ¿Dónde te la enviamos?',
    ctaButtons: ['🎁 Descargar Guía Gratis', '📅 Agendar Demo VIP'],
    targetTemplateId: 'manychat-ig-comment-funnel',
  },
  {
    id: 'welcome-messages',
    title: 'Send welcome messages',
    description:
      'Greet every inbound DM across Instagram, WhatsApp, TikTok, and Messenger in seconds with interactive buttons.',
    useCaseTag: 'Welcome Flow',
    channel: 'Omnichannel',
    sampleUserMsg: 'Hola, quiero información sobre sus servicios',
    sampleBotReply:
      '¡Bienvenido! 🤖 Soy el asistente IA de A4R. Selecciona qué te gustaría resolver hoy en menos de 1 minuto:',
    ctaButtons: ['💬 Ver Planes y Precios', '📞 Hablar con un Asesor'],
    targetTemplateId: 'manychat-ig-comment-funnel',
  },
  {
    id: 'automate-faqs',
    title: 'Automate FAQs with Gemini AI',
    description:
      'Smart replies handle FAQs instantly 24/7/365 ("How much is this?" or "Do you have availability?") without sounding like a robot.',
    useCaseTag: 'Gemini AI',
    channel: 'Instagram, WhatsApp & Messenger',
    sampleUserMsg: '¿Cuánto cuesta el servicio y tienen horarios mañana?',
    sampleBotReply:
      '¡Claro! Nuestros planes inician desde $49 USD/mes y mañana tenemos cupos disponibles a las 10:00 AM y 4:00 PM. ¿Te agendo?',
    ctaButtons: ['✅ Confirmar 10:00 AM', '✅ Confirmar 4:00 PM'],
    targetTemplateId: 'whatsapp-35d-journey',
  },
  {
    id: 'comment-to-dm-capture',
    title: 'Auto-DM people from comments & capture email or phone',
    description:
      'Turn comments into conversations that sell. Reply publicly, slide into DMs, and capture verified emails & phone numbers into CRM.',
    useCaseTag: 'Respond to Comments + Collect Emails',
    channel: 'Instagram Reels & Posts',
    sampleUserMsg: 'Comentó "INFO" en tu Reel',
    sampleBotReply:
      '¡Te acabo de enviar la información por DM! 📩 Déjanos tu correo o WhatsApp aquí abajo para desbloquear el regalo exclusivo:',
    ctaButtons: ['📧 Enviar mi Email', '📲 Continuar en WhatsApp'],
    targetTemplateId: 'manychat-ig-comment-funnel',
  },
  {
    id: 'run-giveaways',
    title: 'Run giveaways & Request to Follow',
    description:
      'Verify if a user follows your account before unlocking the giveaway link or lead magnet ("Request to Follow").',
    useCaseTag: 'Request to Follow',
    channel: 'Instagram & TikTok',
    sampleUserMsg: 'Quiero participar en el sorteo "PROMO"',
    sampleBotReply:
      '¡Genial! 🎉 Antes de enviarte tu boleto, asegúrate de seguir nuestra cuenta y presiona el botón de abajo para verificarlo:',
    ctaButtons: ['✅ ¡Ya te sigo! Verificar', '🔗 Ver Perfil'],
    targetTemplateId: 'a4r-mexico-blueprint',
  },
];

export const ManyChatHome: React.FC<ManyChatHomeProps> = ({
  activeTenantId,
  activeTenantName,
  nodesCount,
  edgesCount,
  onNavigateTab,
  onNavigateSettings,
  onSelectTemplateAndOpenBuilder,
}) => {
  const [selectedQuickAutoId, setSelectedQuickAutoId] = useState<string>(
    MANYCHAT_QUICK_AUTOMATIONS[0].id
  );

  const activeQuickAuto =
    MANYCHAT_QUICK_AUTOMATIONS.find((q) => q.id === selectedQuickAutoId) ||
    MANYCHAT_QUICK_AUTOMATIONS[0];

  const tenantName =
    activeTenantName ||
    (activeTenantId === 'a4r-mexico'
      ? 'A4R · Agency for Real Estate México'
      : activeTenantId === 'agency-mktn'
      ? 'MKTN Digital Agency'
      : 'Inmobiliaria Prime Homes');

  return (
    <div className="h-full overflow-y-auto bg-[#202123] p-6 lg:p-8 space-y-8">
      {/* Top Welcome Hero Banner (Agency for Real Estate - A4R Brand Identity) */}
      <div className="relative overflow-hidden rounded-3xl bg-[#303133] border border-[#DEDEDE]/15 p-6 lg:p-8 shadow-2xl">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#FCDD27]/10 blur-3xl pointer-events-none" />
        <div className="absolute right-32 -bottom-20 w-72 h-72 rounded-full bg-[#B8CDDE]/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCDD27] text-[#202123] text-[11px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                SOMOS A4R · Construyendo juntos
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#202123] border border-[#DEDEDE]/20 text-[#ECFBFE] text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FCDD27]" />
                Cliente Activo: {tenantName}
              </span>
            </div>

            <h1 className="text-2xl lg:text-4xl font-black text-white tracking-tight leading-tight">
              Muchos canales.{' '}
              <span className="text-[#FCDD27]">
                Una sola operación comercial.
              </span>
            </h1>

            <p className="text-sm text-[#F0F0F0] leading-relaxed">
              Los <strong className="text-white">6 canales de captación</strong> entran a un solo flujo automatizado de <strong className="text-[#FCDD27]">35 días</strong> (Llamadas de Voz IA, WhatsApp con Gemini y Correo) que agenda citas en Google Calendar y <strong className="text-[#B8CDDE]">le avisa en tiempo real a tu CRM</strong> qué está pasando con cada comprador.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('automation')}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black uppercase tracking-wider shadow-lg shadow-[#FCDD27]/20 transition-all cursor-pointer"
            >
              <GitBranch className="w-4 h-4 stroke-[2.5]" />
              <span>Personalizar Flujo ({nodesCount} Pasos)</span>
            </button>
            <button
              onClick={() => onNavigateTab('contacts')}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#202123] hover:bg-black text-white border border-[#DEDEDE]/25 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#FCDD27]" />
              <span>Ver Envíos al CRM</span>
            </button>
          </div>
        </div>
      </div>

      {/* Super-Easy 4-Step Client Configuration Cards */}
      <section aria-labelledby="client-steps-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="client-steps-heading" className="text-sm font-extrabold uppercase tracking-wider text-[#FCDD27]">
              Configuración Rápida para el Cliente en 4 Pasos
            </h2>
            <p className="text-xs text-[#B8CDDE]">
              Diseñado para que cualquier cliente configure y modifique su operación sin conocimientos técnicos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigateSettings('channels')}
            className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 hover:border-[#FCDD27] text-left transition-all cursor-pointer flex flex-col justify-between gap-3 group shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-[#202123] text-[#FCDD27] font-extrabold text-xs">
                Paso 1
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white group-hover:text-[#FCDD27] transition-colors">
                Conectar los 6 Canales
              </h3>
              <p className="text-xs text-[#B8CDDE] mt-1">
                Vincula Meta/Google Ads, Sitio SEO/AEO, Portales, Redes, WhatsApp y Llamadas.
              </p>
            </div>
            <span className="text-[11px] font-bold text-[#FCDD27] flex items-center gap-1">
              Abrir Canales <ArrowRight className="w-3 h-3" />
            </span>
          </button>

          <button
            onClick={() => onNavigateTab('automation')}
            className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 hover:border-[#FCDD27] text-left transition-all cursor-pointer flex flex-col justify-between gap-3 group shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-[#FCDD27] text-[#202123] font-extrabold text-xs">
                Paso 2
              </span>
              <GitBranch className="w-4 h-4 text-[#FCDD27]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white group-hover:text-[#FCDD27] transition-colors">
                Adaptar Flujo de 35 Días
              </h3>
              <p className="text-xs text-[#B8CDDE] mt-1">
                Activa o apaga Llamadas IA, WhatsApp o Correo con 1 clic y elige cada cuántos días insistir.
              </p>
            </div>
            <span className="text-[11px] font-bold text-[#FCDD27] flex items-center gap-1">
              Modificar Flujo <ArrowRight className="w-3 h-3" />
            </span>
          </button>

          <button
            onClick={() => onNavigateSettings('training')}
            className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 hover:border-[#FCDD27] text-left transition-all cursor-pointer flex flex-col justify-between gap-3 group shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-[#202123] text-[#FCDD27] font-extrabold text-xs">
                Paso 3
              </span>
              <Sparkles className="w-4 h-4 text-[#B8CDDE]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white group-hover:text-[#FCDD27] transition-colors">
                Entrenar tu Agente IA
              </h3>
              <p className="text-xs text-[#B8CDDE] mt-1">
                Escribe los precios de tus desarrollos, preguntas frecuentes y horarios de Google Calendar.
              </p>
            </div>
            <span className="text-[11px] font-bold text-[#FCDD27] flex items-center gap-1">
              Entrenar IA <ArrowRight className="w-3 h-3" />
            </span>
          </button>

          <button
            onClick={() => onNavigateTab('contacts')}
            className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 hover:border-[#FCDD27] text-left transition-all cursor-pointer flex flex-col justify-between gap-3 group shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-[#202123] text-[#B8CDDE] font-extrabold text-xs">
                Paso 4
              </span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white group-hover:text-[#FCDD27] transition-colors">
                Conectar con tu CRM
              </h3>
              <p className="text-xs text-[#B8CDDE] mt-1">
                Revisa los eventos que esta app envía a tu CRM (Etapa, Origen, Cita, Resumen IA y Motivo de Baja).
              </p>
            </div>
            <span className="text-[11px] font-bold text-[#FCDD27] flex items-center gap-1">
              Ver Webhook CRM <ArrowRight className="w-3 h-3" />
            </span>
          </button>
        </div>
      </section>

      {/* Interactive "Muchos canales. Una sola operación." Convergent Architecture Diagram */}
      <section
        aria-labelledby="una-sola-operacion-heading"
        className="rounded-3xl bg-[#161719] border border-[#DEDEDE]/15 p-6 lg:p-10 shadow-2xl space-y-8"
      >
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2
            id="una-sola-operacion-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
          >
            Muchos canales. Una sola operación.
          </h2>
          <p className="text-xs sm:text-sm text-[#B8CDDE] leading-relaxed">
            Ads, WhatsApp, CRM, portales, llamadas y dashboards alimentan una sola operación. Cada comprador conserva su origen y su historia hasta la firma, enviando cada evento a tu CRM automáticamente.
          </p>
        </div>

        {/* Desktop & Responsive Convergent Diagram (6 Left Channels -> A4R Yellow Hub -> Citas/Visitas/Apartados/Firmas) */}
        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
            {/* Left Column: 6 Acquisition Channels */}
            <div className="lg:col-span-3 flex flex-col gap-3 z-10">
              {[
                'Meta / Google Ads',
                'Sitio + SEO / AEO',
                'Portales inmobiliarios',
                'Redes sociales',
                'WhatsApp',
                'Llamadas',
              ].map((channelName) => (
                <button
                  key={channelName}
                  onClick={() => onNavigateTab('automation')}
                  className="w-full py-3 px-4 rounded-xl bg-[#303133] hover:bg-[#3a3b3e] border border-[#DEDEDE]/20 hover:border-[#FCDD27] text-center text-xs sm:text-sm font-bold text-white shadow-md transition-all cursor-pointer flex items-center justify-between group"
                  title={`Ver ${channelName} en el Flujo A4R`}
                >
                  <span className="mx-auto group-hover:text-[#FCDD27] transition-colors">
                    {channelName}
                  </span>
                </button>
              ))}
            </div>

            {/* Left-to-Center Converging SVG Curves with A4R Yellow Dots */}
            <div className="hidden lg:block lg:col-span-2 h-[340px] relative pointer-events-none">
              <svg
                viewBox="0 0 180 340"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                {[
                  { y1: 24, dotX: 86, dotY: 95 },
                  { y1: 82, dotX: 88, dotY: 125 },
                  { y1: 140, dotX: 90, dotY: 155 },
                  { y1: 200, dotX: 90, dotY: 185 },
                  { y1: 258, dotX: 88, dotY: 215 },
                  { y1: 316, dotX: 86, dotY: 245 },
                ].map((curve, idx) => {
                  const pathD = `M 0 ${curve.y1} C 85 ${curve.y1}, 95 170, 180 170`;
                  return (
                    <g key={idx}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#525357"
                        strokeWidth="1.75"
                      />
                      <circle cx={curve.dotX} cy={curve.dotY} r="3.5" fill="#FCDD27" />
                      <circle r="3" fill="#ECFBFE">
                        <animateMotion
                          path={pathD}
                          dur={`${2.2 + idx * 0.2}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Center A4R Yellow Hub: Sistema comercial impulsado por IA */}
            <div className="lg:col-span-3 z-10">
              <div
                onClick={() => onNavigateTab('automation')}
                className="rounded-2xl bg-[#FCDD27] border border-[#fff085] p-6 text-center shadow-2xl shadow-[#FCDD27]/20 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <h3 className="text-base sm:text-lg font-black text-[#202123] leading-snug">
                  Sistema comercial
                  <br />
                  impulsado por IA
                </h3>
                <p className="text-xs font-bold text-[#303133] mt-2">
                  CRM · agentes de IA · dashboard
                </p>
              </div>
            </div>

            {/* Center-to-Right SVG Line with A4R Yellow Dot */}
            <div className="hidden lg:block lg:col-span-1 h-[80px] relative pointer-events-none">
              <svg
                viewBox="0 0 90 80"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <path
                  d="M 0 40 L 90 40"
                  fill="none"
                  stroke="#FCDD27"
                  strokeWidth="2"
                />
                <circle cx="45" cy="40" r="4" fill="#FCDD27" />
                <circle r="3.5" fill="#ECFBFE">
                  <animateMotion
                    path="M 0 40 L 90 40"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            {/* Right Output Box: Citas -> Visitas / Apartados -> Firmas (Sent to CRM) */}
            <div className="lg:col-span-3 z-10">
              <div
                onClick={() => onNavigateTab('contacts')}
                className="rounded-2xl bg-[#303133] border border-[#FCDD27]/70 hover:border-[#FCDD27] p-6 text-center shadow-xl cursor-pointer transition-all group"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FCDD27] mb-1">
                  Enviado a tu CRM en Vivo
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white tracking-tight group-hover:text-[#FCDD27] transition-colors">
                  Citas → Visitas
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white tracking-tight mt-1 group-hover:text-[#FCDD27] transition-colors">
                  Apartados → Firmas
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#DEDEDE]/15 flex items-center justify-center gap-3 text-[11px] font-mono text-[#B8CDDE]">
                  <span>642 Citas</span>
                  <span>·</span>
                  <span>318 Visitas</span>
                  <span>·</span>
                  <span className="text-[#FCDD27] font-bold">48 Firmas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
