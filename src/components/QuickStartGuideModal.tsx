import React from 'react';
import {
  X,
  MessageSquare,
  Calendar,
  Brain,
  Rocket,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface QuickStartGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToStep: (stepTab: 'channels' | 'integrations' | 'training' | 'canvas') => void;
}

export const QuickStartGuideModal: React.FC<QuickStartGuideModalProps> = ({
  isOpen,
  onClose,
  onNavigateToStep,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white shadow-md">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Guía de Inicio Rápido: Configura tu Asistente Virtual
              </h3>
              <p className="text-xs text-slate-400">
                Tu asistente trabajando las 24 horas del día en 4 sencillos pasos.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-5">
          {/* Intro Banner */}
          <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/40 text-xs text-indigo-200 leading-relaxed">
            ¡Bienvenido a tu nueva plataforma de automatización! No necesitas ser un experto en tecnología. Nosotros nos encargamos de las APIs, Webhooks y Google Cloud por detrás. Sigue estos 4 pasos guiados:
          </div>

          {/* Paso 1 */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                  1
                </span>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Paso 1: Conecta tu WhatsApp y Redes Sociales
                </h4>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToStep('channels');
                }}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                <span>Ir a Canales</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pl-8">
              Ve a la sección <strong>&quot;Canales&quot;</strong> y haz clic en <strong>&quot;Conectar con Facebook&quot;</strong>. Selecciona tu Página de Facebook, tu cuenta de Instagram y tu número de WhatsApp Business.
            </p>
          </div>

          {/* Paso 2 */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-sky-600/20 text-sky-400 flex items-center justify-center font-bold text-xs">
                  2
                </span>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sky-400" />
                  Paso 2: Conecta tu Calendario y Correo (Google)
                </h4>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToStep('integrations');
                }}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                <span>Ir a Integraciones</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pl-8">
              En <strong>&quot;Integraciones&quot;</strong>, haz clic en <strong>&quot;Iniciar sesión con Google&quot;</strong> para que tu asistente sepa qué espacios tienes libres cada día y envíe correos de confirmación inmediatos.
            </p>
          </div>

          {/* Paso 3 */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold text-xs">
                  3
                </span>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  Paso 3: Entrena a tu Asistente (Base de Conocimientos)
                </h4>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToStep('training');
                }}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                <span>Ir a Entrenamiento</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pl-8">
              Completa los 4 campos: Nombre de empresa, Tono de voz, Precios y Servicios, y las 5 preguntas frecuentes. Pruébalo en vivo en la ventana de chat contigua.
            </p>
          </div>

          {/* Paso 4 */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                  4
                </span>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-emerald-400" />
                  Paso 4: Activa tu Flujo de Seguimiento y Publica
                </h4>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToStep('canvas');
                }}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                <span>Ir al Flow Builder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pl-8">
              Elige tu plantilla en el <strong>Constructor de Flujos</strong> (ej. <em>Journey 35 días</em>), revisa los textos y pulsa el botón <strong>&quot;Publicar&quot;</strong> en la esquina superior derecha.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs">
          <span className="text-slate-400">¿Listo para comenzar a agendar citas en piloto automático?</span>
          <button
            onClick={() => {
              onClose();
              onNavigateToStep('channels');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            Comenzar con Paso 1
          </button>
        </div>
      </div>
    </div>
  );
};
