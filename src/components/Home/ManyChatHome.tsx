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
      '¡Bienvenido! 🤖 Soy el asistente IA de Manychat. Selecciona qué te gustaría resolver hoy en menos de 1 minuto:',
    ctaButtons: ['💬 Ver Planes y Precios', '📞 Hablar con un Asesor'],
    targetTemplateId: 'manychat-ig-comment-funnel',
  },
  {
    id: 'automate-faqs',
    title: 'Automate FAQs with Manychat AI',
    description:
      'Smart replies handle FAQs instantly 24/7/365 ("How much is this?" or "Do you ship to Mars?") without sounding like a robot.',
    useCaseTag: 'Manychat AI',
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
    activeTenantId === 'tenant-a'
      ? 'MKTN Digital Agency'
      : activeTenantId === 'tenant-b'
      ? 'Clínica Dental Sonrisas'
      : 'Inmobiliaria Prime Homes';

  return (
    <div className="h-full overflow-y-auto bg-slate-950 p-6 lg:p-8 space-y-8">
      {/* Top Welcome Hero Banner (Manychat 2026 Redesign Identity) */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0f0f0f] border border-slate-800 p-6 lg:p-8 shadow-2xl">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#fff100]/10 blur-3xl pointer-events-none" />
        <div className="absolute right-32 -bottom-20 w-72 h-72 rounded-full bg-[#ff007a]/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff100] text-[#0f0f0f] text-[11px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Chat Marketing Made Easy
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-200 text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0084FF]" />
                Official Meta Business Partner
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-cyan-300 text-[11px] font-semibold">
                TikTok Marketing Partner
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-amber-300 text-[11px] font-semibold">
                ❤️’d by 1M+ Creators &amp; Brands · {tenantName}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
              Social smarter,{' '}
              <span className="text-[#fff100] underline decoration-[#ff007a] decoration-4 underline-offset-4">
                not harder.
              </span>
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              Sell more, engage better, and grow your audience with powerful automations for{' '}
              <strong className="text-white">
                Instagram, WhatsApp, TikTok, Messenger, SMS, and Email
              </strong>{' '}
              — impulsado por <strong className="text-[#38BDF8]">Manychat AI (Gemini 3.8 Flash)</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onSelectTemplateAndOpenBuilder('una-sola-operacion-ia')}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#d8b153] to-[#c49735] hover:from-[#e4be62] hover:to-[#d1a33e] text-[#111111] text-xs font-black uppercase tracking-wider shadow-lg shadow-[#cba246]/30 transition-all cursor-pointer"
            >
              <GitBranch className="w-4 h-4" />
              <span>Abrir "Una Sola Operación" ({nodesCount})</span>
            </button>
            <button
              onClick={() => onNavigateTab('live_chat')}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#fff100] hover:bg-yellow-300 text-[#0f0f0f] text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Live Chat Omnicanal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive "Muchos canales. Una sola operación." Convergent Architecture Diagram */}
      <section
        aria-labelledby="una-sola-operacion-heading"
        className="rounded-3xl bg-[#0e0f13] border border-slate-800/90 p-6 lg:p-10 shadow-2xl space-y-8"
      >
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2
            id="una-sola-operacion-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#f5f2eb] tracking-tight"
          >
            Muchos canales. Una sola operación.
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Ads, WhatsApp, CRM, portales, llamadas y dashboards alimentan una sola operación. Cada comprador conserva su origen y su historia hasta la firma, para que marketing y ventas puedan decidir sobre el mismo dato.
          </p>
        </div>

        {/* Desktop & Responsive Convergent Diagram (6 Left Channels -> Gold AI Hub -> Citas/Visitas/Apartados/Firmas) */}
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
                  onClick={() => onSelectTemplateAndOpenBuilder('una-sola-operacion-ia')}
                  className="w-full py-3 px-4 rounded-xl bg-[#15161c] hover:bg-[#1c1e26] border border-slate-800 hover:border-[#cba246]/60 text-center text-xs sm:text-sm font-bold text-slate-100 shadow-md transition-all cursor-pointer flex items-center justify-between group"
                  title={`Ver ${channelName} en el Flow Builder`}
                >
                  <span className="mx-auto group-hover:text-[#f3d47c] transition-colors">
                    {channelName}
                  </span>
                </button>
              ))}
            </div>

            {/* Left-to-Center Converging SVG Curves with Golden Dots */}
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
                        stroke="#4b4332"
                        strokeWidth="1.75"
                      />
                      <circle cx={curve.dotX} cy={curve.dotY} r="3.5" fill="#d4a843" />
                      <circle r="3" fill="#f3d47c">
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

            {/* Center Gold Hub: Sistema comercial impulsado por IA */}
            <div className="lg:col-span-3 z-10">
              <div
                onClick={() => onSelectTemplateAndOpenBuilder('una-sola-operacion-ia')}
                className="rounded-2xl bg-gradient-to-br from-[#d5ae52] to-[#be9230] border border-[#f0d27a] p-6 text-center shadow-2xl shadow-[#cba246]/25 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <h3 className="text-base sm:text-lg font-extrabold text-[#111111] leading-snug">
                  Sistema comercial
                  <br />
                  impulsado por IA
                </h3>
                <p className="text-xs font-semibold text-[#231c0b] mt-2">
                  CRM · agentes de IA · dashboard
                </p>
              </div>
            </div>

            {/* Center-to-Right SVG Line with Golden Dot */}
            <div className="hidden lg:block lg:col-span-1 h-[80px] relative pointer-events-none">
              <svg
                viewBox="0 0 90 80"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <path
                  d="M 0 40 L 90 40"
                  fill="none"
                  stroke="#cba246"
                  strokeWidth="2"
                />
                <circle cx="45" cy="40" r="4" fill="#d4a843" />
                <circle r="3.5" fill="#fff1a8">
                  <animateMotion
                    path="M 0 40 L 90 40"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            {/* Right Output Box: Citas -> Visitas / Apartados -> Firmas */}
            <div className="lg:col-span-3 z-10">
              <div
                onClick={() => onNavigateTab('contacts')}
                className="rounded-2xl bg-[#15161c] border border-[#cba246]/70 hover:border-[#f0d27a] p-6 text-center shadow-xl shadow-[#cba246]/10 cursor-pointer transition-all group"
              >
                <div className="text-sm sm:text-base font-extrabold text-white tracking-tight group-hover:text-[#f3d47c] transition-colors">
                  Citas → Visitas
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white tracking-tight mt-1 group-hover:text-[#f3d47c] transition-colors">
                  Apartados → Firmas
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-center gap-3 text-[11px] font-mono text-[#e5b84b]">
                  <span>642 Citas</span>
                  <span>·</span>
                  <span>318 Visitas</span>
                  <span>·</span>
                  <span className="text-emerald-400 font-bold">48 Firmas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar under the diagram */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4a843]" />
              <span>
                <strong>Trazabilidad Total:</strong> Cada prospecto conserva su canal de origen y bitácora completa desde el primer anuncio o mensaje hasta la firma.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectTemplateAndOpenBuilder('una-sola-operacion-ia')}
                className="px-4 py-2 rounded-xl bg-[#cba246] hover:bg-[#d8b153] text-[#111111] font-extrabold cursor-pointer transition-colors"
              >
                Editar Flujo en Flow Builder →
              </button>
              <button
                onClick={() => onNavigateTab('contacts')}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold cursor-pointer transition-colors"
              >
                Ver Compradores y Firmas en CRM →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* "Everywhere your audience is" — All 6 Official Manychat Channels */}
      <section aria-labelledby="channels-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="channels-heading" className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fff100]" />
              Everywhere your audience is · 6 Canales Oficiales Manychat
            </h2>
            <p className="text-xs text-slate-400">
              Conecta y automatiza conversaciones bidireccionales en todas las plataformas donde interactúan tus clientes.
            </p>
          </div>
          <button
            onClick={() => onNavigateSettings('channels')}
            className="text-xs font-semibold text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Configurar Webhooks y Credenciales</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. Instagram */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-pink-500/50 transition-all flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-md shrink-0">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">Instagram</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                    Conectado
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  Effortlessly automate DMs &amp; comment replies
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab('growth_tools')}
              className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-pink-300 cursor-pointer"
            >
              Comment-to-DM
            </button>
          </div>

          {/* 2. TikTok */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-slate-950 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-md shrink-0 font-black text-sm">
                TT
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">TikTok</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">
                    Partner Oficial
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  Turn viral moments into meaningful conversations
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab('growth_tools')}
              className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-cyan-300 cursor-pointer"
            >
              Automate
            </button>
          </div>

          {/* 3. WhatsApp */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 transition-all flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">WhatsApp</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                    24h Guard ON
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  Transform leads into loyal customers 1:1
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateSettings('hsm')}
              className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-emerald-300 cursor-pointer"
            >
              Plantillas HSM
            </button>
          </div>

          {/* 4. Messenger */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 transition-all flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#0084FF] flex items-center justify-center text-white shadow-md shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">Messenger</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                    Conectado
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  Auto-respond to inbound messages so you never lose a sale
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab('broadcasts')}
              className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-sky-300 cursor-pointer"
            >
              Broadcast
            </button>
          </div>

          {/* 5. SMS Marketing */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 transition-all flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-md shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">SMS Marketing</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">
                    Omnichannel
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  Send a follow-up text without lifting a finger
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab('broadcasts')}
              className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-amber-300 cursor-pointer"
            >
              Campaña SMS
            </button>
          </div>

          {/* 6. Email */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 transition-all flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">Email</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">
                    Google Workspace
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  Continue the convo without worrying about the algo
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateSettings('integrations')}
              className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-indigo-300 cursor-pointer"
            >
              Configurar
            </button>
          </div>
        </div>
      </section>

      {/* "See it in action…" Interactive Quick Automations Showcase (Recovered from manychat.com #3b42c4 section) */}
      <section aria-labelledby="see-it-in-action-heading" className="space-y-3">
        <div className="rounded-3xl bg-[#3b42c4] p-6 lg:p-8 text-white shadow-xl border border-indigo-400/30">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#fff100] text-[#0f0f0f] text-[10px] font-black uppercase tracking-wider mb-2">
                Quick Automations + Custom Flows
              </span>
              <h2 id="see-it-in-action-heading" className="text-xl lg:text-2xl font-black tracking-tight">
                From simple welcome messages to optimized sales &amp; marketing funnels
              </h2>
              <p className="text-xs text-indigo-100 mt-1">
                See it in action… Selecciona uno de los 5 disparadores oficiales de Manychat para previsualizar el flujo y abrirlo en el constructor.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Selector Column (White Card like manychat.com) */}
            <div className="lg:col-span-5 rounded-2xl bg-white text-[#0f0f0f] p-4 flex flex-col justify-between space-y-2 shadow-lg">
              <div className="space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-2 pb-1">
                  See it in action…
                </div>
                {MANYCHAT_QUICK_AUTOMATIONS.map((item) => {
                  const active = item.id === activeQuickAuto.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedQuickAutoId(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#0f0f0f] text-white font-bold shadow'
                          : 'hover:bg-slate-100 text-slate-800 font-semibold'
                      }`}
                    >
                      <span className="text-xs leading-snug">{item.title}</span>
                      <span
                        className={`text-[10px] uppercase tracking-wider shrink-0 ${
                          active ? 'text-[#fff100]' : 'text-slate-400'
                        }`}
                      >
                        Check it out →
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => onSelectTemplateAndOpenBuilder(activeQuickAuto.targetTemplateId)}
                className="w-full mt-3 py-3 px-4 rounded-full bg-[#0f0f0f] hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider text-center transition-all cursor-pointer"
              >
                Get Started · Abrir en Flow Builder
              </button>
            </div>

            {/* Right Interactive Preview Column */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-950/85 border border-white/15 p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#ff007a]/20 text-[#ff4da6] border border-[#ff007a]/40 text-[11px] font-bold">
                    {activeQuickAuto.useCaseTag}
                  </span>
                  <span className="text-xs text-slate-300 font-semibold">
                    Canal: {activeQuickAuto.channel}
                  </span>
                </div>
                <span className="text-[11px] text-emerald-400 font-mono">
                  ⚡ Respuesta Instantánea 24/7
                </span>
              </div>

              {/* Simulated Mobile Conversation */}
              <div className="space-y-3 my-auto">
                <div className="flex justify-end">
                  <div className="max-w-md rounded-2xl rounded-tr-sm bg-indigo-600 text-white px-4 py-2.5 text-xs shadow">
                    <div className="text-[10px] text-indigo-200 font-bold mb-0.5">
                      Disparador del Usuario:
                    </div>
                    {activeQuickAuto.sampleUserMsg}
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-md rounded-2xl rounded-tl-sm bg-slate-900 border border-slate-700 text-slate-100 p-4 space-y-2.5 shadow-lg">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#fff100]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Manychat Automation Bot</span>
                    </div>
                    <p className="text-xs leading-relaxed">{activeQuickAuto.sampleBotReply}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeQuickAuto.ctaButtons.map((btn, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-lg bg-[#0084FF]/20 border border-[#0084FF]/50 text-[#38BDF8] text-[11px] font-bold"
                        >
                          {btn}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-l-2 border-[#fff100] pl-3 text-xs text-indigo-100">
                {activeQuickAuto.description}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Your inbox: a before & after" (Recovered from manychat.com WithWithoutSectionV1 #007257) */}
      <section aria-labelledby="before-after-heading" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Before Manychat:
            </span>
            <h3 id="before-after-heading" className="text-xl font-black text-white mt-1">
              All work and no play
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
            <li className="flex items-center justify-between py-1.5 border-b border-slate-800">
              <span>Copy-pasting the same reply 417 times.</span>
              <span className="text-rose-400 font-bold">✕</span>
            </li>
            <li className="flex items-center justify-between py-1.5 border-b border-slate-800">
              <span>Losing hot leads in endless DMs.</span>
              <span className="text-rose-400 font-bold">✕</span>
            </li>
            <li className="flex items-center justify-between py-1.5 border-b border-slate-800">
              <span>Missed sales while you sleep.</span>
              <span className="text-rose-400 font-bold">✕</span>
            </li>
            <li className="flex items-center justify-between py-1.5">
              <span>Every comment, follow, DM, buries you deeper.</span>
              <span className="text-rose-400 font-bold">✕</span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-[#007257] text-white p-6 flex flex-col justify-between space-y-4 shadow-lg">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#fff100]">
              After Manychat:
            </span>
            <h3 className="text-xl font-black text-white mt-1">
              Less grind and more pay
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-emerald-50 font-semibold">
            <li className="flex items-center justify-between py-1.5 border-b border-white/15">
              <span>Smart replies handle FAQs instantly.</span>
              <span className="text-[#fff100] font-black">✓</span>
            </li>
            <li className="flex items-center justify-between py-1.5 border-b border-white/15">
              <span>Organized, tagged leads in Contacts CRM.</span>
              <span className="text-[#fff100] font-black">✓</span>
            </li>
            <li className="flex items-center justify-between py-1.5 border-b border-white/15">
              <span>Sales &amp; Google Calendar bookings going off 24/7.</span>
              <span className="text-[#fff100] font-black">✓</span>
            </li>
            <li className="flex items-center justify-between py-1.5">
              <span>Every interaction is a chance to convert.</span>
              <span className="text-[#fff100] font-black">✓</span>
            </li>
          </ul>
        </div>
      </section>

      {/* ManyChat Insights & Performance KPIs */}
      <section aria-labelledby="kpis-heading" className="space-y-3">
        <h2 id="kpis-heading" className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Métricas del Embudo Conversacional (Últimos 30 Días)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="mc-pane p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Contactos Suscritos</span>
              <Users className="w-4 h-4 text-[#38BDF8]" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">3,842</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> +28.4%
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              64% vía Instagram Comment-to-DM · 36% vía WhatsApp
            </p>
          </div>

          <div className="mc-pane p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Mensajes Automatizados</span>
              <Zap className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">18,920</span>
              <span className="text-xs font-bold text-emerald-400">99.4% Entregados</span>
            </div>
            <p className="text-[11px] text-slate-500">
              {nodesCount} bloques activos y {edgesCount} conexiones en Flow Builder
            </p>
          </div>

          <div className="mc-pane p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Tasa de Clics (CTR Botones)</span>
              <Rocket className="w-4 h-4 text-pink-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">74.2%</span>
              <span className="text-xs font-bold text-pink-400">Split Test A/B</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Botón más clicado: "📅 Agendar Cita VIP"
            </p>
          </div>

          <div className="mc-pane p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Citas Agendadas por IA</span>
              <Calendar className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">148</span>
              <span className="text-xs font-bold text-emerald-400">Google Calendar</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Sincronizadas con Cloud SQL CRM y Synthflow Voice
            </p>
          </div>
        </div>
      </section>

      {/* ManyChat Automation Templates Gallery */}
      <section aria-labelledby="templates-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="templates-heading" className="text-sm font-bold text-white flex items-center gap-2">
              <span>Plantillas Destacadas de Automatización (ManyChat + Google Cloud)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Carga cualquiera de estas arquitecturas listas para producción en el constructor visual con un clic.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {PRESET_TEMPLATES.map((tmpl) => {
            const isIg = tmpl.id === 'manychat-ig-comment-funnel';
            const isA4R = tmpl.id === 'a4r-mexico-blueprint';
            return (
              <div
                key={tmpl.id}
                className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-[#0084FF]/60 transition-all flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        isIg
                          ? 'bg-pink-500/15 text-pink-300 border-pink-500/30'
                          : isA4R
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                          : 'bg-[#0084FF]/15 text-[#38BDF8] border-[#0084FF]/30'
                      }`}
                    >
                      {isIg ? 'Instagram + WhatsApp' : isA4R ? 'Make + Synthflow Voice' : 'WhatsApp 35-Day Drip'}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {tmpl.nodes.length} bloques
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {tmpl.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {tmpl.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Incluye métricas CTR
                  </span>
                  <button
                    onClick={() => onSelectTemplateAndOpenBuilder(tmpl.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0084FF] hover:bg-blue-500 text-white text-xs font-bold shadow transition-all cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Usar Plantilla</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Quick Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-pink-950/40 via-slate-900 to-slate-900 border border-pink-500/30 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-300">
              <Rocket className="w-4 h-4" />
              <span>Growth Tools · Captación Automática</span>
            </div>
            <h3 className="text-sm font-bold text-white">
              Convierte comentarios en Reels y Posts en leads calificados
            </h3>
            <p className="text-xs text-slate-400">
              Configura palabras clave como "INFO", "PRECIO" o "CLASE" para responder en público y enviar un DM interactivo al instante.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('growth_tools')}
            className="shrink-0 px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold cursor-pointer"
          >
            Abrir Growth Tools
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-500/30 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300">
              <Megaphone className="w-4 h-4" />
              <span>Broadcasting · Campañas Omnicanal</span>
            </div>
            <h3 className="text-sm font-bold text-white">
              Envía difusiones segmentadas por Etiqueta (Tags) y HSM
            </h3>
            <p className="text-xs text-slate-400">
              Reactiva prospectos fuera de la ventana de 24h usando plantillas HSM aprobadas por Meta o lanza promociones a tu lista VIP.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('broadcasts')}
            className="shrink-0 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
          >
            Crear Broadcast
          </button>
        </div>
      </div>
    </div>
  );
};
