import React, { useState, useEffect, useMemo, useRef } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  Download,
  Copy,
  Check,
  ExternalLink,
  Smartphone,
  Sparkles,
  Tag,
  Palette,
  Printer
} from 'lucide-react';

interface WhatsAppQrGeneratorProps {
  defaultPhone?: string;
  brandName?: string;
  accentColor?: string;
}

const MESSAGE_PRESETS = [
  {
    id: 'appointment',
    icon: '📅',
    label: 'Agendar Cita',
    text: 'Hola, me gustaría agendar una cita o consulta para esta semana. ¿Qué horarios tienen disponibles?'
  },
  {
    id: 'pricing',
    icon: '🏷️',
    label: 'Precios & Catálogo',
    text: 'Hola, vi sus servicios y quisiera conocer la lista de precios, planes y promociones vigentes.'
  },
  {
    id: 'location',
    icon: '📍',
    label: 'Ubicación & Horarios',
    text: 'Hola, ¿en qué dirección están ubicados exactamente y en qué horario atienden al público?'
  },
  {
    id: 'payments',
    icon: '💳',
    label: 'Métodos de Pago',
    text: 'Hola, deseo realizar un pago. ¿Me pueden compartir sus métodos de pago (Pago Móvil, Zelle, Transferencia) y datos de cuenta?'
  }
];

const CAMPAIGN_TAGS = [
  { id: 'none', label: 'Sin etiqueta' },
  { id: 'reception', label: 'Volante Mostrador / Counter' },
  { id: 'ig_bio', label: 'Bio de Instagram' },
  { id: 'tiktok', label: 'Perfil de TikTok' },
  { id: 'business_card', label: 'Tarjeta de Presentación' },
  { id: 'billboard', label: 'Valla / Cartel Exterior' }
];

const COLOR_PRESETS = [
  { name: 'Verde WhatsApp', hex: '#25D366' },
  { name: 'Ámbar A4R', hex: '#F59E0B' },
  { name: 'Negro Grafito', hex: '#0F172A' },
  { name: 'Azul Real', hex: '#2563EB' },
  { name: 'Esmeralda', hex: '#059669' },
  { name: 'Morado', hex: '#7C3AED' }
];

