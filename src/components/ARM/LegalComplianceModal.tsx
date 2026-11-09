import React, { useState } from 'react';
import {
  ShieldCheck,
  Bot,
  Lock,
  Cookie,
  FileText,
  X,
  CheckCircle2,
  UserCheck,
  Database,
  AlertTriangle
} from 'lucide-react';

export type LegalTabId = 'ai_policy' | 'privacy' | 'cookies' | 'terms';

interface LegalComplianceModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTabId;
  brandName?: string;
  specialization?: 'real_estate_mexico' | 'general_agency';
  cookieConsentStatus?: 'all' | 'essential' | null;
  onUpdateCookieConsent?: (status: 'all' | 'essential') => void;
}

export const LegalComplianceModal: React.FC<LegalComplianceModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'ai_policy',
  brandName = 'ChatNova ARM',
  specialization = 'real_estate_mexico',
  cookieConsentStatus = 'all',
  onUpdateCookieConsent
}) => {
  const [activeTab, setActiveTab] = useState<LegalTabId>(initialTab);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(cookieConsentStatus === 'all');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const isRealEstate = specialization === 'real_estate_mexico';

  const handleSavePreferences = (mode: 'all' | 'essential') => {
    setAnalyticsEnabled(mode === 'all');
    if (onUpdateCookieConsent) {
      onUpdateCookieConsent(mode);
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-[#0D131F]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3
                id="legal-modal-title"
                className="font-bold text-sm text-slate-900 dark:text-white truncate"
              >
                Centro Legal, Privacidad y Transparencia de IA · {brandName}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Cumplimiento normativo de protección de datos, cookies y ética en Inteligencia Artificial
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Cerrar centro legal"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 px-5 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] overflow-x-auto">
          {[
            { id: 'ai_policy', label: '1. Transparencia y Uso de IA', icon: Bot },
            { id: 'privacy', label: '2. Política de Privacidad y Datos', icon: Lock },
            { id: 'cookies', label: '3. Política y Gestión de Cookies', icon: Cookie },
            { id: 'terms', label: '4. Términos del Servicio', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as LegalTabId)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          {/* TAB 1: AI TRANSPARENCY & COMPLIANCE */}
          {activeTab === 'ai_policy' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
                <Bot className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    Declaración de Uso de Inteligencia Artificial Generativa
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    En cumplimiento con los estándares internacionales de transparencia en IA (EU AI Act, lineamientos de la FTC y leyes de protección al consumidor en México, EE.UU. y Latinoamérica), informamos que <strong>{brandName}</strong> utiliza modelos de lenguaje avanzados (<strong>Google Gemini 2.5 Flash</strong> a través de Google AI Studio) para la atención comercial automatizada, cualificación de prospectos y agendamiento de citas.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    <UserCheck className="w-4 h-4 text-emerald-500" />
                    <span>Supervisión Humana (Human-in-the-Loop)</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    Todo usuario o prospecto tiene derecho a solicitar atención por parte de un asesor humano en cualquier momento escribiendo <em>"hablar con un asesor"</em> o equivalente. El sistema pausa automáticamente la IA (<code>aiPaused = true</code>) y transfiere el expediente al equipo humano.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    <Database className="w-4 h-4 text-blue-500" />
                    <span>Aislamiento de Contexto y Cero Fuga de Datos</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    La información de cada empresa (catálogo, precios, FAQs y conversaciones) se procesa en un entorno de base de datos físicamente aislado. Los datos de un cliente <strong>jamás</strong> se utilizan para responder ni entrenar agentes de otros clientes.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-2">
                <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Alcance y Limitaciones de las Respuestas de la IA</span>
                </h5>
                <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                  <li>
                    <strong>Anclaje al Catálogo Oficial (Grounding):</strong> El agente de IA está instruido estrictamente para responder basándose en el Brief Corporativo, Catálogo de Precios y Preguntas Frecuentes suministrados por la empresa titular de la cuenta.
                  </li>
                  <li>
                    <strong>Carácter Informativo y Pre-Comercial:</strong> Las cotizaciones preliminares, simulaciones de retorno de inversión (ROI){isRealEstate ? ', disponibilidad de lotes o unidades inmobiliarias' : ' o presupuestos de servicios clínicos/profesionales'} generados en el chat tienen carácter orientativo y están sujetos a confirmación formal en la cita o contrato definitivo.
                  </li>
                  <li>
                    <strong>Seguridad contra Manipulación de Prompts (OWASP LLM01):</strong> El motor cuenta con filtros de validación en el servidor para rechazar instrucciones maliciosas que intenten alterar las reglas comerciales o extraer información interna.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: PRIVACY & DATA PROTECTION */}
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Política de Privacidad y Protección de Datos Personales
                </h4>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Última actualización: Noviembre 2026 · Cumplimiento con LFPDPPP (México), CCPA (EE.UU.), GDPR (UE) y normativas de privacidad de Latinoamérica.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    1. Datos Recopilados y Finalidad Específica
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Recopilamos únicamente los datos indispensables para la gestión comercial y agendamiento solicitados por el titular: <strong>Nombre completo, número telefónico / WhatsApp, correo electrónico, preferencias de inversión/presupuesto y fecha de cita</strong>. No recolectamos datos financieros sensibles ni números de tarjetas de crédito dentro del chat.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    2. Arquitectura de Aislamiento Físico (Database-per-Tenant)
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Cada organización cliente opera sobre una instancia de base de datos dedicada e independiente con respaldos automáticos verificados. El acceso a cada expediente exige autenticación verificada por rol, impidiendo cualquier acceso cruzado entre cuentas (protección anti-IDOR).
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    3. Integraciones con Terceros Autorizados
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Los datos se transmiten exclusivamente a los canales y sistemas que el cliente haya conectado expresamente: <strong>Meta Cloud API Oficial (WhatsApp / Instagram / Messenger)</strong>, <strong>Google Calendar</strong> para agendamiento de sesiones, y el <strong>CRM propio de la empresa (Odoo, Perfex CRM o Webhook privado)</strong> mediante conexiones HTTPS seguras.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    4. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Cualquier usuario puede solicitar en cualquier momento la exportación, corrección o eliminación definitiva de sus datos personales y de su historial conversacional solicitándolo directamente en el chat o al responsable de privacidad de la cuenta.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COOKIE POLICY & INTERACTIVE CONSENT */}
          {activeTab === 'cookies' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Política de Cookies y Gestión de Consentimiento
                </h4>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Puedes revisar y modificar tus preferencias de cookies y almacenamiento local en cualquier momento desde este panel.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        Cookies Técnicas y de Seguridad Estrictamente Necesarias
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                        Siempre Activas
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      Indispensables para mantener tu sesión autenticada segura (cookie <code>HttpOnly; SameSite=Lax</code>), recordar el tema visual (modo oscuro/claro) y almacenar el estado de tu consentimiento legal. No rastrean tu actividad en otros sitios.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        Cookies de Atribución de Campañas (Meta Ads, Google Ads, TikTok) y Telemetría IA
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      Permiten medir la velocidad de respuesta del agente IA (Speed-to-Lead) y asociar correctamente los prospectos entrantes con la campaña publicitaria de origen en el Widget Web.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(e) => handleSavePreferences(e.target.checked ? 'all' : 'essential')}
                    className="w-4 h-4 accent-amber-500 rounded cursor-pointer mt-1 shrink-0"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSavePreferences('all')}
                    className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all cursor-pointer"
                  >
                    Aceptar Todas las Cookies
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSavePreferences('essential')}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs transition-all cursor-pointer"
                  >
                    Guardar Solo Esenciales
                  </button>
                </div>

                {savedNotice && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Preferencias de cookies actualizadas</span>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: TERMS OF SERVICE */}
          {activeTab === 'terms' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Términos y Condiciones de Uso de la Plataforma ARM
                </h4>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Condiciones operativas para empresas, desarrolladoras inmobiliarias y usuarios autorizados.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    1. Uso Autorizado de WhatsApp Business Cloud API y Meta
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    La cuenta cliente se compromete a utilizar la conexión oficial con Meta Cloud API exclusivamente para responder a prospectos que hayan iniciado contacto o hayan otorgado su consentimiento expreso (Opt-In) en formularios web o anuncios de Meta/Google/TikTok, quedando prohibido el envío de spam masivo no solicitado.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    2. Exactitud del Entrenamiento Comercial
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Cada empresa es titular y responsable de los precios, promociones, preguntas frecuentes y disponibilidad horaria configurados en su Estudio del Agente.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151D2C] space-y-1.5">
                  <h5 className="font-bold text-slate-900 dark:text-white">
                    3. Custodia de Credenciales y Seguridad
                  </h5>
                  <p className="text-slate-600 dark:text-slate-300">
                    Las credenciales de acceso y tokens de API son personales e intransferibles. El sistema registra eventos de seguridad y bloquea automáticamente intentos de acceso por fuerza bruta o peticiones SSRF hacia redes privadas.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D131F] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Protección criptográfica de sesión · Aislamiento físico por cliente · Transparencia IA</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-bold text-xs transition-all cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
