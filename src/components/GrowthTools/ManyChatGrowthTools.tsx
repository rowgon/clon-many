import React, { useState } from 'react';
import {
  Rocket,
  Instagram,
  Phone,
  MessageSquare,
  Plus,
  QrCode,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  GitBranch,
  Heart,
  Send,
} from 'lucide-react';
import { GrowthTool } from '../../types/flow';

interface ManyChatGrowthToolsProps {
  onOpenInFlowBuilder?: (templateId: string) => void;
}

const INITIAL_GROWTH_TOOLS: GrowthTool[] = [
  {
    id: 'gt-1',
    name: 'Reel Viral: "Automatiza tu WhatsApp con IA" -> DM Guía',
    type: 'ig_comment_to_dm',
    channel: 'instagram',
    status: 'active',
    keywords: ['INFO', 'IA', 'QUIERO', 'BOT'],
    postTitle: 'Reel #14: Cómo responder 1,000 mensajes en Instagram y WhatsApp',
    autoPublicReply: '¡Te acabo de enviar el acceso y el blueprint por DM! Revisa tu bandeja 📩🚀',
    autoDmMessage:
      '¡Hola {{first_name}}! 👋 Gracias por comentar en nuestro Reel. Aquí tienes el acceso directo a nuestro embudo de IA. ¿Quieres ver la demo interactiva o agendar 15 min?',
    impressions: 24800,
    optIns: 1940,
    conversionRate: '78.2%',
  },
  {
    id: 'gt-2',
    name: 'Instagram Story Mention -> Cupón VIP Automático',
    type: 'ig_story_reply',
    channel: 'instagram',
    status: 'active',
    keywords: ['PRECIO', 'DEMO', 'VIP'],
    postTitle: 'Todas las Historias de @mktn.official',
    autoPublicReply: 'Reacción ❤️ automática a la historia',
    autoDmMessage:
      '¡Gracias por responder a nuestra historia! Te desbloqueamos una sesión de diagnóstico gratuita con nuestro equipo.',
    impressions: 8420,
    optIns: 615,
    conversionRate: '73.0%',
  },
  {
    id: 'gt-3',
    name: 'Facebook Post & Ads Comment-to-Messenger',
    type: 'fb_comment_to_messenger',
    channel: 'messenger',
    status: 'active',
    keywords: ['COTIZAR', 'AGENDAR', 'INFO'],
    postTitle: 'Anuncio Meta Ads: Generación de Leads Inmobiliarios',
    autoPublicReply: '¡Hola! Te escribimos por Messenger con toda la información.',
    autoDmMessage:
      '¡Hola {{first_name}}! Soy el asistente de Messenger. Haz clic abajo para recibir el catálogo y agendar visita.',
    impressions: 12300,
    optIns: 890,
    conversionRate: '72.4%',
  },
  {
    id: 'gt-4',
    name: 'Enlace Directo wa.me + Código QR para Eventos',
    type: 'whatsapp_ref_url',
    channel: 'whatsapp',
    status: 'active',
    keywords: ['QR_EVENTO_VIP'],
    autoDmMessage:
      'Hola, vengo del código QR del evento y quiero agendar mi consultoría.',
    impressions: 3200,
    optIns: 980,
    conversionRate: '91.5%',
  },
];

