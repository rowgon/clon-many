import React, { useState } from 'react';
import {
  Database,
  ShieldCheck,
  UserPlus,
  Building2,
  Stethoscope,
  Eye,
  Camera,
  Wrench,
  Briefcase,
  Download,
  Upload,
  KeyRound,
  Palette,
  Power,
  ArrowUpRight,
  Copy,
  Check,
  Trash2,
  Edit3,
  HardDrive,
  RefreshCw,
  ImagePlus,
  Bot,
  X,
  MessageSquare,
  Compass,
  Share2,
  Sparkles,
  Kanban,
  Sliders,
  CheckCircle2,
  XCircle,
  Lock,
  DollarSign,
  Receipt,
  TrendingUp,
  AlertTriangle,
  FileSpreadsheet,
  ClipboardList,
  Plus,
  Search
} from 'lucide-react';
import {
  TenantAccountSummary,
  IndustryTemplateId,
  WhiteLabelBranding,
  TenantPlanId,
  TenantModulesConfig,
  BillingInvoice,
  BillingStatus,
  PLAN_PRESETS
} from '../../types/arm';

interface SuperAdminTenantsProps {
  tenants: TenantAccountSummary[];
  activeTenantId: string;
  platformMode: 'real_estate_mexico' | 'general_agency';
  onSelectTenantWorkspace: (tenantId: string) => void;
  onCreateTenant: (payload: {
    name: string;
    email: string;
    password: string;
    industry: IndustryTemplateId;
    currency: 'USD' | 'MXN' | 'BS';
    plan?: TenantPlanId;
    modules?: TenantModulesConfig;
    whiteLabel: WhiteLabelBranding;
  }) => Promise<void>;
  onUpdateTenant: (
    tenantId: string,
    payload: Partial<{
      name: string;
      email: string;
      password: string;
      status: 'active' | 'suspended';
      currency: 'USD' | 'MXN' | 'BS';
      plan: TenantPlanId;
      modules: TenantModulesConfig;
      whiteLabel: WhiteLabelBranding;
      monthlyFeeUsd: number;
      billingStatus: BillingStatus;
      nextBillingDate: string;
      adminNotes: string;
    }>
  ) => Promise<void>;
  onDeleteTenant: (tenantId: string) => Promise<void>;
  onRestoreTenantDb: (tenantId: string, backupData: any) => Promise<void>;
  onOpenSuperAdminCredentials?: () => void;
  authToken?: string | null;
}

const MODULE_KEYS: Array<{
  key: keyof TenantModulesConfig;
  label: string;
  shortLabel: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    key: 'inbox',
    label: 'Bandeja Omnicanal (Live Inbox)',
    shortLabel: 'Bandeja Inbound',
    desc: 'Atención WhatsApp y Web con modo híbrido Asesor + IA',
    icon: MessageSquare
  },
  {
    key: 'pipeline',
    label: 'Pipeline Comercial Kanban',
    shortLabel: 'Pipeline Kanban',
    desc: 'Etapas de venta, filtros por canal y métricas de cierre',
    icon: Kanban
  },
  {
    key: 'prospector',
    label: 'Prospectador Web Outbound',
    shortLabel: 'Prospectador Outbound',
    desc: 'Búsqueda Google Maps B2B, reactivador de bases y guiones',
    icon: Compass
  },
  {
    key: 'agentStudio',
    label: 'Estudio del Agente IA (Gemini 4 Hydrogen)',
    shortLabel: 'Estudio IA',
    desc: 'Prompts, FAQs del sector y cualificación autónoma',
    icon: Sparkles
  },
  {
    key: 'integrations',
    label: 'Hub de Conexiones & Pauta Ads',
    shortLabel: 'Conexiones Ads & CRM',
    desc: 'Meta Ads, Google Ads, TikTok Ads, Webhooks CRM y Maps Key',
    icon: Share2
  }
];

const INDUSTRY_OPTIONS: Array<{
  id: IndustryTemplateId;
  label: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'real_estate_mexico',
    label: 'Inmobiliaria / Preventas / Airbnb',
    desc: 'Desarrollos, lotes, fideicomisos y rentas vacacionales (MX & US)',
    icon: Building2
  },
  {
    id: 'dental_clinic',
    label: 'Clínica Odontológica / Salud',
    desc: 'Ortodoncia, implantes, diseño de sonrisa y valoración',
    icon: Stethoscope
  },
  {
    id: 'optical_center',
    label: 'Óptica & Centro Visual',
    desc: 'Examen computarizado, monturas y cristales progresivos',
    icon: Eye
  },
  {
    id: 'photo_events',
    label: 'Fotografía & Agencia de Eventos',
    desc: 'Bodas, XV años, sesiones corporativas y reserva de fechas',
    icon: Camera
  },
  {
    id: 'auto_repair',
    label: 'Taller Mecánico & Autopartes',
    desc: 'Diagnóstico por escáner, mantenimiento y repuestos',
    icon: Wrench
  },
  {
    id: 'agency_b2b',
    label: 'Agencia de Marketing / B2B SaaS',
    desc: 'Embudos omnicanal, pauta digital y automatización',
    icon: Briefcase
  },
  {
    id: 'custom',
    label: 'Otro Nicho / Personalizado (Genérico)',
    desc: 'Base adaptable en blanco para cualquier otro giro o comercio',
    icon: Sparkles
  }
];

const ACCENT_PRESETS = [
  { label: 'Ámbar Ejecutivo', hex: '#F59E0B' },
  { label: 'Esmeralda Salud', hex: '#10B981' },
  { label: 'Azul Corporativo', hex: '#3B82F6' },
  { label: 'Violeta SaaS', hex: '#8B5CF6' },
  { label: 'Rosa Estudio', hex: '#EC4899' },
  { label: 'Rojo Automotriz', hex: '#EF4444' },
  { label: 'Cian Digital', hex: '#06B6D4' }
];

