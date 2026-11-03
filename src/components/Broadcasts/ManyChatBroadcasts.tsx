import React, { useState } from 'react';
import {
  Megaphone,
  Send,
  Instagram,
  Phone,
  MessageSquare,
  Tag,
  CheckCircle2,
  Clock,
  FileCode2,
  Sparkles,
  Plus,
} from 'lucide-react';
import { BroadcastCampaign, ChannelType } from '../../types/flow';

const INITIAL_BROADCASTS: BroadcastCampaign[] = [
  {
    id: 'bc-1',
    name: 'Reactivación Mes 1 · Plantilla HSM Caso de Éxito IA',
    channel: 'whatsapp',
    status: 'sent',
    targetTags: ['Requiere_HSM_24h', 'Seguimiento_Dia_15'],
    templateName: 'seguimiento_valor_dia15',
    messagePreview:
      'Hola {{1}}, en MKTN Digital publicamos nuestro estudio sobre cómo duplicar citas con IA. ¿Te enviamos el resumen o agendamos 10 min?',
    sentCount: 1420,
    deliveredRate: '99.2%',
    readRate: '84.6%',
    clickRate: '31.4%',
    scheduledAt: 'Enviado ayer · 10:00 AM',
  },
  {
    id: 'bc-2',
    name: 'Lanzamiento Masterclass Automatización Instagram DM',
    channel: 'instagram',
    status: 'sent',
    targetTags: ['IG_Comment_INFO', 'VIP_High_Ticket'],
    messagePreview:
      '¡Hola {{first_name}}! 🚀 En 2 horas iniciamos la sesión en vivo de automatización ManyChat + Gemini. Reserva tu lugar con un clic.',
    sentCount: 890,
    deliveredRate: '99.8%',
    readRate: '91.0%',
    clickRate: '46.8%',
    scheduledAt: 'Enviado hace 3 días',
  },
  {
    id: 'bc-3',
    name: 'Confirmación y Recordatorio de Citas de la Semana',
    channel: 'whatsapp',
    status: 'scheduled',
    targetTags: ['Cita_Confirmada'],
    templateName: 'recordatorio_cita_24h',
    messagePreview:
      'Hola {{1}}, te recordamos tu sesión estratégica programada para mañana. Confirma tu asistencia tocando el botón.',
    sentCount: 148,
    deliveredRate: '100%',
    readRate: '94.2%',
    clickRate: '68.0%',
    scheduledAt: 'Programado · Mañana 08:30 AM',
  },
];

