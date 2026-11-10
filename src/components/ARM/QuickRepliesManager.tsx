import React, { useState, useMemo } from 'react';
import {
  Zap,
  Plus,
  Search,
  Trash2,
  Edit3,
  RotateCcw,
  Check,
  Copy,
  X,
  Tag,
  Sparkles,
  Info
} from 'lucide-react';
import { QuickReplyTemplate } from '../../types/arm';

interface QuickRepliesManagerProps {
  quickReplies: QuickReplyTemplate[];
  onSaveQuickReply: (item: QuickReplyTemplate) => Promise<void>;
  onDeleteQuickReply: (id: string) => Promise<void>;
  onResetDefaults: () => Promise<void>;
  isModal?: boolean;
  onClose?: () => void;
  sampleLeadName?: string;
  sampleCompanyName?: string;
}

const DEFAULT_CATEGORIES = ['Todas', 'General', 'Ventas', 'Atención', 'Pagos', 'Seguimiento'];

const VARIABLE_TAGS = [
  { tag: '{nombre}', label: 'Nombre Completo', desc: 'Ej: Roberto Martínez' },
  { tag: '{primer_nombre}', label: 'Primer Nombre', desc: 'Ej: Roberto' },
  { tag: '{empresa}', label: 'Tu Empresa', desc: 'Nombre de tu negocio o agencia' },
  { tag: '{asesor}', label: 'Nombre Asesor', desc: 'Tu nombre de usuario activo' },
  { tag: '{telefono}', label: 'Teléfono Cliente', desc: 'Número del contacto' },
  { tag: '{canal}', label: 'Canal', desc: 'WhatsApp, Instagram, etc.' }
];

