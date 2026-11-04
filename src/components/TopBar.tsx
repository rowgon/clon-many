import React from 'react';
import {
  Download,
  Layers,
  MessageSquare,
  Calendar,
  Cloud,
  Share2,
  Brain,
  Rocket,
  FileText,
} from 'lucide-react';

export type AppTab =
  | 'canvas'
  | 'simulator'
  | 'channels'
  | 'hsm'
  | 'integrations'
  | 'training'
  | 'crm'
  | 'architecture';

interface TopBarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenExport: () => void;
  onOpenGuide: () => void;
  activeTenantName: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  setActiveTab,
  onOpenExport,
  onOpenGuide,
  activeTenantName,
}) => {
  return (
    <header className="flex items-center justify-between gap-6 px-6 py-3 border-b border-[#DEDEDE]/15 bg-[#202123]/95 backdrop-blur-md sticky top-0 z-50">
      {/* Zone 1: Brand Wordmark (Single text element in display face) */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FCDD27] via-indigo-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
          <Layers className="w-4 h-4" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
          FlowStack AI
        </span>
        <span className="text-xs text-slate-500 whitespace-nowrap hidden sm:inline">
          · {activeTenantName}
        </span>
      </div>

      {/* Zone 2: Navigation Links (Single-line, clean links with hover underline) */}
      <nav className="hidden xl:flex items-center gap-6 text-xs font-medium text-[#B8CDDE]">
        <button
          onClick={() => setActiveTab('canvas')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'canvas'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Flow Builder</span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'simulator'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Simulador AI Studio</span>
        </button>

        <button
          onClick={() => setActiveTab('channels')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'channels'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Canales (Meta)</span>
        </button>

        <button
          onClick={() => setActiveTab('hsm')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'hsm'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-purple-400" />
          <span>Plantillas HSM Meta</span>
        </button>

        <button
          onClick={() => setActiveTab('integrations')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'integrations'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Integraciones (Google)</span>
        </button>

        <button
          onClick={() => setActiveTab('training')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'training'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <Brain className="w-3.5 h-3.5" />
          <span>Entrenamiento IA</span>
        </button>

        <button
          onClick={() => setActiveTab('crm')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'crm'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Citas CRM</span>
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'architecture'
              ? 'text-white border-b-2 border-indigo-500 font-semibold'
              : 'hover:text-slate-200'
          }`}
        >
          <Cloud className="w-3.5 h-3.5" />
          <span>Google Cloud Stack</span>
        </button>
      </nav>

      {/* Zone 3: Actions */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          onClick={onOpenGuide}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:text-white bg-indigo-950/60 border border-indigo-700/60 rounded-lg hover:bg-indigo-900/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Rocket className="w-3.5 h-3.5 text-indigo-400" />
          <span>Guía de Inicio (4 Pasos)</span>
        </button>

        <button
          onClick={onOpenExport}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#FCDD27] text-[#202123] rounded-lg hover:bg-[#ffe347] transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Exportar Stack</span>
        </button>
      </div>
    </header>
  );
};
