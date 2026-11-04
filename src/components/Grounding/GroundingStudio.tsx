import React, { useState } from 'react';
import {
  Database,
  Plus,
  Trash2,
  Save,
  Check,
  ShieldCheck,
  FileText,
  Search,
  Sparkles,
} from 'lucide-react';
import { TenantInfo } from '../../types/flow';

interface GroundingStudioProps {
  tenants: TenantInfo[];
  selectedTenantId: string;
  onSelectTenant: (id: string) => void;
  onUpdateTenantKnowledge: (
    tenantId: string,
    knowledgeBase: Array<{ id: string; title: string; content: string }>
  ) => void;
}

export const GroundingStudio: React.FC<GroundingStudioProps> = ({
  tenants,
  selectedTenantId,
  onSelectTenant,
  onUpdateTenantKnowledge,
}) => {
  const currentTenant =
    tenants.find((t) => t.id === selectedTenantId) || tenants[0];

  const [articles, setArticles] = useState(currentTenant.knowledgeBase);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [saved, setSaved] = useState(false);

  React.useEffect(() => {
    setArticles(currentTenant.knowledgeBase);
    setSaved(false);
  }, [currentTenant]);

  const handleAddArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const updated = [
      ...articles,
      {
        id: `kb-${Date.now()}`,
        title: newTitle,
        content: newContent,
      },
    ];
    setArticles(updated);
    onUpdateTenantKnowledge(selectedTenantId, updated);
    setNewTitle('');
    setNewContent('');
    setShowAddForm(false);
    triggerSaveBanner();
  };

  const handleDeleteArticle = (id: string) => {
    const updated = articles.filter((a) => a.id !== id);
    setArticles(updated);
    onUpdateTenantKnowledge(selectedTenantId, updated);
    triggerSaveBanner();
  };

  const handleSaveAll = () => {
    onUpdateTenantKnowledge(selectedTenantId, articles);
    triggerSaveBanner();
  };

  const triggerSaveBanner = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DEDEDE]/15">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            Base de Conocimientos & Grounding Multi-Tenant
          </h2>
          <p className="text-xs text-[#B8CDDE] mt-0.5">
            Documentos, listas de precios y FAQs que Gemini utiliza para responder dudas antes de invocar el agendamiento.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Tenant Switcher */}
          <div className="flex items-center gap-2 bg-[#303133] border border-[#DEDEDE]/15 rounded-lg px-3 py-1.5 text-xs">
            <span className="text-[#B8CDDE]">Cliente Activo:</span>
            <select
              value={selectedTenantId}
              onChange={(e) => onSelectTenant(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id} className="bg-[#303133] text-white">
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#FCDD27] text-[#202123] hover:bg-[#ffe347] rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Añadir Documento</span>
          </button>
        </div>
      </div>

      {/* Isolation Security Banner */}
      <div className="p-4 rounded-xl bg-[#303133] border border-emerald-800/40 text-xs text-emerald-300 flex items-start gap-3 shadow-md">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-white block">
            Aislamiento Criptográfico y Vectorial por Tenant (Punto Crítico #4)
          </span>
          <p className="text-[#B8CDDE] text-[11px] mt-0.5 leading-relaxed">
            La base de conocimientos de <strong>{currentTenant.name}</strong> está particionada con <code>tenant_id: &apos;{currentTenant.id}&apos;</code>. En Vertex AI y PostgreSQL con <code>pgvector</code>, este índice garantiza que ningún prospecto de otra agencia o clínica tenga acceso a estos precios o datos internos.
          </p>
        </div>
      </div>

      {/* New Article Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddArticle}
          className="p-5 rounded-xl bg-[#303133] border border-indigo-700/60 shadow-lg space-y-3.5"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" /> Nuevo Documento o FAQ
            </h4>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-[#B8CDDE] hover:text-white text-xs"
            >
              Cancelar
            </button>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Título del Documento o Pregunta Frecuente
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Ej. Precios y Condiciones de Financiamiento"
              className="w-full px-3 py-2 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Contenido para Grounding de Gemini
            </label>
            <textarea
              rows={4}
              required
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Escribe la información detallada que Gemini usará para responder..."
              className="w-full px-3 py-2 text-xs bg-[#202123] border border-[#DEDEDE]/20 rounded-lg text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#FCDD27] text-[#202123] hover:bg-[#ffe347] rounded-lg transition-colors cursor-pointer"
            >
              Guardar Documento
            </button>
          </div>
        </form>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.map((item, index) => (
          <div
            key={item.id}
            className="p-4 rounded-xl bg-[#303133] border border-[#DEDEDE]/15 space-y-2.5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  {item.title}
                </span>
                <button
                  onClick={() => handleDeleteArticle(item.id)}
                  className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  title="Eliminar artículo"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed whitespace-pre-wrap">
                {item.content}
              </p>
            </div>

            <div className="pt-2 border-t border-[#DEDEDE]/15/80 flex items-center justify-between text-[10px] text-slate-500">
              <span className="font-mono">ID: {item.id}</span>
              <span className="text-emerald-400 flex items-center gap-1 font-medium">
                <Sparkles className="w-3 h-3" /> Grounding activo
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