export const WhatsAppQrGenerator: React.FC<WhatsAppQrGeneratorProps> = ({
  defaultPhone = '584128013543',
  brandName = 'ClonMany ARM',
  accentColor = '#F59E0B'
}) => {
  const [phone, setPhone] = useState(defaultPhone.replace(/[^0-9]/g, '') || '584128013543');
  const [message, setMessage] = useState(
    'Hola, me gustaría solicitar información y agendar una cita.'
  );
  const [selectedTag, setSelectedTag] = useState('none');
  const [qrColor, setQrColor] = useState('#0F172A');
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrPngDataUrl, setQrPngDataUrl] = useState<string>('');
  const [qrSvgString, setQrSvgString] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const previewCardRef = useRef<HTMLDivElement>(null);

  // Clean phone number: remove non-digits
  const cleanPhone = useMemo(() => {
    return phone.replace(/[^0-9]/g, '');
  }, [phone]);

  // Full message including optional campaign tag
  const finalMessage = useMemo(() => {
    const trimmed = message.trim();
    if (selectedTag === 'none') return trimmed;
    const tagObj = CAMPAIGN_TAGS.find((t) => t.id === selectedTag);
    const tagText = tagObj ? `\n\n[Origen: ${tagObj.label}]` : '';
    return `${trimmed}${tagText}`;
  }, [message, selectedTag]);

  // WhatsApp wa.me generated link
  const waLink = useMemo(() => {
    const encoded = encodeURIComponent(finalMessage);
    if (!cleanPhone) return '';
    return `https://wa.me/${cleanPhone}${encoded ? `?text=${encoded}` : ''}`;
  }, [cleanPhone, finalMessage]);

  // Generate QR code when inputs change
  useEffect(() => {
    if (!waLink) return;
    setIsGenerating(true);

    // High resolution PNG (1024px)
    QRCode.toDataURL(waLink, {
      width: 1024,
      margin: 2,
      color: {
        dark: qrColor,
        light: '#FFFFFF'
      },
      errorCorrectionLevel: 'H'
    })
      .then((url) => {
        setQrPngDataUrl(url);
      })
      .catch((err) => {
        console.error('Error generando QR PNG:', err);
      });

    // Vector SVG
    QRCode.toString(waLink, {
      type: 'svg',
      margin: 2,
      color: {
        dark: qrColor,
        light: '#FFFFFF'
      },
      errorCorrectionLevel: 'H'
    })
      .then((svg) => {
        setQrSvgString(svg);
      })
      .catch((err) => {
        console.error('Error generando QR SVG:', err);
      })
      .finally(() => {
        setIsGenerating(false);
      });
  }, [waLink, qrColor]);

  const handleCopyLink = () => {
    if (!waLink) return;
    navigator.clipboard.writeText(waLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleDownloadPng = () => {
    if (!qrPngDataUrl) return;
    const link = document.createElement('a');
    const safeBrand = brandName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    link.download = `qr-whatsapp-${safeBrand}-hd.png`;
    link.href = qrPngDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSvg = () => {
    if (!qrSvgString) return;
    const blob = new Blob([qrSvgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeBrand = brandName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    link.download = `qr-whatsapp-${safeBrand}-vector.svg`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#111722] space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <QrCode className="w-5 h-5 text-emerald-500" />
            <span>Generador de Códigos QR y Enlaces Directos a WhatsApp</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Crea enlaces wa.me con mensajes personalizados y descarga códigos QR en alta resolución (PNG 1024px y SVG) para imprimir en counter, vitrinas, volantes y redes sociales.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Atención Autónoma 24/7</span>
        </span>
      </div>

      {/* Main 2-column Grid: Form on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Phone Number Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-500" />
              <span>Número de WhatsApp (con código de país)</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. 584128013543"
                className="w-full px-3.5 py-2.5 rounded-xl border text-xs bg-slate-50 dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 font-mono text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
              <span className="absolute right-3 top-2.5 text-[11px] font-mono text-slate-400">
                Limpio: +{cleanPhone || '---'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Ingresa el número con el código de país (ej. <strong>58</strong> para Venezuela, <strong>52</strong> para México, <strong>1</strong> para USA) sin espacios ni guiones.
            </p>
          </div>

          {/* Quick Message Presets */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Plantillas Rápidas de Mensaje:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {MESSAGE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setMessage(preset.text)}
                  className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#161F30] hover:border-amber-500/50 hover:bg-amber-50/50 dark:hover:bg-amber-950/20 text-left transition-all cursor-pointer"
                >
                  <span className="text-sm block mb-0.5">{preset.icon}</span>
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block truncate">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Message Textarea */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-200">
                Mensaje Predeterminado del Prospecto:
              </label>
              <span className="text-[11px] text-slate-400">
                {message.length} caracteres
              </span>
            </div>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe el texto con el que iniciará el chat..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-xs bg-slate-50 dark:bg-[#0D121C] border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 leading-relaxed resize-none"
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Este es el texto que se le abrirá automáticamente al cliente en su WhatsApp cuando escanee el código o haga clic en el enlace.
            </p>
          </div>

          {/* Campaign Tracking Tag */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-purple-500" />
              <span>Etiqueta de Origen de Campaña (Opcional):</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CAMPAIGN_TAGS.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setSelectedTag(tag.id)}
                  className={`px-2.5 py-1.5 rounded-lg border text-left text-[11px] font-medium transition-all cursor-pointer ${
                    selectedTag === tag.id
                      ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#161F30] text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Agrega una referencia al final del mensaje para que la IA y tu equipo sepan exactamente si el cliente llegó de un volante físico, de Instagram o de un cartel.
            </p>
          </div>

          {/* Color Customization */}
          <div className="space-y-2 pt-1">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-amber-500" />
              <span>Color del Código QR:</span>
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => setQrColor(color.hex)}
                  title={color.name}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                    qrColor === color.hex
                      ? 'border-slate-900 dark:border-white ring-2 ring-amber-500/30 font-bold'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300">
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Preview & Download Card (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Visual Display Card (Print-ready look) */}
          <div
            ref={previewCardRef}
            className="p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-linear-to-b from-white to-slate-50 dark:from-[#111722] dark:to-[#0D121C] shadow-lg text-center space-y-4 relative overflow-hidden"
          >
            {/* Top Brand Accent Strip */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5"
              style={{ backgroundColor: qrColor || accentColor }}
            />

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 mb-2">
                <Printer className="w-3 h-3" />
                <span>Tarjeta para Mostrador / Impresión</span>
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {brandName}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Chatea con nuestro asistente inteligente 24/7
              </p>
            </div>

            {/* Rendered QR Image */}
            <div className="p-3 bg-white rounded-xl shadow-inner border border-slate-200/80 inline-block mx-auto max-w-[240px] w-full aspect-square flex items-center justify-center">
              {qrPngDataUrl ? (
                <img
                  src={qrPngDataUrl}
                  alt="Código QR WhatsApp"
                  className="w-full h-full object-contain rounded-lg"
                />
              ) : (
                <div className="animate-pulse text-xs text-slate-400 font-mono">
                  Generando QR...
                </div>
              )}
            </div>

            {/* Instruction Footer */}
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                <span>Apunta con la cámara de tu teléfono</span>
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                +{cleanPhone}
              </p>
            </div>
          </div>

          {/* Generated URL Box */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D121C] border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold">Enlace Directo wa.me:</span>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>Probar</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={waLink}
                className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] bg-white dark:bg-[#161F30] border-slate-200 dark:border-slate-800 font-mono text-slate-700 dark:text-slate-300 truncate"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1 shrink-0 transition-colors cursor-pointer shadow-xs"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action Download Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={!qrPngDataUrl || isGenerating}
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Descargar PNG (1024px)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={!qrSvgString || isGenerating}
              className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Descargar SVG Vectorial</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