export const ManyChatGrowthTools: React.FC<ManyChatGrowthToolsProps> = ({
  onOpenInFlowBuilder,
}) => {
  const [tools, setTools] = useState<GrowthTool[]>(INITIAL_GROWTH_TOOLS);
  const [selectedToolId, setSelectedToolId] = useState<string>('gt-1');
  const [newKeyword, setNewKeyword] = useState('');
  const [waPhone, setWaPhone] = useState('525589204410');
  const [waPretext, setWaPretext] = useState('Hola, vi el desarrollo en redes y quiero recibir el brochure y precios');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const selectedTool = tools.find((t) => t.id === selectedToolId) || tools[0];

  const updateSelectedTool = (patch: Partial<GrowthTool>) => {
    setTools((prev) =>
      prev.map((t) => (t.id === selectedTool.id ? { ...t, ...patch } : t))
    );
  };

  const generatedWaLink = `https://wa.me/${waPhone.replace(/\D/g, '')}?text=${encodeURIComponent(
    waPretext
  )}`;

  const handleCopyWaLink = () => {
    navigator.clipboard.writeText(generatedWaLink);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleCreateGrowthTool = () => {
    const newTool: GrowthTool = {
      id: `gt-${Date.now()}`,
      name: `Comment-to-DM #${tools.length + 1} (Nuevo Reel)`,
      type: 'ig_comment_to_dm',
      channel: 'instagram',
      status: 'active',
      keywords: ['INFO', 'PRECIO', 'BROCHURE'],
      postTitle: 'Nuevo Reel / Post de Instagram',
      autoPublicReply: '¡Ya te envié el brochure y precios por mensaje directo! 📩✨',
      autoDmMessage:
        '¡Hola {{first_name}}! Aquí tienes el brochure solicitado en tu comentario. ¿Agendamos una visita o llamada rápida?',
      impressions: 100,
      optIns: 42,
      conversionRate: '84.0%',
    };
    setTools([newTool, ...tools]);
    setSelectedToolId(newTool.id);
  };

  return (
    <div className="h-full overflow-y-auto bg-[#202123] p-6 space-y-6 text-white">
      {/* Header */}
      <div className="bg-[#303133] border border-[#45474A] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FCDD27] text-[#202123] flex items-center justify-center font-black">
            <Rocket className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-white">
                Captación en Redes · Comment-to-DM & Enlaces QR
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40">
                Instagram · Facebook · WhatsApp QR
              </span>
            </div>
            <p className="text-xs text-[#B8CDDE]">
              Convierte comentarios en Reels, menciones en Historias y códigos QR en prospectos dentro del ciclo de seguimiento de 35 días.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onOpenInFlowBuilder?.('a4r-mexico-blueprint')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#202123] hover:bg-black border border-[#45474A] text-xs font-bold text-[#B8CDDE] cursor-pointer"
          >
            <GitBranch className="w-4 h-4 text-[#FCDD27]" />
            <span>Ver en Flujo de Seguimiento</span>
          </button>
          <button
            onClick={handleCreateGrowthTool}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black shadow-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Nuevo Disparador</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-[#FCDD27]">
            Disparadores Activos ({tools.length})
          </h2>

          <div className="space-y-2.5">
            {tools.map((tool) => {
              const isSelected = tool.id === selectedTool.id;
              return (
                <div
                  key={tool.id}
                  onClick={() => setSelectedToolId(tool.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? 'bg-[#303133] border-[#FCDD27] shadow-lg'
                      : 'bg-[#262729] border-[#45474A] hover:border-[#B8CDDE]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B8CDDE]">
                      {tool.channel === 'instagram' ? (
                        <Instagram className="w-3.5 h-3.5 text-pink-400" />
                      ) : tool.channel === 'whatsapp' ? (
                        <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                      )}
                      {tool.type.replace(/_/g, ' ')}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTools((prev) =>
                          prev.map((item) =>
                            item.id === tool.id
                              ? {
                                  ...item,
                                  status: item.status === 'active' ? 'draft' : 'active',
                                }
                              : item
                          )
                        );
                      }}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        tool.status === 'active'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-[#202123] text-slate-400 border-[#45474A]'
                      }`}
                    >
                      {tool.status === 'active' ? '● Activo' : 'Pausado'}
                    </button>
                  </div>

                  <div className="text-xs font-bold text-white leading-snug">
                    {tool.name}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {tool.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded bg-[#202123] border border-[#45474A] text-[10px] font-mono text-[#FCDD27]"
                      >
                        "{kw}"
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#45474A] flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
                    <span>Comentarios: {tool.impressions}</span>
                    <span>DMs: {tool.optIns}</span>
                    <span className="text-emerald-400 font-bold">
                      Conv: {tool.conversionRate}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* WhatsApp Direct Link & QR Generator Card */}
          <div className="p-4 rounded-2xl bg-[#303133] border border-[#45474A] space-y-3">
            <div className="flex items-center gap-2 text-xs font-black text-[#FCDD27]">
              <QrCode className="w-4 h-4" />
              <span>Generador de Enlace wa.me & QR para Desarrollos</span>
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <label className="block text-[10px] text-[#B8CDDE] uppercase font-bold mb-1">
                  Número WhatsApp Business
                </label>
                <input
                  type="text"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#202123] border border-[#45474A] text-white font-mono text-xs focus:outline-none focus:border-[#FCDD27]"
                />
              </div>
              <div>
                <label className="block text-[10px] text-[#B8CDDE] uppercase font-bold mb-1">
                  Mensaje Pre-llenado (Atribución de Campaña)
                </label>
                <input
                  type="text"
                  value={waPretext}
                  onChange={(e) => setWaPretext(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#202123] border border-[#45474A] text-white text-xs focus:outline-none focus:border-[#FCDD27]"
                />
              </div>
              <div className="p-2 rounded-lg bg-[#202123] border border-[#45474A] font-mono text-[10px] text-emerald-300 break-all">
                {generatedWaLink}
              </div>
              <button
                onClick={handleCopyWaLink}
                className="w-full py-2 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? '¡Enlace wa.me Copiado!' : 'Copiar Enlace Captador'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center 5 Cols: Comment-to-DM Rule Editor */}
        <div className="lg:col-span-5 bg-[#303133] border border-[#45474A] rounded-2xl p-5 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#45474A]">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#FCDD27]">
                Configurador Automático Comment-to-DM
              </span>
              <h3 className="text-sm font-black text-white mt-0.5">
                {selectedTool.name}
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Webhook Meta Activo
            </span>
          </div>

          <div className="space-y-4 text-xs">
            {/* Step 1: Post / Reel Selection */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">
                1. Publicación o Reel Vinculado
              </label>
              <input
                type="text"
                value={selectedTool.postTitle || ''}
                onChange={(e) => updateSelectedTool({ postTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-white focus:outline-none focus:border-[#FCDD27]"
              />
            </div>

            {/* Step 2: Trigger Keywords */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">
                2. Palabras Clave que Disparan la Automatización (Keywords)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {selectedTool.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#202123] border border-[#FCDD27]/40 text-[#FCDD27] font-mono text-xs font-bold"
                  >
                    <span>"{kw}"</span>
                    <button
                      onClick={() =>
                        updateSelectedTool({
                          keywords: selectedTool.keywords.filter((k) => k !== kw),
                        })
                      }
                      className="text-slate-400 hover:text-white cursor-pointer"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value.toUpperCase())}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && newKeyword.trim()) {
                      e.preventDefault();
                      updateSelectedTool({
                        keywords: Array.from(
                          new Set([...selectedTool.keywords, newKeyword.trim()])
                        ),
                      });
                      setNewKeyword('');
                    }
                  }}
                  placeholder="Añadir palabra clave (ej. INFO, BROCHURE, PRECIO)..."
                  className="flex-1 px-3 py-1.5 rounded-xl bg-[#202123] border border-[#45474A] text-white focus:outline-none focus:border-[#FCDD27]"
                />
                <button
                  onClick={() => {
                    if (!newKeyword.trim()) return;
                    updateSelectedTool({
                      keywords: Array.from(
                        new Set([...selectedTool.keywords, newKeyword.trim()])
                      ),
                    });
                    setNewKeyword('');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#FCDD27] hover:bg-[#ffe347] text-[#202123] font-black cursor-pointer"
                >
                  + Añadir
                </button>
              </div>
            </div>

            {/* Step 3: Public Comment Auto-Reply */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">
                3. Respuesta Pública Automática en el Comentario
              </label>
              <textarea
                rows={2}
                value={selectedTool.autoPublicReply || ''}
                onChange={(e) => updateSelectedTool({ autoPublicReply: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-white focus:outline-none focus:border-[#FCDD27]"
              />
            </div>

            {/* Step 4: Private DM Message */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">
                4. Mensaje Directo (DM) Automático en Bandeja Privada
              </label>
              <textarea
                rows={4}
                value={selectedTool.autoDmMessage}
                onChange={(e) => updateSelectedTool({ autoDmMessage: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#202123] border border-[#45474A] text-white leading-relaxed focus:outline-none focus:border-[#FCDD27]"
              />
              <p className="text-[11px] text-[#B8CDDE] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#FCDD27]" />
                Al responder el prospecto, entra automáticamente al ciclo de 35 días y se notifica al CRM.
              </p>
            </div>
          </div>
        </div>

        {/* Right 3 Cols: Live Instagram Reel + DM Mobile Simulator Preview */}
        <div className="lg:col-span-3 flex flex-col items-center">
          <div className="w-full max-w-[300px] rounded-[28px] bg-[#202123] border-2 border-[#45474A] shadow-2xl overflow-hidden flex flex-col">
            {/* Phone Header */}
            <div className="px-4 py-3 bg-[#303133] border-b border-[#45474A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#FCDD27]" />
                <span className="text-xs font-black">Vista Previa Instagram</span>
              </div>
              <span className="text-[10px] bg-[#FCDD27] text-[#202123] px-2 py-0.5 rounded-full font-black">
                En Vivo
              </span>
            </div>

            <div className="p-3.5 space-y-3 bg-[#202123] text-xs">
              {/* Simulated Comment Section */}
              <div className="p-3 rounded-xl bg-[#303133] border border-[#45474A] space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#B8CDDE]">
                  Comentario en el Reel
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#FCDD27] text-[#202123] flex items-center justify-center text-[10px] font-black shrink-0">
                    S
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-white">@sofia.inversiones </span>
                    <span className="text-[#FCDD27] font-bold">
                      {selectedTool.keywords[0] || 'INFO'}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-2">
                      <span>Ahora</span>
                      <span className="text-rose-400 flex items-center gap-0.5">
                        <Heart className="w-2.5 h-2.5 fill-rose-400" /> Me gusta por IA
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bot Public Reply */}
                {selectedTool.autoPublicReply && (
                  <div className="ml-6 p-2 rounded-lg bg-[#202123] border border-[#45474A] text-[11px] text-slate-200">
                    <span className="font-bold text-[#FCDD27]">@asistente.ia: </span>
                    {selectedTool.autoPublicReply}
                  </div>
                )}
              </div>

              {/* Simulated Private DM Sent */}
              <div className="p-3 rounded-xl bg-[#303133] border border-[#FCDD27]/40 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-black uppercase text-[#FCDD27]">
                  <span>DM Privado Enviado (0.4s)</span>
                  <Send className="w-3 h-3" />
                </div>
                <div className="p-2.5 rounded-xl bg-[#FCDD27] text-[#202123] font-medium text-[11px] leading-relaxed">
                  {selectedTool.autoDmMessage.replace('{{first_name}}', 'Sofía')}
                </div>
                <div className="space-y-1">
                  <div className="w-full py-1.5 rounded-lg bg-[#202123] border border-[#FCDD27]/50 text-center text-[11px] font-bold text-[#FCDD27]">
                    📅 Agendar Visita al Desarrollo
                  </div>
                  <div className="w-full py-1.5 rounded-lg bg-[#202123] border border-[#45474A] text-center text-[11px] font-semibold text-slate-200">
                    📘 Descargar Brochure PDF
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
