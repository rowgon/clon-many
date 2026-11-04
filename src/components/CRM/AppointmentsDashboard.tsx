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
    <div className="flex-1 p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 text-white">
      {/* Top Header with Tenant Selector & Stats */}
      <div className="bg-[#202123] border border-[#45474A] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight text-white">
            Citas Agendadas en Google Calendar · {currentTenant?.name}
          </h2>
          <p className="text-xs text-[#B8CDDE] mt-0.5">
            Visitas y sesiones agendadas automáticamente por el Agente IA y reportadas al CRM del cliente.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Tenant Selector */}
          <div className="flex items-center gap-2 bg-[#303133] border border-[#45474A] rounded-xl px-3 py-2 text-xs">
            <span className="text-[#B8CDDE] font-bold">Cliente:</span>
            <select
              value={selectedTenantId}
              onChange={(e) => onSelectTenant(e.target.value)}
              className="bg-transparent text-white font-bold focus:outline-none cursor-pointer"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id} className="bg-[#202123] text-white">
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Add Manual Appointment Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Nueva Cita</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A]">
          <span className="text-xs text-[#B8CDDE] font-bold block mb-1">Citas Registradas</span>
          <div className="text-2xl font-black font-mono tabular-nums text-white">
            {totalApts}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Aisladas por cliente ({currentTenant?.name})
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A]">
          <span className="text-xs text-[#B8CDDE] font-bold block mb-1">Agendadas por Agente IA</span>
          <div className="text-2xl font-black font-mono tabular-nums text-[#FCDD27]">
            {geminiApts}
          </div>
          <span className="text-[11px] text-[#FCDD27] mt-1 flex items-center gap-1 font-bold">
            <Sparkles className="w-3 h-3" /> Google Calendar API
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A]">
          <span className="text-xs text-[#B8CDDE] font-bold block mb-1">Confirmadas Activas</span>
          <div className="text-2xl font-black font-mono tabular-nums text-emerald-400">
            {confirmedApts}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Notificadas por Webhook al CRM
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A]">
          <span className="text-xs text-[#B8CDDE] font-bold block mb-1">Ciclo de Seguimiento</span>
          <div className="text-2xl font-black font-mono tabular-nums text-[#B8CDDE]">
            35 Días
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Hasta 10 intentos multicanal
          </span>
        </div>
      </div>

      {/* Segmented View Control */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 bg-[#303133] p-1 rounded-xl border border-[#45474A] text-xs">
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded-lg font-black transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-[#FCDD27] text-[#202123] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Listado de Citas ({tenantAppointments.length})
          </button>
          <button
            onClick={() => setViewMode('funnel')}
            className={`px-3 py-1.5 rounded-lg font-black transition-colors cursor-pointer ${
              viewMode === 'funnel'
                ? 'bg-[#FCDD27] text-[#202123] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Ciclo 35 Días
          </button>
          <button
            onClick={() => setViewMode('leads')}
            className={`px-3 py-1.5 rounded-lg font-black transition-colors cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'leads'
                ? 'bg-[#FCDD27] text-[#202123] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Aislamiento por Cliente & Ventana 24h</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#B8CDDE] font-bold">
          <ShieldCheck className="w-4 h-4 text-[#FCDD27]" />
          <span>Datos aislados para {currentTenant?.name}</span>
        </div>
      </div>

      {/* View 1: Appointments Table */}
      {viewMode === 'table' && (
        <div className="bg-[#303133] border border-[#45474A] rounded-2xl overflow-hidden shadow-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#45474A] text-[11px] uppercase tracking-wider text-[#B8CDDE] bg-[#202123]">
                <th className="py-3 px-4 font-bold">Comprador / Lead</th>
                <th className="py-3 px-4 font-bold">WhatsApp & Contacto</th>
                <th className="py-3 px-4 font-bold">Fecha y Hora</th>
                <th className="py-3 px-4 font-bold">Origen</th>
                <th className="py-3 px-4 font-bold">Estado</th>
                <th className="py-3 px-4 font-bold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#45474A] text-xs">
              {tenantAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No hay citas registradas para este cliente todavía.
                  </td>
                </tr>
              ) : (
                tenantAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-[#202123]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{apt.fullName}</div>
                      <div className="text-[11px] text-[#B8CDDE]">{apt.email || 'Sin correo'}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-200">
                      {apt.phone || 'N/A'}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-white font-bold">
                      {new Date(apt.startDateTime).toLocaleString([], {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </td>
                    <td className="py-3.5 px-4">
                      {apt.source === 'gemini_whatsapp' ? (
                        <span className="text-[#FCDD27] font-bold flex items-center gap-1 text-[11px]">
                          <Sparkles className="w-3 h-3" /> Agente IA
                        </span>
                      ) : (
                        <span className="text-[#B8CDDE] text-[11px]">Manual</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {apt.status === 'confirmed' ? (
                        <span className="text-emerald-400 font-bold">Confirmada</span>
                      ) : apt.status === 'cancelled' ? (
                        <span className="text-rose-400 font-bold">Cancelada</span>
                      ) : (
                        <span className="text-amber-400 font-bold">Pendiente</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {apt.status !== 'cancelled' && (
                        <button
                          onClick={() => onCancelAppointment(apt.id)}
                          className="px-2.5 py-1 text-[11px] font-bold text-rose-300 hover:bg-rose-500/20 rounded-lg transition-colors"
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
          <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] text-xs text-slate-200 space-y-1">
            <span className="font-black text-[#FCDD27]">
              Arquitectura del Seguimiento de 35 Días ({currentTenant?.name}):
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Dentro de las primeras 24 horas, el Agente IA conversa libremente y llama en menos de 60 segundos. Del Día 3 al Día 35 ejecuta hasta 10 intentos usando Plantillas HSM de WhatsApp, Llamadas IA y Correo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-[#FCDD27]">Día 1: Intento 1</span>
                <span className="font-mono text-[#B8CDDE] text-[10px]">&lt; 60s</span>
              </div>
              <div className="text-xl font-black font-mono text-white">100%</div>
              <p className="text-[11px] text-slate-300 leading-normal">
                Entra por cualquiera de los 6 canales. Llamada IA + WhatsApp + Correo inmediato.
              </p>
              <div className="pt-2 border-t border-[#45474A] text-[10px] text-emerald-400 font-bold">
                Ventana 24h Meta activa
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-[#B8CDDE]">Día 3: Intento 2</span>
                <span className="font-mono text-slate-400 text-[10px]">+48h</span>
              </div>
              <div className="text-xl font-black font-mono text-white">64%</div>
              <p className="text-[11px] text-slate-300 leading-normal">
                Espera configurable (1d/2d/3d/5d) y segundo toque multicanal si no ha agendado.
              </p>
              <div className="pt-2 border-t border-[#45474A] text-[10px] text-[#FCDD27] font-bold">
                Evalúa respuesta previa
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-[#FCDD27]">Días 6-15: HSM</span>
                <span className="font-mono text-slate-400 text-[10px]">Intentos 3-6</span>
              </div>
              <div className="text-xl font-black font-mono text-white">42%</div>
              <p className="text-[11px] text-slate-300 leading-normal">
                Envío de plantilla HSM aprobada con botones de agendamiento y brochure PDF.
              </p>
              <div className="pt-2 border-t border-[#45474A] text-[10px] text-[#B8CDDE] font-bold">
                Plantilla HSM aprobada
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-[#B8CDDE]">Días 18-30</span>
                <span className="font-mono text-slate-400 text-[10px]">Intentos 7-9</span>
              </div>
              <div className="text-xl font-black font-mono text-white">28%</div>
              <p className="text-[11px] text-slate-300 leading-normal">
                Seguimiento de inversión/plusvalía con enlace directo a Google Calendar.
              </p>
              <div className="pt-2 border-t border-[#45474A] text-[10px] text-[#FCDD27] font-bold">
                Nutrición multicanal
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#202123] border border-[#45474A] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-emerald-400">Día 35: Cierre CRM</span>
                <span className="font-mono text-slate-400 text-[10px]">Intento 10</span>
              </div>
              <div className="text-xl font-black font-mono text-[#FCDD27]">18% Conv.</div>
              <p className="text-[11px] text-slate-300 leading-normal">
                Cita agendada o actualización final de estatus enviada por Webhook al CRM.
              </p>
              <div className="pt-2 border-t border-[#45474A] text-[10px] text-emerald-400 font-bold">
                Webhook POST al CRM
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View 3: Leads & Guardia de las 24 Horas (RLS Protegido) */}
      {viewMode === 'leads' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#202123] border border-[#FCDD27]/40 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#FCDD27] shrink-0" />
              <div>
                <h4 className="text-xs font-black text-white">
                  Aislamiento Multi-Cliente (Row-Level Security) · {currentTenant?.name}
                </h4>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Contexto activo:{' '}
                  <code className="text-[#FCDD27] font-mono bg-[#303133] px-1.5 py-0.5 rounded border border-[#45474A]">
                    SET LOCAL app.current_tenant = '{selectedTenantId}';
                  </code>
                </p>
              </div>
            </div>

            <span className="text-[11px] font-mono text-[#202123] bg-[#FCDD27] px-2.5 py-1 rounded-lg font-black whitespace-nowrap self-start md:self-auto">
              RLS Policy: aislar_tenant_leads
            </span>
          </div>

          <div className="bg-[#303133] border border-[#45474A] rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#202123] text-[#B8CDDE] text-[10px] uppercase font-bold border-b border-[#45474A]">
                <tr>
                  <th className="py-3 px-4">Comprador / Prospecto</th>
                  <th className="py-3 px-4">Teléfono WhatsApp</th>
                  <th className="py-3 px-4">Último Mensaje</th>
                  <th className="py-3 px-4">Ventana Meta 24 Horas</th>
                  <th className="py-3 px-4">Etapa CRM</th>
                  <th className="py-3 px-4 text-right">Modo de Envío</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#45474A]">
                {isLoadingLeads ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-300">
                      Cargando prospectos del cliente...
                    </td>
                  </tr>
                ) : tenantLeads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      No hay prospectos registrados para este cliente.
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
                      <tr key={lead.id} className="hover:bg-[#202123]/60 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-white">{lead.fullName}</div>
                          <div className="text-[11px] text-[#B8CDDE]">{lead.email || 'Sin correo'}</div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-200">
                          {lead.phone}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-slate-300">
                          {hoursElapsed === 0
                            ? 'Hace menos de 1 hora'
                            : `Hace ${hoursElapsed} hora${hoursElapsed === 1 ? '' : 's'}`}
                        </td>
                        <td className="py-3.5 px-4">
                          {isExpired ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 border border-rose-500/30 text-rose-300">
                              <AlertCircle className="w-3 h-3 text-rose-400" />
                              <span>Expirada ({hoursElapsed}h) · Requiere HSM</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              <span>Activa ({hoursElapsed}h) · IA Libre</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-white">
                          {lead.crmStage}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {isExpired ? (
                            <span className="text-[10px] text-[#FCDD27] font-bold bg-[#202123] border border-[#FCDD27]/40 px-2.5 py-1 rounded-lg">
                              Plantilla HSM Obligatoria
                            </span>
                          ) : (
                            <span className="text-[10px] text-emerald-300 font-bold bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-lg">
                              Agente IA Libre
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
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#202123] border border-[#45474A] rounded-2xl w-full max-w-md p-6 shadow-2xl text-white">
            <h3 className="text-base font-black text-white mb-3">
              Registrar Nueva Cita Manual · {currentTenant?.name}
            </h3>
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  placeholder="Ej. Roberto Sánchez"
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="roberto@empresa.com"
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Teléfono de WhatsApp
                </label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+52 55 1234 5678"
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Fecha y Hora
                </label>
                <input
                  type="datetime-local"
                  required
                  value={newDateTime}
                  onChange={(e) => setNewDateTime(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Notas de Calificación / Desarrollo
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Detalles sobre el desarrollo o presupuesto"
                  className="w-full px-3 py-2 text-xs bg-[#303133] border border-[#45474A] rounded-xl text-white focus:outline-none focus:border-[#FCDD27] resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-300 hover:bg-[#303133] rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-black text-[#202123] bg-[#FCDD27] hover:bg-[#ffe347] rounded-xl shadow-sm transition-colors cursor-pointer"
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
