import React, { useState } from 'react';
import { Tag, Plus, Trash2, Edit3, X, Check, Info } from 'lucide-react';
import { LeadTagDefinition, Lead } from '../../types/arm';
import { TAG_COLOR_MAP, getTagStyle } from '../../utils/tagColors';

interface TagManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableTags: LeadTagDefinition[];
  leads: Lead[];
  onSaveTag: (tag: LeadTagDefinition) => Promise<void>;
  onDeleteTag: (tagId: string) => Promise<void>;
}

const COLOR_OPTIONS = [
  { id: 'amber', label: 'Ámbar (VIP / Dorado)' },
  { id: 'purple', label: 'Púrpura (Inversionista)' },
  { id: 'emerald', label: 'Esmeralda (Calificado)' },
  { id: 'rose', label: 'Rosa / Rojo (Urgente)' },
  { id: 'blue', label: 'Azul (Seguimiento)' },
  { id: 'cyan', label: 'Cian (Técnico / Consulta)' },
  { id: 'indigo', label: 'Índigo (Corporativo)' }
];

export const TagManagerModal: React.FC<TagManagerModalProps> = ({
  isOpen,
  onClose,
  availableTags,
  leads,
  onSaveTag,
  onDeleteTag
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formId, setFormId] = useState('');
  const [formName, setFormName] = useState('');
  const [formColor, setFormColor] = useState('blue');
  const [formDesc, setFormDesc] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleOpenCreate = () => {
    setFormId('');
    setFormName('');
    setFormColor('blue');
    setFormDesc('');
    setError(null);
    setIsEditing(true);
  };

  const handleOpenEdit = (t: LeadTagDefinition) => {
    setFormId(t.id);
    setFormName(t.name);
    setFormColor(t.color || 'blue');
    setFormDesc(t.description || '');
    setError(null);
    setIsEditing(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = formName.trim().replace(/^#/, '');
    if (!clean) {
      setError('El nombre de la etiqueta es obligatorio.');
      return;
    }

    const duplicate = availableTags.find(
      (t) => t.name.toLowerCase() === clean.toLowerCase() && t.id !== formId
    );
    if (duplicate) {
      setError(`La etiqueta "${clean}" ya existe.`);
      return;
    }

    setIsSaving(true);
    try {
      await onSaveTag({
        id: formId || `tag-${Date.now()}`,
        name: clean,
        color: formColor,
        description: formDesc.trim()
      });
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message || 'Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white dark:bg-[#111722] rounded-2xl max-w-lg w-full p-5 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Tag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Administrador de Etiquetas (`Tags`)
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Segmenta y filtra prospectos en el Pipeline y la Bandeja en tiempo real.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Button */}
        {!isEditing && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {availableTags.length} etiquetas configuradas
            </span>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Nueva Etiqueta</span>
            </button>
          </div>
        )}

        {/* Editor Form */}
        {isEditing && (
          <form onSubmit={handleSubmit} className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 space-y-3.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white text-xs">
                {formId ? 'Editar Etiqueta' : 'Crear Nueva Etiqueta'}
              </span>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {error && (
              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs">
                {error}
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nombre de la Etiqueta *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">#</span>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="ej: Inversionista, VIP, Preventa"
                  className="w-full pl-7 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#161F30] text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Color de Identificación
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COLOR_OPTIONS.map((c) => {
                  const style = getTagStyle(c.id);
                  const isSelected = formColor === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setFormColor(c.id)}
                      className={`px-2.5 py-1.5 rounded-lg border text-left flex items-center gap-1.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-blue-600 ring-2 ring-blue-600/30 font-bold'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      } ${style.bg}`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                      <span className={`text-[11px] truncate ${style.text}`}>{c.id}</span>
                      {isSelected && <Check className="w-3 h-3 text-blue-600 ml-auto shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Descripción (opcional)
              </label>
              <input
                type="text"
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="ej: Interesados con presupuesto mayor a $200k"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#161F30] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-2xs cursor-pointer disabled:opacity-50"
              >
                {isSaving ? 'Guardando...' : formId ? 'Guardar Cambios' : 'Crear Etiqueta'}
              </button>
            </div>
          </form>
        )}

        {/* Tags List */}
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {availableTags.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No tienes etiquetas creadas. Crea una para comenzar a clasificar tus leads.
            </div>
          ) : (
            availableTags.map((t) => {
              const style = getTagStyle(t.color);
              const count = leads.filter(
                (l) => Array.isArray(l.tags) && l.tags.some((tag) => tag.toLowerCase() === t.name.toLowerCase())
              ).length;

              return (
                <div
                  key={t.id}
                  className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#161F30] flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`px-2.5 py-1 rounded-md border text-xs font-bold flex items-center gap-1.5 ${style.bg} ${style.text} ${style.border}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                      <span>#{t.name}</span>
                    </span>
                    {t.description && (
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {t.description}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-semibold text-slate-600 dark:text-slate-400">
                      {count} {count === 1 ? 'lead' : 'leads'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(t)}
                      className="p-1 rounded-md text-slate-400 hover:text-blue-500 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      title="Editar etiqueta"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (window.confirm(`¿Eliminar la etiqueta "#${t.name}"?`)) {
                          await onDeleteTag(t.id);
                        }
                      }}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                      title="Eliminar etiqueta"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-bold cursor-pointer transition-colors"
          >
            Listo / Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