export const SuperAdminTenants: React.FC<SuperAdminTenantsProps> = ({
  tenants,
  activeTenantId,
  platformMode,
  onSelectTenantWorkspace,
  onCreateTenant,
  onUpdateTenant,
  onDeleteTenant,
  onRestoreTenantDb,
  onOpenSuperAdminCredentials,
  authToken
}) => {
  const [adminTab, setAdminTab] = useState<'clients' | 'finance' | 'admin'>('clients');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');
  const [financeSummary, setFinanceSummary] = useState<{
    mrrUsd: number;
    arrUsd: number;
    collectedInvoicesUsd: number;
    pendingUsd: number;
    overdueUsd: number;
    estimatedInfraCostUsd: number;
    netMarginUsd: number;
    activeTenants: number;
    totalTenants: number;
    totalStorageBytes: number;
    totalSubUsers: number;
    byPlan: Record<string, { count: number; mrrUsd: number }>;
  } | null>(null);
  const [invoices, setInvoices] = useState<BillingInvoice[]>([]);
  const [isLoadingFinance, setIsLoadingFinance] = useState(false);
  const [invoiceTenantId, setInvoiceTenantId] = useState('');
  const [invoiceAmount, setInvoiceAmount] = useState('299');
  const [invoiceConcept, setInvoiceConcept] = useState('Suscripción mensual ARM');
  const [invoiceStatus, setInvoiceStatus] = useState<'paid' | 'pending' | 'overdue'>('pending');
  const [notesDrafts, setNotesDrafts] = useState<Record<string, string>>({});
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTenant, setEditingTenant] = useState<TenantAccountSummary | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Create Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newIndustry, setNewIndustry] = useState<IndustryTemplateId>(
    platformMode === 'real_estate_mexico' ? 'real_estate_mexico' : 'dental_clinic'
  );
  const [newCurrency, setNewCurrency] = useState<'USD' | 'MXN' | 'BS'>('USD');
  const [newWlEnabled, setNewWlEnabled] = useState(false);
  const [newWlBrandName, setNewWlBrandName] = useState('');
  const [newWlSubtitle, setNewWlSubtitle] = useState('Autonomous Relationship Management');
  const [newWlLogoUrl, setNewWlLogoUrl] = useState('');
  const [newWlColor, setNewWlColor] = useState('#F59E0B');
  const [newWlSecondaryColor, setNewWlSecondaryColor] = useState('#0F172A');

  // Edit Form State
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [editCurrency, setEditCurrency] = useState<'USD' | 'MXN' | 'BS'>('USD');
  const [editWlEnabled, setEditWlEnabled] = useState(false);
  const [editWlBrandName, setEditWlBrandName] = useState('');
  const [editWlSubtitle, setEditWlSubtitle] = useState('');
  const [editWlLogoUrl, setEditWlLogoUrl] = useState('');
  const [editWlColor, setEditWlColor] = useState('#F59E0B');
  const [editWlSecondaryColor, setEditWlSecondaryColor] = useState('#0F172A');

  // Plan & Modules State (Create)
  const [newPlan, setNewPlan] = useState<TenantPlanId>('pro');
  const [newModules, setNewModules] = useState<TenantModulesConfig>({
    inbox: true,
    pipeline: true,
    prospector: true,
    agentStudio: true,
    integrations: false
  });

  // Plan & Modules State (Edit)
  const [editPlan, setEditPlan] = useState<TenantPlanId>('pro');
  const [editModules, setEditModules] = useState<TenantModulesConfig>({
    inbox: true,
    pipeline: true,
    prospector: true,
    agentStudio: true,
    integrations: false
  });

  // Quick Plan Modal State
  const [quickPlanTenant, setQuickPlanTenant] = useState<TenantAccountSummary | null>(null);
  const [quickPlan, setQuickPlan] = useState<TenantPlanId>('pro');
  const [quickModules, setQuickModules] = useState<TenantModulesConfig>({
    inbox: true,
    pipeline: true,
    prospector: true,
    agentStudio: true,
    integrations: false
  });

  const detectMatchingPlan = (m: TenantModulesConfig): TenantPlanId => {
    if (
      m.inbox === PLAN_PRESETS.enterprise.modules.inbox &&
      m.pipeline === PLAN_PRESETS.enterprise.modules.pipeline &&
      m.prospector === PLAN_PRESETS.enterprise.modules.prospector &&
      m.agentStudio === PLAN_PRESETS.enterprise.modules.agentStudio &&
      m.integrations === PLAN_PRESETS.enterprise.modules.integrations
    ) {
      return 'enterprise';
    }
    if (
      m.inbox === PLAN_PRESETS.pro.modules.inbox &&
      m.pipeline === PLAN_PRESETS.pro.modules.pipeline &&
      m.prospector === PLAN_PRESETS.pro.modules.prospector &&
      m.agentStudio === PLAN_PRESETS.pro.modules.agentStudio &&
      m.integrations === PLAN_PRESETS.pro.modules.integrations
    ) {
      return 'pro';
    }
    if (
      m.inbox === PLAN_PRESETS.starter.modules.inbox &&
      m.pipeline === PLAN_PRESETS.starter.modules.pipeline &&
      m.prospector === PLAN_PRESETS.starter.modules.prospector &&
      m.agentStudio === PLAN_PRESETS.starter.modules.agentStudio &&
      m.integrations === PLAN_PRESETS.starter.modules.integrations
    ) {
      return 'starter';
    }
    return 'custom';
  };

  const handleSelectNewPlan = (p: TenantPlanId) => {
    setNewPlan(p);
    if (p !== 'custom') {
      setNewModules({ ...PLAN_PRESETS[p].modules });
    }
  };

  const handleToggleNewModule = (modKey: keyof TenantModulesConfig) => {
    setNewModules((prev) => {
      const next = { ...prev, [modKey]: !prev[modKey] };
      setNewPlan(detectMatchingPlan(next));
      return next;
    });
  };

  const handleSelectEditPlan = (p: TenantPlanId) => {
    setEditPlan(p);
    if (p !== 'custom') {
      setEditModules({ ...PLAN_PRESETS[p].modules });
    }
  };

  const handleToggleEditModule = (modKey: keyof TenantModulesConfig) => {
    setEditModules((prev) => {
      const next = { ...prev, [modKey]: !prev[modKey] };
      setEditPlan(detectMatchingPlan(next));
      return next;
    });
  };

  const handleOpenQuickPlan = (t: TenantAccountSummary) => {
    const plan = t.plan || 'pro';
    const mods = t.modules || PLAN_PRESETS[plan]?.modules || {
      inbox: true,
      pipeline: true,
      prospector: true,
      agentStudio: true,
      integrations: false
    };
    setQuickPlanTenant(t);
    setQuickPlan(plan);
    setQuickModules({ ...mods });
  };

  const handleSelectQuickPlan = (p: TenantPlanId) => {
    setQuickPlan(p);
    if (p !== 'custom') {
      setQuickModules({ ...PLAN_PRESETS[p].modules });
    }
  };

  const handleToggleQuickModule = (modKey: keyof TenantModulesConfig) => {
    setQuickModules((prev) => {
      const next = { ...prev, [modKey]: !prev[modKey] };
      setQuickPlan(detectMatchingPlan(next));
      return next;
    });
  };

  const handleQuickPlanSave = async () => {
    if (!quickPlanTenant) return;
    setIsSubmitting(true);
    try {
      await onUpdateTenant(quickPlanTenant.id, {
        plan: quickPlan,
        modules: quickModules
      });
      setQuickPlanTenant(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalLeads = tenants.reduce((acc, t) => acc + (t.leadsCount || 0), 0);
  const totalAppointments = tenants.reduce((acc, t) => acc + (t.appointmentsCount || 0), 0);
  const activeCount = tenants.filter((t) => t.status === 'active').length;

  const copyCredentials = (t: TenantAccountSummary) => {
    const text = `Acceso Plataforma ARM\nEmpresa: ${t.name}\nUsuario: ${t.email}\nContraseña: ${t.password || 'cliente123'}\nBase de Datos Aislada: ${t.dbFilePath}`;
    navigator.clipboard.writeText(text);
    setCopiedId(t.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleLogoFileUpload = (
    file: File | null,
    setter: (dataUrl: string) => void
  ) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('El logo no debe superar los 2 MB. Te recomendamos PNG, SVG o WebP ligero.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) {
        setter(String(ev.target.result));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleOpenEdit = (t: TenantAccountSummary) => {
    setEditingTenant(t);
    setEditName(t.name);
    setEditEmail(t.email);
    setEditPassword(t.password || '');
    setEditCurrency(t.currency);
    setEditWlEnabled(t.whiteLabel?.enabled || false);
    setEditWlBrandName(t.whiteLabel?.brandName || t.name);
    setEditWlSubtitle(t.whiteLabel?.brandSubtitle || 'Autonomous Relationship Management');
    setEditWlLogoUrl(t.whiteLabel?.logoUrl || '');
    setEditWlColor(t.whiteLabel?.accentColor || '#F59E0B');
    setEditWlSecondaryColor(t.whiteLabel?.secondaryColor || '#0F172A');
    const p = t.plan || 'pro';
    setEditPlan(p);
    setEditModules(t.modules || PLAN_PRESETS[p]?.modules || {
      inbox: true,
      pipeline: true,
      prospector: true,
      agentStudio: true,
      integrations: false
    });
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim() || !newPassword.trim()) return;
    setIsSubmitting(true);
    try {
      await onCreateTenant({
        name: newName.trim(),
        email: newEmail.trim().toLowerCase(),
        password: newPassword.trim(),
        industry: newIndustry,
        currency: newCurrency,
        plan: newPlan,
        modules: newModules,
        whiteLabel: {
          enabled: newWlEnabled,
          brandName: newWlBrandName.trim() || newName.trim(),
          brandSubtitle: newWlSubtitle.trim() || 'Autonomous Relationship Management',
          logoUrl: newWlLogoUrl.trim() || undefined,
          accentColor: newWlColor.startsWith('#') ? newWlColor : `#${newWlColor}`,
          secondaryColor: newWlSecondaryColor.startsWith('#')
            ? newWlSecondaryColor
            : `#${newWlSecondaryColor}`
        }
      });
      setIsCreateOpen(false);
      setNewName('');
      setNewEmail('');
      setNewPassword('');
      setNewWlEnabled(false);
      setNewWlBrandName('');
      setNewWlLogoUrl('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTenant) return;
    setIsSubmitting(true);
    try {
      await onUpdateTenant(editingTenant.id, {
        name: editName.trim(),
        email: editEmail.trim().toLowerCase(),
        password: editPassword.trim() || undefined,
        currency: editCurrency,
        plan: editPlan,
        modules: editModules,
        whiteLabel: {
          enabled: editWlEnabled,
          brandName: editWlBrandName.trim() || editName.trim(),
          brandSubtitle: editWlSubtitle.trim() || 'Autonomous Relationship Management',
          logoUrl: editWlLogoUrl.trim() || undefined,
          accentColor: editWlColor.startsWith('#') ? editWlColor : `#${editWlColor}`,
          secondaryColor: editWlSecondaryColor.startsWith('#')
            ? editWlSecondaryColor
            : `#${editWlSecondaryColor}`
        }
      });
      setEditingTenant(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadDb = (tenantId: string) => {
    window.open(`/api/admin/tenants/${tenantId}/export-db`, '_blank');
  };

  const handleUploadDbFile = (tenantId: string, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        await onRestoreTenantDb(tenantId, parsed);
      } catch {
        alert('El archivo seleccionado no es un respaldo JSON válido.');
      }
    };
    reader.readAsText(file);
  };

  const formatBytes = (bytes: number) => {
    if (!bytes || bytes < 1024) return `${bytes || 512} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const adminHeaders = React.useCallback((): Record<string, string> => {
    const h: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-user-role': 'super_admin'
    };
    if (authToken) h['x-auth-token'] = authToken;
    return h;
  }, [authToken]);

  const fetchFinanceData = React.useCallback(async () => {
    setIsLoadingFinance(true);
    try {
      const res = await fetch('/api/admin/finance', { headers: adminHeaders() });
      if (res.ok) {
        const data = await res.json();
        setFinanceSummary(data.summary || null);
        setInvoices(Array.isArray(data.invoices) ? data.invoices : []);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingFinance(false);
    }
  }, [adminHeaders]);

  React.useEffect(() => {
    fetchFinanceData();
  }, [fetchFinanceData, tenants.length]);

  React.useEffect(() => {
    if (!invoiceTenantId && tenants.length > 0) {
      setInvoiceTenantId(tenants[0].id);
      setInvoiceAmount(String(tenants[0].monthlyFeeUsd ?? 299));
    }
  }, [tenants, invoiceTenantId]);

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceTenantId) return;
    const res = await fetch('/api/admin/finance/invoices', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({
        tenantId: invoiceTenantId,
        amountUsd: Number(invoiceAmount) || 0,
        concept: invoiceConcept.trim() || 'Suscripción mensual ARM',
        status: invoiceStatus
      })
    });
    if (res.ok) {
      await fetchFinanceData();
    }
  };

  const handleUpdateInvoiceStatus = async (
    invoiceId: string,
    status: 'paid' | 'pending' | 'overdue'
  ) => {
    const res = await fetch(`/api/admin/finance/invoices/${invoiceId}`, {
      method: 'PATCH',
      headers: adminHeaders(),
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      await fetchFinanceData();
    }
  };

  const handleDeleteInvoice = async (invoiceId: string) => {
    const res = await fetch(`/api/admin/finance/invoices/${invoiceId}`, {
      method: 'DELETE',
      headers: adminHeaders()
    });
    if (res.ok) {
      await fetchFinanceData();
    }
  };

  const handleExportFinanceCsv = async () => {
    const res = await fetch('/api/admin/finance/export-csv', { headers: adminHeaders() });
    if (!res.ok) return;
    const text = await res.text();
    const blob = new Blob([text], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finanzas-superadmin-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredTenants = tenants.filter((t) => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      {/* Header & Executive Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 font-mono text-[10px] font-bold uppercase tracking-wider">
              Super Admin · Arquitectura Multi-DB
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              1 Base Maestra + 1 Base de Datos Física Independiente por Cliente
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
            Centro de Control de Clientes & Bases de Datos Aisladas
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenSuperAdminCredentials && (
            <button
              onClick={onOpenSuperAdminCredentials}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111722] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-xs transition-all cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-blue-500" />
              <span>Credenciales Super Admin</span>
            </button>
          )}
          <button
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Crear Cliente + Aprovisionar Base de Datos</span>
          </button>
        </div>
      </div>

      {/* Unified Multi-DB Telemetry Strip */}
      <div className="bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
            <HardDrive className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
              Base de Datos Principal (Master Registry)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                data/master.db.json
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                BLINDADA
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-8">
          <div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Bases de Datos de Clientes
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {tenants.length} independientes ({activeCount} activas)
            </span>
          </div>

          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

          <div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Aislamiento Ante Fallos
            </span>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Físico + Auto-Backup (.bak)</span>
            </span>
          </div>

          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

          <div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Volumen Global Operado
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
              {totalLeads} Leads · {totalAppointments} Citas
            </span>
          </div>
        </div>
      </div>

      {/* Super Admin Section Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAdminTab('clients')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              adminTab === 'clients'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'bg-white dark:bg-[#111722] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Clientes & Multi-DB ({tenants.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('finance')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              adminTab === 'finance'
                ? 'bg-emerald-500 text-slate-950 shadow-xs'
                : 'bg-white dark:bg-[#111722] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Finanzas & Facturación</span>
            {financeSummary && (
              <span className="px-1.5 py-0.5 rounded bg-black/15 text-[10px] font-mono">
                ${financeSummary.mrrUsd}/mes
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('admin')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              adminTab === 'admin'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#111722] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Administración & Auditoría</span>
          </button>
        </div>

        {adminTab === 'clients' && tenants.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar cliente o correo..."
                className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111722] text-xs text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'suspended')}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111722] text-xs text-slate-800 dark:text-slate-100"
            >
              <option value="all">Todos</option>
              <option value="active">Activos</option>
              <option value="suspended">Suspendidos</option>
            </select>
          </div>
        )}
      </div>

      {/* TAB 1: CLIENTS & MULTI-DB */}
      {adminTab === 'clients' && (tenants.length === 0 ? (
        <div className="bg-white dark:bg-[#111722] border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 border border-amber-500/25 flex items-center justify-center mx-auto">
            <UserPlus className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Aún no tienes clientes registrados
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Crea tu primer cliente (por ejemplo, el acceso de tu PM o empresa cliente). Se aprovisionará automáticamente su base de datos física independiente y sus credenciales de ingreso.
            </p>
          </div>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Crear Primer Cliente + Aprovisionar Base de Datos</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredTenants.map((tenant) => {
          const isCurrent = tenant.id === activeTenantId;
          const indMeta =
            INDUSTRY_OPTIONS.find((i) => i.id === tenant.industry) || INDUSTRY_OPTIONS[0];
          const IndIcon = indMeta.icon;
          const hasCustomLogo = tenant.whiteLabel?.enabled && tenant.whiteLabel?.logoUrl;

          return (
            <div
              key={tenant.id}
              className={`bg-white dark:bg-[#111722] rounded-xl border transition-all p-5 flex flex-col justify-between gap-4 ${
                isCurrent
                  ? 'border-amber-500/60 ring-1 ring-amber-500/30'
                  : 'border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Top Row: Company Info, Logo & Status */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  {hasCustomLogo ? (
                    <img
                      src={tenant.whiteLabel.logoUrl}
                      alt={tenant.whiteLabel.brandName || tenant.name}
                      className="w-10 h-10 rounded-xl object-contain bg-slate-100 dark:bg-[#0D131F] p-1 border border-slate-200 dark:border-slate-800 shrink-0"
                    />
                  ) : (
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-slate-950 font-bold shadow-sm"
                      style={{
                        backgroundColor: tenant.whiteLabel?.enabled
                          ? tenant.whiteLabel.accentColor
                          : '#F59E0B'
                      }}
                    >
                      <IndIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                        {tenant.name}
                      </h3>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-500 border border-amber-500/30">
                          EN INSPECCIÓN
                        </span>
                      )}
                      {tenant.whiteLabel?.enabled && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-white/20"
                            style={{ backgroundColor: tenant.whiteLabel.accentColor }}
                          />
                          <span>
                            {tenant.whiteLabel.brandName} ({tenant.whiteLabel.accentColor})
                          </span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {indMeta.label} · Moneda: <strong className="font-mono">{tenant.currency}</strong> · Cuota:{' '}
                      <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                        ${tenant.monthlyFeeUsd ?? 0}/mes
                      </strong>{' '}
                      <span
                        className={`ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                          (tenant.billingStatus || 'paid') === 'paid'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : tenant.billingStatus === 'overdue'
                              ? 'bg-rose-500/10 text-rose-500'
                              : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {tenant.billingStatus === 'overdue'
                          ? 'Vencido'
                          : tenant.billingStatus === 'pending'
                            ? 'Pendiente'
                            : tenant.billingStatus === 'trial'
                              ? 'Trial'
                              : 'Al día'}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Status Badge & Kill Switch */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() =>
                      onUpdateTenant(tenant.id, {
                        status: tenant.status === 'active' ? 'suspended' : 'active'
                      })
                    }
                    title={
                      tenant.status === 'active'
                        ? 'Suspender acceso y bot de este cliente'
                        : 'Reactivar acceso y bot de este cliente'
                    }
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                      tenant.status === 'active'
                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20'
                    }`}
                  >
                    <Power className="w-3 h-3" />
                    <span>{tenant.status === 'active' ? 'ACTIVO' : 'SUSPENDIDO'}</span>
                  </button>
                </div>
              </div>

              {/* Plan Comercial & Módulos Habilitados */}
              {(() => {
                const planKey = tenant.plan || 'pro';
                const preset = PLAN_PRESETS[planKey] || PLAN_PRESETS.pro;
                const mods = tenant.modules || preset.modules;

                return (
                  <div className="space-y-2 p-3 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200/70 dark:border-slate-800/80">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase text-slate-400">
                          Plan Comercial:
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[11px] font-extrabold flex items-center gap-1.5 ${
                          planKey === 'enterprise'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25'
                            : planKey === 'starter'
                            ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            : planKey === 'custom'
                            ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/25'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25'
                        }`}>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{preset.name}</span>
                          {preset.priceMonthlyUSD > 0 ? (
                            <span className="font-mono text-[10px]">(${preset.priceMonthlyUSD}/mes)</span>
                          ) : (
                            <span className="text-[9px]">A Medida</span>
                          )}
                        </span>
                      </div>

                      <button
                        onClick={() => handleOpenQuickPlan(tenant)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-[11px] transition-all cursor-pointer shadow-xs"
                      >
                        <Sliders className="w-3 h-3" />
                        <span>Habilitar Módulos & Planes</span>
                      </button>
                    </div>

                    {/* 5 Modules Active Status Indicators */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5 pt-1">
                      {MODULE_KEYS.map((mod) => {
                        const isModActive = mods[mod.key] !== false;
                        const ModIcon = mod.icon;
                        return (
                          <div
                            key={mod.key}
                            title={`${mod.label}: ${isModActive ? 'Habilitado' : 'Deshabilitado'}`}
                            className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-medium border transition-colors ${
                              isModActive
                                ? 'bg-white dark:bg-[#131B2A] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                                : 'bg-slate-100/50 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500 border-dashed border-slate-200 dark:border-slate-800 opacity-60'
                            }`}
                          >
                            <ModIcon className={`w-3 h-3 shrink-0 ${isModActive ? 'text-amber-500' : 'text-slate-400'}`} />
                            <span className="truncate flex-1">{mod.shortLabel}</span>
                            {isModActive ? (
                              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                            ) : (
                              <XCircle className="w-2.5 h-2.5 text-rose-500 shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Middle Row: Isolated Database Telemetry & Client Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200/70 dark:border-slate-800/80 text-xs">
                {/* Physical DB Box */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <Database className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Base de Datos Independiente</span>
                  </div>
                  <p className="font-mono text-[11px] text-slate-800 dark:text-slate-200 truncate">
                    {tenant.dbFilePath}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    <span>Tamaño: {formatBytes(tenant.dbSizeBytes)}</span>
                    <span>·</span>
                    <span>{tenant.leadsCount} Leads</span>
                    <span>·</span>
                    <span>{tenant.appointmentsCount} Citas</span>
                  </div>
                </div>

                {/* Client Login Credentials Box */}
                <div className="space-y-1 sm:border-l sm:border-slate-200 dark:sm:border-slate-800 sm:pl-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <KeyRound className="w-3.5 h-3.5 text-amber-500" />
                      <span>Acceso del Cliente</span>
                    </div>
                    <button
                      onClick={() => copyCredentials(tenant)}
                      className="flex items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      {copiedId === tenant.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copiar acceso</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="font-mono text-[11px] text-slate-800 dark:text-slate-200 truncate">
                    Usuario: {tenant.email}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Clave: {tenant.password || '••••••••'}
                  </p>
                </div>
              </div>

              {/* Bottom Actions Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectTenantWorkspace(tenant.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-all cursor-pointer"
                  >
                    <span>Gestionar Panel del Cliente</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleOpenEdit(tenant)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#161F30] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs border border-slate-200/80 dark:border-slate-700/80 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Logo, Color & Acceso</span>
                  </button>
                </div>

                {/* Independent DB Backup / Restore / Delete */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleDownloadDb(tenant.id)}
                    title="Descargar respaldo JSON de la base de datos independiente de este cliente"
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#161F30] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-semibold border border-slate-200/80 dark:border-slate-700/80 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Backup BD</span>
                  </button>

                  <label
                    title="Restaurar base de datos de este cliente desde un archivo JSON sin afectar a los demás"
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#161F30] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-semibold border border-slate-200/80 dark:border-slate-700/80 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-blue-500" />
                    <span>Restaurar</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={(e) => handleUploadDbFile(tenant.id, e.target.files?.[0] || null)}
                    />
                  </label>

                  {tenant.id !== 'default' && (
                    <button
                      onClick={() => {
                        if (
                          confirm(
                            `¿Eliminar la cuenta "${tenant.name}" y su base de datos independiente?`
                          )
                        ) {
                          onDeleteTenant(tenant.id);
                        }
                      }}
                      title="Eliminar cliente"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        </div>
      ))}

      {/* TAB 2: FINANZAS & FACTURACIÓN */}
      {adminTab === 'finance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>MRR Activo (Mensual)</span>
                <DollarSign className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                ${financeSummary?.mrrUsd ?? 0} <span className="text-xs font-normal text-slate-400">USD</span>
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                {financeSummary?.activeTenants ?? activeCount} clientes activos facturando
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>ARR Proyectado (Anual)</span>
                <TrendingUp className="w-4 h-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                ${financeSummary?.arrUsd ?? 0} <span className="text-xs font-normal text-slate-400">USD</span>
              </div>
              <p className="text-[11px] text-slate-400">Proyección anualizada sobre MRR actual</p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Por Cobrar / Vencido</span>
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">
                ${(financeSummary?.pendingUsd ?? 0) + (financeSummary?.overdueUsd ?? 0)}{' '}
                <span className="text-xs font-normal text-slate-400">USD</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Cobrado en facturas: ${financeSummary?.collectedInvoicesUsd ?? 0} USD
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Margen Neto Estimado</span>
                <Receipt className="w-4 h-4 text-purple-500" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                ${financeSummary?.netMarginUsd ?? 0} <span className="text-xs font-normal text-slate-400">USD</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Costo infra/IA est.: -${financeSummary?.estimatedInfraCostUsd ?? 0} USD/mes
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Create Invoice Form */}
            <form
              onSubmit={handleCreateInvoice}
              className="p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-500" />
                  <span>Registrar Cobro / Factura</span>
                </h3>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Cliente
                </label>
                <select
                  value={invoiceTenantId}
                  onChange={(e) => {
                    const tid = e.target.value;
                    setInvoiceTenantId(tid);
                    const found = tenants.find((t) => t.id === tid);
                    if (found) setInvoiceAmount(String(found.monthlyFeeUsd ?? 149));
                  }}
                  className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} (${t.monthlyFeeUsd ?? 0}/mes)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Monto (USD)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={invoiceAmount}
                    onChange={(e) => setInvoiceAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Estado
                  </label>
                  <select
                    value={invoiceStatus}
                    onChange={(e) => setInvoiceStatus(e.target.value as 'paid' | 'pending' | 'overdue')}
                    className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="paid">Pagada</option>
                    <option value="pending">Pendiente</option>
                    <option value="overdue">Vencida</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Concepto
                </label>
                <input
                  type="text"
                  value={invoiceConcept}
                  onChange={(e) => setInvoiceConcept(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border text-xs bg-slate-50 dark:bg-[#161F30] border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={tenants.length === 0}
                className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs transition-all disabled:opacity-50 cursor-pointer"
              >
                Emitir / Registrar Factura
              </button>
            </form>

            {/* Invoices Ledger */}
            <div className="lg:col-span-2 p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Libro de Facturación & Cobros ({invoices.length})
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={fetchFinanceData}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingFinance ? 'animate-spin' : ''}`} />
                    <span>Actualizar</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportFinanceCsv}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-800 cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Exportar CSV</span>
                  </button>
                </div>
              </div>

              {invoices.length === 0 ? (
                <p className="text-xs text-slate-400 py-8 text-center">
                  No hay facturas registradas aún. Emite un cobro desde el formulario izquierdo para llevar el control financiero.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
                        <th className="py-2 pr-3">Cliente</th>
                        <th className="py-2 pr-3">Concepto</th>
                        <th className="py-2 pr-3">Monto</th>
                        <th className="py-2 pr-3">Estado</th>
                        <th className="py-2 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                      {invoices.map((inv) => (
                        <tr key={inv.id}>
                          <td className="py-2.5 pr-3 font-semibold text-slate-800 dark:text-slate-100">
                            {inv.tenantName}
                            <div className="text-[10px] font-mono text-slate-400">{inv.billingMonth}</div>
                          </td>
                          <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{inv.concept}</td>
                          <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 dark:text-white">
                            ${inv.amountUsd} USD
                          </td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                inv.status === 'paid'
                                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                  : inv.status === 'overdue'
                                    ? 'bg-rose-500/10 text-rose-500'
                                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              {inv.status === 'paid' ? 'Pagada' : inv.status === 'overdue' ? 'Vencida' : 'Pendiente'}
                            </span>
                          </td>
                          <td className="py-2.5 text-right space-x-1.5 whitespace-nowrap">
                            {inv.status !== 'paid' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateInvoiceStatus(inv.id, 'paid')}
                                className="px-2 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px] cursor-pointer"
                              >
                                Marcar Pagada
                              </button>
                            )}
                            {inv.status !== 'overdue' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateInvoiceStatus(inv.id, 'overdue')}
                                className="px-2 py-1 rounded bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 font-semibold text-[11px] cursor-pointer"
                              >
                                Vencida
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteInvoice(inv.id)}
                              className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                              title="Eliminar factura"
                            >
                              <Trash2 className="w-3.5 h-3.5 inline" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ADMINISTRACIÓN & AUDITORÍA */}
      {adminTab === 'admin' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs text-slate-500">Almacenamiento Total Multi-DB</span>
              <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
                {formatBytes(financeSummary?.totalStorageBytes || 0)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs text-slate-500">Asesores / Sub-Usuarios Totales</span>
              <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
                {financeSummary?.totalSubUsers ?? 0} usuarios
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs text-slate-500">Respaldos Automáticos (.bak)</span>
              <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                100% Sincronizados
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
              Control Administrativo y Notas por Cliente
            </h3>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
                  <th className="py-2 pr-3">Cliente</th>
                  <th className="py-2 pr-3">Plan / Cuota</th>
                  <th className="py-2 pr-3">Equipo</th>
                  <th className="py-2 pr-3">Peso BD</th>
                  <th className="py-2 pr-3">Notas Administrativas</th>
                  <th className="py-2 text-right">Guardar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {tenants.map((t) => {
                  const draftNote = notesDrafts[t.id] ?? t.adminNotes ?? '';
                  return (
                    <tr key={t.id}>
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">
                        {t.name}
                        <div className="text-[10px] font-mono text-slate-400">{t.email}</div>
                      </td>
                      <td className="py-2.5 pr-3 font-mono">
                        {(t.plan || 'pro').toUpperCase()} · ${t.monthlyFeeUsd ?? 0}/mes
                      </td>
                      <td className="py-2.5 pr-3">{(t.subUsers || []).length} sub-usuarios</td>
                      <td className="py-2.5 pr-3 font-mono">{formatBytes(t.dbSizeBytes)}</td>
                      <td className="py-2.5 pr-3">
                        <input
                          type="text"
                          value={draftNote}
                          onChange={(e) => setNotesDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))}
                          placeholder="Ej. Contrato anual, contacto facturación..."
                          className="w-full min-w-[220px] px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] text-xs"
                        />
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => onUpdateTenant(t.id, { adminNotes: draftNote })}
                          className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[11px] cursor-pointer"
                        >
                          Guardar Nota
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL: CREATE NEW TENANT + INDEPENDENT DB + LOGO & BRAND COLORS */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Alta de Nuevo Cliente + Base de Datos Independiente
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Aprovisiona su archivo de base de datos físico aislado, accesos y Marca Blanca
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nombre Comercial del Cliente *
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej: Grupo Inmobiliario Mayan / Clínica Dental Sonrisa"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Moneda Principal
                  </label>
                  <select
                    value={newCurrency}
                    onChange={(e) => setNewCurrency(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="USD">USD ($ Dólares)</option>
                    <option value="MXN">MXN ($ Pesos Mexicanos)</option>
                    <option value="BS">BS (Bolívares / Multimoneda)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Usuario / Correo de Inicio de Sesión *
                  </label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="cliente@empresa.com"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Contraseña de Acceso *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Ej: Maya2026*"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Plan de Suscripción & Módulos Habilitados */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Plan de Suscripción & Módulos Habilitados
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        Selecciona un plan o personaliza qué herramientas tiene activas este cliente
                      </span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    newPlan === 'enterprise' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30' :
                    newPlan === 'starter' ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300' :
                    newPlan === 'custom' ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30' :
                    'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  }`}>
                    {PLAN_PRESETS[newPlan]?.name || 'Plan Pro'}
                  </span>
                </div>

                {/* Plan Selector Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['starter', 'pro', 'enterprise', 'custom'] as TenantPlanId[]).map((planKey) => {
                    const preset = PLAN_PRESETS[planKey];
                    const isSelected = newPlan === planKey;
                    return (
                      <button
                        type="button"
                        key={planKey}
                        onClick={() => handleSelectNewPlan(planKey)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 ring-1 ring-amber-500/50'
                            : 'bg-white dark:bg-[#131B2A] border-slate-200 dark:border-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-bold text-[11px] text-slate-900 dark:text-white truncate">
                            {preset.name}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-xs text-amber-600 dark:text-amber-400 block">
                          {preset.priceMonthlyUSD > 0 ? `$${preset.priceMonthlyUSD}/mes` : 'Variable'}
                        </span>
                        <span className="text-[9px] text-slate-500 dark:text-slate-400 block line-clamp-1 mt-0.5">
                          {preset.tagline}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 5 Module Toggles */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Módulos Individuales (Activar / Desactivar):
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {MODULE_KEYS.map((mod) => (
                      <label
                        key={mod.key}
                        className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-[#131B2A] border border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <mod.icon className="w-4 h-4 text-amber-500 shrink-0" />
                          <div className="min-w-0">
                            <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">
                              {mod.label}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">
                              {mod.desc}
                            </span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={newModules[mod.key]}
                          onChange={() => handleToggleNewModule(mod.key)}
                          className="w-4 h-4 accent-amber-500 rounded cursor-pointer shrink-0 ml-2"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Industry Playbook Selection */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Plantilla de Entrenamiento Inicial (Pre-carga su Base de Datos con Brief y FAQs del sector)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INDUSTRY_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const selected = newIndustry === opt.id;
                    return (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() => setNewIndustry(opt.id)}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                          selected
                            ? 'bg-amber-500/10 border-amber-500 text-slate-900 dark:text-white'
                            : 'bg-slate-50 dark:bg-[#0D131F] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            selected ? 'text-amber-500' : 'text-slate-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <span className="font-bold block text-[11px] truncate">{opt.label}</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">
                            {opt.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* White-Label Customization Block (Logo + HEX Colors + Brand Name) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-amber-500" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Personalización de Marca Blanca para este Cliente
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Sube el logo del cliente y coloca los códigos HEX de sus colores corporativos
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={newWlEnabled}
                    onChange={(e) => setNewWlEnabled(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 cursor-pointer"
                  />
                </div>

                {newWlEnabled && (
                  <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                    {/* Row 1: Brand Name & Subtitle */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Nombre de Marca en Sidebar
                        </label>
                        <input
                          type="text"
                          value={newWlBrandName}
                          onChange={(e) => setNewWlBrandName(e.target.value)}
                          placeholder={newName || 'Ej: Mayan Luxury CRM'}
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Subtítulo / Eslogan Corporativo
                        </label>
                        <input
                          type="text"
                          value={newWlSubtitle}
                          onChange={(e) => setNewWlSubtitle(e.target.value)}
                          placeholder="Ej: Portal Exclusivo de Clientes"
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Row 2: Client Logo Upload + URL */}
                    <div className="p-3 rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-2.5">
                      <label className="block font-semibold text-slate-700 dark:text-slate-300">
                        Logo del Cliente (Archivo de imagen o URL directa)
                      </label>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        {newWlLogoUrl ? (
                          <div className="relative group shrink-0">
                            <img
                              src={newWlLogoUrl}
                              alt="Vista previa logo"
                              className="w-12 h-12 rounded-xl object-contain bg-slate-100 dark:bg-[#0D131F] p-1 border border-slate-200 dark:border-slate-700"
                            />
                            <button
                              type="button"
                              onClick={() => setNewWlLogoUrl('')}
                              title="Quitar logo"
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] shadow cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-slate-950 font-bold"
                            style={{ backgroundColor: newWlColor }}
                          >
                            <Bot className="w-6 h-6" />
                          </div>
                        )}

                        <div className="flex-1 w-full space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-bold text-xs transition-colors cursor-pointer">
                              <ImagePlus className="w-3.5 h-3.5" />
                              <span>Subir Logo (PNG / SVG / JPG)</span>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                  handleLogoFileUpload(e.target.files?.[0] || null, setNewWlLogoUrl)
                                }
                              />
                            </label>
                            <span className="text-[10px] text-slate-400">
                              o pega la URL del logo abajo:
                            </span>
                          </div>
                          <input
                            type="text"
                            value={newWlLogoUrl.startsWith('data:') ? '' : newWlLogoUrl}
                            onChange={(e) => setNewWlLogoUrl(e.target.value)}
                            placeholder="https://empresa-cliente.com/logo.png"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono text-[11px]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Brand HEX Color Codes (Primary & Secondary) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-2">
                        <label className="block font-semibold text-slate-700 dark:text-slate-300">
                          Código de Color Principal (HEX)
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={newWlColor.startsWith('#') && newWlColor.length === 7 ? newWlColor : '#F59E0B'}
                            onChange={(e) => setNewWlColor(e.target.value.toUpperCase())}
                            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent p-0.5 shrink-0"
                          />
                          <input
                            type="text"
                            value={newWlColor}
                            onChange={(e) => setNewWlColor(e.target.value.toUpperCase())}
                            placeholder="#F59E0B"
                            maxLength={7}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono font-bold uppercase"
                          />
                        </div>
                        <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                          {ACCENT_PRESETS.map((p) => (
                            <button
                              type="button"
                              key={p.hex}
                              onClick={() => setNewWlColor(p.hex)}
                              className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                                newWlColor.toUpperCase() === p.hex
                                  ? 'scale-115 border-white ring-2 ring-amber-500'
                                  : 'border-transparent opacity-80 hover:opacity-100'
                              }`}
                              style={{ backgroundColor: p.hex }}
                              title={`${p.label} (${p.hex})`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-2">
                        <label className="block font-semibold text-slate-700 dark:text-slate-300">
                          Código de Color Secundario (HEX)
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={
                              newWlSecondaryColor.startsWith('#') && newWlSecondaryColor.length === 7
                                ? newWlSecondaryColor
                                : '#0F172A'
                            }
                            onChange={(e) => setNewWlSecondaryColor(e.target.value.toUpperCase())}
                            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent p-0.5 shrink-0"
                          />
                          <input
                            type="text"
                            value={newWlSecondaryColor}
                            onChange={(e) => setNewWlSecondaryColor(e.target.value.toUpperCase())}
                            placeholder="#0F172A"
                            maxLength={7}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono font-bold uppercase"
                          />
                        </div>
                        <span className="text-[10px] text-slate-400 block pt-1">
                          Usado en encabezados del widget web y acentos secundarios.
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-sm cursor-pointer"
                >
                  {isSubmitting && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  <span>Crear Cliente y Base de Datos</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK MODAL: MANAGE PLAN & MODULES FOR TENANT */}
      {quickPlanTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Habilitar Módulos & Planes · {quickPlanTenant.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Ajusta los módulos disponibles y el plan de suscripción de este cliente
                  </p>
                </div>
              </div>
              <button
                onClick={() => setQuickPlanTenant(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Plan Presets */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Selecciona el Plan Comercial:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['starter', 'pro', 'enterprise', 'custom'] as TenantPlanId[]).map((planKey) => {
                    const preset = PLAN_PRESETS[planKey];
                    const isSelected = quickPlan === planKey;
                    return (
                      <button
                        type="button"
                        key={planKey}
                        onClick={() => handleSelectQuickPlan(planKey)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 ring-2 ring-amber-500/50'
                            : 'bg-slate-50 dark:bg-[#0D131F] border-slate-200 dark:border-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <span className="font-bold text-xs text-slate-900 dark:text-white block truncate mb-0.5">
                          {preset.name}
                        </span>
                        <span className="font-mono font-bold text-xs text-amber-600 dark:text-amber-400 block">
                          {preset.priceMonthlyUSD > 0 ? `$${preset.priceMonthlyUSD}/mes` : 'Variable'}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block line-clamp-1 mt-1">
                          {preset.tagline}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Module Switches */}
              <div className="space-y-2 pt-2">
                <label className="block font-bold text-slate-700 dark:text-slate-300">
                  Módulos Habilitados para este Cliente:
                </label>
                <div className="space-y-2">
                  {MODULE_KEYS.map((mod) => (
                    <label
                      key={mod.key}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-white dark:bg-[#131B2A] border border-slate-200 dark:border-slate-800 text-amber-500">
                          <mod.icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-xs text-slate-900 dark:text-white block">
                            {mod.label}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                            {mod.desc}
                          </span>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={quickModules[mod.key]}
                        onChange={() => handleToggleQuickModule(mod.key)}
                        className="w-5 h-5 accent-amber-500 rounded cursor-pointer shrink-0 ml-3"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setQuickPlanTenant(null)}
                  className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleQuickPlanSave}
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-sm cursor-pointer"
                >
                  {isSubmitting && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  <span>Aplicar Plan & Módulos</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EDIT TENANT CREDENTIALS, LOGO & WHITE-LABEL HEX COLORS */}
      {editingTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-[#0D131F]">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Configurar Accesos, Logo & Colores · {editingTenant.name}
              </h3>
              <button
                onClick={() => setEditingTenant(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nombre de la Empresa
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Usuario / Correo
                  </label>
                  <input
                    type="email"
                    required
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Contraseña
                  </label>
                  <input
                    type="text"
                    required
                    value={editPassword}
                    onChange={(e) => setEditPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-amber-500" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Personalización de Marca Blanca para este Cliente
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Logo propio del cliente y códigos HEX de sus colores de marca
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={editWlEnabled}
                    onChange={(e) => setEditWlEnabled(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 cursor-pointer"
                  />
                </div>

                {editWlEnabled && (
                  <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Nombre de Marca en Sidebar
                        </label>
                        <input
                          type="text"
                          value={editWlBrandName}
                          onChange={(e) => setEditWlBrandName(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          Subtítulo de Marca
                        </label>
                        <input
                          type="text"
                          value={editWlSubtitle}
                          onChange={(e) => setEditWlSubtitle(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Client Logo Upload + URL */}
                    <div className="p-3 rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-2.5">
                      <label className="block font-semibold text-slate-700 dark:text-slate-300">
                        Logo del Cliente (Subir imagen o pegar URL)
                      </label>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        {editWlLogoUrl ? (
                          <div className="relative shrink-0">
                            <img
                              src={editWlLogoUrl}
                              alt="Logo del cliente"
                              className="w-12 h-12 rounded-xl object-contain bg-slate-100 dark:bg-[#0D131F] p-1 border border-slate-200 dark:border-slate-700"
                            />
                            <button
                              type="button"
                              onClick={() => setEditWlLogoUrl('')}
                              title="Eliminar logo"
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] shadow cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-slate-950 font-bold"
                            style={{ backgroundColor: editWlColor }}
                          >
                            <Bot className="w-6 h-6" />
                          </div>
                        )}

                        <div className="flex-1 w-full space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-bold text-xs transition-colors cursor-pointer">
                              <ImagePlus className="w-3.5 h-3.5" />
                              <span>Subir Logo desde mi Equipo</span>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                  handleLogoFileUpload(e.target.files?.[0] || null, setEditWlLogoUrl)
                                }
                              />
                            </label>
                          </div>
                          <input
                            type="text"
                            value={editWlLogoUrl.startsWith('data:') ? '' : editWlLogoUrl}
                            onChange={(e) => setEditWlLogoUrl(e.target.value)}
                            placeholder="O pega aquí la URL del logo (https://...)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono text-[11px]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Brand HEX Color Codes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-2">
                        <label className="block font-semibold text-slate-700 dark:text-slate-300">
                          Código de Color Principal (HEX)
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={editWlColor.startsWith('#') && editWlColor.length === 7 ? editWlColor : '#F59E0B'}
                            onChange={(e) => setEditWlColor(e.target.value.toUpperCase())}
                            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent p-0.5 shrink-0"
                          />
                          <input
                            type="text"
                            value={editWlColor}
                            onChange={(e) => setEditWlColor(e.target.value.toUpperCase())}
                            placeholder="#F59E0B"
                            maxLength={7}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono font-bold uppercase"
                          />
                        </div>
                        <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                          {ACCENT_PRESETS.map((p) => (
                            <button
                              type="button"
                              key={p.hex}
                              onClick={() => setEditWlColor(p.hex)}
                              className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                                editWlColor.toUpperCase() === p.hex
                                  ? 'scale-115 border-white ring-2 ring-amber-500'
                                  : 'border-transparent opacity-80 hover:opacity-100'
                              }`}
                              style={{ backgroundColor: p.hex }}
                              title={`${p.label} (${p.hex})`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 space-y-2">
                        <label className="block font-semibold text-slate-700 dark:text-slate-300">
                          Código de Color Secundario (HEX)
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={
                              editWlSecondaryColor.startsWith('#') && editWlSecondaryColor.length === 7
                                ? editWlSecondaryColor
                                : '#0F172A'
                            }
                            onChange={(e) => setEditWlSecondaryColor(e.target.value.toUpperCase())}
                            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent p-0.5 shrink-0"
                          />
                          <input
                            type="text"
                            value={editWlSecondaryColor}
                            onChange={(e) => setEditWlSecondaryColor(e.target.value.toUpperCase())}
                            placeholder="#0F172A"
                            maxLength={7}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono font-bold uppercase"
                          />
                        </div>
                        <span className="text-[10px] text-slate-400 block pt-1">
                          Color complementario de la marca del cliente.
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Plan de Suscripción & Módulos Habilitados (Edición) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Plan Comercial & Módulos Asignados
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        Modifica el paquete contratado o activa herramientas individuales
                      </span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    editPlan === 'enterprise' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30' :
                    editPlan === 'starter' ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300' :
                    editPlan === 'custom' ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30' :
                    'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  }`}>
                    {PLAN_PRESETS[editPlan]?.name || 'Plan Pro'}
                  </span>
                </div>

                {/* Plan Selector Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['starter', 'pro', 'enterprise', 'custom'] as TenantPlanId[]).map((planKey) => {
                    const preset = PLAN_PRESETS[planKey];
                    const isSelected = editPlan === planKey;
                    return (
                      <button
                        type="button"
                        key={planKey}
                        onClick={() => handleSelectEditPlan(planKey)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 ring-1 ring-amber-500/50'
                            : 'bg-white dark:bg-[#131B2A] border-slate-200 dark:border-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-bold text-[11px] text-slate-900 dark:text-white truncate">
                            {preset.name}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-xs text-amber-600 dark:text-amber-400 block">
                          {preset.priceMonthlyUSD > 0 ? `$${preset.priceMonthlyUSD}/mes` : 'Variable'}
                        </span>
                        <span className="text-[9px] text-slate-500 dark:text-slate-400 block line-clamp-1 mt-0.5">
                          {preset.tagline}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 5 Module Toggles */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Módulos Individuales (Activar / Desactivar):
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {MODULE_KEYS.map((mod) => (
                      <label
                        key={mod.key}
                        className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-[#131B2A] border border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <mod.icon className="w-4 h-4 text-amber-500 shrink-0" />
                          <div className="min-w-0">
                            <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">
                              {mod.label}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">
                              {mod.desc}
                            </span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={editModules[mod.key]}
                          onChange={() => handleToggleEditModule(mod.key)}
                          className="w-4 h-4 accent-amber-500 rounded cursor-pointer shrink-0 ml-2"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTenant(null)}
                  className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-sm cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
