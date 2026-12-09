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
  Calendar,
  Target,
  Video,
  ArrowRight,
  CheckCircle2,
  Zap,
  Tag,
  Clock,
  QrCode,
  Compass,
  MapPin,
  Sparkles,
  KeyRound,
  Send
} from 'lucide-react';

interface ManualGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  specialization: 'real_estate_mexico' | 'general_agency';
  role?: 'super_admin' | 'tenant_client';
  brandName?: string;
}

type ManualSectionId = 'quickstart' | 'superadmin' | 'flow' | 'outbox' | 'channels' | 'prospector' | 'agent' | 'crm' | 'security';

export const ManualGuideModal: React.FC<ManualGuideModalProps> = ({
  isOpen,
  onClose,
  specialization,
  role = 'tenant_client',
  brandName = 'A4R ARM'
}) => {
  const isSuperAdmin = role === 'super_admin';
  const [activeSection, setActiveSection] = useState<ManualSectionId>('quickstart');

  useEffect(() => {
    if (isOpen) {
      setActiveSection('quickstart');
    }
  }, [isOpen]);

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
    {
      id: 'quickstart' as const,
      label: '🚀 Inicio Rápido (5 Minutos)',
      icon: Zap,
    },
    { id: 'flow', label: '1. Resumen Ejecutivo "Hoy" & Flujo ARM', icon: Workflow },
    { id: 'outbox', label: '2. Bandeja de Aprobación (Outbox & Señales $0)', icon: Send },
    { id: 'channels', label: '3. Conectar Canales y Ads', icon: Share2 },
    { id: 'prospector', label: '4. Prospectador $0 OSM & Google Maps API', icon: Compass },
    { id: 'agent', label: '5. Entrenar al Agente IA', icon: Bot },
    { id: 'crm', label: '6. Conectar Odoo, Perfex & Calendario', icon: Database },
    { id: 'security', label: '7. Seguridad, IA y Privacidad', icon: Lock }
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
            <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20 shrink-0">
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
                      ? 'bg-blue-600/15 text-blue-600 dark:text-blue-400 border border-blue-600/30'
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
                    ? 'bg-blue-600 text-white font-bold shadow-2xs'
                    : tab.superAdminOnly
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/25 hover:bg-blue-600/20'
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
              <div className="p-4 rounded-xl bg-blue-600/10 border border-blue-600/25 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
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
                      Asigna el nombre de la empresa, correo del cliente, contraseña, moneda (<code>USD</code>, <code>MXN</code> o <code>BS</code>) y selecciona la <strong>Plantilla / Playbook de Industria</strong> (Inmobiliaria, Odontología, Óptica, Fotografía, Taller Mecánico o Agencia B2B).
                    </li>
                    <li>
                      El sistema pre-carga automáticamente el entrenamiento de Gemini 4 Hydrogen para ese giro.
                    </li>
                    <li>
                      Usa el botón <strong>Copiar Accesos</strong> en la tarjeta del cliente para enviarle por WhatsApp su usuario y contraseña.
                    </li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Palette className="w-4 h-4 text-blue-600" />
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
                      <strong>Códigos de Color HEX:</strong> Ingresa el código hexadecimal exacto del manual de marca del cliente (ej. <code>#2563EB</code> primario y <code>#0F172A</code> secundario) o usa el selector visual.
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

                <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 dark:bg-[#1A1A1E] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>5. Venta por Planes & Habilitación Quirúrgica de Módulos</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    La plataforma permite monetizar mediante suscripciones escalonadas. En la tarjeta de cada cliente, pulsa <strong>Habilitar Módulos &amp; Planes</strong> para configurar:
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      <strong>Plan Starter ($29/mes):</strong> Asesor Inbound básico (Bandeja Omnicanal WhatsApp/Web y Pipeline Kanban). Ideal para independientes.
                    </li>
                    <li>
                      <strong>Plan Pro / Growth ($79/mes):</strong> Inbound + Prospectador Web Outbound (Google Maps B2B, Bases de Datos, Guiones) + Agente Gemini 4 Hydrogen.
                    </li>
                    <li>
                      <strong>Plan Enterprise / Agencia ($149/mes):</strong> Suite total sin restricciones con Conexiones Ads (Meta, Google, TikTok), Webhooks CRM y Marca Blanca.
                    </li>
                    <li>
                      <strong>Plan Personalizado (Custom):</strong> Switches individuales para encender o apagar quirúrgicamente cualquiera de los 5 módulos según el contrato.
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 dark:bg-[#131B2A] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-blue-500" />
                    <span>6. Cómo Ingresar como Super Administrador</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Para acceder a la consola maestra de administración de clientes y planes:
                  </p>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>
                      En la parte inferior del menú lateral, haz clic en tu tarjeta de sesión <strong>[Modo Super Admin] &rarr; Cambiar</strong> (o pulsa <strong>Salir</strong> si estás en una sesión de cliente).
                    </li>
                    <li>
                      En el formulario de acceso, introduce tus credenciales de Super Administrador:
                      <br />
                      &bull; Correo: <code>admin@plataforma.com</code> (o cualquiera con &apos;admin&apos;)
                      <br />
                      &bull; Contraseña: <code>admin2026</code>
                    </li>
                    <li>
                      Al iniciar sesión, se habilitará la pestaña exclusiva <strong>🏢 Clientes &amp; Planes BD</strong> en la barra de navegación, dándote control absoluto sobre todas las bases de datos y módulos.
                    </li>
                    <li>
                      Dentro de esa pestaña, pulsa el botón <strong>⚡ Habilitar Módulos &amp; Planes</strong> en la tarjeta de cualquier cliente para encender o apagar módulos de forma individual según el paquete contratado. Los clientes jamás verán este modal ni los módulos inactivos en su panel.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: QUICK START */}
          {activeSection === 'quickstart' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-xl border border-emerald-500/25 bg-emerald-50/5 dark:bg-emerald-950/5">
                <Sparkles className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    🚀 Inicio Rápido: Tus Primeros 5 Minutos
                  </h4>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 text-xs">
                    Sigue estos pasos en orden para empezar a usar A4R ARM hoy mismo sin complicaciones.
                  </p>
                </div>
              </div>

              {/* Paso 1 */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex px-2.5 py-0.5 rounded bg-blue-600/15 text-blue-600 dark:text-blue-400 font-mono font-bold text-[10px]">
                    PASO 1
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Inicia sesión y elige tu espacio de trabajo</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Abre la plataforma en tu navegador e inicia sesión con tu correo y contraseña. Si tu empresa tiene varios espacios (sucursales o equipos), selecciona el tuyo y haz clic en <strong>Entrar</strong>.
                </p>
                <div className="p-3 rounded-lg bg-blue-50/10 border border-blue-50/20 text-[11px]">
                  <strong className="text-blue-700 dark:text-blue-300 block text-xs">💡 ¿Eres la primera vez?</strong>
                  <span className="text-slate-600 dark:text-slate-300 block text-[10px] mt-1">Pide a tu administrador que te cree un usuario desde la sección <strong>Clientes & Bases de Datos</strong> y te envíe tus accesos por WhatsApp.</span>
                </div>
              </div>

              {/* Paso 2 */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-[10px]">
                    PASO 2
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Revisa tu bandeja de entrada</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  En el menú izquierdo haz clic en <strong>Bandeja en Vivo</strong>. Verás la lista de clientes que te han escrito por WhatsApp o web. Los mensajes nuevos tienen un punto rojo o dicen <strong>Nuevo</strong>. Haz clic en el nombre de un cliente para abrir su conversación.
                </p>
                <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>La IA ya le respondió en segundos. Tú solo decides cuándo tomar el control.</span>
                </div>
              </div>

              {/* Paso 3 */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-mono font-bold text-[10px]">
                    PASO 3
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Toma la conversación si el cliente pide hablar con una persona</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Si el cliente dice algo como <em>"quiero hablar con un asesor"</em> o <em>"necesito cerrar la venta"</em>, haz clic en el botón <strong>Intervenir</strong> o <strong>Tomar conversación</strong>. La IA se pondrá en pausa y tú podrás escribir directamente al cliente.
                </p>
                <div className="p-3 rounded-lg bg-amber-50/10 border border-amber-50/20 text-[11px]">
                  <strong className="text-amber-700 dark:text-amber-300 block text-xs">🔒 Notas internas:</strong>
                  <span className="text-slate-600 dark:text-slate-300 block text-[10px] mt-1">Puedes escribir notas privadas para tu equipo que el cliente NUNCA verá. Úsalas para registrar ofertas, objeciones o el estado del crédito.</span>
                </div>
              </div>

              {/* Paso 4 */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex px-2.5 py-0.5 rounded bg-purple-500/15 text-purple-600 dark:text-purple-400 font-mono font-bold text-[10px]">
                    PASO 4
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Agenda una cita en 1 clic</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Cuando el cliente quiera reunirse, haz clic en <strong>Agendar cita</strong>. El sistema te mostrará horarios disponibles en tu calendario. Elige uno y confirma: la cita se guarda automáticamente en la ficha del cliente y el lead se mueve a la etapa <strong>Cita Agendada</strong>.
                </p>
              </div>

              {/* Paso 5 */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex px-2.5 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono font-bold text-[10px]">
                    PASO 5
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Asigna el cliente a un asesor (si trabajas en equipo)</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Si el cliente debe ser atendido por una persona específica, en la ficha del cliente (lado derecho del chat) busca la sección <strong>Asignado a</strong>, selecciona el nombre del asesor y guarda. Ese asesor verá al cliente en su lista de "Requiere atención".
                </p>
              </div>

              {/* Paso 6 */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex px-2.5 py-0.5 rounded bg-rose-500/15 text-rose-600 dark:text-rose-400 font-mono font-bold text-[10px]">
                    PASO 6
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Revisa tus tareas pendientes (IA Plus)</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  La IA crea tareas automáticas (por ejemplo: "Llamar a María González" o "Enviar cotización a Juan"). En el tablero principal verás la sección <strong>Tareas IA Plus</strong>. Marca cada tarea como completada cuando la hagas.
                </p>
              </div>

              {/* CTA final */}
              <div className="p-4 rounded-xl border border-blue-600/25 bg-blue-600/5 dark:bg-blue-950/20">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-500 shrink-0" />
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">¿Ya terminaste los 5 pasos?</h5>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Ya estás usando A4R ARM. Explora las otras pestañas de este manual para aprender a conectar WhatsApp, entrenar a tu agente IA, crear flujos de seguimiento y usar el prospectador web.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* SECTION 1: FLOW */}
          {activeSection === 'flow' && (
            <div className="space-y-5">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Ciclo Comercial Autónomo de 6 Etapas en {brandName}
                </h4>
                <p className="mt-1 text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  A diferencia de un CRM tradicional donde los vendedores deben registrar contactos manualmente y sufren hasta un 70% de "ghosting", tu plataforma ARM ejecuta un ciclo comercial completo, omnicanal e ininterrumpido en tiempo real:
                </p>
              </div>

              {/* 6-Stage Lifecycle Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                {[
                  {
                    step: '01',
                    title: 'Ingesta Omnicanal & QR',
                    desc: 'Captación desde WhatsApp Cloud API, Meta Ads, Google Ads, TikTok Ads, Web Chat y Códigos QR imprimibles en puntos físicos.'
                  },
                  {
                    step: '02',
                    title: 'Respuesta en < 4 Seg',
                    desc: 'El Agente IA (Gemini 4 Hydrogen) saluda y orienta al prospecto 24/7 sin colas de espera con el catálogo y tono de tu empresa.'
                  },
                  {
                    step: '03',
                    title: 'Cualificación Natural',
                    desc: 'Extrae presupuesto, servicio o unidad de interés y plazo de compra de manera fluida y humana, sin formularios aburridos.'
                  },
                  {
                    step: '04',
                    title: 'Agendamiento Autónomo',
                    desc: 'Consulta turnos libres en Google Calendar / Google Meet y formaliza la cita moviendo el lead a Cita Agendada.'
                  },
                  {
                    step: '05',
                    title: 'Asesor Humano & Cierre',
                    desc: 'Pausa de IA en 1 clic, notas internas privadas, atajos de teclado ( / ) con plantillas y etiquetas dinámicas (#VIP).'
                  },
                  {
                    step: '06',
                    title: 'Reactivación Drip Fríos',
                    desc: 'Si el lead no contesta, el motor de goteo envía toques a las 24h, 3d y 7d. Se cancela automáticamente en cuanto el cliente responde.'
                  }
                ].map((s) => (
                  <div
                    key={s.step}
                    className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex px-2 py-0.5 rounded bg-blue-600/15 text-blue-600 dark:text-blue-400 font-mono font-bold text-[10px]">
                        ETAPA {s.step}
                      </span>
                    </div>
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white pt-0.5">{s.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Visual Flow Architecture */}
              <div className="p-4 rounded-xl border border-blue-600/25 bg-blue-600/5 dark:bg-blue-950/20 space-y-2.5">
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 font-bold text-xs">
                  <Zap className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>Mapa de Ruta del Prospecto: De la Captación a la Venta</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">1. Entrada</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px] block leading-tight">
                      Anuncio en Redes, Web o Escaneo de Código QR físico.
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-blue-600 dark:text-blue-400 block">2. Conversación IA</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px] block leading-tight">
                      Gemini califica presupuesto e interés, agenda en Google Calendar o transfiere al asesor.
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-amber-600 dark:text-amber-400 block">3. ¿Sin Respuesta?</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px] block leading-tight">
                      Si el lead deja de contestar, el Follow-up Drip envía 3 toques (24h, 3d, 7d).
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 block">4. Cierre & CRM</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px] block leading-tight">
                      Cita confirmada, llamada con asesor y sincronización webhook a Odoo / Perfex CRM.
                    </span>
                  </div>
                </div>
              </div>

              {/* 5 High-Conversion Commercial Tools Guide */}
              <div className="space-y-3 pt-1">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Guía Práctica: Las 5 Herramientas Comerciales de Alta Conversión</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {/* Tool 1 */}
                  <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <QrCode className="w-4 h-4" />
                      </div>
                      <h5 className="font-bold text-slate-900 dark:text-white">1. Generador QR & Enlaces Inteligentes</h5>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Ubícalo en <strong>Hub de Conexiones &gt; Generador QR & Enlaces</strong>. Permite crear enlaces directos <code>wa.me</code> con mensaje prellenado y descargar códigos QR en SVG/PNG listos para imprimir en vitrinas, stands o material POP.
                    </p>
                  </div>

                  {/* Tool 2 */}
                  <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        <Lock className="w-4 h-4" />
                      </div>
                      <h5 className="font-bold text-slate-900 dark:text-white">2. Notas Internas Privadas de Asesor</h5>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      En la <strong>Bandeja en Vivo</strong>, cambia al modo <strong>Nota Interna</strong> para registrar comentarios confidenciales de equipo. Se muestran en color ámbar y <strong>NUNCA</strong> se envían al cliente ni a WhatsApp.
                    </p>
                  </div>

                  {/* Tool 3 */}
                  <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        <Zap className="w-4 h-4" />
                      </div>
                      <h5 className="font-bold text-slate-900 dark:text-white">3. Respuestas Rápidas con Atajos ( / )</h5>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Escribe <code className="text-blue-600 font-mono font-bold">/</code> en el chat para desplegar plantillas instantáneas (precios, horarios, cuentas bancarias). Las variables como <code>{'{nombre}'}</code> y <code>{'{empresa}'}</code> se autocompletan de inmediato.
                    </p>
                  </div>

                  {/* Tool 4 */}
                  <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                        <Tag className="w-4 h-4" />
                      </div>
                      <h5 className="font-bold text-slate-900 dark:text-white">4. Etiquetas (#Tags) & Filtros en Kanban</h5>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Clasifica prospectos con etiquetas visuales (<code>#VIP</code>, <code>#Urgente</code>, <code>#Inversionista</code>). Puedes asignarlas desde las tarjetas del Kanban o la Ficha CRM del chat, y filtrar el embudo por canal o tag.
                    </p>
                  </div>

                  {/* Tool 5 - Full Width */}
                  <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 md:col-span-2 space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          <Clock className="w-4 h-4" />
                        </div>
                        <h5 className="font-bold text-slate-900 dark:text-white">5. Automatización de Reactivación de Leads Fríos (Follow-up Drip)</h5>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                        Recupera hasta el 70% de prospectos inactivos
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Configúralo en <strong>Hub de Conexiones &gt; Reactivación Fríos (Drip)</strong>. Programa secuencias escalonadas con demoras en horas (24h, 3 días, 7 días).
                      <br />
                      <strong>Reglas de Seguridad Inteligentes:</strong> Se detiene automáticamente en el segundo en que el cliente vuelve a escribir, y excluye a quienes ya agendaron cita o ya compraron. En la Ficha CRM de cada prospecto tienes además el botón <em>"⚡ Disparar Siguiente Toque Ahora"</em> para forzar el reenganche en 1 clic.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: OUTBOX DESK & DETERMINISTIC SIGNALS */}
          {activeSection === 'outbox' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Send className="w-4 h-4 text-amber-500" />
                    <span>Bandeja de Aprobación (Outbox) y Escáner de Señales $0</span>
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Flujo de prospección ética y supervisada: la IA redacta el mensaje contextual, tú apruebas con 1 clic antes del envío.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 self-start sm:self-auto">
                  Inspirado en Arquitectura $0 Sellbird
                </span>
              </div>

              {/* Filosofía Operativa */}
              <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5 dark:bg-amber-950/20 space-y-2">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-bold text-xs">
                  <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>¿Por qué una Bandeja de Aprobación en lugar de envíos masivos a ciegas?</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Enviar mensajes masivos automatizados sin supervisión humana quema tus líneas de WhatsApp y genera tasas de respuesta inferiores al 2%. La <strong>Bandeja de Aprobación (Outbox)</strong> introduce un escritorio de decisión donde la IA realiza el trabajo pesado de análisis y redacción, pero tú mantienes el control absoluto con <strong>aprobación en un solo clic</strong>, edición en línea o descarte inmediato.
                </p>
              </div>

              {/* 3 Pasos del Flujo Outbox */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                  <span className="inline-flex px-2 py-0.5 rounded bg-blue-600/15 text-blue-600 dark:text-blue-400 font-mono font-bold text-[10px]">
                    PASO 1
                  </span>
                  <strong className="text-slate-900 dark:text-white block text-xs">
                    Descubrimiento &amp; Señales $0
                  </strong>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Localiza prospectos con <strong>OpenStreetMap (Overpass API Gratis)</strong> o Google Maps. El escáner web inspecciona el sitio del negocio sin consumir tokens de IA.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                  <span className="inline-flex px-2 py-0.5 rounded bg-purple-600/15 text-purple-600 dark:text-purple-400 font-mono font-bold text-[10px]">
                    PASO 2
                  </span>
                  <strong className="text-slate-900 dark:text-white block text-xs">
                    Redacción Hiper-Personalizada
                  </strong>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    La IA redacta un borrador citando el hallazgo exacto (ej. <em>"noté que invierten en Meta Ads pero aún no tienen botón directo a WhatsApp"</em>).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                  <span className="inline-flex px-2 py-0.5 rounded bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-[10px]">
                    PASO 3
                  </span>
                  <strong className="text-slate-900 dark:text-white block text-xs">
                    Decisión en 1 Clic &amp; Envíos Seguros
                  </strong>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Haz clic en <strong>[Aprobar y Enviar]</strong>, edita el texto si lo deseas o descarta el borrador. Los mensajes aprobados se despachan con intervalos seguros anti-bloqueo.
                  </p>
                </div>
              </div>

              {/* Escáner Determinístico de Señales */}
              <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-3">
                <h5 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span>Escáner Determinístico de Señales de Compra ($0 Costo en Tokens)</span>
                </h5>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  A diferencia de otras soluciones que gastan costosos tokens de OpenAI para leer páginas web, A4R ARM analiza el código fuente con expresiones regulares determinísticas en menos de 500ms:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span>Sin botón WhatsApp (`wa.me`)</span>
                    </span>
                    <p className="text-slate-500 dark:text-slate-400">
                      Oportunidad inmejorable: pierden clientes móviles. Tu mensaje les ofrece implementar el asistente de WhatsApp.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span>Sin sistema de citas online</span>
                    </span>
                    <p className="text-slate-500 dark:text-slate-400">
                      No tienen Calendly ni agendador. Tu agente les muestra cómo agendar citas automáticamente en Google Calendar.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>Píxel de Meta / Google Ads Activo</span>
                    </span>
                    <p className="text-slate-500 dark:text-slate-400">
                      Tienen presupuesto de marketing activo. Son prospectos de alta intención comercial que valoran mejorar el ROI de sus campañas.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>Identificación de Tomadores de Decisión</span>
                    </span>
                    <p className="text-slate-500 dark:text-slate-400">
                      Extrae nombres de fundadores, directores médicos o socios desde el aviso legal, footer o sección de equipo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: CHANNELS & ADS */}
          {activeSection === 'channels' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Guía Integral de Conexión: WhatsApp Cloud API, Meta Ads, Google Ads y TikTok Ads
                </h4>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  Aprende exactamente cómo viajan los prospectos desde tus anuncios y canales de mensajería hasta tu Pipeline Kanban, y cómo configurar cada integración paso a paso.
                </p>
              </div>

              {/* Visual Flow Diagram */}
              <div className="p-4 rounded-xl border border-blue-600/20 bg-blue-600/5 dark:bg-blue-950/20 space-y-2.5">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs">
                  <Zap className="w-4 h-4" />
                  <span>¿Cómo viaja un prospecto desde el anuncio hasta la IA? (Arquitectura de Webhooks)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-[11px] pt-1">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block">1. Prospecto Interactúa</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px]">
                      Escribe a WhatsApp o llena formulario en Meta, Google o TikTok Ads.
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
                    <span className="font-bold text-blue-600 dark:text-blue-400 block">2. Webhook HTTPS</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px]">
                      La plataforma dispara un POST en &lt; 2 seg a tu servidor con los datos.
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 block">3. Pipeline Kanban</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px]">
                      Se crea la ficha en <em>Nuevo Prospecto</em> con canal, teléfono y campaña.
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
                    <span className="font-bold text-purple-600 dark:text-purple-400 block">4. IA / Asesor Humano</span>
                    <span className="text-slate-500 dark:text-slate-400 text-[10px]">
                      Gemini 4 responde al instante o notifica al equipo comercial.
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {/* 1. WhatsApp Cloud API & Coexistence */}
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-emerald-500" />
                      <span>1. WhatsApp Cloud API Oficial + Modo Coexistencia Móvil</span>
                    </h5>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      100% Oficial · Sin Riesgo de Baneo
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    A diferencia de extensiones no oficiales que escanean códigos QR y provocan el bloqueo del número por Meta, A4R ARM utiliza la <strong>API Oficial de Meta en la Nube</strong>.
                  </p>
                  
                  <div className="p-3 rounded-lg bg-blue-600/5 dark:bg-blue-950/20 border border-blue-600/20 space-y-1">
                    <strong className="text-blue-700 dark:text-blue-300 text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>¿Qué es y cómo funciona el Modo Coexistencia?</span>
                    </strong>
                    <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                      El <strong>Modo Coexistencia</strong> te permite tener el número conectado a los servidores de Meta para que la IA responda textos y agende citas 24/7 de forma autónoma, <em>mientras tú o tu secretaria mantienen la aplicación física de WhatsApp Business instalada en el teléfono celular</em> para enviar notas de voz humanas, ver los chats en tiempo real o contestar llamadas telefónicas.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <strong className="text-slate-800 dark:text-slate-200 block text-xs">Paso a paso en developers.facebook.com:</strong>
                    <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 dark:text-slate-300">
                      <li>
                        Inicia sesión en <strong>developers.facebook.com</strong> con tu cuenta de Facebook y haz clic en <strong>Crear App</strong> &gt; Tipo <strong>Negocios</strong>.
                      </li>
                      <li>
                        En el panel de la App, agrega el producto <strong>WhatsApp</strong> y ve a <strong>Configuración de la API</strong>.
                      </li>
                      <li>
                        Copia tu <code>Phone Number ID</code> (ID del número de teléfono) y tu <code>WABA ID</code> (ID de la cuenta de WhatsApp Business). Pégalos en la pestaña <strong>Hub de Conexiones</strong> de tu panel.
                      </li>
                      <li>
                        <strong>Generar Token Permanente:</strong> En el Business Manager de Meta (<code>business.facebook.com</code>), ve a <em>Configuración del Negocio &gt; Usuarios del Sistema</em>, crea un usuario Administrador y genera un token con los permisos <code>whatsapp_business_messaging</code> y <code>whatsapp_business_management</code>. Pégalo en el campo <em>Token de Acceso Permanente</em>.
                      </li>
                      <li>
                        <strong>Configurar el Webhook de Meta:</strong> En developers.facebook.com ve a <em>WhatsApp &gt; Configuración &gt; Webhook</em>. Haz clic en <em>Editar</em>:
                        <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px]">
                          <li><strong>Callback URL:</strong> Pega la URL que figura en tu Hub (ej. <code>https://tudominio.com/api/webhook/meta</code>).</li>
                          <li><strong>Verify Token:</strong> Pega tu token de verificación (ej. <code>a4r_arm_token_2026</code>).</li>
                          <li>Pulsa <em>Verificar y Guardar</em> y luego suscríbete al campo <code>messages</code>.</li>
                        </ul>
                      </li>
                    </ol>
                  </div>
                </div>

                {/* 2. Meta Lead Ads */}
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-blue-500" />
                      <span>2. Meta Ads (Facebook &amp; Instagram Lead Ads / Click-to-WhatsApp)</span>
                    </h5>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      Campañas de Mensajes y Formularios
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    Puedes conectar tus campañas de publicidad de Meta de dos formas complementarias:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                      <strong className="text-slate-900 dark:text-white text-xs block">Opción A: Anuncios Click-to-WhatsApp</strong>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        En el Administrador de Anuncios de Meta, crea una campaña con objetivo <strong>Interacción &gt; Mensajes</strong> y selecciona tu número de WhatsApp. Cuando el usuario hace clic en el anuncio, se le abre WhatsApp en su teléfono con un mensaje inicial predeterminado. Al enviarlo, entra directo a la bandeja y la IA le responde al instante.
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                      <strong className="text-slate-900 dark:text-white text-xs block">Opción B: Formularios Instantáneos (Lead Ads)</strong>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        El usuario llena un formulario sin salir de Facebook/Instagram. Para recibirlo en tiempo real, conecta el Webhook de Meta Leads al endpoint:
                        <code className="block mt-1 p-1 bg-slate-100 dark:bg-slate-900 rounded font-mono text-[10px] text-blue-600">
                          https://tudominio.com/api/webhook/meta-ads
                        </code>
                        Verify Token: <code>a4r_meta_ads_2026</code>. Al enviarse el formulario, se crea el lead en el CRM automáticamente.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. Google Ads */}
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Target className="w-4 h-4 text-rose-500" />
                      <span>3. Google Ads (Formularios de Búsqueda y Performance Max)</span>
                    </h5>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                      Lead Form Extension Webhook
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    En Google Ads puedes captar prospectos directamente en los resultados de búsqueda de Google sin que el usuario tenga que esperar a que cargue una página web externa.
                  </p>
                  <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 dark:text-slate-300">
                    <li>
                      Ingresa a tu cuenta de <strong>Google Ads</strong> (<code>ads.google.com</code>).
                    </li>
                    <li>
                      En el menú lateral, dirígete a <strong>Campañas &gt; Recursos (Assets) &gt; Formulario de clientes potenciales</strong>.
                    </li>
                    <li>
                      Crea o edita tu formulario de contacto (Nombre, Teléfono, Correo, Servicio deseado).
                    </li>
                    <li>
                      Despliega la sección <strong>Opciones de entrega de clientes potenciales (Opciones avanzadas)</strong> y marca <strong>Exportar clientes potenciales mediante webhook</strong>.
                    </li>
                    <li>
                      Completa los dos campos requeridos:
                      <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px]">
                        <li>
                          <strong>URL del Webhook:</strong> Pega tu URL del Hub de Conexiones: <code>https://tudominio.com/api/webhook/google-ads</code>.
                        </li>
                        <li>
                          <strong>Clave (Google Ads Key):</strong> Pega tu clave de seguridad configurada en el sistema (ej. <code>a4r_google_key_2026</code>).
                        </li>
                      </ul>
                    </li>
                    <li>
                      Haz clic en <strong>Enviar datos de prueba</strong> en Google Ads. Abre tu Pipeline Kanban y verás al prospecto de prueba de Google Ads registrado de inmediato en la columna <em>Nuevo Prospecto</em>.
                    </li>
                  </ol>
                </div>

                {/* 4. TikTok Ads */}
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Video className="w-4 h-4 text-cyan-500" />
                      <span>4. TikTok Ads (TikTok Lead Generation &amp; Instant Forms)</span>
                    </h5>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                      Formularios de Video en Pantalla Completa
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    Ideal para captar pacientes odontológicos, clientes de ópticas, sesiones de fotos o talleres mecánicos que ven tus videos promocionales en TikTok.
                  </p>
                  <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 dark:text-slate-300">
                    <li>
                      Ingresa a <strong>TikTok Ads Manager</strong> (<code>ads.tiktok.com</code>).
                    </li>
                    <li>
                      Dirígete a <strong>Herramientas (Tools) &gt; Páginas Instantáneas / Formularios de Clientes Potenciales</strong>.
                    </li>
                    <li>
                      En la configuración de tu formulario instantáneo, ve a la pestaña <strong>Entrega de Datos / Webhook (Webhook Delivery)</strong>.
                    </li>
                    <li>
                      Pega tu endpoint de TikTok del Hub de Conexiones:
                      <code className="block mt-1 p-1 bg-slate-100 dark:bg-slate-900 rounded font-mono text-[10px] text-cyan-600">
                        https://tudominio.com/api/webhook/tiktok-ads
                      </code>
                    </li>
                    <li>
                      Guarda los cambios. Cuando un usuario toque el botón "Registrarme" en tu video de TikTok, sus datos entrarán en menos de 2 segundos a tu Kanban centralizado etiquetados con el icono de TikTok.
                    </li>
                  </ol>
                </div>

                {/* 5. Web Widget */}
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30] space-y-2">
                  <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    <span>5. Widget Web Embebido (Botón Flotante WhatsApp o Chat Web IA)</span>
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    En el <strong>Hub de Conexiones &gt; Widget &amp; Botón Web</strong>, personaliza el color de la marca, posición en pantalla, mensaje de saludo inicial y modo de operación (Botón a WhatsApp directo o Chatbot Web interactivo). Copia la línea única de código:
                  </p>
                  <code className="block p-2 bg-slate-100 dark:bg-slate-900 rounded font-mono text-[11px] text-slate-800 dark:text-slate-200 overflow-x-auto">
                    &lt;script src="https://tudominio.com/widget.js" data-tenant="tu-id" async&gt;&lt;/script&gt;
                  </code>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Pégala antes de la etiqueta de cierre <code>&lt;/body&gt;</code> en tu sitio WordPress, Elementor, Shopify, Tiendanube o código HTML personalizado.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: PROSPECTOR WEB & GOOGLE MAPS API */}
          {activeSection === 'prospector' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-amber-500" />
                    <span>Módulo Prospectador Web (Outbound) y Configuración de Google Maps API</span>
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Guía completa para reactivar listas inactivas, prospectar negocios en Google Maps y redes sociales, y configurar tu API Key.
                  </p>
                </div>
              </div>

              {/* Inbound vs Outbound Architectural Concept */}
              <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5 dark:bg-amber-950/20 space-y-2">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-bold text-xs">
                  <Workflow className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>División de la Plataforma en 2 Grandes Apartados Operativos</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-blue-600 dark:text-blue-400 block">
                      1. Asesor Comercial (Inbound)
                    </span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Atiende a prospectos que <strong>ya llegan</strong> por anuncios de Meta Ads, Google Ads, TikTok o mensajes a WhatsApp y Web. Supervisa las conversaciones en vivo, permite tomar el control humano con 1 clic, crear notas internas confidenciales, usar atajos <code>/</code> y agendar en Google Calendar.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-bold text-amber-600 dark:text-amber-400 block">
                      2. Prospectador Web (Outbound &amp; Reactivación)
                    </span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Dedicado a <strong>salir a buscar clientes proactivamente</strong> y reactivar bases de datos pasadas. Integra buscador de comercios en Google Maps B2B, prospección en LinkedIn e Instagram, biblioteca de guiones por nicho y tareas programadas con retardo anti-bloqueo.
                    </p>
                  </div>
                </div>
              </div>

              {/* Motor OSM $0 vs Google Maps Engine */}
              <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-600 text-white shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                      Nuevo: Motor Dual de Búsqueda de Negocios (OpenStreetMap $0 vs Google Maps)
                    </h5>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Elige la fuente de prospección ideal según tus requerimientos y presupuesto:
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">RECOMENDADO</span>
                      <span>🌍 OpenStreetMap / Overpass ($0 Gratis)</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong>Costo $0 absoluto:</strong> No requiere tarjeta de crédito, no requiere crear cuenta de Google Cloud y no consume saldo. Consulta la base de datos abierta mundial de comercios por ciudad y nicho.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold text-[10px]">OFICIAL</span>
                      <span>📍 Google Maps Places API</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Extrae directamente los datos de Google Maps con valoraciones ⭐, número de reseñas y direcciones oficiales. Utiliza tu propia API Key con el crédito gratuito de $200 USD/mes de Google Cloud.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dónde colocar la API Key de Google Maps */}
              <div className="p-4 rounded-xl border border-blue-600/25 bg-blue-600/5 dark:bg-blue-950/20 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-600 text-white shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                      ¿Dónde Colocar y Configurar la API Key de Google Maps?
                    </h5>
                    <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold">
                      Tienes 2 ubicaciones sincronizadas en la plataforma:
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">1</span>
                      <span>En el Hub de Conexiones</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      En el menú lateral izquierdo, haz clic en <strong>Hub de Conexiones</strong>. En el directorio izquierdo, selecciona la pestaña <strong>Google Maps Places API</strong>. Pega tu clave de API (empieza por <code>AIzaSy...</code>) y haz clic en <strong>Guardar Clave</strong>.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] flex items-center justify-center font-bold">2</span>
                      <span>En el Propio Prospectador Web</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Entra al menú <strong>Prospectador Web ➔ pestaña Búsqueda Google Maps &amp; Redes</strong>. En el banner superior azul, haz clic en el botón <strong>⚙️ Configurar Google API Key</strong>, escribe tu clave y haz clic en <strong>Guardar</strong>.
                    </p>
                  </div>
                </div>

                {/* Free $200 USD Tier Explanation */}
                <div className="p-3 rounded-lg bg-white/80 dark:bg-[#0D121C] border border-slate-200 dark:border-slate-800 text-[11px] space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Beneficio: $200 USD de Crédito Gratuito Recurrente de Google Cloud</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Google Cloud incluye <strong>$200 USD de crédito libre todos los meses</strong> en cualquier cuenta de facturación registrada. Una consulta a la API de Places cuesta solo $0.032 USD, lo que significa que puedes realizar entre <strong>5,000 y 10,000 búsquedas de negocios mensuales de manera 100% gratuita</strong> sin pagar nada.
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 italic">
                    *Si aún no tienes tu clave de Google Cloud, el Prospectador opera de forma totalmente funcional en <strong>Modo Local B2B</strong> con una base de datos de comercios y desarrollos verificados.
                  </p>
                </div>
              </div>

              {/* Guía de las 4 herramientas del Prospectador */}
              <div className="space-y-3 pt-1">
                <h5 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Las 4 Herramientas del Prospectador Web</span>
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {/* Tool 1 */}
                  <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-blue-500" />
                      <span>1. Reactivador de Bases de Datos Pasadas</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Carga archivos CSV, Excel o listas pegadas de clientes antiguos. La plataforma mapea automáticamente nombre, teléfono y ciudad, y te permite seleccionar a quiénes reactivar con un guion personalizado de reenganche.
                    </p>
                  </div>

                  {/* Tool 2 */}
                  <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-500" />
                      <span>2. Buscador Google Maps B2B &amp; Redes</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Filtra por nicho (Barberías, Clínicas Dentales, Inmobiliarias, Talleres) y ciudad. Extrae teléfonos, valoraciones ⭐ y direcciones con botón directo a WhatsApp. Además, incluye generador de búsquedas booleanas para LinkedIn e Instagram.
                    </p>
                  </div>

                  {/* Tool 3 */}
                  <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-purple-500" />
                      <span>3. Biblioteca de Guiones (Playbooks)</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Plantillas comerciales probadas para barberías, preventas inmobiliarias, citas médicas y servicios B2B. Editor con variables dinámicas que se autocompletan en tiempo real (<code>{'{nombre}'}</code>, <code>{'{empresa}'}</code>, <code>{'{nicho}'}</code>, <code>{'{ciudad}'}</code>).
                    </p>
                  </div>

                  {/* Tool 4 */}
                  <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-1.5">
                    <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-500" />
                      <span>4. Tareas Programadas &amp; Cadencia Anti-Bloqueo</span>
                    </strong>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Envío automatizado de mensajes con retardo aleatorio de seguridad (entre 45 y 120 segundos) para simular comportamiento humano y proteger tus números de WhatsApp contra bloqueos. Incluye log de envíos en tiempo real.
                    </p>
                  </div>
                </div>

                {/* Transfer to Inbound note */}
                <div className="p-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">
                      Transferencia en 1 Clic al Asesor Comercial (Pipeline Inbound)
                    </span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      Cada prospecto o negocio localizado cuenta con el botón <strong>"➕ Transferir a Asesor Comercial"</strong>. Al presionarlo, el contacto se inyecta directamente en la Bandeja Omnicanal en Vivo con la etiqueta <code>#Prospectado</code> para que el asesor continúe la conversación y cierre la venta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: AGENT TRAINING */}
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
                    En la pestaña <strong>Estudio del Agente</strong>, redacta o pega la descripción de tu empresa, ubicación, horarios, lista de productos/servicios, precios, métodos de pago y promociones. Cuando cambies un precio y pulses <strong>Guardar Configuración</strong>, el agente lo aplicará de inmediato en todas las conversaciones.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#161F30]">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    2. Preguntas Frecuentes (FAQs) Ilimitadas
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300">
                    Usa el botón <strong>+ Agregar FAQ</strong> para añadir tantas preguntas y respuestas oficiales como necesites (requisitos, garantías, ubicación, tiempos de entrega, financiamiento, etc.).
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
                    <Bot className="w-4 h-4 text-blue-600" />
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
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            Entendido, Cerrar Manual
          </button>
        </div>
      </div>
    </div>
  );
};