export const QuickRepliesManager: React.FC<QuickRepliesManagerProps> = ({
  quickReplies,
  onSaveQuickReply,
  onDeleteQuickReply,
  onResetDefaults,
  isModal = false,
  onClose,
  sampleLeadName = 'Roberto Martínez',
  sampleCompanyName = 'Tu Empresa'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [isEditing, setIsEditing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [formId, setFormId] = useState<string>('');
  const [formShortcut, setFormShortcut] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('General');
  const [formContent, setFormContent] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Available categories derived from data
  const categories = useMemo(() => {
    const set = new Set<string>(['Todas']);
    DEFAULT_CATEGORIES.forEach((c) => set.add(c));
    quickReplies.forEach((r) => {
      if (r.category) set.add(r.category);
    });
    return Array.from(set);
  }, [quickReplies]);

  // Filtered list
  const filteredReplies = useMemo(() => {
    return quickReplies.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Todas' ||
        (item.category || 'General').toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim().replace(/^\//, '');
      const matchesSearch =
        !q ||
        item.shortcut.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [quickReplies, selectedCategory, searchQuery]);

  const handleOpenCreate = () => {
    setFormId('');
    setFormShortcut('');
    setFormTitle('');
    setFormCategory('General');
    setFormContent('');
    setFormError(null);
    setIsEditing(true);
  };

  const handleOpenEdit = (item: QuickReplyTemplate) => {
    setFormId(item.id);
    setFormShortcut(item.shortcut);
    setFormTitle(item.title);
    setFormCategory(item.category || 'General');
    setFormContent(item.content);
    setFormError(null);
    setIsEditing(true);
  };

  const handleInsertVariable = (tag: string) => {
    setFormContent((prev) => prev + (prev.endsWith(' ') || prev.length === 0 ? '' : ' ') + tag);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanShortcut = formShortcut.trim().replace(/^\//, '').toLowerCase();

    if (!cleanShortcut) {
      setFormError('El comando o atajo es obligatorio (ej: precio, horario).');
      return;
    }
    if (!formContent.trim()) {
      setFormError('El mensaje de la respuesta rápida es obligatorio.');
      return;
    }

    // Check duplicate shortcuts
    const exists = quickReplies.find(
      (r) => r.shortcut.toLowerCase() === cleanShortcut && r.id !== formId
    );
    if (exists) {
      setFormError(`El atajo "/${cleanShortcut}" ya existe en otra respuesta.`);
      return;
    }

    setIsSaving(true);
    try {
      await onSaveQuickReply({
        id: formId || `qr-${Date.now()}`,
        shortcut: cleanShortcut,
        title: formTitle.trim() || `/${cleanShortcut}`,
        category: formCategory.trim() || 'General',
        content: formContent.trim()
      });
      setIsEditing(false);
    } catch (err: any) {
      setFormError(err.message || 'Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopy = (item: QuickReplyTemplate) => {
    navigator.clipboard.writeText(item.content);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const previewRender = (rawText: string) => {
    return rawText
      .replace(/\{nombre\}|\{name\}/gi, sampleLeadName)
      .replace(/\{primer_nombre\}|\{first_name\}/gi, sampleLeadName.split(' ')[0])
      .replace(/\{telefono\}|\{phone\}/gi, '+58 412 1234567')
      .replace(/\{empresa\}|\{business\}|\{company\}/gi, sampleCompanyName)
      .replace(/\{asesor\}|\{advisor\}/gi, 'Asesor Humano')
      .replace(/\{canal\}|\{channel\}/gi, 'WhatsApp');
  };

  const contentBlock = (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:white flex items-center gap-2">
                <span>Respuestas Rápidas & Atajos con Barra ( / )</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono font-semibold">
                  {quickReplies.length} atajos
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Escribe <code className="text-blue-600 dark:text-blue-400 font-mono font-bold">/</code> en el chat para autocompletar respuestas con datos dinámicos del cliente.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={async () => {
              if (window.confirm('¿Deseas restaurar la lista de respuestas rápidas oficiales recomendadas?')) {
                await onResetDefaults();
              }
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Restaurar plantillas por defecto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar Predeterminados</span>
          </button>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Nuevo Atajo</span>
          </button>
          {isModal && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por atajo (/precio), título o texto..."
            className="w-full pl-9 pr-3.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white font-bold shadow-2xs'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Replies Grid */}
      {filteredReplies.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0E131F]">
          <Zap className="w-8 h-8 mx-auto text-slate-400 mb-2 opacity-50" />
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            No se encontraron respuestas rápidas con ese criterio.
          </p>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="mt-3 text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer"
          >
            + Crear un nuevo atajo ahora
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredReplies.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all shadow-2xs group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold">
                      /{item.shortcut}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {item.title}
                    </span>
                  </div>
                  {item.category && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                      {item.category}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed line-clamp-3 bg-slate-50/70 dark:bg-[#161F30]/70 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-800/60 font-sans">
                  {item.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/80 text-[11px]">
                <div className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                  <span>Escribe:</span>
                  <strong className="text-blue-600 dark:text-blue-400">/{item.shortcut}</strong>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Copiar texto"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Editar atajo"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (window.confirm(`¿Eliminar el atajo "/${item.shortcut}"?`)) {
                        await onDeleteQuickReply(item.id);
                      }
                    }}
                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Eliminar atajo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Helper documentation box */}
      <div className="p-3.5 rounded-xl bg-blue-500/5 dark:bg-blue-950/20 border border-blue-500/20 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-slate-900 dark:text-white">
            ¿Cómo usar las variables dinámicas en tus respuestas?
          </p>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Puedes colocar etiquetas como <code className="text-blue-600 font-mono font-bold">{'{nombre}'}</code>,{' '}
            <code className="text-blue-600 font-mono font-bold">{'{empresa}'}</code> o{' '}
            <code className="text-blue-600 font-mono font-bold">{'{asesor}'}</code> dentro del mensaje.
            Al seleccionarla en el chat, el sistema reemplazará automáticamente los datos del lead en tiempo real.
          </p>
        </div>
      </div>

      {/* Edit / Create Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-[#111722] rounded-2xl max-w-lg w-full p-5 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600">
                  <Zap className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {formId ? 'Editar Respuesta Rápida' : 'Nueva Respuesta Rápida'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-4 text-xs">
              {formError && (
                <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Comando / Atajo *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono font-bold text-blue-600">
                      /
                    </span>
                    <input
                      type="text"
                      required
                      value={formShortcut}
                      onChange={(e) => setFormShortcut(e.target.value.replace(/\s+/g, '-'))}
                      placeholder="ej: precios, horarios"
                      className="w-full pl-7 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] font-mono font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">Se activa escribiendo /{formShortcut || 'atajo'}</p>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Categoría
                  </label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    placeholder="Ventas, Atención, Pagos..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  />
                  <div className="flex gap-1 mt-1 overflow-x-auto scrollbar-none">
                    {['Ventas', 'Atención', 'Pagos', 'General'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setFormCategory(c)}
                        className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-500"
                      >
                        +{c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Título Descriptivo
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="ej: Lista de Precios y Cotización Oficial"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">
                    Contenido del Mensaje *
                  </label>
                  <span className="text-[10px] text-slate-400">Clic para insertar variable:</span>
                </div>

                {/* Variable inserters */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {VARIABLE_TAGS.map((v) => (
                    <button
                      key={v.tag}
                      type="button"
                      onClick={() => handleInsertVariable(v.tag)}
                      className="px-2 py-0.5 rounded-md bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-mono text-[10px] font-semibold border border-blue-500/20 transition-colors cursor-pointer"
                      title={v.desc}
                    >
                      +{v.tag}
                    </button>
                  ))}
                </div>

                <textarea
                  required
                  rows={4}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="¡Hola {nombre}! Con gusto te comparto nuestras tarifas oficiales..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#161F30] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40 leading-relaxed font-sans"
                />
              </div>

              {/* Real-time Preview */}
              {formContent && (
                <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="w-3 h-3" />
                    <span>Vista previa con datos reales:</span>
                  </div>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed italic">
                    {previewRender(formContent)}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-2xs cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? 'Guardando...' : formId ? 'Actualizar Atajo' : 'Crear Atajo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
        <div className="bg-white dark:bg-[#0D121C] rounded-2xl max-w-4xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[92vh] overflow-y-auto">
          {contentBlock}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#0B0F17] border border-slate-200/80 dark:border-slate-800 shadow-xs">
      {contentBlock}
    </div>
  );
};
