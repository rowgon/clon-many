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
    name: 'Reactivación Ciclo 35 Días · Plantilla HSM Preventa',
    channel: 'whatsapp',
    status: 'sent',
    targetTags: ['Requiere_HSM_24h', 'Seguimiento_Dia_15'],
    templateName: 'seguimiento_valor_dia15',
    messagePreview:
      'Hola {{1}}, liberamos 3 unidades con precios de lista cero en nuestro desarrollo. ¿Te enviamos el brochure actualizado o agendamos una visita?',
    sentCount: 1420,
    deliveredRate: '99.2%',
    readRate: '84.6%',
    clickRate: '31.4%',
    scheduledAt: 'Enviado ayer · 10:00 AM',
  },
  {
    id: 'bc-2',
    name: 'Invitación Open House & Showroom VIP Instagram DM',
    channel: 'instagram',
    status: 'sent',
    targetTags: ['IG_Comment_INFO', 'VIP_Inversionista'],
    messagePreview:
      '¡Hola {{first_name}}! 🚀 Este jueves abrimos el showroom privado del desarrollo. Reserva tu horario de visita con un clic.',
    sentCount: 890,
    deliveredRate: '99.8%',
    readRate: '91.0%',
    clickRate: '46.8%',
    scheduledAt: 'Enviado hace 3 días',
  },
  {
    id: 'bc-3',
    name: 'Confirmación y Recordatorio de Visitas de la Semana',
    channel: 'whatsapp',
    status: 'scheduled',
    targetTags: ['Cita_Confirmada'],
    templateName: 'recordatorio_cita_24h',
    messagePreview:
      'Hola {{1}}, te recordamos tu visita programada para mañana en el desarrollo. Confirma tu asistencia tocando el botón.',
    sentCount: 148,
    deliveredRate: '100%',
    readRate: '94.2%',
    clickRate: '68.0%',
    scheduledAt: 'Programado · Mañana 08:30 AM',
  },
];

