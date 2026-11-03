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
  const [waPhone, setWaPhone] = useState('525548901122');
  const [waPretext, setWaPretext] = useState('Hola, quiero información sobre el sistema ManyChat + IA');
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
      keywords: ['INFO', 'PRECIO'],
      postTitle: 'Nuevo Reel / Post de Instagram',
      autoPublicReply: '¡Ya te envié los detalles por mensaje directo! 📩✨',
      autoDmMessage:
        '¡Hola {{first_name}}! Aquí tienes la información solicitada en tu comentario. ¿Agendamos una llamada rápida?',
      impressions: 100,
      optIns: 42,
      conversionRate: '84.0%',
    };
    setTools([newTool, ...tools]);
    setSelectedToolId(newTool.id);
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-950 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400">
            <Rocket className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-white">
                ManyChat Growth Tools & Triggers
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                IG Comment-to-DM · Keywords · QR
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Convierte comentarios en Reels, menciones en Historias y clics en enlaces QR en conversaciones automatizadas con Gemini 3.8 Flash.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onOpenInFlowBuilder?.('manychat-ig-comment-funnel')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
          >
            <GitBranch className="w-4 h-4 text-[#38BDF8]" />
            <span>Ver Embudo en Flow Builder</span>
          </button>
          <button
            onClick={handleCreateGrowthTool}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0084FF] hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-[#0084FF]/25 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Nuevo Growth Tool</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid: Growth Tools List + Interactive Comment-to-DM Configurator & Mobile Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Growth Tools List & WhatsApp Link Generator */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Growth Tools Activos ({tools.length})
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
                      ? 'bg-[#0084FF]/15 border-[#0084FF] shadow-lg'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-pink-300">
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
                          : 'bg-slate-800 text-slate-400 border-slate-700'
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
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-sky-300"
                      >
                        "{kw}"
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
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
          <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-500/30 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <QrCode className="w-4 h-4" />
              <span>Generador de Link wa.me & QR (ManyChat Ref URL)</span>
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">
                  Número WhatsApp Business
                </label>
                <input
                  type="text"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">
                  Mensaje Pre-llenado (Keyword Trigger)
                </label>
                <input
                  type="text"
                  value={waPretext}
                  onChange={(e) => setWaPretext(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs"
                />
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[10px] text-emerald-300 break-all">
                {generatedWaLink}
              </div>
              <button
                onClick={handleCopyWaLink}
                className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? '¡Enlace wa.me Copiado!' : 'Copiar Enlace Captador'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center 5 Cols: Comment-to-DM Rule Editor */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400">
                Configurador ManyChat Comment-to-DM
              </span>
              <h3 className="text-sm font-extrabold text-white mt-0.5">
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
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                1. Publicación o Reel Vinculado
              </label>
              <input
                type="text"
                value={selectedTool.postTitle || ''}
                onChange={(e) => updateSelectedTool({ postTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
              />
            </div>

            {/* Step 2: Trigger Keywords */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                2. Palabras Clave que Disparan la Automatización (Keywords)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {selectedTool.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-200 font-mono text-xs font-bold"
                  >
                    <span>"{kw}"</span>
                    <button
                      onClick={() =>
                        updateSelectedTool({
                          keywords: selectedTool.keywords.filter((k) => k !== kw),
                        })
                      }
                      className="text-pink-300 hover:text-white cursor-pointer"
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
                  placeholder="Añadir palabra clave (ej. CLASE, PDF, PRECIO)..."
                  className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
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
                  className="px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold cursor-pointer"
                >
                  + Añadir
                </button>
              </div>
            </div>

            {/* Step 3: Public Comment Auto-Reply */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                3. Respuesta Pública Automática en el Comentario
              </label>
              <textarea
                rows={2}
                value={selectedTool.autoPublicReply || ''}
                onChange={(e) => updateSelectedTool({ autoPublicReply: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
              />
            </div>

            {/* Step 4: Private DM Message */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                4. Mensaje Directo (DM) Automático en Bandeja Privada
              </label>
              <textarea
                rows={4}
                value={selectedTool.autoDmMessage}
                onChange={(e) => updateSelectedTool({ autoDmMessage: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white leading-relaxed"
              />
              <p className="text-[11px] text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                Al responder el prospecto, ManyChat le aplica el Tag <strong>IG_Comment_Lead</strong> y activa a Gemini 3.8 Flash.
              </p>
            </div>
          </div>
        </div>

        {/* Right 3 Cols: Live Instagram Reel + DM Mobile Simulator Preview */}
        <div className="lg:col-span-3 flex flex-col items-center">
          <div className="w-full max-w-[300px] rounded-[28px] bg-slate-950 border-2 border-slate-800 shadow-2xl overflow-hidden flex flex-col">
            {/* Phone Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4" />
                <span className="text-xs font-bold">Vista Previa Instagram</span>
              </div>
              <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded-full font-semibold">
                En Vivo
              </span>
            </div>

            <div className="p-3.5 space-y-3 bg-slate-950 text-xs">
              {/* Simulated Comment Section */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="text-[10px] font-bold uppercase text-slate-400">
                  Comentario en el Reel
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                    S
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-white">@sofia.mkt </span>
                    <span className="text-pink-300 font-bold">
                      {selectedTool.keywords[0] || 'INFO'}
                    </span>
                    <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                      <span>Ahora</span>
                      <span className="text-rose-400 flex items-center gap-0.5">
                        <Heart className="w-2.5 h-2.5 fill-rose-400" /> Me gusta por Bot
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bot Public Reply */}
                {selectedTool.autoPublicReply && (
                  <div className="ml-6 p-2 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                    <span className="font-bold text-[#38BDF8]">@mktn.official: </span>
                    {selectedTool.autoPublicReply}
                  </div>
                )}
              </div>

              {/* Simulated Private DM Sent */}
              <div className="p-3 rounded-xl bg-slate-900 border border-[#0084FF]/40 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase text-[#38BDF8]">
                  <span>DM Privado Enviado (0.4s)</span>
                  <Send className="w-3 h-3" />
                </div>
                <div className="p-2.5 rounded-xl bg-[#0084FF] text-white text-[11px] leading-relaxed">
                  {selectedTool.autoDmMessage.replace('{{first_name}}', 'Sofía')}
                </div>
                <div className="space-y-1">
                  <div className="w-full py-1.5 rounded-lg bg-slate-950 border border-[#0084FF]/50 text-center text-[11px] font-bold text-[#38BDF8]">
                    📅 Agendar Cita Ahora
                  </div>
                  <div className="w-full py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center text-[11px] font-semibold text-slate-300">
                    📘 Descargar Guía IA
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
