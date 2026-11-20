import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  XCircle,
  Edit3,
  Clock,
  Sparkles,
  Bot,
  Zap,
  Filter,
  Check,
  X,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Phone,
  Mail,
  Building2,
  ChevronRight,
  Info,
  Sliders,
  Play,
  Pause
} from 'lucide-react';
import { OutboxDraft, WebSignalObservation } from '../../types/arm';

interface OutboxDeskProps {
  drafts: OutboxDraft[];
  onApprove: (draftId: string) => void;
  onReject: (draftId: string, reason?: string) => void;
  onUpdateDraftText?: (draftId: string, newText: string) => void;
  onApproveAllPending?: () => void;
  onOpenProspector?: () => void;
  agentName?: string;
}

export const OutboxDesk: React.FC<OutboxDeskProps> = ({
  drafts,
  onApprove,
  onReject,
  onUpdateDraftText,
  onApproveAllPending,
  onOpenProspector,
  agentName = 'Sofía'
}) => {
  const [filterStatus, setFilterStatus] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [autopilotEnabled, setAutopilotEnabled] = useState(false);
  const [dailyLimit] = useState(40);
  const [sentToday] = useState(8);

  const pendingCount = drafts.filter((d) => d.status === 'pending_approval').length;
  const approvedCount = drafts.filter((d) => d.status === 'approved' || d.status === 'sent').length;
  const rejectedCount = drafts.filter((d) => d.status === 'rejected').length;

  const filteredDrafts = drafts.filter((d) => {
    if (filterStatus === 'pending') return d.status === 'pending_approval';
    if (filterStatus === 'approved') return d.status === 'approved' || d.status === 'sent';
    if (filterStatus === 'rejected') return d.status === 'rejected';
    return true;
  });

  const handleStartEdit = (draft: OutboxDraft) => {
    setEditingDraftId(draft.id);
    setEditingText(draft.generatedMessage);
  };

  const handleSaveEdit = (draftId: string) => {
    if (onUpdateDraftText && editingText.trim()) {
      onUpdateDraftText(draftId, editingText.trim());
    }
    setEditingDraftId(null);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in text-slate-900 dark:text-slate-100">
      {/* Top Header & Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#111722] border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <Send className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Bandeja de Aprobación · Outbox
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400">
              Escritorio de Decisiones
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Revisa y autoriza con 1 clic los mensajes redactados por la IA ({agentName}) antes de que salgan a WhatsApp o Correo. Nada se envía sin tu consentimiento.
          </p>
        </div>

        {/* Autopilot & Sending Controls */}
        <div className="flex items-center gap-3 bg-slate-50 dark:bg-[#151D2C] p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0">
          <div className="text-right">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              Piloto Automático
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {autopilotEnabled ? '● Activado (Supervisión Off)' : '○ Modo Supervisado'}
            </span>
          </div>

          <button
            onClick={() => setAutopilotEnabled(!autopilotEnabled)}
            className={`p-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              autopilotEnabled
                ? 'bg-emerald-500 text-slate-950 shadow-xs'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300'
            }`}
            title={autopilotEnabled ? 'Desactivar Piloto Automático' : 'Activar Piloto Automático'}
          >
            {autopilotEnabled ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Safety Gate & Guardrails Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-slate-900 dark:text-white block">Pre-Send Gate Activo</span>
            <span className="text-slate-500 dark:text-slate-400 text-[11px]">
              Verifica variables completas y evita palabras de spam
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 flex items-center gap-3">
          <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-slate-900 dark:text-white block">Horarios de Oficina</span>
            <span className="text-slate-500 dark:text-slate-400 text-[11px]">
              Envíos programados entre 9:00 AM y 7:00 PM
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-900/40 flex items-center gap-3">
          <Zap className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-slate-900 dark:text-white block">
              Cuota Diaria: {sentToday} / {dailyLimit}
            </span>
            <span className="text-slate-500 dark:text-slate-400 text-[11px]">
              Protección de reputación de número telefónico
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#131B2A] border border-slate-200 dark:border-slate-800 text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              filterStatus === 'pending'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Pendientes de Aprobación ({pendingCount})
          </button>
          <button
            onClick={() => setFilterStatus('approved')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              filterStatus === 'approved'
                ? 'bg-emerald-600 text-white font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Aprobados ({approvedCount})
          </button>
          <button
            onClick={() => setFilterStatus('rejected')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              filterStatus === 'rejected'
                ? 'bg-rose-600 text-white font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Descartados ({rejectedCount})
          </button>
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              filterStatus === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Todos ({drafts.length})
          </button>
        </div>

        {pendingCount > 0 && onApproveAllPending && (
          <button
            onClick={onApproveAllPending}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Aprobar Todos los Verificados ({pendingCount})</span>
          </button>
        )}
      </div>

      {/* Decision Desk Drafts List */}
      <div className="space-y-4">
        {filteredDrafts.length === 0 ? (
          <div className="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
              <Send className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              No hay borradores en esta sección
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Usa el <strong>Prospectador $0</strong> para encontrar empresas locales y generar secuencias personalizadas para tu bandeja de salida.
            </p>
            {onOpenProspector && (
              <button
                onClick={onOpenProspector}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-xs cursor-pointer hover:bg-blue-500 transition-colors"
              >
                <span>Ir al Prospectador $0</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          filteredDrafts.map((draft) => {
            const isEditing = editingDraftId === draft.id;
            return (
              <div
                key={draft.id}
                className={`p-5 rounded-2xl border transition-all ${
                  draft.status === 'pending_approval'
                    ? 'border-amber-500/40 bg-white dark:bg-[#111722] shadow-sm hover:border-amber-500'
                    : draft.status === 'approved' || draft.status === 'sent'
                    ? 'border-emerald-500/30 bg-white/70 dark:bg-[#111722]/70 opacity-90'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D131F] opacity-60'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Left Column (5 Cols): Prospect Profile & Detected Signals */}
                  <div className="lg:col-span-5 space-y-3 lg:border-r lg:border-slate-200/80 dark:lg:border-slate-800 lg:pr-5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {draft.companyName}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 uppercase">
                          {draft.channel}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                          Fit Score: {draft.fitScore}/100
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                        {draft.decisionMaker && (
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            👤 {draft.decisionMaker}
                          </span>
                        )}
                        {draft.city && (
                          <span className="flex items-center gap-0.5">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {draft.city}
                          </span>
                        )}
                        {draft.website && (
                          <a
                            href={draft.website.startsWith('http') ? draft.website : `https://${draft.website}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:underline flex items-center gap-0.5"
                          >
                            <ExternalLink className="w-2.5 h-2.5" />
                            Sitio Web
                          </a>
                        )}
                      </div>

                      <div className="pt-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Destinatario: <span className="font-semibold text-slate-800 dark:text-slate-200">{draft.recipientTarget}</span>
                      </div>
                    </div>

                    {/* Detected Buying Signals Box ($0 Cost Evidence) */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#151D2C] border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Señales Web Detectadas ($0 Scraping)
                      </span>
                      {draft.signals && draft.signals.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {draft.signals.map((sig, sIdx) => (
                            <span
                              key={sIdx}
                              className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${
                                sig.impact === 'positive'
                                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                                  : sig.impact === 'negative'
                                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                                  : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25'
                              }`}
                              title={sig.evidence}
                            >
                              {sig.label}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">
                          Sin señales web registradas.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right Column (7 Cols): Drafted Outreach Message & Decision Controls */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                          <Bot className="w-3.5 h-3.5 text-amber-500" />
                          <span>Mensaje Personalizado Generado por IA</span>
                        </span>
                        {!isEditing && draft.status === 'pending_approval' && (
                          <button
                            onClick={() => handleStartEdit(draft)}
                            className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer font-medium"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Editar Texto</span>
                          </button>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            rows={4}
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="w-full p-3 text-xs rounded-xl border border-blue-500 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none font-sans"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setEditingDraftId(null)}
                              className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600"
                            >
                              Cancelar
                            </button>
                            <button
                              onClick={() => handleSaveEdit(draft.id)}
                              className="px-3 py-1 text-xs rounded-lg bg-blue-600 text-white font-bold"
                            >
                              Guardar Cambios
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131F] border border-slate-200/80 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
                          {draft.generatedMessage}
                        </div>
                      )}
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/80 flex-wrap">
                      <div className="text-[11px] text-slate-400 font-mono">
                        Estado:{' '}
                        <span
                          className={`font-bold ${
                            draft.status === 'pending_approval'
                              ? 'text-amber-500'
                              : draft.status === 'approved' || draft.status === 'sent'
                              ? 'text-emerald-500'
                              : 'text-rose-500'
                          }`}
                        >
                          {draft.status === 'pending_approval'
                            ? 'Pendiente de tu Aprobación'
                            : draft.status === 'approved'
                            ? 'Aprobado'
                            : draft.status === 'sent'
                            ? 'Enviado con Éxito'
                            : 'Descartado'}
                        </span>
                      </div>

                      {draft.status === 'pending_approval' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onReject(draft.id, 'Descartado por asesor')}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-rose-500 hover:border-rose-500 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Descartar
                          </button>
                          <button
                            onClick={() => onApprove(draft.id)}
                            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Aprobar y Enviar</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
