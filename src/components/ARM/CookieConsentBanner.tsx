import React from 'react';
import { Cookie, Bot, ShieldCheck, Settings } from 'lucide-react';
import { LegalTabId } from './LegalComplianceModal';

interface CookieConsentBannerProps {
  visible: boolean;
  brandName?: string;
  onAcceptAll: () => void;
  onAcceptEssential: () => void;
  onOpenLegalModal: (tab: LegalTabId) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  visible,
  brandName = 'ChatNova ARM',
  onAcceptAll,
  onAcceptEssential,
  onOpenLegalModal
}) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies y transparencia de Inteligencia Artificial"
      className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto pointer-events-auto rounded-2xl bg-white/95 dark:bg-[#111722]/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 shrink-0 mt-0.5">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                Consentimiento de Cookies, Privacidad y Transparencia de IA
              </h4>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
                <Bot className="w-3 h-3" />
                <span>Gemini 2.5 Supervisado</span>
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              En <strong>{brandName}</strong> utilizamos cookies técnicas esenciales para la seguridad de tu sesión aislada y tecnologías de <strong>Inteligencia Artificial Generativa</strong> para la atención y cualificación comercial asistida. Puedes consultar nuestra{' '}
              <button
                type="button"
                onClick={() => onOpenLegalModal('ai_policy')}
                className="underline font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 cursor-pointer"
              >
                Política de Transparencia de IA
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onOpenLegalModal('privacy')}
                className="underline font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 cursor-pointer"
              >
                Política de Privacidad
              </button>{' '}
              y{' '}
              <button
                type="button"
                onClick={() => onOpenLegalModal('cookies')}
                className="underline font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 cursor-pointer"
              >
                Política de Cookies
              </button>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenLegalModal('cookies')}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Configurar</span>
          </button>
          <button
            type="button"
            onClick={onAcceptEssential}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition-all cursor-pointer"
          >
            Solo Esenciales
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Aceptar y Continuar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
