import React, { useState } from 'react';
import { 
  BookOpen, 
  X, 
  Workflow, 
  Share2, 
  Bot, 
  Database, 
  Smartphone,
  Globe,
  Megaphone
} from 'lucide-react';

interface ManualGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  specialization: 'real_estate_mexico' | 'general_agency';
}

export const ManualGuideModal: React.FC<ManualGuideModalProps> = ({
  isOpen,
  onClose,
  specialization
}) => {
  const [activeSection, setActiveSection] = useState<'flow' | 'channels' | 'agent' | 'crm'>('flow');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-4xl max-h-[88vh] bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Manual Operativo & Guía de Configuración ARM
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {specialization === 'real_estate_mexico' 
                  ? 'Guía Especializada para Inmobiliarias, Desarrollos y Airbnb (México & EEUU)' 
                  : 'Guía de Marca Blanca para Agencias y Comercios Multi-Nicho'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] overflow-x-auto">
          {[
            { id: 'flow', label: '1. Flujo ARM Completo', icon: Workflow },
            { id: 'channels', label: '2. Conectar Canales y Ads', icon: Share2 },
            { id: 'agent', label: '3. Entrenar al Agente IA', icon: Bot },
            { id: 'crm', label: '4. Conectar Odoo / Perfex', icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  activeSection === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
          
          {/* SECTION 1: FLOW */}
          {activeSection === 'flow' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  ¿Cómo funciona el flujo de trabajo de ChatNova ARM?
                </h4>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  A diferencia de un CRM tradicional donde los vendedores deben registrar prospectos manualmente, ChatNova ARM es un sistema activo que ejecuta las tareas comerciales en automático:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-1">
                {[
                  { step: '01', title: 'Ingesta Instantánea', desc: 'El lead entra desde WhatsApp, Instagram, Messenger, TikTok, Google Ads, Meta Ads o el Widget Web.' },
                  { step: '02', title: 'Atención en < 5 Seg', desc: 'Gemini responde de inmediato con tono personalizado, sin importar la hora o el día.' },
                  { step: '03', title: 'Cualificación Natural', desc: 'Hace preguntas clave (presupuesto, necesidad, plazo) para filtrar curiosos de compradores reales.' },
                  { step: '04', title: 'Agendamiento Autónomo', desc: 'Consulta disponibilidad y aparta cita de 30 min en Google Calendar con enlace de Meet.' },
                  { step: '05', title: 'Pase a Asesor Humano', desc: 'Si el cliente es VIP o solicita llamada telefónica, la IA se pausa y notifica al asesor con el dossier listo.' }
                ].map((s) => (
                  <div key={s.step} className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-1.5">
                    <span className="inline-flex px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-mono font-bold text-[11px]">
                      PASO {s.step}
                    </span>
                    <h5 className="font-bold text-slate-900 dark:text-white pt-1">{s.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 2: CHANNELS & ADS */}
          {activeSection === 'channels' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Guía de Conexión de Canales y Anuncios
              </h4>

              <div className="space-y-3.5">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span>WhatsApp Cloud API (Con Coexistencia Oficial)</span>
                  </h5>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>Entra a <strong>developers.facebook.com</strong> y abre tu App de Meta.</li>
                    <li>En el menú lateral entra a <strong>WhatsApp &gt; Configuración de API</strong> y copia tu <code>Phone Number ID</code> y tu <code>WABA ID</code>.</li>
                    <li>Crea un Token de Acceso Permanente en <em>Usuarios del Sistema</em> con permisos <code>whatsapp_business_messaging</code>.</li>
                    <li>En el apartado de Webhook de Meta, pega la <strong>Callback URL</strong> y el <strong>Verify Token</strong> que te entrega el Hub de Conexiones.</li>
                    <li>Tu número físico seguirá recibiendo llamadas y notas de voz en tu teléfono celular, mientras la IA atiende mensajes en paralelo.</li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-blue-500" />
                    <span>Google Ads & Meta Lead Ads</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    • <strong>Google Ads:</strong> Al crear una extensión de formulario de clientes potenciales, selecciona la opción <em>"Exportar clientes potenciales a través de un webhook"</em>. Pega la URL <code>/api/webhook/google-ads</code> y la clave provista. Haz clic en <em>"Enviar datos de prueba"</em> para verificar.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    • <strong>Meta Ads:</strong> En el Centro de Clientes Potenciales de Meta Business Suite, configura la integración por Webhook usando la URL <code>/api/webhook/meta-ads</code> para que la IA contacte al prospecto por WhatsApp al segundo en que envíe el formulario.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-amber-500" />
                    <span>Widget Web en WordPress, Shopify o Web a Medida</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Copia la etiqueta <code>&lt;script src="https://tudominio/widget.js" async&gt;&lt;/script&gt;</code> y pégala antes de la etiqueta de cierre <code>&lt;/body&gt;</code> en tu plantilla web. Puedes elegir si se muestra como botón flotante de WhatsApp o como chat web interactivo en tiempo real.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: AGENT TRAINING */}
          {activeSection === 'agent' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Cómo Entrenar al Agente para Respuestas Precisas y Humanas
              </h4>
              <p className="text-slate-500 dark:text-slate-400">
                El motor de Google AI Studio (Gemini 2.5 Flash) no inventa datos si se le proporciona la información en los bloques del Estudio del Agente:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    1. Brief Comercial & Catálogo de la Empresa
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Pega una descripción clara de tu negocio: qué vendes, rangos de precios, promociones vigentes, garantías y ubicación geográfica. También puedes cargar un Playbook pre-armado con un solo clic.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    2. Preguntas Frecuentes (FAQs) Dinámicas
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Agrega todas las preguntas comunes que hacen tus clientes: formas de pago, tiempos de entrega, requisitos, ubicación de oficinas, etc. Puedes añadir tantas como necesites con el botón "Agregar FAQ".
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    3. Preguntas de Cualificación
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Define las preguntas de filtro. Ejemplo inmobiliario: <em>¿Qué presupuesto tienes contemplado? ¿Buscas entrega inmediata o preventa? ¿En qué zona de México o EEUU deseas invertir?</em>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: CRM SYNC */}
          {activeSection === 'crm' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Conexión con Odoo, Perfex CRM y Otros Sistemas
              </h4>
              <p className="text-slate-500 dark:text-slate-400">
                No necesitas obligar a tu cliente a cambiar de software si ya utiliza Odoo o Perfex CRM. ChatNova ARM envía un Webhook JSON automático:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    En Odoo CRM:
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    1. Ve a <strong>Ajustes &gt; Técnico &gt; Automatizaciones (Automated Actions)</strong> o activa el módulo de Webhooks entrantes de Odoo.<br />
                    2. Configura el endpoint para recibir el JSON y mapear los campos: <code>fullName &gt; Contact Name</code>, <code>phone &gt; Phone</code>, <code>qualification.budget &gt; Expected Revenue</code>.<br />
                    3. Pega la URL generada en el Hub de Conexiones y pulsa "Probar Envío JSON".
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    En Perfex CRM:
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    1. Instala el módulo de API REST de Perfex o utiliza un webhook entrante.<br />
                    2. Pega la URL del endpoint de prospectos (<code>/api/leads</code>) en ChatNova ARM.<br />
                    3. Las citas agendadas y los datos de cualificación se registrarán como notas automáticas del prospecto.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0D131F] flex items-center justify-between">
          <span className="text-xs text-slate-400">
            ChatNova ARM · Documentación de Operación Oficial
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all"
          >
            Entendido, Cerrar Manual
          </button>
        </div>

      </div>
    </div>
  );
};
