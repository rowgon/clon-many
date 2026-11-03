import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Tag,
  Plus,
  X,
  Instagram,
  Phone,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  Calendar,
  Bot,
  UserCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  Lead,
  ChannelType,
  TenantInfo,
  Appointment,
  OriginSourceType,
  CommercialFunnelStage,
} from '../../types/flow';
import { AppointmentsDashboard } from '../CRM/AppointmentsDashboard';

interface ManyChatContactsProps {
  activeTenantId: string;
  tenants: TenantInfo[];
  onSelectTenant: (id: string) => void;
  appointments: Appointment[];
  onAddAppointment: (apt: Partial<Appointment>) => void;
  onCancelAppointment: (id: string) => void;
  onOpenChatWithLead?: (lead: Lead) => void;
}

const INITIAL_ENRICHED_LEADS: Lead[] = [
  {
    id: 'lead-101',
    tenantId: 'tenant-a',
    name: 'Sofía Hernández',
    phone: '+52 55 4123 8910',
    email: 'sofia.hernandez@empresa.mx',
    channel: 'instagram',
    instagramHandle: '@sofia.mkt',
    stage: 'Qualified',
    originSource: 'Redes sociales',
    commercialStage: 'Visita',
    journeyHistory: [
      '1. Origen: Comentó "INFO" en Reel de Instagram (@sofia.mkt)',
      '2. Agente IA Gemini calificó presupuesto ($320,000 USD) y agendó Cita',
      '3. Cita → Visita presencial realizada en Showroom Torre Lujo',
    ],
    lastInteraction: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    within24hWindow: true,
    tags: ['IG_Comment_INFO', 'VIP_High_Ticket', 'Interesado_IA'],
    customFields: {
      presupuesto_mensual: '$320,000 USD',
      industria: 'Desarrollo Residencial',
      origen_campana: 'Redes sociales · Reel IG',
      score_ia: 94,
    },
    subscribedAt: 'Hace 3 días',
    optInStatus: 'subscribed',
    botPaused: false,
    assignedAgent: 'Gemini 3.8 Flash',
  },
  {
    id: 'lead-102',
    tenantId: 'tenant-a',
    name: 'Carlos Mendoza',
    phone: '+52 81 9920 3311',
    email: 'cmendoza@grupoindustrial.com',
    channel: 'whatsapp',
    stage: 'Appointment_Booked',
    originSource: 'Meta / Google Ads',
    commercialStage: 'Firma',
    journeyHistory: [
      '1. Origen: Clic en campaña Meta Click-to-WhatsApp Ad (#TorreSur)',
      '2. Agente IA respondió ficha técnica y agendó Cita en Google Calendar',
      '3. Visita completada → Apartado pagado ($5,000 USD)',
      '4. Firma de contrato completada con origen atribuido a Meta Ads',
    ],
    lastInteraction: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    within24hWindow: true,
    appointmentDate: 'Mañana · 11:00 AM',
    tags: ['Firma_Cerrada', 'Meta_Ads_Lead', 'A4R_Blueprint'],
    customFields: {
      presupuesto_mensual: '$480,000 USD',
      industria: 'Bienes Raíces',
      origen_campana: 'Meta / Google Ads',
      score_ia: 99,
    },
    subscribedAt: 'Hace 5 días',
    optInStatus: 'subscribed',
    botPaused: false,
    assignedAgent: 'Gemini 3.8 Flash',
  },
  {
    id: 'lead-103',
    tenantId: 'tenant-a',
    name: 'Valeria Gómez',
    phone: '+57 310 455 8892',
    email: 'valeria@inversiones.co',
    channel: 'whatsapp',
    instagramHandle: '@dra.valeriagomez',
    stage: 'FollowUp_Day15',
    originSource: 'Portales inmobiliarios',
    commercialStage: 'Apartado',
    journeyHistory: [
      '1. Origen: Lead captado desde Portal Inmobiliario (Inmuebles24)',
      '2. Sincronizado al Sistema Comercial IA (Google Sheets Watch Rows)',
      '3. Cita virtual → Visita física → Apartado de unidad PH-402',
    ],
    lastInteraction: new Date(Date.now() - 54 * 3600 * 1000).toISOString(),
    within24hWindow: false,
    tags: ['Portal_Inmobiliario', 'Apartado_Activo', 'Requiere_HSM_24h'],
    customFields: {
      presupuesto_mensual: '$265,000 USD',
      industria: 'Preventa Inmobiliaria',
      origen_campana: 'Portales inmobiliarios',
      score_ia: 92,
    },
    subscribedAt: 'Hace 16 días',
    optInStatus: 'subscribed',
    botPaused: false,
    assignedAgent: 'Cloud Tasks Drip',
  },
  {
    id: 'lead-104',
    tenantId: 'tenant-a',
    name: 'Alejandro Torres',
    phone: '+34 612 889 104',
    email: 'atorres@patrimonio.es',
    channel: 'messenger',
    stage: 'New',
    originSource: 'Sitio + SEO / AEO',
    commercialStage: 'Cita',
    journeyHistory: [
      '1. Origen: Llegó por búsqueda orgánica Sitio + SEO / AEO (ChatGPT Search)',
      '2. Conversó con Agente IA y agendó primera Cita de descubrimiento',
    ],
    lastInteraction: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    within24hWindow: true,
    tags: ['SEO_AEO_Organico', 'Cita_Agendada'],
    customFields: {
      presupuesto_mensual: '$195,000 USD',
      industria: 'Inversión Patrimonial',
      origen_campana: 'Sitio + SEO / AEO',
      score_ia: 85,
    },
    subscribedAt: 'Hoy · Hace 40m',
    optInStatus: 'subscribed',
    botPaused: true,
    assignedAgent: 'Asesor Humano (Takeover)',
  },
  {
    id: 'lead-105',
    tenantId: 'tenant-a',
    name: 'Fernanda Ríos',
    phone: '+52 33 1098 4450',
    email: 'frios@consultoria.mx',
    channel: 'whatsapp',
    instagramHandle: '@fer.rios.coach',
    stage: 'Qualified',
    originSource: 'Llamadas',
    commercialStage: 'Visita',
    journeyHistory: [
      '1. Origen: Llamada IA de voz (Synthflow AI) contestada en 18 segundos',
      '2. Agente de voz calificó interés y envió ubicación por WhatsApp',
      '3. Cita confirmada → Visita programada para este sábado',
    ],
    lastInteraction: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    within24hWindow: true,
    tags: ['Llamadas_Synthflow_OK', 'Visita_Programada'],
    customFields: {
      presupuesto_mensual: '$310,000 USD',
      industria: 'Residencial Plus',
      origen_campana: 'Llamadas · Voz IA',
      score_ia: 91,
    },
    subscribedAt: 'Hace 2 días',
    optInStatus: 'subscribed',
    botPaused: false,
    assignedAgent: 'Gemini 3.8 Flash',
  },
  {
    id: 'lead-106',
    tenantId: 'tenant-a',
    name: 'Roberto Domínguez',
    phone: '+52 55 8812 7734',
    email: 'rdominguez@corporativo.mx',
    channel: 'whatsapp',
    stage: 'Appointment_Booked',
    originSource: 'WhatsApp',
    commercialStage: 'Firma',
    journeyHistory: [
      '1. Origen: Mensaje directo a línea oficial de WhatsApp Business',
      '2. Atendido 24/7 por Agente IA Gemini → Cita → Visita',
      '3. Apartado liquidado y Firma escriturada en Dashboard Comercial',
    ],
    lastInteraction: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    within24hWindow: true,
    appointmentDate: 'Firmado · Expediente #409',
    tags: ['WhatsApp_Directo', 'Firma_Cerrada', 'Comprador_VIP'],
    customFields: {
      presupuesto_mensual: '$540,000 USD',
      industria: 'Penthouse Corporativo',
      origen_campana: 'WhatsApp Directo',
      score_ia: 99,
    },
    subscribedAt: 'Hace 9 días',
    optInStatus: 'subscribed',
    botPaused: false,
    assignedAgent: 'Gemini 3.8 Flash',
  },
];

