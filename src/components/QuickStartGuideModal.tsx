import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Share2,
  Workflow,
  Send,
  Key,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  Globe,
  Megaphone,
  PhoneCall,
  Mail,
  Calendar,
  Sparkles,
  Plus,
  Clock,
  Sliders,
  Webhook
} from 'lucide-react';

interface QuickStartGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (tab: 'home' | 'channels' | 'flows' | 'contacts' | 'social' | 'settings') => void;
}

type ManualTab = 'overview' | 'channels' | 'flows' | 'integrations';

export const QuickStartGuideModal: React.FC<QuickStartGuideModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [activeSection, setActiveSection] = useState<ManualTab>('overview');

  if (!isOpen) return null;

  const handleGoTo = (tab: 'home' | 'channels' | 'flows' | 'contacts' | 'social' | 'settings') => {
    if (onNavigate) onNavigate(tab);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#202123] border border-[#45474A] rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 my-auto max-h-[92vh] flex flex-col text-white">
        {/* Header A4R */}
        <div className="bg-[#18191B] px-6 py-5 border-b border-[#45474A] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FCDD27] text-[#202123]">
                  A4R · MANUAL INTERACTIVO
                </span>
                <span className="text-xs text-[#B8CDDE] font-semibold">
                  Muchos canales. Una sola operación.
                </span>
              </div>
              <h2 className="text-lg md:text-xl font-black tracking-tight text-white mt-0.5">
                Manual de Funcionamiento, Conexión de Canales, Ads y Automatizaciones
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            title="Cerrar manual"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-[#26282B] px-6 pt-3 border-b border-[#45474A] flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveSection('overview')}
            className={`px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeSection === 'overview'
                ? 'border-[#FCDD27] text-[#FCDD27] bg-[#303133]'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            1. ¿Cómo Funciona?
          </button>
          <button
            onClick={() => setActiveSection('channels')}
            className={`px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeSection === 'channels'
                ? 'border-[#FCDD27] text-[#FCDD27] bg-[#303133]'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Share2 className="w-4 h-4" />
            2. Conectar Meta, LinkedIn, Web y Ads
          </button>
          <button
            onClick={() => setActiveSection('flows')}
            className={`px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeSection === 'flows'
                ? 'border-[#FCDD27] text-[#FCDD27] bg-[#303133]'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Workflow className="w-4 h-4" />
            3. Crear y Modificar Flujos
          </button>
          <button
            onClick={() => setActiveSection('integrations')}
            className={`px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeSection === 'integrations'
                ? 'border-[#FCDD27] text-[#FCDD27] bg-[#303133]'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Webhook className="w-4 h-4" />
            4. Calendar, Voz IA y CRM
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#303133]">
          {/* TAB 1: FUNCIONAMIENTO GENERAL */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <h3 className="text-base font-black text-[#FCDD27] uppercase tracking-wide mb-2">
                  Arquitectura Operativa en 4 Etapas Automáticas
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  El sistema centraliza todos los prospectos de tus campañas y canales orgánicos, los contacta en{' '}
                  <strong className="text-white">menos de 60 segundos</strong>, ejecuta un seguimiento multicanal de{' '}
                  <strong className="text-[#FCDD27]">hasta 10 intentos durante 35 días</strong>, agenda citas reales en{' '}
                  <strong className="text-white">Google Calendar</strong> y envía cada cambio de estado por{' '}
                  <strong className="text-[#B8CDDE]">Webhook a tu CRM</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-[#FCDD27]/15 text-[#FCDD27] border border-[#FCDD27]/30">
                        ETAPA 1 · ENTRADA UNIFICADA
                      </span>
                      <Share2 className="w-5 h-5 text-[#FCDD27]" />
                    </div>
                    <h4 className="font-bold text-white text-base mb-2">
                      6 Canales de Adquisición + Atribución Ads
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      Recibe leads en tiempo real desde <strong>WhatsApp</strong>, <strong>Instagram</strong>,{' '}
                      <strong>Facebook</strong>, <strong>LinkedIn</strong>, <strong>Sitio Web (SEO + AEO)</strong> y{' '}
                      <strong>Portales / Campañas (Meta Ads & Google Ads)</strong> conservando siempre el{' '}
                      <code className="text-[#FCDD27]">utm_campaign</code> y <code className="text-[#FCDD27]">gclid</code>.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveSection('channels')}
                    className="text-xs font-extrabold text-[#FCDD27] hover:underline flex items-center gap-1.5 mt-2"
                  >
                    Ver cómo conectar cada canal <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-[#B8CDDE]/15 text-[#B8CDDE] border border-[#B8CDDE]/30">
                        ETAPA 2 · SECUENCIA 35 DÍAS
                      </span>
                      <PhoneCall className="w-5 h-5 text-[#B8CDDE]" />
                    </div>
                    <h4 className="font-bold text-white text-base mb-2">
                      Intento 1 (&lt; 60s) + Intentos 2 al 10 Multicanal
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      Combina <strong>Llamada IA (Synthflow)</strong>, <strong>WhatsApp IA (Gemini / HSM)</strong> y{' '}
                      <strong>Correo (Gmail)</strong>. Si el comprador no contesta, espera{' '}
                      <code className="text-[#FCDD27]">1d, 2d, 3d o 5d</code> y vuelve a intentar automáticamente.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveSection('flows')}
                    className="text-xs font-extrabold text-[#B8CDDE] hover:underline flex items-center gap-1.5 mt-2"
                  >
                    Ver cómo personalizar la secuencia <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        ETAPA 3 · CALIFICACIÓN Y CITA
                      </span>
                      <Calendar className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h4 className="font-bold text-white text-base mb-2">
                      Filtro de Presupuesto y Cita en Google Calendar
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Cuando el prospecto responde por voz o texto, el Agente IA valida presupuesto, zona de interés y tipo de compra (inversión o vivienda), revisa horarios libres en <strong>Google Calendar</strong> y agenda la visita.
                    </p>
                  </div>
                </div>

                <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                        ETAPA 4 · REPORTE A TU CRM
                      </span>
                      <Send className="w-5 h-5 text-purple-400" />
                    </div>
                    <h4 className="font-bold text-white text-base mb-2">
                      Webhook Saliente en Tiempo Real (A4R / Orbit)
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      Cada toque de llamada, mensaje, calificación o cita agendada envía un paquete JSON a tu CRM para mantener el embudo (<em>Contacto &rarr; Cita &rarr; Recorrido &rarr; Propuesta &rarr; Firma</em>) al día.
                    </p>
                  </div>
                  <button
                    onClick={() => handleGoTo('contacts')}
                    className="text-xs font-extrabold text-purple-300 hover:underline flex items-center gap-1.5 mt-2"
                  >
                    Abrir Monitor de Eventos al CRM <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CONECTAR META, LINKEDIN, WEB Y ADS */}
          {activeSection === 'channels' && (
            <div className="space-y-4">
              {/* 1. META: FB, IG, WA */}
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#1877F2]/20 text-[#60A5FA]">
                      <Facebook className="w-5 h-5" />
                    </div>
                    <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-black text-white text-sm md:text-base">
                        1. Cómo Conectar Meta (Facebook, Instagram y WhatsApp Cloud API)
                      </h4>
                      <p className="text-xs text-[#B8CDDE]">
                        Conexión oficial vía Meta Business Suite (OAuth 2.0 y Embedded Signup)
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleGoTo('channels')}
                    className="px-3 py-1.5 rounded-lg bg-[#FCDD27] text-[#202123] text-xs font-black hover:bg-[#e5c71f] transition-colors shrink-0"
                  >
                    Ir a Conectar Canales
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-200 mt-3">
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-[#60A5FA] mb-1.5">A. Facebook Page</p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-300">
                      <li>Haz clic en <strong>Conectar Facebook</strong> en el Paso 1.</li>
                      <li>Inicia sesión con perfil <strong>Administrador</strong> de la Fan Page.</li>
                      <li>Autoriza Messenger, Comentarios y lectura de formularios.</li>
                    </ol>
                  </div>
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-pink-400 mb-1.5">B. Instagram Business</p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-300">
                      <li>Tu cuenta debe ser <strong>Empresa/Profesional</strong> vinculada a tu Fan Page.</li>
                      <li>En la app móvil de IG activa: <em>Mensajes &rarr; Controles &rarr; Permitir acceso a mensajes</em>.</li>
                      <li>Activa DMs y <strong>Comment-to-DM</strong> en Reels.</li>
                    </ol>
                  </div>
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-emerald-400 mb-1.5">C. WhatsApp Cloud API</p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-300">
                      <li>Elige tu Portafolio Comercial en el popup de Meta.</li>
                      <li>Verifica el número dedicado por SMS/Llamada (6 dígitos).</li>
                      <li><strong>Ventana 24h</strong>: Texto libre IA (&lt;24h) y <strong>Plantillas HSM</strong> (&gt;24h).</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* 2. LINKEDIN */}
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#0A66C2]/25 text-[#60A5FA]">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-white text-sm md:text-base">
                      2. Cómo Conectar LinkedIn (Company Page & Lead Gen Forms)
                    </h4>
                    <p className="text-xs text-[#B8CDDE]">
                      Captación de inversionistas patrimoniales y perfiles corporativos
                    </p>
                  </div>
                </div>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside ml-1">
                  <li>
                    En <strong>1. Conectar Canales &rarr; LinkedIn</strong>, autoriza tu cuenta con rol de Administrador de Página o Gestor de Anuncios (<code>r_ads_leadgen_automation</code>).
                  </li>
                  <li>
                    Copia el <strong>Webhook de LinkedIn Lead Gen</strong> en tu Campaign Manager (o conéctalo mediante puente nativo Make/Zapier).
                  </li>
                  <li>
                    Cada formulario enviado entra en menos de 60 segundos al <strong>Intento 1 (Llamada IA + WhatsApp + Correo)</strong> con etiqueta <code>origen: LinkedIn</code>.
                  </li>
                </ul>
              </div>

              {/* 3. PAGINA WEB + SEO/AEO + PORTALES */}
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FCDD27]/20 text-[#FCDD27]">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-white text-sm md:text-base">
                      3. Cómo Conectar Página Web (Sitio + SEO / AEO) y Portales Inmobiliarios
                    </h4>
                    <p className="text-xs text-[#B8CDDE]">
                      Formularios Elementor/WordPress, Widget Webchat IA y Portales (Inmuebles24, Lamudi, Propiedades.com)
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mt-3">
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-bold text-[#FCDD27] mb-1">Formularios Web y AEO (ChatGPT / Perplexity / SEO)</p>
                    <p className="text-slate-300 leading-relaxed">
                      En tu formulario de Elementor, Webflow o WordPress agrega una acción <strong>Webhook</strong> apuntando a tu URL de entrada <code>/v1/webhooks/inbound/a4r-mexico</code> enviando <code>name</code>, <code>phone</code>, <code>email</code>, <code>development</code> y <code>utm_source</code>.
                    </p>
                  </div>
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-bold text-[#B8CDDE] mb-1">Portales Inmobiliarios (Inmuebles24, Lamudi)</p>
                    <p className="text-slate-300 leading-relaxed">
                      Activa la integración de Webhook o parser de leads en tu cuenta del portal para que cada interesado reciba la llamada IA al instante sabiendo por cuál propiedad preguntó.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. META ADS & GOOGLE ADS */}
              <div className="bg-[#202123] border border-[#FCDD27]/40 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FCDD27] text-[#202123]">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-[#FCDD27] text-sm md:text-base">
                      4. Cómo Conectar Meta Ads y Google Ads (Con Atribución hasta la Firma)
                    </h4>
                    <p className="text-xs text-slate-300">
                      Conserva el nombre de la campaña, anuncio, palabra clave y GCLID hasta que el cliente firma
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mt-3">
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-white mb-1.5">Meta Ads (Click-to-WhatsApp y Lead Ads)</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li>
                        <strong>Click-to-WhatsApp / IG DM</strong>: El sistema lee automáticamente el parámetro <code>referral</code> del anuncio (<code>ad_id</code>, <code>campaign_name</code>).
                      </li>
                      <li>
                        <strong>Meta Lead Forms (Formularios Instantáneos)</strong>: Se suscriben al webhook <code>leadgen</code> de tu Fan Page para disparar la Llamada IA en &lt;60s sin bajar Excels.
                      </li>
                    </ul>
                  </div>
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-white mb-1.5">Google Ads (Lead Form Assets & Search UTM)</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li>
                        <strong>Google Lead Form Webhook</strong>: En Google Ads &rarr; <em>Recursos &rarr; Formularios &rarr; Integración Webhook</em>, pega la URL y la <code>Google Key</code> que te damos en <em>Conectar Canales</em>.
                      </li>
                      <li>
                        <strong>Landing Pages Search / PMax</strong>: Usa la plantilla UTM con <code>gclid=&#123;gclid&#125;</code> y <code>utm_campaign=&#123;campaignid&#125;</code>.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CREAR Y MODIFICAR FLUJOS / AUTOMATIZACIONES */}
          {activeSection === 'flows' && (
            <div className="space-y-5">
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-black text-[#FCDD27] uppercase tracking-wide">
                    Cómo Crear y Personalizar tus Flujos sin Programar
                  </h3>
                  <button
                    onClick={() => handleGoTo('flows')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#FCDD27] text-[#202123] text-xs font-black hover:bg-[#e5c71f] transition-colors flex items-center gap-1.5"
                  >
                    Abrir Constructor de Flujo <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="bg-[#303133] p-4 rounded-xl border border-[#45474A]">
                    <div className="flex items-center gap-2 text-[#FCDD27] font-black text-xs uppercase mb-2">
                      <Sliders className="w-4 h-4" />
                      1. Botones Rápidos (1 Clic)
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      En la barra superior del lienzo puedes encender o apagar con un clic{' '}
                      <span className="text-white font-bold">[✓] Llamadas IA</span>,{' '}
                      <span className="text-white font-bold">[✓] WhatsApp IA</span> o{' '}
                      <span className="text-white font-bold">[✓] Correo</span> para toda la secuencia de 35 días.
                    </p>
                  </div>

                  <div className="bg-[#303133] p-4 rounded-xl border border-[#45474A]">
                    <div className="flex items-center gap-2 text-[#B8CDDE] font-black text-xs uppercase mb-2">
                      <Clock className="w-4 h-4" />
                      2. Cambiar Días de Espera
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      Usa el selector superior <strong>Espera: 1d / 2d / 3d / 5d</strong> para cambiar la frecuencia entre los 10 intentos, o haz clic en un bloque de espera específico para darle un tiempo propio.
                    </p>
                  </div>

                  <div className="bg-[#303133] p-4 rounded-xl border border-[#45474A]">
                    <div className="flex items-center gap-2 text-emerald-400 font-black text-xs uppercase mb-2">
                      <Plus className="w-4 h-4" />
                      3. Añadir y Conectar Pasos
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      Pulsa <strong className="text-[#FCDD27]">+ Añadir Paso</strong> para insertar bloques de Agente IA, Plantilla WhatsApp HSM, Espera, Condición Sí/No o Webhook CRM, y une sus círculos laterales arrastrando el mouse.
                    </p>
                  </div>
                </div>
              </div>

              {/* Recetas de Automatizaciones */}
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <h4 className="text-sm font-black text-white uppercase tracking-wider mb-3">
                  Recetas de Automatizaciones para Distintos Escenarios
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-[#FCDD27] mb-1">
                      A. Seguimiento 35 Días para Campañas (Meta & Google Ads)
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      Conecta los <strong>6 Canales de Entrada</strong> &rarr; <strong>Intento 1 (&lt;60s)</strong> &rarr;{' '}
                      <strong>Espera 3d</strong> &rarr; <strong>Intentos 2 al 10</strong> &rarr;{' '}
                      <strong>Cita en Google Calendar</strong> &rarr; <strong>Webhook al CRM</strong>.
                    </p>
                  </div>

                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-pink-400 mb-1">
                      B. Autorespuesta a Comentarios en Instagram (Comment-to-DM)
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      En la pestaña <strong>4. Captación Redes</strong> (o añadiendo un Trigger con palabra clave{' '}
                      <code>INFO</code> / <code>PRECIO</code>), el sistema responde el comentario públicamente y envía el brochure por DM iniciando la calificación IA.
                    </p>
                  </div>

                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-emerald-400 mb-1">
                      C. Reactivación fuera de Ventana de 24h (Plantillas HSM)
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      Haz clic en cualquier nodo de WhatsApp y selecciona modo <strong>Plantilla HSM Aprobada</strong>. Si el prospecto responde al botón de la plantilla, se reabre la ventana de 24h y toma el control el Agente IA.
                    </p>
                  </div>

                  <div className="bg-[#303133] p-3.5 rounded-lg border border-[#45474A]">
                    <p className="font-black text-[#B8CDDE] mb-1">
                      D. Desvío Rápido de Inversionistas VIP a Asesor Senior
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      Agrega un bloque <strong>Condición (Sí / No)</strong> después del Agente IA para evaluar{' '}
                      <code>presupuesto &gt; $5M MXN</code>. En la rama <strong>Sí</strong>, conecta un bloque{' '}
                      <strong>Webhook CRM</strong> con etiqueta <code>VIP_PRIORIDAD</code>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CALENDAR, VOZ IA Y CRM */}
          {activeSection === 'integrations' && (
            <div className="space-y-4">
              <div className="bg-[#202123] border border-[#45474A] rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-base font-black text-[#FCDD27] uppercase tracking-wide">
                      Conexión de Cerebro IA, Voz Synthflow, Google Calendar y CRM
                    </h3>
                    <p className="text-xs text-slate-300">
                      Todo se administra desde la pestaña <strong>5. Configuración API</strong> y <strong>3. Eventos al CRM</strong>
                    </p>
                  </div>
                  <button
                    onClick={() => handleGoTo('settings')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#FCDD27] text-[#202123] text-xs font-black hover:bg-[#e5c71f] transition-colors flex items-center gap-1.5"
                  >
                    <Key className="w-3.5 h-3.5" /> Ir a Configuración API
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs">
                  <div className="bg-[#303133] p-4 rounded-xl border border-[#45474A]">
                    <p className="font-black text-white mb-1">1. Google Gemini API + Synthflow Voice IA</p>
                    <p className="text-slate-300 leading-relaxed">
                      Gemini procesa las respuestas de texto en WhatsApp/Instagram/Web y Synthflow ejecuta las llamadas telefónicas con voz natural en español mexicano siguiendo el mismo prompt inmobiliario.
                    </p>
                  </div>
                  <div className="bg-[#303133] p-4 rounded-xl border border-[#45474A]">
                    <p className="font-black text-white mb-1">2. Google Calendar & Gmail</p>
                    <p className="text-slate-300 leading-relaxed">
                      El Agente IA consulta bloques disponibles en el Google Calendar del desarrollo antes de agendar y dispara por Gmail la invitación y ficha técnica del proyecto.
                    </p>
                  </div>
                  <div className="bg-[#303133] p-4 rounded-xl border border-[#45474A] md:col-span-2">
                    <p className="font-black text-[#FCDD27] mb-1">
                      3. Webhook Saliente hacia el CRM del Cliente (A4R / Orbit / HubSpot)
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      Configura la URL de tu CRM en <strong>5. Configuración API</strong>. En la pestaña{' '}
                      <strong>3. Eventos al CRM</strong> puedes inspeccionar en vivo cada JSON enviado (con el canal de origen, anuncio UTM/GCLID, transcripción de llamada IA, cita en Calendar y etapa comercial) e incluso disparar una prueba manual.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#18191B] px-6 py-4 border-t border-[#45474A] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-[#FCDD27]" />
            <span>
              También tienes el documento completo en <code className="text-[#FCDD27]">MANUAL_DEL_USUARIO_A4R.md</code>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => handleGoTo('channels')}
              className="px-4 py-2 bg-[#303133] hover:bg-[#3c3e42] text-white border border-[#45474A] font-bold rounded-xl transition-colors text-xs"
            >
              1. Conectar Canales y Ads
            </button>
            <button
              onClick={() => handleGoTo('flows')}
              className="px-4 py-2 bg-[#FCDD27] hover:bg-[#e5c71f] text-[#202123] font-black rounded-xl transition-colors text-xs shadow-sm"
            >
              2. Ir al Flujo de Seguimiento
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