export const ManyChatBroadcasts: React.FC = () => {
  const [campaigns, setCampaigns] = useState<BroadcastCampaign[]>(INITIAL_BROADCASTS);
  const [name, setName] = useState('Reactivación Inversionistas · Lista Cero Preventa');
  const [channel, setChannel] = useState<ChannelType>('whatsapp');
  const [selectedTags, setSelectedTags] = useState<string[]>(['VIP_Inversionista', 'Requiere_HSM_24h']);
  const [templateName, setTemplateName] = useState('seguimiento_valor_dia15');
  const [messagePreview, setMessagePreview] = useState(
    'Hola {{first_name}}, te compartimos la disponibilidad actualizada y planes de financiamiento directo. ¿Agendamos una llamada o visita de 15 min?'
  );
  const [buttonLabel, setButtonLabel] = useState('📅 Agendar Visita');
  const [justSentBanner, setJustSentBanner] = useState<string | null>(null);

  const availableTags = [
    'VIP_Inversionista',
    'IG_Comment_INFO',
    'Requiere_HSM_24h',
    'Cita_Confirmada',
    'WhatsApp_Inbound',
    'Seguimiento_35_Dias',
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
      targetTags: selectedTags.length > 0 ? selectedTags : ['Todos_Activos'],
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
      `Campaña "${newCampaign.name}" enviada exitosamente a ${newCampaign.sentCount} contactos vía ${channel.toUpperCase()} y reportada al CRM.`
    );
    setTimeout(() => setJustSentBanner(null), 5000);
  };

  return (
    <div className="h-full overflow-y-auto bg-[#202123] p-6 space-y-6 text-white">
      {/* Header */}
      <div className="bg-[#303133] border border-[#45474A] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-white">
                Reactivación HSM (Ventana &gt; 24h) y Campañas por Segmento
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40">
                Meta Cloud API Compliant
              </span>
            </div>
            <p className="text-xs text-[#B8CDDE]">
              Reactiva prospectos que llevan más de 24 horas sin responder usando Plantillas Oficiales HSM en WhatsApp o campañas segmentadas en Instagram/Messenger.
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
          className="lg:col-span-8 bg-[#303133] border border-[#45474A] rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-[#45474A]">
            <h2 className="text-sm font-black text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#FCDD27]" />
              <span>Configurar Envío de Plantilla o Reactivación</span>
            </h2>
            <span className="text-[11px] text-[#B8CDDE]">
              Alcance estimado: <strong className="text-[#FCDD27]">{selectedTags.length * 320 + 180} prospectos</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-200 uppercase text-[11px]">
                Nombre de la Campaña
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-white focus:outline-none focus:border-[#FCDD27]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-200 uppercase text-[11px]">
                Canal de Envío
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['whatsapp', 'instagram', 'messenger'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`py-2 px-2.5 rounded-xl font-black uppercase text-[10px] border flex items-center justify-center gap-1.5 cursor-pointer ${
                      channel === ch
                        ? 'bg-[#FCDD27] text-[#202123] border-[#FCDD27]'
                        : 'bg-[#202123] text-slate-300 border-[#45474A] hover:text-white'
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
            <label className="font-bold text-slate-200 uppercase text-[11px] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#FCDD27]" />
              <span>Segmentación por Etiquetas del Comprador</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FCDD27]/20 text-[#FCDD27] border-[#FCDD27]'
                        : 'bg-[#202123] text-slate-300 border-[#45474A] hover:text-white'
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
            <div className="p-3.5 rounded-xl bg-[#202123] border border-[#FCDD27]/40 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#FCDD27] flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4" />
                  Plantilla HSM Oficial (Requerida fuera de la ventana de 24h)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                  Aprobada por Meta
                </span>
              </div>
              <select
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#45474A] text-white font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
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
              <label className="font-bold text-slate-200 uppercase text-[11px]">
                Contenido del Mensaje / Plantilla
              </label>
              <textarea
                rows={3}
                value={messagePreview}
                onChange={(e) => setMessagePreview(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-white leading-relaxed focus:outline-none focus:border-[#FCDD27]"
              />
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200 uppercase text-[11px]">
                  Botón Rápido (Reactiva al Agente IA)
                </label>
                <input
                  type="text"
                  value={buttonLabel}
                  onChange={(e) => setButtonLabel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-[#FCDD27] font-bold focus:outline-none focus:border-[#FCDD27]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] font-black shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Lanzar Reactivación</span>
              </button>
            </div>
          </div>
        </form>

        {/* Live Broadcast Mobile Preview */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <div className="w-full max-w-[310px] rounded-[26px] bg-[#202123] border-2 border-[#45474A] shadow-2xl overflow-hidden">
            <div className="px-4 py-3 bg-[#303133] border-b border-[#45474A] flex items-center justify-between text-xs">
              <span className="font-black text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FCDD27]" />
                Vista Previa en Móvil
              </span>
              <span className="text-[10px] uppercase font-mono text-[#FCDD27] font-bold">
                {channel}
              </span>
            </div>
            <div className="p-4 space-y-3 bg-[#202123]">
              <div className="p-3 rounded-2xl bg-[#303133] border border-[#45474A] text-xs text-slate-100 leading-relaxed">
                {messagePreview.replace('{{first_name}}', 'Carlos')}
              </div>
              <div className="w-full py-2 rounded-xl bg-[#FCDD27] text-center text-xs font-black text-[#202123]">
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
        className="table-wrapper rounded-2xl border border-[#45474A] bg-[#303133] shadow-xl overflow-hidden"
      >
        <table className="w-full text-left border-collapse text-xs">
          <caption
            id="broadcasts-table-caption"
            className="px-4 py-3 text-left text-xs font-black text-[#FCDD27] bg-[#202123] border-b border-[#45474A]"
          >
            Historial de Reactivaciones HSM y Métricas ({campaigns.length} envíos)
          </caption>
          <thead>
            <tr className="bg-[#262729] text-[#B8CDDE] border-b border-[#45474A] uppercase text-[10px] tracking-wider">
              <th scope="col" className="py-3 px-4">
                Campaña / Reactivación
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
                Respuesta / Clic
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#45474A]">
            {campaigns.map((bc) => (
              <tr key={bc.id} className="hover:bg-[#202123]/60 transition-colors">
                <th
                  scope="row"
                  className="py-3.5 px-4 font-bold text-white whitespace-nowrap bg-[#202123]/40"
                >
                  <div>{bc.name}</div>
                  <div className="text-[10px] text-slate-400 font-normal flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" />
                    <span>{bc.scheduledAt}</span>
                  </div>
                </th>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="font-bold text-white uppercase text-[10px]">
                    {bc.channel}
                  </div>
                  {bc.templateName && (
                    <div className="text-[10px] font-mono text-[#FCDD27]">
                      HSM: {bc.templateName}
                    </div>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1">
                    {bc.targetTags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#202123] border border-[#45474A] text-[#B8CDDE] text-[10px] font-semibold"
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
                <td className="py-3.5 px-4 text-right font-mono text-[#B8CDDE] font-semibold tabular-nums">
                  {bc.readRate}
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-[#FCDD27] font-bold tabular-nums">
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
