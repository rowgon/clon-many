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
  CrmDestinationMode,
} from '../../types/flow';
import { AppointmentsDashboard } from '../CRM/AppointmentsDashboard';

interface ManyChatContactsProps {
  activeTenantId: string;
  tenants: TenantInfo[];
  onSelectTenant: (id: string) => void;
  onUpdateTenant?: (updates: Partial<TenantInfo>) => void;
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
  onUpdateTenant,
  appointments,
  onAddAppointment,
  onCancelAppointment,
  onOpenChatWithLead,
}) => {
  const currentTenant =
    tenants.find((t) => t.id === activeTenantId) || tenants[0];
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

  // CRM Outbound Webhook State (what this app sends to the client's CRM or our A4R CRM)
  const activeCrmMode: CrmDestinationMode =
    currentTenant?.crmDestinationMode || 'our_crm';
  const ourCrmEndpoint =
    currentTenant?.ourCrmWebhookUrl ||
    `https://crm.agency4realestate.com/api/v1/tenants/${activeTenantId}/events`;
  const clientCrmEndpoint =
    currentTenant?.clientCrmWebhookUrl ||
    `https://hooks.cliente-crm.com/v1/${activeTenantId}/events`;
  const [crmDispatchStatus, setCrmDispatchStatus] = useState<string | null>(null);
  const [lossReason, setLossReason] = useState<string>('Ninguno (Activo)');

  const handleDispatchToCrm = (lead: Lead, eventType = 'LEAD_STAGE_UPDATED') => {
    const targetLabel =
      activeCrmMode === 'our_crm'
        ? 'CRM de Nosotros (A4R Central)'
        : activeCrmMode === 'client_crm'
        ? `Su CRM (${currentTenant?.clientCrmPlatform || 'Propio'})`
        : `Ambos CRMs (Su CRM + Nuestro CRM A4R)`;
    setCrmDispatchStatus(
      `✓ Enviado a ${targetLabel} (${eventType}) · ${
        lead.name || lead.fullName
      } [${lead.commercialStage || 'Cita'}] · HTTP 200 OK`
    );
    setTimeout(() => setCrmDispatchStatus(null), 4000);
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
            `${history.length + 1}. Evento enviado al CRM: Avanzó a ${nextStage} (Origen: ${
              l.originSource || 'WhatsApp'
            })`,
          ],
        };
        if (activeLead?.id === leadId) {
          setActiveLead(updated);
          handleDispatchToCrm(updated, `STAGE_${nextStage.toUpperCase()}`);
        }
        return updated;
      })
    );
  };

  const getStageBadge = (stage?: CommercialFunnelStage) => {
    switch (stage) {
      case 'Firma':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FCDD27] text-[#202123]">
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
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#B8CDDE]/25 text-[#ECFBFE] border border-[#B8CDDE]/50">
            🏠 Visita
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40">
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
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#B8CDDE]/20 text-[#ECFBFE] border border-[#B8CDDE]/40">
            <MessageSquare className="w-3 h-3 text-[#B8CDDE]" />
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
    <div className="h-full flex flex-col bg-[#202123] overflow-hidden">
      {/* Sub-navigation Header */}
      <div className="px-6 py-4 bg-[#303133] border-b border-[#DEDEDE]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FCDD27] flex items-center justify-center text-[#202123] font-black shadow">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-white tracking-tight">
              Monitor de Eventos Enviados al CRM · {currentTenant?.name}
            </h1>
            <p className="text-xs text-[#B8CDDE]">
              Todo lo que {currentTenant?.name} cree o reciba en sus 6 canales se envía en tiempo real{' '}
              <strong className="text-white">a su propio CRM</strong> o{' '}
              <strong className="text-[#FCDD27]">al CRM de nosotros (A4R)</strong>.
            </p>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-[#202123] border border-[#DEDEDE]/15">
            <button
              onClick={() => setSubView('audience')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                subView === 'audience'
                  ? 'bg-[#FCDD27] text-[#202123] shadow'
                  : 'text-[#B8CDDE] hover:text-white'
              }`}
            >
              Eventos al CRM ({leads.length})
            </button>
            <button
              onClick={() => setSubView('appointments')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                subView === 'appointments'
                  ? 'bg-[#FCDD27] text-[#202123] shadow'
                  : 'text-[#B8CDDE] hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Citas Agendadas</span>
            </button>
          </div>

          {subView === 'audience' && (
            <button
              onClick={() => setShowNewContactModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-extrabold shadow cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Simular Nuevo Lead</span>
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
          {/* Main Audience & CRM Event Table Area */}
          <div className="flex-1 flex flex-col overflow-y-auto p-6 space-y-5">
            {/* Webhook Destination Configuration Banner (Su CRM vs Nuestro CRM A4R) */}
            <div className="p-4 rounded-2xl bg-[#303133] border border-[#FCDD27]/40 space-y-3 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#FCDD27] text-[#202123] text-[10px] font-extrabold uppercase">
                      Destino CRM de {currentTenant?.name}
                    </span>
                    <span className="text-xs font-bold text-white">
                      Elige si lo que este cliente cree aquí se envía a su CRM o al CRM de nosotros:
                    </span>
                  </div>
                </div>

                {/* 3-Way Quick Switcher */}
                <div className="inline-flex p-1 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateTenant &&
                      onUpdateTenant({ crmDestinationMode: 'our_crm' })
                    }
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                      activeCrmMode === 'our_crm'
                        ? 'bg-[#FCDD27] text-[#202123]'
                        : 'text-[#B8CDDE] hover:text-white'
                    }`}
                  >
                    1. Nuestro CRM (A4R)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateTenant &&
                      onUpdateTenant({ crmDestinationMode: 'client_crm' })
                    }
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                      activeCrmMode === 'client_crm'
                        ? 'bg-[#FCDD27] text-[#202123]'
                        : 'text-[#B8CDDE] hover:text-white'
                    }`}
                  >
                    2. Su CRM ({currentTenant?.clientCrmPlatform || 'Propio'})
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateTenant &&
                      onUpdateTenant({ crmDestinationMode: 'both_crms' })
                    }
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                      activeCrmMode === 'both_crms'
                        ? 'bg-[#FCDD27] text-[#202123]'
                        : 'text-[#B8CDDE] hover:text-white'
                    }`}
                  >
                    3. Ambos CRMs (Dual)
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-[#DEDEDE]/15 text-xs">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  {(activeCrmMode === 'our_crm' || activeCrmMode === 'both_crms') && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#202123] border border-[#FCDD27]/40 text-[#FCDD27]">
                      🏢 Nuestro CRM A4R: {ourCrmEndpoint}
                    </span>
                  )}
                  {(activeCrmMode === 'client_crm' || activeCrmMode === 'both_crms') && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#202123] border border-[#B8CDDE]/40 text-white">
                      🔗 Su CRM ({currentTenant?.clientCrmPlatform || 'HubSpot'}): {clientCrmEndpoint}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Sincronización Activa (200 OK)
                </span>
              </div>

              {crmDispatchStatus && (
                <div className="px-3.5 py-2 rounded-xl bg-[#FCDD27] text-[#202123] text-xs font-extrabold shadow-md">
                  {crmDispatchStatus}
                </div>
              )}
            </div>

            {/* Interactive Commercial Funnel Bar: Citas -> Visitas / Apartados -> Firmas */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <button
                onClick={() => setStageFilter('all')}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  stageFilter === 'all'
                    ? 'bg-[#FCDD27] text-[#202123] border-[#fff085] shadow-lg'
                    : 'bg-[#303133] border-[#DEDEDE]/15 text-[#F0F0F0] hover:border-[#FCDD27]/50'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                  Total Enviados al CRM
                </div>
                <div className="text-lg font-black mt-0.5">{leads.length} Compradores</div>
                <div className="text-[10px] font-bold opacity-80">6 Canales Unificados</div>
              </button>

              {(
                [
                  { stage: 'Cita', label: '1. Citas', sub: 'Enviado a CRM: Cita' },
                  { stage: 'Visita', label: '2. Visitas', sub: 'Enviado a CRM: Visita' },
                  { stage: 'Apartado', label: '3. Apartados', sub: 'Enviado a CRM: Apartado' },
                  { stage: 'Firma', label: '4. Firmas', sub: 'Enviado a CRM: Firma' },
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
                        ? 'bg-[#202123] border-[#FCDD27] ring-2 ring-[#FCDD27]/40 text-white'
                        : 'bg-[#303133] border-[#DEDEDE]/15 text-[#F0F0F0] hover:border-[#FCDD27]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-[#FCDD27]">
                        {item.label}
                      </span>
                      <span className="text-xs font-mono font-bold text-white bg-[#202123] px-2 py-0.5 rounded-md border border-[#DEDEDE]/15">
                        {count}
                      </span>
                    </div>
                    <div className="text-[10px] text-[#B8CDDE] mt-1">{item.sub}</div>
                  </button>
                );
              })}
            </div>

            {/* Filters & Segment Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#303133] border border-[#DEDEDE]/15 p-3.5 rounded-2xl">
              <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 text-[#B8CDDE] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar comprador, teléfono o email..."
                    aria-label="Buscar contactos"
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-xs text-white focus:outline-none focus:border-[#FCDD27]"
                  />
                </div>

                {/* Origin Source Filter (The 6 Official Channels from Diagram) */}
                <select
                  value={originFilter}
                  onChange={(e) =>
                    setOriginFilter(e.target.value as 'all' | OriginSourceType)
                  }
                  aria-label="Filtrar por canal de origen"
                  className="px-3 py-1.5 rounded-xl bg-[#202123] border border-[#FCDD27]/50 text-xs text-[#FCDD27] font-bold focus:outline-none focus:border-[#FCDD27] cursor-pointer"
                >
                  <option value="all">Canal de Entrada: Todos (6 Canales)</option>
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
                  className="px-3 py-1.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-xs text-[#F0F0F0] focus:outline-none focus:border-[#FCDD27] cursor-pointer"
                >
                  <option value="all">Canal de Respuesta (Todos)</option>
                  <option value="instagram">Instagram DM</option>
                  <option value="whatsapp">WhatsApp Cloud API</option>
                  <option value="messenger">Facebook Messenger</option>
                </select>
              </div>
            </div>

            {/* Responsive Accessible Data Table (Modern Web Guidance compliant) */}
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="contacts-table-caption"
              className="table-wrapper rounded-2xl border border-[#DEDEDE]/15 bg-[#303133] shadow-xl"
            >
              <table className="w-full text-left border-collapse text-xs">
                <caption
                  id="contacts-table-caption"
                  className="px-4 py-3 text-left text-xs font-extrabold text-white bg-[#202123] border-b border-[#DEDEDE]/15"
                >
                  Registro de Eventos Enviados al CRM — Haz clic en un comprador para ver el JSON exacto que esta app envía a tu CRM ({filteredLeads.length} registros)
                </caption>
                <thead>
                  <tr className="bg-[#202123] text-[#B8CDDE] border-b border-[#DEDEDE]/15 uppercase text-[10px] tracking-wider">
                    <th scope="col" className="py-3 px-4">
                      Comprador
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Canal de Entrada (6 Canales)
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Estatus Enviado al CRM
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Último Evento Reportado por IA
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Presupuesto Calificado
                    </th>
                    <th scope="col" className="py-3 px-4 text-right">
                      Estado Webhook
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEDEDE]/10">
                  {filteredLeads.map((lead) => {
                    const isSelected = activeLead?.id === lead.id;
                    const leadDisplayName = lead.name || lead.fullName || 'Comprador';
                    const lastHistoryItem =
                      lead.journeyHistory?.[lead.journeyHistory.length - 1] ||
                      'Prospecto calificado por Agente IA';
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setActiveLead(lead)}
                        className={`transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FCDD27]/15 hover:bg-[#FCDD27]/20'
                            : 'hover:bg-[#202123]/60'
                        }`}
                      >
                        <th
                          scope="row"
                          className="py-3.5 px-4 font-bold text-white whitespace-nowrap bg-[#303133]"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#FCDD27] flex items-center justify-center text-[#202123] font-black text-xs shrink-0">
                              {leadDisplayName.charAt(0)}
                            </div>
                            <div>
                              <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                                <span>{leadDisplayName}</span>
                              </div>
                              <div className="text-[11px] text-[#B8CDDE] font-normal tabular-nums">
                                {lead.phone}
                              </div>
                            </div>
                          </div>
                        </th>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-[#202123] text-[#FCDD27] border border-[#FCDD27]/40 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FCDD27]" />
                            {lead.originSource || 'WhatsApp'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {getStageBadge(lead.commercialStage)}
                        </td>
                        <td className="py-3.5 px-4 max-w-xs truncate text-[#F0F0F0] text-[11px]">
                          {lastHistoryItem}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-white font-bold tabular-nums">
                          {String(lead.customFields?.presupuesto_mensual || 'N/A')}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono font-bold text-emerald-400 tabular-nums">
                          200 OK · Sync
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Drawer: What this App sends to the Client's CRM for the selected Buyer */}
          {activeLead && (
            <aside
              aria-label="Detalle del evento enviado al CRM"
              className="w-full sm:w-[430px] bg-[#303133] border-l border-[#DEDEDE]/15 h-full overflow-y-auto p-5 space-y-4 shrink-0 z-20 shadow-2xl"
            >
              <div className="flex items-start justify-between pb-3 border-b border-[#DEDEDE]/15">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#FCDD27] flex items-center justify-center text-[#202123] font-black text-base shadow">
                    {(activeLead.name || activeLead.fullName || 'C').charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-white">
                      {activeLead.name || activeLead.fullName || 'Comprador'}
                    </h2>
                    <p className="text-xs text-[#B8CDDE] tabular-nums">{activeLead.phone}</p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {getChannelBadge(activeLead.channel)}
                      {getStageBadge(activeLead.commercialStage)}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveLead(null)}
                  className="p-1.5 rounded-lg text-[#B8CDDE] hover:text-white hover:bg-[#202123] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 1-Click Dispatch to CRM & Open Chat */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleDispatchToCrm(activeLead, 'MANUAL_SYNC_CRM')}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-extrabold shadow cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Enviar a CRM Ahora</span>
                </button>

                <button
                  onClick={() => onOpenChatWithLead?.(activeLead)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#202123] hover:bg-black text-[#F0F0F0] border border-[#DEDEDE]/20 text-xs font-bold cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#FCDD27]" />
                  <span>Ver Conversación IA</span>
                </button>
              </div>

              {/* Stage Selector & Loss Reason reported to CRM */}
              <div className="p-4 rounded-xl bg-[#202123] border border-[#FCDD27]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FCDD27]">
                    1. Etapa Reportada al CRM
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#FCDD27]/20 text-[#FCDD27] text-[10px] font-bold">
                    Origen: {activeLead.originSource || 'WhatsApp'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {(['Cita', 'Visita', 'Apartado', 'Firma'] as CommercialFunnelStage[]).map(
                    (st) => {
                      const isCurr = (activeLead.commercialStage || 'Cita') === st;
                      return (
                        <button
                          key={st}
                          onClick={() => handleUpdateCommercialStage(activeLead.id, st)}
                          className={`py-2 px-2 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                            isCurr
                              ? 'bg-[#FCDD27] text-[#202123] shadow'
                              : 'bg-[#303133] text-[#B8CDDE] hover:text-white border border-[#DEDEDE]/15'
                          }`}
                        >
                          {st}
                        </button>
                      );
                    }
                  )}
                </div>

                {/* Motivo de Baja (if applicable, from Daily Meeting Notes) */}
                <div className="pt-2 border-t border-[#DEDEDE]/10">
                  <label className="block text-[10px] font-bold text-[#B8CDDE] uppercase mb-1">
                    Motivo de Baja / Descarte (Si no agenda tras 35 días):
                  </label>
                  <select
                    value={lossReason}
                    onChange={(e) => {
                      setLossReason(e.target.value);
                      handleDispatchToCrm(activeLead, 'LOSS_REASON_UPDATED');
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#303133] border border-[#DEDEDE]/20 text-xs text-white focus:outline-none focus:border-[#FCDD27]"
                  >
                    <option value="Ninguno (Activo)">Ninguno (Seguimiento Activo)</option>
                    <option value="Presupuesto insuficiente">Baja: Presupuesto insuficiente</option>
                    <option value="Busca otra ubicación">Baja: Busca otra zona / ubicación</option>
                    <option value="Sin respuesta tras 35 días">Baja: Sin respuesta tras ciclo de 35 días</option>
                    <option value="Compró con otra inmobiliaria">Baja: Compró con otra inmobiliaria</option>
                  </select>
                </div>
              </div>

              {/* LIVE JSON PAYLOAD SENT TO THE CLIENT'S CRM */}
              <div className="p-4 rounded-xl bg-[#161719] border border-[#B8CDDE]/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8CDDE]">
                    2. Payload JSON enviado a tu CRM
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    POST Webhook
                  </span>
                </div>
                <pre className="text-[10px] font-mono text-[#ECFBFE] bg-[#202123] p-3 rounded-lg border border-[#DEDEDE]/10 overflow-x-auto leading-relaxed">
{JSON.stringify(
  {
    event: 'a4r.lead.status_updated',
    client_tenant: activeTenantId,
    buyer: {
      id: activeLead.id,
      name: activeLead.name || activeLead.fullName,
      phone: activeLead.phone,
      email: activeLead.email || 'pendiente@correo.mx',
    },
    attribution: {
      origin_channel: activeLead.originSource || 'WhatsApp',
      primary_messaging: activeLead.channel || 'whatsapp',
    },
    crm_pipeline: {
      current_stage: activeLead.commercialStage || 'Cita',
      sequence_day: 'Día 2 de 35',
      loss_reason: lossReason === 'Ninguno (Activo)' ? null : lossReason,
      appointment: activeLead.appointmentDate || 'Por confirmar',
      qualified_budget: activeLead.customFields?.presupuesto_mensual || '$320,000 USD',
    },
    ai_summary:
      activeLead.journeyHistory?.[activeLead.journeyHistory.length - 1] ||
      'Calificado por Agente IA Gemini',
  },
  null,
  2
)}
                </pre>
              </div>

              {/* Full Buyer Journey Log */}
              <div className="p-4 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FCDD27] block">
                  3. Bitácora de Eventos Enviados al CRM
                </span>
                <div className="space-y-1.5">
                  {(
                    activeLead.journeyHistory || [
                      `1. Origen conservado: ${activeLead.originSource || 'WhatsApp'}`,
                      `2. Etapa actual: ${activeLead.commercialStage || 'Cita'}`,
                    ]
                  ).map((step, i) => (
                    <div
                      key={i}
                      className="text-[11px] text-[#F0F0F0] bg-[#303133] border border-[#DEDEDE]/10 px-2.5 py-1.5 rounded-lg flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FCDD27] mt-1.5 shrink-0" />
                      <span>{step}</span>
                    </div>
                  ))}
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
            className="bg-[#303133] border border-[#DEDEDE]/20 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#DEDEDE]/15">
              <h3 className="text-sm font-black text-white">
                Registrar Prospecto Manualmente ({tenants.find((t) => t.id === activeTenantId)?.name || activeTenantId})
              </h3>
              <button
                type="button"
                onClick={() => setShowNewContactModal(false)}
                className="text-[#B8CDDE] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#B8CDDE] mb-1 font-semibold">Nombre Completo</label>
                <input
                  type="text"
                  required
                  value={newContactForm.name}
                  onChange={(e) => setNewContactForm({ ...newContactForm, name: e.target.value })}
                  placeholder="Ej. Mariana Vega"
                  className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white"
                />
              </div>
              <div>
                <label className="block text-[#B8CDDE] mb-1 font-semibold">Teléfono WhatsApp</label>
                <input
                  type="text"
                  required
                  value={newContactForm.phone}
                  onChange={(e) => setNewContactForm({ ...newContactForm, phone: e.target.value })}
                  placeholder="+52 55 1234 5678"
                  className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#B8CDDE] mb-1 font-semibold">Canal Primario</label>
                  <select
                    value={newContactForm.channel}
                    onChange={(e) =>
                      setNewContactForm({
                        ...newContactForm,
                        channel: e.target.value as ChannelType,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="instagram">Instagram</option>
                    <option value="messenger">Messenger</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#B8CDDE] mb-1 font-semibold">Tag Inicial</label>
                  <input
                    type="text"
                    value={newContactForm.tag}
                    onChange={(e) => setNewContactForm({ ...newContactForm, tag: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#DEDEDE]/20 text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewContactModal(false)}
                className="px-3 py-1.5 rounded-lg text-xs text-[#B8CDDE] hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black cursor-pointer"
              >
                Guardar Prospecto
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
