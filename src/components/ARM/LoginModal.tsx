import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Building2,
  X,
  ArrowRight,
  KeyRound,
  Database
} from 'lucide-react';
import { TenantAccountSummary } from '../../types/arm';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenants: TenantAccountSummary[];
  onLogin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  tenants,
  onLogin
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await onLogin(email.trim(), password.trim());
      if (res.ok) {
        onClose();
      } else {
        setError(res.error || 'Credenciales inválidas o cuenta suspendida.');
      }
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (targetEmail: string, targetPass: string) => {
    setEmail(targetEmail);
    setPassword(targetPass);
    setError(null);
    setLoading(true);
    try {
      const res = await onLogin(targetEmail, targetPass);
      if (res.ok) {
        onClose();
      } else {
        setError(res.error || 'Error al iniciar sesión.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Iniciar Sesión · Acceso Multi-Inquilino
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Ingresa como Super Administrador o como Cliente Afiliado
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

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
              placeholder="usuario@empresa.com"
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
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <span>{loading ? 'Verificando Base de Datos...' : 'Entrar al Sistema'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Quick Demo Switcher for instant testing */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Acceso Rápido de Prueba (1 Clic)
            </span>

            <button
              type="button"
              onClick={() => quickLogin('admin@plataforma.com', 'admin2026')}
              className="w-full flex items-center justify-between p-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/25 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block text-[11px]">
                    Super Administrador (Dueño)
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    admin@plataforma.com · Control de Clientes y BDs
                  </span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold text-[10px]">
                Entrar
              </span>
            </button>

            <div className="space-y-1.5 max-h-36 overflow-y-auto">
              {tenants.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => quickLogin(t.email, t.password || 'cliente2026')}
                  className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Database className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <div className="min-w-0">
                      <span className="font-bold text-slate-800 dark:text-slate-200 block text-[11px] truncate">
                        Cliente: {t.name}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate block">
                        {t.email} · {t.dbFilePath}
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-[10px] shrink-0">
                    Vista Cliente
                  </span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
