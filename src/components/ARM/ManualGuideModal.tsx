import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  X,
  Workflow,
  Share2,
  Bot,
  Database,
  Smartphone,
  Globe,
  Megaphone,
  ShieldCheck,
  Palette,
  HardDrive,
  UserPlus,
  Lock,
  Calendar
} from 'lucide-react';

interface ManualGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  specialization: 'real_estate_mexico' | 'general_agency';
  role?: 'super_admin' | 'tenant_client';
  brandName?: string;
}

type ManualSectionId = 'superadmin' | 'flow' | 'channels' | 'agent' | 'crm' | 'security';

export const ManualGuideModal: React.FC<ManualGuideModalProps> = ({
  isOpen,
  onClose,
  specialization,
  role = 'tenant_client',
  brandName = 'ChatNova ARM'
}) => {
  const isSuperAdmin = role === 'super_admin';
  const [activeSection, setActiveSection] = useState<ManualSectionId>(
    isSuperAdmin ? 'superadmin' : 'flow'
  );

  useEffect(() => {
    if (isOpen) {
      setActiveSection(isSuperAdmin ? 'superadmin' : 'flow');
    }
  }, [isOpen, isSuperAdmin]);

  if (!isOpen) return null;

  const tabs: Array<{
    id: ManualSectionId;
    label: string;
    icon: React.FC<{ className?: string }>;
    superAdminOnly?: boolean;
  }> = [
    ...(isSuperAdmin
      ? [
          {
            id: 'superadmin' as const,
            label: 'Manual Super Admin (Multi-DB & Marca Blanca)',
            icon: ShieldCheck,
            superAdminOnly: true
          }
        ]
      : []),
    { id: 'flow', label: '1. Flujo Operativo ARM', icon: Workflow },
    { id: 'channels', label: '2. Conectar Canales y Ads', icon: Share2 },
    { id: 'agent', label: '3. Entrenar al Agente IA', icon: Bot },
    { id: 'crm', label: '4. Conectar Odoo, Perfex & Calendario', icon: Database },
    { id: 'security', label: '5. Seguridad, IA y Privacidad', icon: Lock }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manual-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  id="manual-modal-title"
                  className="font-bold text-sm text-slate-900 dark:text-white truncate"
                >
                  {isSuperAdmin
                    ? 'Manual Maestro de Administración & Operación ARM'
                    : `Manual Operativo del Cliente · ${brandName}`}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    isSuperAdmin
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                      : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                  }`}
                >
                  {isSuperAdmin ? 'Vista Exclusiva Super Admin' : 'Edición Cliente'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {isSuperAdmin
                  ? 'Documentación de arquitectura Multi-DB, aprovisionamiento de clientes, Marca Blanca y operación comercial'
                  : specialization === 'real_estate_mexico'
                  ? 'Guía paso a paso para operar tu bandeja omnicanal, entrenar a tu agente inmobiliario y conectar tu CRM'
                  : 'Guía paso a paso para operar tu bandeja omnicanal, entrenar tu agente de IA y conectar tus anuncios y CRM'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Cerrar manual"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 px-5 sm:px-6 py-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-2xs'
                    : tab.superAdminOnly
                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 hover:bg-amber-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
          {/* EXCLUSIVE SUPER ADMIN SECTION (Hidden completely from tenant_client) */}
          {isSuperAdmin && activeSection === 'superadmin' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Guía Exclusiva del Super Administrador (Invisible para Clientes)
                  </h4>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    Esta pestaña solo es visible cuando inicias sesión con tu cuenta de Super Administrador. Cuando un cliente entra con su correo y contraseña, únicamente ve las pestañas operativas (1 a 5) con su propio logo y nombre de marca.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-emerald-500" />
                    <span>1. Arquitectura de Base de Datos Aislada por Cliente</span>
                  </h5>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      <strong>Base Maestra (<code>data/master.db.json</code>):</strong> Contiene el índice de empresas clientes, sus credenciales de acceso y ajustes de Marca Blanca.
                    </li>
                    <li>
                      <strong>Bases Físicas por Cliente (<code>data/tenants/&lt;id&gt;.db.json</code>):</strong> Cada vez que creas un cliente, el servidor aprovisiona un archivo de base de datos físico independiente con su propio <code>.bak.json</code> de autorrecuperación.
                    </li>
                    <li>
                      <strong>Aislamiento de Fallos y Seguridad:</strong> Si un cliente modifica su catálogo o recibe miles de leads, no afecta a los demás. Además, el backend bloquea con <code>403 Forbidden</code> cualquier intento de un cliente de consultar otro <code>tenantId</code>.
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-blue-500" />
                    <span>2. Crear Clientes, Playbooks y Entregar Accesos</span>
                  </h5>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      Ve al menú lateral <strong>Clientes &amp; Bases de Datos</strong> y pulsa <strong>+ Crear Cliente &amp; Base de Datos</strong>.
                    </li>
                    <li>
                      Asigna el nombre de la empresa, correo del cliente, contraseña, moneda (<code>USD</code>, <code>MXN</code> o <code>BS</code>) y selecciona la <strong>Plantilla / Playbook de Industria</strong>.
                    </li>
                    <li>
                      El sistema pre-carga automáticamente el entrenamiento de Gemini 2.5 para ese giro.
                    </li>
                    <li>
                      Usa el botón <strong>Copiar Accesos</strong> en la tarjeta del cliente para enviarle por WhatsApp su usuario y contraseña.
                    </li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Palette className="w-4 h-4 text-amber-500" />
                    <span>3. Marca Blanca: Subir Logo del Cliente y Códigos HEX</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Al crear o editar un cliente puedes activar <strong>Personalizar Marca Blanca</strong>:
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      <strong>Subir Logo:</strong> Carga el logo en <code>PNG, JPG, SVG o WEBP</code> (hasta 2MB) desde tu computadora o pega una URL directa.
                    </li>
                    <li>
                      <strong>Códigos de Color HEX:</strong> Ingresa el código hexadecimal exacto del manual de marca del cliente (ej. <code>#0052FF</code> primario y <code>#0F172A</code> secundario) o usa el selector visual.
                    </li>
                    <li>
                      Cuando ese cliente inicie sesión, verá únicamente su logo, su color corporativo y su nombre comercial en toda la interfaz.
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-purple-500" />
                    <span>4. Respaldos Individuales, Restauración y Suspensión</span>
                  </h5>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      <strong>Descargar BD (.json):</strong> Descarga una copia completa de los leads, mensajes y entrenamiento de un cliente específico en 1 clic.
                    </li>
                    <li>
                      <strong>Restaurar BD:</strong> Sube un archivo <code>.db.json</code> para restaurar la cuenta de un cliente sin tocar ni reiniciar las bases de datos de los demás clientes.
                    </li>
                    <li>
                      <strong>Suspender / Reactivar:</strong> Si un cliente tiene pagos pendientes, pulsa el botón de suspensión para bloquear su inicio de sesión conservando intacta su base de datos.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 1: FLOW */}
          {activeSection === 'flow' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  ¿Cómo funciona el flujo autónomo de {brandName}?
                </h4>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  A diferencia de un CRM tradicional donde los vendedores deben registrar prospectos manualmente, tu plataforma ARM ejecuta el ciclo completo de atención, cualificación y agendamiento en tiempo real:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-1">
                {[
                  {
                    step: '01',
                    title: 'Ingesta Omnicanal',
                    desc: 'El prospecto entra desde WhatsApp, Instagram, Messenger, TikTok, Google Ads, Meta Ads o el Widget Web.'
                  },
                  {
                    step: '02',
                    title: 'Atención en < 4 Seg',
                    desc: 'Tu agente IA (Gemini 2.5 Flash) responde al instante 24/7 con el tono y catálogo de tu empresa.'
                  },
                  {
                    step: '03',
                    title: 'Cualificación Natural',
                    desc: 'Realiza preguntas clave (presupuesto, servicio de interés, urgencia) para filtrar compradores reales.'
                  },
                  {
                    step: '04',
                    title: 'Agendamiento Autónomo',
                    desc: 'Verifica horarios disponibles y reserva la cita en Google Calendar / Meet moviendo el lead a Cita Agendada.'
                  },
                  {
                    step: '05',
                    title: 'Intervención Humana & CRM',
                    desc: 'Si el cliente pide hablar con una persona o deseas intervenir en 1 clic, la IA se pausa y sincroniza todo con tu CRM.'
                  }
                ].map((s) => (
                  <div
                    key={s.step}
                    className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-1.5"
                  >
                    <span className="inline-flex px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-mono font-bold text-[11px]">
                      ETAPA {s.step}
                    </span>
                    <h5 className="font-bold text-slate-900 dark:text-white pt-1">{s.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                <h5 className="font-bold text-slate-900 dark:text-white">
                  ¿Cómo tomar el control humano de una conversación en vivo?
                </h5>
                <p className="text-slate-600 dark:text-slate-300">
                  En la <strong>Bandeja Omnicanal</strong>, selecciona cualquier conversación y haz clic en el botón superior derecho <strong>"Intervenir"</strong>. El agente IA quedará en pausa para ese contacto, la etapa pasará automáticamente a <em>En Asesor Humano</em> y podrás escribirle directamente. Cuando termines, puedes pulsar <strong>"Reanudar IA"</strong> para devolverle el control al agente.
                </p>
              </div>
            </div>
          )}

          {/* SECTION 2: CHANNELS & ADS */}
          {activeSection === 'channels' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Guía de Conexión de Canales, Meta Developer y Anuncios
              </h4>

              <div className="space-y-3.5">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span>WhatsApp Cloud API Oficial (Con Modo Coexistencia Móvil)</span>
                  </h5>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      Ingresa a <strong>developers.facebook.com</strong> y selecciona tu App de Negocios en Meta.
                    </li>
                    <li>
                      En <strong>WhatsApp &gt; Configuración de API</strong>, copia tu <code>Phone Number ID</code> y tu <code>WABA ID</code> y pégalos en la pestaña <strong>Hub de Conexiones</strong>.
                    </li>
                    <li>
                      Genera un Token Permanente en <em>Configuración del Negocio &gt; Usuarios del Sistema</em> con los permisos <code>whatsapp_business_messaging</code> y <code>whatsapp_business_management</code>.
                    </li>
                    <li>
                      En la sección <strong>Webhooks</strong> de Meta, pega la <strong>Callback URL</strong> y el <strong>Verify Token</strong> que aparecen en tu Hub de Conexiones y suscríbete al campo <code>messages</code>.
                    </li>
                    <li>
                      Con el <strong>Modo Coexistencia</strong> activo, puedes seguir usando tu app móvil de WhatsApp Business para llamadas y notas de voz mientras la IA responde en paralelo 24/7.
                    </li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-blue-500" />
                    <span>Conexión Directa con Google Ads, Meta Lead Ads y TikTok Ads</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    • <strong>Google Ads (Formularios de Búsqueda / Performance Max):</strong> En las opciones de entrega de clientes potenciales de tu anuncio en Google Ads, pega la URL del Webhook <code>/api/webhook/google-ads</code> y tu Google Ads Key que encontrarás en el Hub de Conexiones.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    • <strong>Meta Lead Ads (Facebook e Instagram Ads):</strong> Conecta tu formulario instantáneo al endpoint <code>/api/webhook/meta-ads</code>. En cuanto el usuario envíe sus datos en el anuncio, la IA registrará el lead en tu columna <em>Nuevo Prospecto</em> y le enviará el primer mensaje de bienvenida por WhatsApp.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    • <strong>TikTok Lead Generation:</strong> Vincula tus Instant Forms de TikTok Ads al webhook <code>/api/webhook/tiktok-ads</code> para centralizar todos los prospectos de video en la misma bandeja.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-amber-500" />
                    <span>Widget Web Embebido (Botón Flotante WhatsApp o Chat Web IA)</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    En el <strong>Hub de Conexiones &gt; Widget &amp; Botón Web</strong>, personaliza el color, posición, mensaje de saludo y modo de operación. Luego copia la línea única de código <code>&lt;script src="..." async&gt;&lt;/script&gt;</code> y pégala antes de la etiqueta <code>&lt;/body&gt;</code> en tu sitio WordPress, Elementor, Shopify o desarrollo a medida.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: AGENT TRAINING */}
          {activeSection === 'agent' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Cómo Entrenar a tu Agente IA en el Estudio del Agente
              </h4>
              <p className="text-slate-500 dark:text-slate-400">
                Tu agente utiliza tu información oficial para responder con precisión comercial sin inventar precios ni condiciones:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    1. Brief Corporativo y Catálogo de Precios
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    En la pestaña <strong>Estudio del Agente</strong>, redacta o pega la descripción de tu desarrolladora o agencia, ubicación, horarios, inventario de propiedades/unidades, precios, esquemas de enganche y promociones. Cuando cambies un precio y pulses <strong>Guardar Configuración</strong>, el agente lo aplicará de inmediato en todas las conversaciones.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    2. Preguntas Frecuentes (FAQs) Ilimitadas
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Usa el botón <strong>+ Agregar FAQ</strong> para añadir tantas preguntas y respuestas oficiales como necesites (fideicomisos para extranjeros, operación Airbnb, escrituración, tiempos de entrega, financiamiento, etc.).
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    3. Preguntas de Cualificación y Simulador Sandbox
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Configura las preguntas que el agente hará de forma conversacional para calificar al prospecto. Antes de salir a producción, utiliza el <strong>Simulador Sandbox</strong> a la derecha del Estudio del Agente para chatear con tu agente y verificar la calidad y velocidad de sus respuestas.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: CRM SYNC & CALENDAR */}
          {activeSection === 'crm' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Conexión con Google Calendar, Odoo, Perfex CRM y Webhooks
              </h4>
              <p className="text-slate-500 dark:text-slate-400">
                Sincroniza automáticamente tus prospectos cualificados y tus citas agendadas con las herramientas que ya utiliza tu equipo:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                    <span>Agendamiento en Google Calendar / Calendly</span>
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    En <strong>Hub de Conexiones &gt; Google Calendar &amp; Citas</strong>, pega tu enlace de reserva de citas, selecciona tus días laborales, horario de atención y duración de la sesión (15, 30, 45 o 60 min). Cuando el prospecto confirme un horario en el chat, la IA ejecutará <code>book_appointment</code> y registrará la cita en la ficha del prospecto.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    Sincronización con Odoo CRM
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    1. En Odoo, dirígete a <strong>Ajustes &gt; Técnico &gt; Automatizaciones (Webhooks entrantes)</strong>.<br />
                    2. Mapea los campos del JSON enviado por la plataforma: <code>lead.fullName</code>, <code>lead.phone</code>, <code>lead.email</code>, <code>lead.qualification.budget</code> y <code>lead.appointment</code>.<br />
                    3. Pega la URL en el Hub de Conexiones y haz clic en <strong>Probar Envío JSON</strong>.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    Sincronización con Perfex CRM o API Propia
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Selecciona <strong>Perfex CRM</strong> o <strong>Webhook Personalizado</strong> en el Hub de Conexiones, ingresa el endpoint HTTPS de tu servidor y activa las casillas para sincronizar automáticamente al cualificar o al agendar cita.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 5: SECURITY & AI PRIVACY */}
          {activeSection === 'security' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Seguridad de Datos, Privacidad de Clientes y Uso Responsable de IA
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-1.5">
                  <strong className="text-slate-900 dark:text-white flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-500" />
                    <span>Entorno de Datos Dedicado y Aislado</span>
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Todos tus prospectos, conversaciones, citas y configuraciones se almacenan en una base de datos dedicada exclusivamente a tu cuenta con copias de seguridad automáticas y validación criptográfica de sesión.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-1.5">
                  <strong className="text-slate-900 dark:text-white flex items-center gap-2">
                    <Bot className="w-4 h-4 text-amber-500" />
                    <span>Transparencia y Control de la IA</span>
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Tu agente IA opera bajo supervisión humana (Human-in-the-Loop). Puedes auditar cada respuesta y cada función ejecutada en tiempo real desde la Bandeja Omnicanal, o pausar la IA cuando un asesor humano tome la llamada.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-4 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0D131F] flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-400">
            {brandName} · Documentación Oficial Actualizada
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            Entendido, Cerrar Manual
          </button>
        </div>
      </div>
    </div>
  );
};
