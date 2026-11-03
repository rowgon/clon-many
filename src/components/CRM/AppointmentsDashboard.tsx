import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Plus,
  Clock,
  Phone,
  Mail,
  User,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronRight,
  Filter,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  MessageSquare,
  FileText,
} from 'lucide-react';
import { Appointment, TenantInfo, Lead } from '../../types/flow';

interface AppointmentsDashboardProps {
  tenants: TenantInfo[];
  selectedTenantId: string;
  onSelectTenant: (id: string) => void;
  appointments: Appointment[];
  onAddAppointment: (apt: Partial<Appointment>) => void;
  onCancelAppointment: (id: string) => void;
}

export const AppointmentsDashboard: React.FC<AppointmentsDashboardProps> = ({
  tenants,
  selectedTenantId,
  onSelectTenant,
  appointments,
  onAddAppointment,
  onCancelAppointment,
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'funnel' | 'leads'>('table');
  const [showAddModal, setShowAddModal] = useState(false);
  const [tenantLeads, setTenantLeads] = useState<Lead[]>([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);

  // Fetch tenant leads with RLS context
  useEffect(() => {
    setIsLoadingLeads(true);
    fetch(`/api/leads?tenantId=${selectedTenantId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.leads) {
          setTenantLeads(data.leads);
        }
      })
      .catch((err) => console.warn('Could not fetch leads:', err))
      .finally(() => setIsLoadingLeads(false));
  }, [selectedTenantId]);

  // New appointment form state
  const [newFullName, setNewFullName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newDateTime, setNewDateTime] = useState('2026-11-04T10:00');
  const [newNotes, setNewNotes] = useState('');

  const currentTenant = tenants.find((t) => t.id === selectedTenantId) || tenants[0];

  const tenantAppointments = appointments.filter(
    (a) => a.tenantId === selectedTenantId
  );

  const totalApts = tenantAppointments.length;
  const geminiApts = tenantAppointments.filter((a) => a.source === 'gemini_whatsapp').length;
  const confirmedApts = tenantAppointments.filter((a) => a.status === 'confirmed').length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newDateTime) return;
    onAddAppointment({
      tenantId: selectedTenantId,
      fullName: newFullName,
      email: newEmail,
      phone: newPhone,
      startDateTime: new Date(newDateTime).toISOString(),
      notes: newNotes,
    });
    setNewFullName('');
    setNewEmail('');
    setNewPhone('');
    setShowAddModal(false);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6">
      {/* Top Header with Tenant Selector & Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            Appointments & CRM Multi-Tenant
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Citas agendadas automáticamente por Gemini y sincronizadas en Cloud SQL & Google Calendar.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Tenant Selector */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs">
            <span className="text-slate-400">Cliente:</span>
            <select
              value={selectedTenantId}
              onChange={(e) => onSelectTenant(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Add Manual Appointment Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nueva Cita</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Citas Registradas</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-white">
            {totalApts}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Base de datos Cloud SQL
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Agendadas por Gemini</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-400">
            {geminiApts}
          </div>
          <span className="text-[11px] text-emerald-400/80 mt-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Function Calling activo
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Confirmadas Activas</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-sky-400">
            {confirmedApts}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Sincronizadas con Google Calendar
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Journey de Seguimiento</span>
          <div className="text-2xl font-bold font-mono tabular-nums text-indigo-400">
            35 Días
          </div>
          <span className="text-[11px] text-indigo-400/80 mt-1 block">
            Orquestado por Cloud Tasks
          </span>
        </div>
      </div>

      {/* Segmented View Control */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Listado de Citas ({tenantAppointments.length})
          </button>
          <button
            onClick={() => setViewMode('funnel')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
              viewMode === 'funnel'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Embudo Journey 35 Días
          </button>
          <button
            onClick={() => setViewMode('leads')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'leads'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Leads & Guardia 24h (RLS)</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Aislamiento RLS Cloud SQL activo</span>
        </div>
      </div>

      {/* View 1: Appointments Table */}
      {viewMode === 'table' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4 font-semibold">Prospecto / Lead</th>
                <th className="py-3 px-4 font-semibold">WhatsApp & Contacto</th>
                <th className="py-3 px-4 font-semibold">Fecha y Hora</th>
                <th className="py-3 px-4 font-semibold">Origen</th>
                <th className="py-3 px-4 font-semibold">Estado</th>
                <th className="py-3 px-4 font-semibold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {tenantAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No hay citas registradas para este cliente todavía.
                  </td>
                </tr>
              ) : (
                tenantAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-200">{apt.fullName}</div>
                      <div className="text-[11px] text-slate-400">{apt.email || 'Sin correo'}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {apt.phone || 'N/A'}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-slate-200">
                      {new Date(apt.startDateTime).toLocaleString([], {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </td>
                    <td className="py-3.5 px-4">
                      {apt.source === 'gemini_whatsapp' ? (
                        <span className="text-emerald-400 font-medium flex items-center gap-1 text-[11px]">
                          <Sparkles className="w-3 h-3" /> Gemini Bot
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">Manual CRM</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {apt.status === 'confirmed' ? (
                        <span className="text-emerald-400 font-medium">Confirmada</span>
                      ) : apt.status === 'cancelled' ? (
                        <span className="text-rose-400 font-medium">Cancelada</span>
                      ) : (
                        <span className="text-amber-400 font-medium">Pendiente</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {apt.status !== 'cancelled' && (
                        <button
                          onClick={() => onCancelAppointment(apt.id)}
                          className="px-2.5 py-1 text-[11px] text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded transition-colors"
                        >
                          Cancelar
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* View 2: 35-Day Journey Pipeline */}
      {viewMode === 'funnel' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-semibold text-white">
              Arquitectura del Embudo de 35 Días con Cloud Tasks & Meta:
            </span>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Cada etapa representa cómo los prospectos avanzan en el tiempo. Dentro de las primeras 24 horas, Gemini interactúa libremente. A partir del Día 2, Cloud Tasks orquesta la verificación en Cloud SQL y despacha plantillas Meta HSM para reactivación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {/* Stage 1: Día 1 */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-400">Día 1: Entrada</span>
                <span className="font-mono text-slate-500 text-[10px]">0 - 24 Horas</span>
              </div>
              <div className="text-xl font-bold font-mono text-white">100%</div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Lead envía mensaje inicial. Gemini responde de inmediato dentro de la ventana libre.
              </p>
              <div className="pt-2 border-t border-slate-800/80 text-[10px] text-emerald-300">
                Ventana 24h Meta activa
              </div>
            </div>

            {/* Stage 2: Día 3 */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-400">Día 3: Cloud Tasks</span>
                <span className="font-mono text-slate-500 text-[10px]">+48 Horas</span>
              </div>
              <div className="text-xl font-bold font-mono text-white">64%</div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Tarea programada en Cloud Tasks evalúa: ¿Agendó en Cloud SQL?
              </p>
              <div className="pt-2 border-t border-slate-800/80 text-[10px] text-amber-300">
                Router evalúa agendamiento
              </div>
            </div>

            {/* Stage 3: Día 5 */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-purple-400">Día 5: Meta HSM</span>
                <span className="font-mono text-slate-500 text-[10px]">Fuera 24h</span>
              </div>
              <div className="text-xl font-bold font-mono text-white">42%</div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Envío de plantilla autorizada de reactivación con botones de agendamiento rápido.
              </p>
              <div className="pt-2 border-t border-slate-800/80 text-[10px] text-purple-300">
                Plantilla HSM aprobada
              </div>
            </div>

            {/* Stage 4: Día 14 */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-rose-400">Día 14: Workspace</span>
                <span className="font-mono text-slate-500 text-[10px]">Gmail API</span>
              </div>
              <div className="text-xl font-bold font-mono text-white">28%</div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Correo con caso de estudio de alta relevancia y link directo a Google Calendar.
              </p>
              <div className="pt-2 border-t border-slate-800/80 text-[10px] text-rose-300">
                Nutrición por email
              </div>
            </div>

            {/* Stage 5: Día 35 */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-sky-400">Día 35: Cita o CRM</span>
                <span className="font-mono text-slate-500 text-[10px]">Cierre</span>
              </div>
              <div className="text-xl font-bold font-mono text-white">18% Conv.</div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Cita formalmente agendada o lead archivado para retargeting trimestral.
              </p>
              <div className="pt-2 border-t border-slate-800/80 text-[10px] text-sky-300">
                Estado final en Cloud SQL
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View 3: Leads & Guardia de las 24 Horas (RLS Protegido) */}
      {viewMode === 'leads' && (
        <div className="space-y-4">
          {/* RLS Header Notice */}
          <div className="p-4 rounded-xl bg-slate-900 border border-emerald-800/40 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white">
                  Aislamiento Multi-Tenant con Row-Level Security (RLS) en Cloud SQL
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Contexto de sesión activo:{' '}
                  <code className="text-emerald-300 font-mono bg-slate-950 px-1 py-0.5 rounded border border-slate-800">
                    SET LOCAL app.current_tenant = '{selectedTenantId}';
                  </code>
                  . La consulta solo retorna registros de este cliente a nivel de motor PostgreSQL.
                </p>
              </div>
            </div>

            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-1 rounded font-semibold whitespace-nowrap self-start md:self-auto">
              RLS Policy: aislar_tenant_leads
            </span>
          </div>

          {/* Leads Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/80 text-slate-400 text-[10px] uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Lead / Prospecto</th>
                  <th className="py-3 px-4">Teléfono WhatsApp</th>
                  <th className="py-3 px-4">Último Mensaje del Cliente</th>
                  <th className="py-3 px-4">Ventana Meta 24 Horas</th>
                  <th className="py-3 px-4">Etapa CRM</th>
                  <th className="py-3 px-4 text-right">Acción Permitida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {isLoadingLeads ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      Cargando leads del tenant con RLS...
                    </td>
                  </tr>
                ) : tenantLeads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      No hay leads registrados para este tenant.
                    </td>
                  </tr>
                ) : (
                  tenantLeads.map((lead) => {
                    const lastMsgTime = new Date(
                      lead.lastCustomerMessageAt || lead.lastInteraction || Date.now()
                    ).getTime();
                    const hoursElapsed = Math.round((Date.now() - lastMsgTime) / (1000 * 60 * 60));
                    const isExpired = hoursElapsed > 24;

                    return (
                      <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-white">{lead.fullName}</div>
                          <div className="text-[11px] text-slate-400">{lead.email || 'Sin correo'}</div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-300">
                          {lead.phone}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-slate-300">
                          {hoursElapsed === 0
                            ? 'Hace menos de 1 hora'
                            : `Hace ${hoursElapsed} hora${hoursElapsed === 1 ? '' : 's'}`}
                        </td>
                        <td className="py-3.5 px-4">
                          {isExpired ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-rose-950/60 border border-rose-800/60 text-rose-300">
                              <AlertCircle className="w-3 h-3 text-rose-400" />
                              <span>Expirada ({hoursElapsed}h) · Requiere HSM</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/60 border border-emerald-800/60 text-emerald-300">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              <span>Activa ({hoursElapsed}h) · IA Libre</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-200">
                          {lead.crmStage}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {isExpired ? (
                            <span className="text-[10px] text-purple-300 font-semibold bg-purple-950/60 border border-purple-800/60 px-2 py-1 rounded">
                              Plantilla HSM Obligatoria
                            </span>
                          ) : (
                            <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-950/60 border border-emerald-800/60 px-2 py-1 rounded">
                              Gemini 3.8 Flash Libre
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: New Appointment */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-5 shadow-2xl">
            <h3 className="text-base font-bold text-white mb-3">
              Registrar Nueva Cita Manual
            </h3>
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  placeholder="Ej. Roberto Sánchez"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="roberto@empresa.com"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Teléfono de WhatsApp
                </label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+52 55 1234 5678"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Fecha y Hora
                </label>
                <input
                  type="datetime-local"
                  required
                  value={newDateTime}
                  onChange={(e) => setNewDateTime(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Notas de Diagnóstico
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Detalles sobre el caso del cliente"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Guardar Cita
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
