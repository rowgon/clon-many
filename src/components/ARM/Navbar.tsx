import React from 'react';
import { 
  Inbox, 
  Kanban, 
  Sparkles, 
  Share2, 
  Sun, 
  Moon, 
  Bot, 
  Building2,
  CheckCircle2,
  AlertCircle,
  BookOpen
} from 'lucide-react';
import { TenantSettings } from '../../types/arm';

interface NavbarProps {
  activeTab: 'inbox' | 'pipeline' | 'agent' | 'integrations';
  setActiveTab: (tab: 'inbox' | 'pipeline' | 'agent' | 'integrations') => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  settings: TenantSettings;
  leadsCount: number;
  unreadCount?: number;
  onOpenManual?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isDark,
  setIsDark,
  settings,
  leadsCount,
  unreadCount = 0,
  onOpenManual
}) => {
  const isRealEstate = settings.specialization === 'real_estate_mexico';

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-300 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20">
              <Bot className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-lg text-slate-900 dark:text-white">
                  ChatNova <span className="text-amber-500 dark:text-amber-400 font-black">ARM</span>
                </span>
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${
                  isRealEstate 
                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' 
                    : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
                }`}>
                  {isRealEstate ? '🏢 Inmobiliaria MX & US' : '🚀 Multi-Nicho LatAm'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                {settings.agent.businessName || settings.name} · Gemini 2.5 Flash
              </p>
            </div>
          </div>

          {/* Clean 4-Pill Navigation */}
          <nav className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('inbox')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all relative ${
                activeTab === 'inbox'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Inbox className="w-4 h-4 text-blue-500" />
              <span>Bandeja</span>
              {unreadCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('pipeline')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'pipeline'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Kanban className="w-4 h-4 text-amber-500" />
              <span>Pipeline ARM</span>
              <span className="text-xs px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono">
                {leadsCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('agent')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'agent'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Estudio IA</span>
            </button>

            <button
              onClick={() => setActiveTab('integrations')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'integrations'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Share2 className="w-4 h-4 text-emerald-500" />
              <span>Conexiones</span>
            </button>
          </nav>

          {/* Right Controls: Status & Theme */}
          <div className="flex items-center gap-3">
            {/* Quick Status Pill */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-medium border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>IA Activa</span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-slate-500 dark:text-slate-400">
                {settings.crm.crmType === 'odoo' ? 'Odoo Sync' : settings.crm.crmType === 'perfex' ? 'Perfex Sync' : 'Webhook Sync'}
              </span>
            </div>

            {/* Manual & Guía Button */}
            {onOpenManual && (
              <button
                onClick={onOpenManual}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 transition-all shadow-sm"
                title="Abrir Manual Operativo y Guía de Configuración"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span className="hidden sm:inline">Guía & Manual</span>
                <span className="sm:hidden">Guía</span>
              </button>
            )}

            {/* Dark/Light mode toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
