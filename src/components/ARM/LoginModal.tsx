import React, { useState } from 'react';
import {
  Lock,
  X,
  ArrowRight,
  ShieldCheck,
  Building2,
  KeyRound,
  Sparkles
} from 'lucide-react';
import { TenantAccountSummary, AuthSession } from '../../types/arm';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  session?: AuthSession | null;
  tenants?: TenantAccountSummary[];
  onLogin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLogin
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleQuickFill = (fillEmail: string, fillPass: string) => {
    setEmail(fillEmail);
    setPassword(fillPass);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await onLogin(email.trim(), password.trim());
      if (res.ok) {
        setEmail('');
        setPassword('');
        onClose();
      } else {
        setError(res.error || 'Credenciales inválidas o cuenta suspendida.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Acceso a la Plataforma ARM
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Inicia sesión como Super Administrador o Cliente
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Credentials Chips */}
        <div className="p-4 bg-amber-500/5 dark:bg-amber-500/10 border-b border-amber-500/15">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Accesos Rápidos Demo & Configuración
            </span>
            <span className="text-[10px] text-amber-700/70 dark:text-amber-400/70">
              Click para auto-completar
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill('admin@plataforma.com', 'admin2026')}
              className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-[#151D2C] border border-amber-500/30 hover:border-amber-500 text-left transition-all cursor-pointer shadow-xs group"
            >
              <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">
                  Super Admin
                </span>
                <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 block truncate">
                  admin@plataforma.com
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('broker@a4rinmobiliaria.mx', 'cliente2026')}
              className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-[#151D2C] border border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 text-left transition-all cursor-pointer shadow-xs group"
            >
              <div className="p-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-blue-500 group-hover:text-white transition-colors shrink-0">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">
                  Cliente Inmobiliario
                </span>
                <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 block truncate">
                  broker@a4r...
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 font-semibold">
              {error}
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Correo Electrónico / Usuario
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@plataforma.com o usuario@empresa.com"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-amber-500"
            />
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
              Super Admin por defecto: <code className="text-amber-500 font-mono">admin2026</code>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>{loading ? 'Verificando Credenciales...' : 'Entrar a la Plataforma'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
