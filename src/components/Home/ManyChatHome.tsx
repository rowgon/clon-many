import React from 'react';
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

export const ManyChatHome: React.FC<ManyChatHomeProps> = ({
  activeTenantId,
  nodesCount,
  edgesCount,
  onNavigateTab,
  onNavigateSettings,
  onSelectTemplateAndOpenBuilder,
}) => {
  const tenantName =
    activeTenantId === 'tenant-a'
      ? 'MKTN Digital Agency'
      : activeTenantId === 'tenant-b'
      ? 'Clínica Dental Sonrisas'
      : 'Inmobiliaria Prime Homes';

  return (
    <div className="h-full overflow-y-auto bg-slate-950 p-6 lg:p-8 space-y-8">
      {/* Top Welcome Hero Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#0084FF]/15 border border-[#0084FF]/30 text-[#38BDF8] text-[11px] font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ManyChat Omnichannel Automation + Gemini 3.8 Flash</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
            Hola, equipo de {tenantName} 👋
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Gestiona tus embudos de Instagram Comment-to-DM, WhatsApp Cloud API (con regla oficial de 24h y plantillas HSM), Messenger y llamadas de voz IA desde un único panel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigateTab('automation')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0084FF] hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-[#0084FF]/25 transition-all cursor-pointer"
          >
            <GitBranch className="w-4 h-4" />
            <span>Abrir Flow Builder ({nodesCount} nodos)</span>
          </button>
          <button
            onClick={() => onNavigateTab('live_chat')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Ir a Live Chat</span>
          </button>
        </div>
      </div>

      {/* Connected Meta Channels Bar (ManyChat Home signature block) */}
      <section aria-labelledby="channels-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="channels-heading" className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Canales Oficiales Conectados (Meta Graph API v21.0)
          </h2>
          <button
            onClick={() => onNavigateSettings('channels')}
            className="text-xs font-semibold text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Configurar Webhooks y Credenciales</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Instagram Channel Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-pink-500/40 transition-all flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">Instagram</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                    Conectado
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">@mktn.official · Auto-DM & Reels</p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab('growth_tools')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-pink-300 cursor-pointer"
            >
              Comment-to-DM
            </button>
          </div>

          {/* WhatsApp Business Cloud API Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">WhatsApp Cloud</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                    24h Guard ON
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">+52 55 4890 1122 · HSM Aprobadas</p>
              </div>
            </div>
            <button
              onClick={() => onNavigateSettings('hsm')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-emerald-300 cursor-pointer"
            >
              Plantillas HSM
            </button>
          </div>

          {/* Facebook Messenger Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 transition-all flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#0084FF] flex items-center justify-center text-white shadow-md">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">FB Messenger</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                    Conectado
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Fanpage Oficial · Click-to-Messenger</p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab('broadcasts')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-sky-300 cursor-pointer"
            >
              Broadcast
            </button>
          </div>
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
