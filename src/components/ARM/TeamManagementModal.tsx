import React, { useState, useEffect, useCallback } from 'react';
import {
  Users,
  X,
  UserPlus,
  Trash2,
  Shield,
  Headset,
  CheckCircle2,
  Power
} from 'lucide-react';
import { TenantSubUser, TenantUserRole } from '../../types/arm';

interface TeamManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
  tenantHeaders: (extra?: Record<string, string>) => Record<string, string>;
}

export const TeamManagementModal: React.FC<TeamManagementModalProps> = ({
  isOpen,
  onClose,
  companyName,
  tenantHeaders
}) => {
  const [subUsers, setSubUsers] = useState<TenantSubUser[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<TenantUserRole>('advisor');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchTeam = useCallback(async () => {
    try {
      const res = await fetch('/api/team', { headers: tenantHeaders() });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.subUsers)) {
          setSubUsers(data.subUsers);
        }
      }
    } catch {
      // ignore offline
    }
  }, [tenantHeaders]);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      fetchTeam();
    }
  }, [isOpen, fetchTeam]);

  if (!isOpen) return null;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/team', {
        method: 'POST',
        headers: tenantHeaders(),
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password.trim(),
          role
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No se pudo agregar al usuario.');
      } else {
        setSubUsers(data.subUsers || []);
        setName('');
        setEmail('');
        setPassword('');
        setRole('advisor');
      }
    } catch {
      setError('Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (u: TenantSubUser) => {
    try {
      const res = await fetch(`/api/team/${encodeURIComponent(u.id)}`, {
        method: 'PATCH',
        headers: tenantHeaders(),
        body: JSON.stringify({ active: !u.active })
      });
      if (res.ok) {
        const data = await res.json();
        setSubUsers(data.subUsers || []);
      }
    } catch {
      // ignore
    }
  };

  const handleDelete = async (userId: string) => {
    try {
      const res = await fetch(`/api/team/${encodeURIComponent(userId)}`, {
        method: 'DELETE',
        headers: tenantHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        setSubUsers(data.subUsers || []);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/20">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Equipo Comercial · {companyName}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Crea accesos para Gerentes y Asesores con permisos diferenciados
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {/* Roles Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border border-purple-500/25 bg-purple-500/5 space-y-1">
              <span className="font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Gerente (Manager)</span>
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Acceso total al CRM: reportes, equipo, entrenamiento IA, conexiones, outbox y pipeline.
              </p>
            </div>
            <div className="p-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 space-y-1">
              <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Headset className="w-3.5 h-3.5" />
                <span>Asesor (Advisor)</span>
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Acceso operativo: Hoy, Chats en Vivo, Outbox y Pipeline. No modifica IA ni Conexiones.
              </p>
            </div>
          </div>

          {/* Add Sub-User Form */}
          <form
            onSubmit={handleAdd}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D131F] space-y-3"
          >
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <UserPlus className="w-4 h-4 text-amber-500" />
              <span>Agregar Nuevo Miembro del Equipo</span>
            </div>

            {error && (
              <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 font-semibold">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre completo (ej. Luisa Pérez)"
                className="px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo de acceso (ej. luisa@empresa.com)"
                className="px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-amber-500"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña (mín. 6 caracteres)"
                className="px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-amber-500"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as TenantUserRole)}
                className="px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-amber-500"
              >
                <option value="advisor">Asesor Comercial (Operativo)</option>
                <option value="manager">Gerente de Ventas (Acceso Total)</option>
              </select>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{loading ? 'Guardando...' : 'Crear Usuario'}</span>
              </button>
            </div>
          </form>

          {/* Existing Team Members */}
          <div className="space-y-2">
            <div className="font-bold text-slate-700 dark:text-slate-300">
              Miembros Registrados ({subUsers.length})
            </div>
            {subUsers.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-500">
                Aún no has agregado gerentes ni asesores adicionales en esta empresa.
              </div>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                {subUsers.map((u) => (
                  <div
                    key={u.id}
                    className="px-4 py-3 bg-white dark:bg-[#111722] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white truncate">
                          {u.name}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                            u.role === 'manager'
                              ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400'
                              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          {u.role === 'manager' ? 'Gerente' : 'Asesor'}
                        </span>
                        {!u.active && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-500">
                            Suspendido
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 truncate">
                        {u.email}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(u)}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                        title={u.active ? 'Suspender usuario' : 'Reactivar usuario'}
                      >
                        <Power className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(u.id)}
                        className="p-1.5 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 text-rose-500 cursor-pointer"
                        title="Eliminar usuario"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