export const ManyChatBroadcasts: React.FC = () => {
  const [campaigns, setCampaigns] = useState<BroadcastCampaign[]>(INITIAL_BROADCASTS);
  const [name, setName] = useState('Campaña Flash VIP · Diagnóstico IA Gratuito');
  const [channel, setChannel] = useState<ChannelType>('whatsapp');
  const [selectedTags, setSelectedTags] = useState<string[]>(['VIP_High_Ticket', 'IG_Comment_INFO']);
  const [templateName, setTemplateName] = useState('seguimiento_valor_dia15');
  const [messagePreview, setMessagePreview] = useState(
    'Hola {{first_name}}, abrimos 5 cupos esta semana para implementar tu embudo ManyChat + Gemini 3.8 Flash en Google Cloud. ¿Agendamos una llamada de 15 min?'
  );
  const [buttonLabel, setButtonLabel] = useState('📅 Reservar mi Cupo');
  const [justSentBanner, setJustSentBanner] = useState<string | null>(null);

  const availableTags = [
    'VIP_High_Ticket',
    'IG_Comment_INFO',
    'Requiere_HSM_24h',
    'Cita_Confirmada',
    'WhatsApp_Inbound',
    'A4R_Blueprint',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleLaunchBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !messagePreview.trim()) return;

    const newCampaign: BroadcastCampaign = {
      id: `bc-${Date.now()}`,
      name: name.trim(),
      channel,
      status: 'sent',
      targetTags: selectedTags.length > 0 ? selectedTags : ['Todos_Suscritos'],
      templateName: channel === 'whatsapp' ? templateName : undefined,
      messagePreview: messagePreview.trim(),
      sentCount: selectedTags.length * 320 + 180,
      deliveredRate: '99.5%',
      readRate: '88.4%',
      clickRate: '39.2%',
      scheduledAt: 'Enviado justo ahora',
    };

    setCampaigns([newCampaign, ...campaigns]);
    setJustSentBanner(
      `Campaña "${newCampaign.name}" enviada exitosamente a ${newCampaign.sentCount} contactos vía ${channel.toUpperCase()}.`
    );
    setTimeout(() => setJustSentBanner(null), 5000);
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-950 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-white">
                ManyChat Broadcasting & Mass Campaigns
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Meta HSM 24h Compliant
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Envía campañas masivas segmentadas por Etiquetas (Tags) en WhatsApp Cloud API, Instagram DM y Messenger.
            </p>
          </div>
        </div>
      </div>

      {justSentBanner && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 text-xs font-semibold flex items-center gap-2.5 shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{justSentBanner}</span>
        </div>
      )}

      {/* Composer + Mobile Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleLaunchBroadcast}
          className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#38BDF8]" />
              <span>Crear Nuevo Broadcast Omnicanal</span>
            </h2>
            <span className="text-[11px] text-slate-400">
              Audiencia estimada: <strong className="text-white">{selectedTags.length * 320 + 180} contactos</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 uppercase text-[11px]">
                Nombre de la Campaña
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 uppercase text-[11px]">
                Canal de Envío
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['whatsapp', 'instagram', 'messenger'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`py-2 px-2.5 rounded-xl font-bold uppercase text-[10px] border flex items-center justify-center gap-1.5 cursor-pointer ${
                      channel === ch
                        ? 'bg-[#0084FF] text-white border-blue-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {ch === 'whatsapp' ? (
                      <Phone className="w-3 h-3" />
                    ) : ch === 'instagram' ? (
                      <Instagram className="w-3 h-3" />
                    ) : (
                      <MessageSquare className="w-3 h-3" />
                    )}
                    <span>{ch}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Target Audience Tags */}
          <div className="space-y-2 text-xs">
            <label className="font-bold text-slate-300 uppercase text-[11px] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Segmentación por Etiquetas ManyChat (Condition: Tag Is)</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0084FF]/20 text-[#38BDF8] border-[#0084FF]'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    🏷️ {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* WhatsApp HSM Template Selector */}
          {channel === 'whatsapp' && (
            <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-300 flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4" />
                  Plantilla HSM Oficial (Requerida para contactos fuera de ventana 24h)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                  Aprobada por Meta
                </span>
              </div>
              <select
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/40 text-white font-mono text-xs"
              >
                <option value="seguimiento_valor_dia15">
                  seguimiento_valor_dia15 (MARKETING · es_MX)
                </option>
                <option value="reactivacion_oferta_vip">
                  reactivacion_oferta_vip (MARKETING · es_MX)
                </option>
                <option value="recordatorio_cita_24h">
                  recordatorio_cita_24h (UTILITY · es_MX)
                </option>
              </select>
            </div>
          )}

          {/* Message Body & CTA Button */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="md:col-span-2 space-y-1.5">
              <label className="font-bold text-slate-300 uppercase text-[11px]">
                Contenido del Mensaje Broadcast
              </label>
              <textarea
                rows={3}
                value={messagePreview}
                onChange={(e) => setMessagePreview(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white leading-relaxed"
              />
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-300 uppercase text-[11px]">
                  Botón Quick Reply (Dispara IA)
                </label>
                <input
                  type="text"
                  value={buttonLabel}
                  onChange={(e) => setButtonLabel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-[#38BDF8] font-bold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0084FF] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg shadow-[#0084FF]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Broadcast Ahora</span>
              </button>
            </div>
          </div>
        </form>

        {/* Live Broadcast Mobile Preview */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <div className="w-full max-w-[310px] rounded-[26px] bg-slate-950 border-2 border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                Vista Previa del Broadcast
              </span>
              <span className="text-[10px] uppercase font-mono text-emerald-400">
                {channel}
              </span>
            </div>
            <div className="p-4 space-y-3 bg-slate-950">
              <div className="p-3 rounded-2xl bg-emerald-950/50 border border-emerald-500/30 text-xs text-slate-100 leading-relaxed">
                {messagePreview.replace('{{first_name}}', 'Carlos')}
              </div>
              <div className="w-full py-2 rounded-xl bg-slate-900 border border-[#0084FF]/50 text-center text-xs font-bold text-[#38BDF8]">
                {buttonLabel}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Broadcast History Responsive Data Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="broadcasts-table-caption"
        className="table-wrapper rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl"
      >
        <table className="w-full text-left border-collapse text-xs">
          <caption
            id="broadcasts-table-caption"
            className="px-4 py-3 text-left text-xs font-bold text-slate-300 bg-slate-900/90 border-b border-slate-800"
          >
            Historial de Campañas Broadcast y Métricas de Conversión ({campaigns.length} campañas)
          </caption>
          <thead>
            <tr className="bg-slate-900 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider">
              <th scope="col" className="py-3 px-4">
                Campaña Broadcast
              </th>
              <th scope="col" className="py-3 px-4">
                Canal / HSM
              </th>
              <th scope="col" className="py-3 px-4">
                Segmento (Tags)
              </th>
              <th scope="col" className="py-3 px-4 text-right">
                Enviados
              </th>
              <th scope="col" className="py-3 px-4 text-right">
                Entregados
              </th>
              <th scope="col" className="py-3 px-4 text-right">
                Abiertos (Read)
              </th>
              <th scope="col" className="py-3 px-4 text-right">
                CTR Clics
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {campaigns.map((bc) => (
              <tr key={bc.id} className="hover:bg-slate-800/40 transition-colors">
                <th
                  scope="row"
                  className="py-3.5 px-4 font-bold text-white whitespace-nowrap bg-slate-950/90"
                >
                  <div>{bc.name}</div>
                  <div className="text-[10px] text-slate-400 font-normal flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" />
                    <span>{bc.scheduledAt}</span>
                  </div>
                </th>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="font-semibold text-slate-200 uppercase text-[10px]">
                    {bc.channel}
                  </div>
                  {bc.templateName && (
                    <div className="text-[10px] font-mono text-purple-300">
                      HSM: {bc.templateName}
                    </div>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1">
                    {bc.targetTags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-800 text-sky-300 text-[10px] font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3.5 px-4 text-right font-mono font-bold text-white tabular-nums">
                  {bc.sentCount.toLocaleString()}
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-emerald-400 font-semibold tabular-nums">
                  {bc.deliveredRate}
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-sky-300 font-semibold tabular-nums">
                  {bc.readRate}
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-pink-300 font-bold tabular-nums">
                  {bc.clickRate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
