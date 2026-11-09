import React, { useState } from 'react';
import { 
  BookOpen, 
  X, 
  Workflow, 
  Share2, 
  Bot, 
  Database, 
  CheckCircle2, 
  ChevronRight,
  ExternalLink,
  Smartphone,
  Globe,
  Sliders,
  DollarSign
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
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
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 overflow-x-auto">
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
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                  activeSection === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
          
          {/* SECTION 1: FLOW */}
          {activeSection === 'flow' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                ¿Cómo funciona el flujo de trabajo de ChatNova ARM?
              </h4>
              <p>
                A diferencia de un CRM tradicional donde los vendedores deben registrar prospectos manualmente, ChatNova ARM es un sistema <strong>activo</strong> que ejecuta las tareas comerciales en automático:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
                {[
                  { step: '1', title: 'Ingesta Instantánea', desc: 'El lead entra desde WhatsApp, Instagram, Messenger, TikTok, Google Ads o el Widget Web.' },
                  { step: '2', title: 'Atención en < 2 Seg', desc: 'Gemini responde de inmediato con tono personalizado, sin importar la hora o el día.' },
                  { step: '3', title: 'Cualificación Natural', desc: 'Hace 3 preguntas clave (presupuesto, necesidad, plazo) para filtrar mirones de compradores serios.' },
                  { step: '4', title: 'Agendamiento Autónomo', desc: 'Consulta disponibilidad y aparta cita de 30 min en Google Calendar con enlace de Meet.' },
                  { step: '5', title: 'Pase a Asesor Humano', desc: 'Si el cliente es VIP o solicita llamada telefónica, la IA se pausa y notifica al asesor con el dossier listo.' }
                ].map((s) => (
                  <div key={s.step} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-1">
                    <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center">
                      {s.step}
                    </span>
                    <h5 className="font-bold text-slate-900 dark:text-white pt-1">{s.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{s.desc}</p>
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

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span>WhatsApp Cloud API (Con Coexistencia Oficial)</span>
                  </h5>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-400">
                    <li>Entra a <strong>developers.facebook.com</strong> y abre tu App de Meta.</li>
                    <li>Ve a <strong>WhatsApp ➔ Configuración</strong>. Copia tu <code>Phone Number ID</code> y tu <code>WABA ID</code>.</li>
                    <li>Crea un Token de Acceso Permanente en <em>Usuarios del Sistema</em> con permisos <code>whatsapp_business_messaging</code>.</li>
                    <li>En el apartado de Webhook de Meta, pega la <strong>Callback URL</strong> y el <strong>Verify Token</strong> que te entrega la pestaña de Conexiones de ChatNova ARM.</li>
                    <li>¡Listo! Tu número físico seguirá recibiendo llamadas y notas de voz en tu teléfono celular, mientras la IA atiende mensajes en paralelo.</li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-blue-500" />
                    <span>Google Ads & Meta Lead Ads</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-400">
                    • <strong>Google Ads:</strong> Al crear una extensión de formulario de clientes potenciales, selecciona la opción <em>"Exportar clientes potenciales a través de un webhook"</em>. Pega la URL <code>/api/leads/ingest?source=google_ads</code> y la clave provista. Haz clic en <em>"Enviar datos de prueba"</em> para verificar.
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    • <strong>Meta Ads:</strong> En el Centro de Clientes Potenciales de Meta Business Suite, configura la integración por Webhook usando la URL <code>/api/leads/ingest?source=meta_ads</code> para que la IA mande un WhatsApp automático al segundo en que el prospecto envíe el formulario.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-amber-500" />
                    <span>Widget Web en WordPress, Shopify o Web a Medida</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-400">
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
              <p>
                El motor de Google AI Studio (Gemini 2.5 Flash) no inventa datos si se le proporciona la información en los 4 bloques del Estudio del Agente:
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    1. Brief Comercial & Catálogo de la Empresa
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400">
                    Pega una descripción clara de tu negocio: qué vendes, rangos de precios, promociones vigentes, garantías y ubicación geográfica. La IA la utilizará como base de conocimiento primaria.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    2. Preguntas Frecuentes (FAQs) Dinámicas
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400">
                    Agrega todas las preguntas comunes que hacen tus clientes: formas de pago, tiempos de entrega, requisitos, ubicación de oficinas, etc. Puedes añadir tantas como necesites con el botón "+ Agregar FAQ".
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    3. Preguntas de Cualificación
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400">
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
              <p>
                No necesitas obligar a tu cliente a cambiar de software si ya utiliza Odoo o Perfex CRM. ChatNova ARM envía un Webhook JSON automático:
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    En Odoo CRM:
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400">
                    1. Ve a <strong>Ajustes ➔ Técnico ➔ Automatizaciones (Automated Actions)</strong> o activa el módulo de Webhooks entrantes de Odoo.<br />
                    2. Configura el endpoint para recibir el JSON y mapear los campos: <code>fullName ➔ Contact Name</code>, <code>phone ➔ Phone</code>, <code>qualification.budget ➔ Expected Revenue</code>.<br />
                    3. Pega la URL generada en la pestaña Conexiones de ChatNova ARM y pulsa "Probar Envío".
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    En Perfex CRM:
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400">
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
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            ChatNova ARM · Documentación de Operación Oficial
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all"
          >
            Entendido, Cerrar Manual
          </button>
        </div>

      </div>
    </div>
  );
};