export const ManyChatContacts: React.FC<ManyChatContactsProps> = ({
  activeTenantId,
  tenants,
  onSelectTenant,
  appointments,
  onAddAppointment,
  onCancelAppointment,
  onOpenChatWithLead,
}) => {
  const [subView, setSubView] = useState<'audience' | 'appointments'>('audience');
  const [leads, setLeads] = useState<Lead[]>(INITIAL_ENRICHED_LEADS);
  const [searchQuery, setSearchQuery] = useState('');
  const [channelFilter, setChannelFilter] = useState<'all' | ChannelType>('all');
  const [originFilter, setOriginFilter] = useState<'all' | OriginSourceType>('all');
  const [stageFilter, setStageFilter] = useState<'all' | CommercialFunnelStage>('all');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeLead, setActiveLead] = useState<Lead | null>(INITIAL_ENRICHED_LEADS[1]);

  // Drawer inputs
  const [newTagInput, setNewTagInput] = useState('');
  const [newFieldKey, setNewFieldKey] = useState('');
  const [newFieldValue, setNewFieldValue] = useState('');
  const [bulkTagInput, setBulkTagInput] = useState('');
  const [showNewContactModal, setShowNewContactModal] = useState(false);
  const [newContactForm, setNewContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    channel: 'whatsapp' as ChannelType,
    originSource: 'WhatsApp' as OriginSourceType,
    commercialStage: 'Cita' as CommercialFunnelStage,
    instagramHandle: '',
    tag: 'Nuevo_Suscriptor',
  });

  useEffect(() => {
    fetch(`/api/leads?tenantId=${activeTenantId}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.leads) && data.leads.length > 0) {
          const merged: Lead[] = data.leads.map((l: Lead, idx: number) => ({
            ...INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length],
            ...l,
            name:
              l.name ||
              l.fullName ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.name ||
              'Suscriptor',
            channel:
              l.channel ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.channel ||
              'whatsapp',
            originSource:
              l.originSource ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.originSource ||
              'WhatsApp',
            commercialStage:
              l.commercialStage ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.commercialStage ||
              'Cita',
            journeyHistory:
              l.journeyHistory ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.journeyHistory,
            tags:
              l.tags ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.tags || [
                'WhatsApp_Inbound',
              ],
            customFields:
              l.customFields ||
              INITIAL_ENRICHED_LEADS[idx % INITIAL_ENRICHED_LEADS.length]?.customFields || {
                presupuesto_mensual: '$2,000 USD',
                origen_campana: 'ManyChat Flow',
              },
          }));
          // Combine with any additional initial enriched leads so the table is rich
          const existingIds = new Set(merged.map((m) => m.id));
          const extras = INITIAL_ENRICHED_LEADS.filter((x) => !existingIds.has(x.id));
          setLeads([...merged, ...extras]);
        }
      })
      .catch(() => {
        // Fallback to INITIAL_ENRICHED_LEADS
      });
  }, [activeTenantId]);

  const allTags = Array.from(
    new Set(leads.flatMap((l) => l.tags || []))
  );

  const filteredLeads = leads.filter((l) => {
    const displayName = l.name || l.fullName || '';
    const matchesSearch =
      displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.instagramHandle || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesChannel = channelFilter === 'all' || (l.channel || 'whatsapp') === channelFilter;
    const matchesOrigin =
      originFilter === 'all' || (l.originSource || 'WhatsApp') === originFilter;
    const matchesStage =
      stageFilter === 'all' || (l.commercialStage || 'Cita') === stageFilter;
    const matchesTag =
      selectedTagFilter === 'all' || (l.tags || []).includes(selectedTagFilter);
    return (
      matchesSearch &&
      matchesChannel &&
      matchesOrigin &&
      matchesStage &&
      matchesTag
    );
  });

  const toggleSelectLead = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddTagToLead = (leadId: string, tag: string) => {
    const clean = tag.trim().replace(/\s+/g, '_');
    if (!clean) return;
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const nextTags = Array.from(new Set([...(l.tags || []), clean]));
        const updated = { ...l, tags: nextTags };
        if (activeLead?.id === leadId) setActiveLead(updated);
        return updated;
      })
    );
    setNewTagInput('');
  };

  const handleRemoveTagFromLead = (leadId: string, tag: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const nextTags = (l.tags || []).filter((t) => t !== tag);
        const updated = { ...l, tags: nextTags };
        if (activeLead?.id === leadId) setActiveLead(updated);
        return updated;
      })
    );
  };

  const handleSaveCustomField = (leadId: string, key: string, val: string) => {
    const cleanKey = key.trim().toLowerCase().replace(/\s+/g, '_');
    if (!cleanKey || !val.trim()) return;
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const updated = {
          ...l,
          customFields: {
            ...(l.customFields || {}),
            [cleanKey]: val.trim(),
          },
        };
        if (activeLead?.id === leadId) setActiveLead(updated);
        return updated;
      })
    );
    setNewFieldKey('');
    setNewFieldValue('');
  };

  const handleBulkAddTag = () => {
    const clean = bulkTagInput.trim().replace(/\s+/g, '_');
    if (!clean || selectedIds.length === 0) return;
    setLeads((prev) =>
      prev.map((l) =>
        selectedIds.includes(l.id)
          ? { ...l, tags: Array.from(new Set([...(l.tags || []), clean])) }
          : l
      )
    );
    setBulkTagInput('');
    setSelectedIds([]);
  };

  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactForm.name.trim() || !newContactForm.phone.trim()) return;
    const created: Lead = {
      id: `lead-${Date.now()}`,
      tenantId: activeTenantId,
      name: newContactForm.name.trim(),
      fullName: newContactForm.name.trim(),
      phone: newContactForm.phone.trim(),
      email: newContactForm.email.trim() || undefined,
      channel: newContactForm.channel,
      originSource: newContactForm.originSource,
      commercialStage: newContactForm.commercialStage,
      journeyHistory: [
        `1. Origen: Captado vía ${newContactForm.originSource}`,
        `2. Registrado en Sistema Comercial IA en etapa: ${newContactForm.commercialStage}`,
      ],
      instagramHandle: newContactForm.instagramHandle.trim() || undefined,
      stage: 'New',
      lastInteraction: new Date().toISOString(),
      within24hWindow: true,
      tags: [newContactForm.tag.trim() || 'Nuevo_Suscriptor'],
      customFields: {
        presupuesto_mensual: 'Por definir',
        origen_campana: newContactForm.originSource,
        score_ia: 88,
      },
      subscribedAt: 'Justo ahora',
      optInStatus: 'subscribed',
      botPaused: false,
      assignedAgent: 'Gemini 3.8 Flash',
    };
    setLeads([created, ...leads]);
    setActiveLead(created);
    setShowNewContactModal(false);
    setNewContactForm({
      name: '',
      phone: '',
      email: '',
      channel: 'whatsapp',
      originSource: 'WhatsApp',
      commercialStage: 'Cita',
      instagramHandle: '',
      tag: 'Nuevo_Suscriptor',
    });
  };

  const handleUpdateCommercialStage = (leadId: string, nextStage: CommercialFunnelStage) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const history = l.journeyHistory || [];
        const updated: Lead = {
          ...l,
          commercialStage: nextStage,
          journeyHistory: [
            ...history,
            `${history.length + 1}. Avanzó a etapa comercial: ${nextStage} (Origen: ${
              l.originSource || 'WhatsApp'
            })`,
          ],
        };
        if (activeLead?.id === leadId) setActiveLead(updated);
        return updated;
      })
    );
  };

  const getStageBadge = (stage?: CommercialFunnelStage) => {
    switch (stage) {
      case 'Firma':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#cba246]/25 text-[#f3d47c] border border-[#cba246]/60">
            ✍️ Firma
          </span>
        );
      case 'Apartado':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            🔒 Apartado
          </span>
        );
      case 'Visita':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40">
            🏠 Visita
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            📅 Cita
          </span>
        );
    }
  };

  const getChannelBadge = (channel?: ChannelType) => {
    switch (channel) {
      case 'instagram':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-500/15 text-pink-300 border border-pink-500/30">
            <Instagram className="w-3 h-3 text-pink-400" />
            Instagram
          </span>
        );
      case 'messenger':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
            <MessageSquare className="w-3 h-3 text-sky-400" />
            Messenger
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <Phone className="w-3 h-3 text-emerald-400" />
            WhatsApp
          </span>
        );
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 overflow-hidden">
      {/* Sub-navigation Header */}
      <div className="px-6 py-4 bg-slate-900/70 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#cba246]/20 border border-[#cba246]/50 flex items-center justify-center text-[#f3d47c]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-white tracking-tight">
              Sistema Comercial IA · Compradores, Origen &amp; Firmas
            </h1>
            <p className="text-xs text-slate-400">
              Cada comprador conserva su origen (Ads, SEO, Portales, Redes, WhatsApp, Llamadas) y su historia hasta la firma.
            </p>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button
              onClick={() => setSubView('audience')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                subView === 'audience'
                  ? 'bg-[#0084FF] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Compradores &amp; Trazabilidad ({leads.length})
            </button>
            <button
              onClick={() => setSubView('appointments')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                subView === 'appointments'
                  ? 'bg-[#0084FF] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Citas &amp; Cloud SQL RLS</span>
            </button>
          </div>

          {subView === 'audience' && (
            <button
              onClick={() => setShowNewContactModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nuevo Comprador</span>
            </button>
          )}
        </div>
      </div>

      {subView === 'appointments' ? (
        <div className="flex-1 overflow-y-auto">
          <AppointmentsDashboard
            tenants={tenants}
            selectedTenantId={activeTenantId}
            onSelectTenant={onSelectTenant}
            appointments={appointments}
            onAddAppointment={onAddAppointment}
            onCancelAppointment={onCancelAppointment}
          />
        </div>
      ) : (
        <div className="flex-1 flex overflow-hidden relative">
          {/* Main Audience Table Area */}
          <div className="flex-1 flex flex-col overflow-y-auto p-6 space-y-5">
            {/* Interactive Commercial Funnel Bar: Citas -> Visitas / Apartados -> Firmas */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <button
                onClick={() => setStageFilter('all')}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  stageFilter === 'all'
                    ? 'bg-gradient-to-br from-[#d5ae52] to-[#be9230] text-[#111111] border-[#f0d27a] shadow-lg'
                    : 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                  Operación Total
                </div>
                <div className="text-lg font-black mt-0.5">{leads.length} Compradores</div>
                <div className="text-[10px] font-semibold opacity-80">6 Canales Unificados</div>
              </button>

              {(
                [
                  { stage: 'Cita', label: '1. Citas', sub: 'Citas → Visitas' },
                  { stage: 'Visita', label: '2. Visitas', sub: 'Showroom / Zoom' },
                  { stage: 'Apartado', label: '3. Apartados', sub: 'Apartados → Firmas' },
                  { stage: 'Firma', label: '4. Firmas', sub: 'Cierre Escriturado' },
                ] as const
              ).map((item) => {
                const count = leads.filter(
                  (l) => (l.commercialStage || 'Cita') === item.stage
                ).length;
                const active = stageFilter === item.stage;
                return (
                  <button
                    key={item.stage}
                    onClick={() =>
                      setStageFilter(active ? 'all' : item.stage)
                    }
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#171921] border-[#cba246] ring-2 ring-[#cba246]/40 text-white'
                        : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:border-[#cba246]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-[#f3d47c]">
                        {item.label}
                      </span>
                      <span className="text-xs font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
                        {count}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">{item.sub}</div>
                  </button>
                );
              })}
            </div>

            {/* Filters & Segment Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl">
              <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar comprador, teléfono, @ig o email..."
                    aria-label="Buscar contactos"
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#0084FF]"
                  />
                </div>

                {/* Origin Source Filter (The 6 Official Channels from Diagram) */}
                <select
                  value={originFilter}
                  onChange={(e) =>
                    setOriginFilter(e.target.value as 'all' | OriginSourceType)
                  }
                  aria-label="Filtrar por canal de origen"
                  className="px-3 py-1.5 rounded-xl bg-slate-950 border border-[#cba246]/50 text-xs text-[#f3d47c] font-semibold focus:outline-none focus:border-[#cba246] cursor-pointer"
                >
                  <option value="all">Origen Conservado: Todos (6 Canales)</option>
                  <option value="Meta / Google Ads">Meta / Google Ads</option>
                  <option value="Sitio + SEO / AEO">Sitio + SEO / AEO</option>
                  <option value="Portales inmobiliarios">Portales inmobiliarios</option>
                  <option value="Redes sociales">Redes sociales</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Llamadas">Llamadas</option>
                </select>

                {/* Channel Filter */}
                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value as 'all' | ChannelType)}
                  aria-label="Filtrar por canal"
                  className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-[#0084FF] cursor-pointer"
                >
                  <option value="all">Mensajería (IG / WA / FB)</option>
                  <option value="instagram">Instagram DM</option>
                  <option value="whatsapp">WhatsApp Cloud API</option>
                  <option value="messenger">Facebook Messenger</option>
                </select>

                {/* Tag Filter */}
                <div className="flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={selectedTagFilter}
                    onChange={(e) => setSelectedTagFilter(e.target.value)}
                    aria-label="Filtrar por etiqueta ManyChat"
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-[#0084FF] cursor-pointer"
                  >
                    <option value="all">Todas las Etiquetas ({allTags.length})</option>
                    {allTags.map((tag) => (
                      <option key={tag} value={tag}>
                        🏷️ {tag}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bulk Actions Bar when rows selected */}
              {selectedIds.length > 0 && (
                <div className="flex items-center gap-2 bg-indigo-950/70 border border-indigo-500/40 px-3 py-1.5 rounded-xl">
                  <span className="text-xs font-bold text-indigo-200">
                    {selectedIds.length} seleccionados
                  </span>
                  <input
                    type="text"
                    value={bulkTagInput}
                    onChange={(e) => setBulkTagInput(e.target.value)}
                    placeholder="Nueva etiqueta masiva..."
                    className="px-2 py-1 rounded bg-slate-950 border border-indigo-500/40 text-xs text-white w-36 focus:outline-none"
                  />
                  <button
                    onClick={handleBulkAddTag}
                    className="px-2.5 py-1 rounded bg-[#0084FF] hover:bg-blue-500 text-white text-[11px] font-bold cursor-pointer"
                  >
                    + Aplicar Tag
                  </button>
                </div>
              )}
            </div>

            {/* Responsive Accessible Data Table (Modern Web Guidance compliant) */}
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="contacts-table-caption"
              className="table-wrapper rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl"
            >
              <table className="w-full text-left border-collapse text-xs">
                <caption
                  id="contacts-table-caption"
                  className="px-4 py-3 text-left text-xs font-bold text-slate-300 bg-slate-900/90 border-b border-slate-800"
                >
                  Operación Comercial Unificada — Cada comprador conserva su origen y su historia hasta la firma ({filteredLeads.length} registros)
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider">
                    <th scope="col" className="py-3 px-4 w-10">
                      <input
                        type="checkbox"
                        aria-label="Seleccionar todos los contactos"
                        checked={
                          filteredLeads.length > 0 &&
                          selectedIds.length === filteredLeads.length
                        }
                        onChange={(e) =>
                          setSelectedIds(
                            e.target.checked ? filteredLeads.map((l) => l.id) : []
                          )
                        }
                        className="rounded border-slate-700 bg-slate-950"
                      />
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Comprador / Suscriptor
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Origen Conservado (6 Canales)
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Etapa (Citas → Firmas)
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Etiquetas ManyChat (Tags)
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Valor / Presupuesto
                    </th>
                    <th scope="col" className="py-3 px-4 text-right">
                      Score IA
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {filteredLeads.map((lead) => {
                    const isSelected = activeLead?.id === lead.id;
                    const leadDisplayName = lead.name || lead.fullName || 'Suscriptor';
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setActiveLead(lead)}
                        className={`transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0084FF]/15 hover:bg-[#0084FF]/20'
                            : 'hover:bg-slate-800/50'
                        }`}
                      >
                        <td
                          className="py-3.5 px-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            aria-label={`Seleccionar a ${leadDisplayName}`}
                            checked={selectedIds.includes(lead.id)}
                            onChange={() => toggleSelectLead(lead.id)}
                            className="rounded border-slate-700 bg-slate-950"
                          />
                        </td>
                        <th
                          scope="row"
                          className="py-3.5 px-4 font-bold text-white whitespace-nowrap bg-slate-950/90"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0084FF] to-indigo-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                              {leadDisplayName.charAt(0)}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                <span>{leadDisplayName}</span>
                                {lead.botPaused && (
                                  <span className="px-1.5 py-0.2 rounded text-[9px] bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                    Humano
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 font-normal tabular-nums">
                                {lead.instagramHandle ? `${lead.instagramHandle} · ` : ''}
                                {lead.phone}
                              </div>
                            </div>
                          </div>
                        </th>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="flex flex-col gap-1">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-[#171921] text-[#f3d47c] border border-[#cba246]/40 w-fit">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843]" />
                              {lead.originSource || 'WhatsApp'}
                            </span>
                            <div>{getChannelBadge(lead.channel)}</div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {getStageBadge(lead.commercialStage)}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {(lead.tags || []).map((t) => (
                              <span
                                key={t}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-800 text-sky-300 border border-slate-700"
                              >
                                <Tag className="w-2.5 h-2.5 text-[#38BDF8]" />
                                {t}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-slate-200 font-semibold tabular-nums">
                          {String(lead.customFields?.presupuesto_mensual || 'N/A')}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono font-bold text-emerald-400 tabular-nums">
                          {String(lead.customFields?.score_ia || 85)}/100
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Slide-over ManyChat Contact Profile Drawer */}
          {activeLead && (
            <aside
              aria-label="Perfil detallado del contacto ManyChat"
              className="w-full sm:w-[400px] bg-slate-900 border-l border-slate-800 h-full overflow-y-auto p-5 space-y-5 shrink-0 z-20 shadow-2xl"
            >
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0084FF] to-indigo-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg">
                    {(activeLead.name || activeLead.fullName || 'S').charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-white">
                      {activeLead.name || activeLead.fullName || 'Suscriptor'}
                    </h2>
                    <p className="text-xs text-slate-400 tabular-nums">{activeLead.phone}</p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {getChannelBadge(activeLead.channel)}
                      {getStageBadge(activeLead.commercialStage)}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveLead(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Actions: Open in Live Chat & Toggle Bot Automation */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => onOpenChatWithLead?.(activeLead)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0084FF] hover:bg-blue-500 text-white text-xs font-bold shadow cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Abrir Live Chat</span>
                </button>

                <button
                  onClick={() => {
                    const updated = { ...activeLead, botPaused: !activeLead.botPaused };
                    setActiveLead(updated);
                    setLeads((prev) =>
                      prev.map((l) => (l.id === updated.id ? updated : l))
                    );
                  }}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    activeLead.botPaused
                      ? 'bg-amber-950/60 border-amber-500/50 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-emerald-300'
                  }`}
                >
                  {activeLead.botPaused ? (
                    <>
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Humano Activo</span>
                    </>
                  ) : (
                    <>
                      <Bot className="w-3.5 h-3.5" />
                      <span>Bot Gemini ON</span>
                    </>
                  )}
                </button>
              </div>

              {/* "Una sola operación" Attribution & Journey History up to Signature */}
              <div className="p-4 rounded-xl bg-[#141519] border border-[#cba246]/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#f3d47c]">
                    Origen e Historia hasta la Firma
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#cba246]/20 text-[#f3d47c] text-[10px] font-bold">
                    {activeLead.originSource || 'WhatsApp'}
                  </span>
                </div>

                {/* Stage Progression Buttons: Cita -> Visita -> Apartado -> Firma */}
                <div>
                  <div className="text-[10px] text-slate-400 mb-1.5">
                    Etapa Comercial (Citas → Visitas / Apartados → Firmas):
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {(['Cita', 'Visita', 'Apartado', 'Firma'] as CommercialFunnelStage[]).map(
                      (st) => {
                        const isCurr = (activeLead.commercialStage || 'Cita') === st;
                        return (
                          <button
                            key={st}
                            onClick={() => handleUpdateCommercialStage(activeLead.id, st)}
                            className={`py-1.5 px-2 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                              isCurr
                                ? 'bg-[#cba246] text-[#111111] shadow'
                                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                            }`}
                          >
                            {st}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Full Buyer Journey Log */}
                <div className="space-y-1.5 pt-1">
                  {(
                    activeLead.journeyHistory || [
                      `1. Origen conservado: ${activeLead.originSource || 'WhatsApp'}`,
                      `2. Etapa actual: ${activeLead.commercialStage || 'Cita'}`,
                    ]
                  ).map((step, i) => (
                    <div
                      key={i}
                      className="text-[11px] text-slate-300 bg-slate-950/90 border border-slate-800/80 px-2.5 py-1.5 rounded-lg flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843] mt-1.5 shrink-0" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ManyChat Tags Section */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    Etiquetas ManyChat (Tags)
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {(activeLead.tags || []).length} activas
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(activeLead.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-sky-300 border border-slate-700"
                    >
                      <span>{tag}</span>
                      <button
                        onClick={() => handleRemoveTagFromLead(activeLead.id, tag)}
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                        title="Quitar etiqueta"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTagToLead(activeLead.id, newTagInput);
                      }
                    }}
                    placeholder="Añadir etiqueta (ej. Comprador_VIP)..."
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#0084FF]"
                  />
                  <button
                    onClick={() => handleAddTagToLead(activeLead.id, newTagInput)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-300 cursor-pointer"
                  >
                    + Tag
                  </button>
                </div>
              </div>

              {/* ManyChat Custom Fields Section */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Custom Fields (Campos del Contacto)
                  </span>
                </div>

                <div className="space-y-2">
                  {Object.entries(activeLead.customFields || {}).map(([key, val]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800/80 text-xs"
                    >
                      <span className="font-mono text-[11px] text-slate-400">{key}:</span>
                      <span className="font-semibold text-white">{String(val)}</span>
                    </div>
                  ))}
                </div>

                {/* Add / Update Custom Field */}
                <div className="pt-2 border-t border-slate-800/80 space-y-2">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">
                    Añadir o Actualizar Custom Field
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newFieldKey}
                      onChange={(e) => setNewFieldKey(e.target.value)}
                      placeholder="Campo (ej. ciudad)"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newFieldValue}
                      onChange={(e) => setNewFieldValue(e.target.value)}
                      placeholder="Valor (ej. CDMX)"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={() =>
                      handleSaveCustomField(activeLead.id, newFieldKey, newFieldValue)
                    }
                    className="w-full py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/40 border border-indigo-500/40 text-indigo-200 text-xs font-bold cursor-pointer"
                  >
                    Guardar Custom Field
                  </button>
                </div>
              </div>

              {/* System Info */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5 text-[11px] text-slate-400">
                <div className="flex justify-between">
                  <span>Contact ID (ManyChat):</span>
                  <span className="font-mono text-slate-200">{activeLead.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Suscrito:</span>
                  <span className="text-slate-200">{activeLead.subscribedAt || 'Activo'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cita Google Calendar:</span>
                  <span className="text-emerald-400 font-semibold">
                    {activeLead.appointmentDate || 'Sin agendar'}
                  </span>
                </div>
              </div>
            </aside>
          )}
        </div>
      )}

      {/* Modal: Nuevo Contacto */}
      {showNewContactModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateContact}
            className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white">Crear Suscriptor en ManyChat CRM</h3>
              <button
                type="button"
                onClick={() => setShowNewContactModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Nombre Completo</label>
                <input
                  type="text"
                  required
                  value={newContactForm.name}
                  onChange={(e) => setNewContactForm({ ...newContactForm, name: e.target.value })}
                  placeholder="Ej. Mariana Vega"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Teléfono WhatsApp</label>
                <input
                  type="text"
                  required
                  value={newContactForm.phone}
                  onChange={(e) => setNewContactForm({ ...newContactForm, phone: e.target.value })}
                  placeholder="+52 55 1234 5678"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Canal Primario</label>
                  <select
                    value={newContactForm.channel}
                    onChange={(e) =>
                      setNewContactForm({
                        ...newContactForm,
                        channel: e.target.value as ChannelType,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="instagram">Instagram</option>
                    <option value="messenger">Messenger</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Tag Inicial</label>
                  <input
                    type="text"
                    value={newContactForm.tag}
                    onChange={(e) => setNewContactForm({ ...newContactForm, tag: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewContactModal(false)}
                className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#0084FF] hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
              >
                Guardar Contacto
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
