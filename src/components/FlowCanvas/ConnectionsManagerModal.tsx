import React, { useState } from 'react';
import {
  X,
  Link2,
  Trash2,
  Plus,
  ArrowRight,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers,
  Edit2,
  Check,
} from 'lucide-react';
import { FlowNode, FlowEdge } from '../../types/flow';
import { A4R_MEXICO_EDGES, DEFAULT_35DAY_EDGES } from '../../data/defaultFlow';

interface ConnectionsManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodes: FlowNode[];
  edges: FlowEdge[];
  onUpdateEdges: (edges: FlowEdge[]) => void;
  onLoadA4RBlueprint?: () => void;
}

export const ConnectionsManagerModal: React.FC<ConnectionsManagerModalProps> = ({
  isOpen,
  onClose,
  nodes,
  edges,
  onUpdateEdges,
  onLoadA4RBlueprint,
}) => {
  const [activeTab, setActiveTab] = useState<'list' | 'create' | 'presets'>('list');
  const [editingEdgeId, setEditingEdgeId] = useState<string | null>(null);
  const [editLabelValue, setEditLabelValue] = useState('');

  // New connection draft state
  const [newSourceId, setNewSourceId] = useState<string>(nodes[0]?.id || '');
  const [newSourceHandle, setNewSourceHandle] = useState<string>('out');
  const [newTargetId, setNewTargetId] = useState<string>(nodes[1]?.id || '');
  const [newLabel, setNewLabel] = useState<string>('');
  const [creationError, setCreationError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Helpers
  const getNode = (id: string) => nodes.find((n) => n.id === id);

  const handleDeleteConnection = (edgeId: string) => {
    onUpdateEdges(edges.filter((e) => e.id !== edgeId));
  };

  const handleUpdateTarget = (edgeId: string, newTargetId: string) => {
    onUpdateEdges(
      edges.map((e) => (e.id === edgeId ? { ...e, target: newTargetId } : e))
    );
  };

  const handleStartEditLabel = (edge: FlowEdge) => {
    setEditingEdgeId(edge.id);
    setEditLabelValue(edge.label || '');
  };

  const handleSaveLabel = (edgeId: string) => {
    onUpdateEdges(
      edges.map((e) => (e.id === edgeId ? { ...e, label: editLabelValue.trim() || undefined } : e))
    );
    setEditingEdgeId(null);
  };

  const handleCreateConnection = () => {
    setCreationError(null);
    if (!newSourceId || !newTargetId) {
      setCreationError('Selecciona el nodo de origen y el nodo de destino.');
      return;
    }
    if (newSourceId === newTargetId) {
      setCreationError('No puedes conectar un nodo consigo mismo.');
      return;
    }

    // Check duplicate
    const exists = edges.some(
      (e) => e.source === newSourceId && e.target === newTargetId && e.sourceHandle === newSourceHandle
    );
    if (exists) {
      setCreationError('Ya existe una conexión idéntica entre estos dos nodos.');
      return;
    }

    const newEdge: FlowEdge = {
      id: `edge-${newSourceId}-${newTargetId}-${Date.now()}`,
      source: newSourceId,
      target: newTargetId,
      sourceHandle: newSourceHandle,
      label: newLabel.trim() || undefined,
    };

    onUpdateEdges([...edges, newEdge]);
    setActiveTab('list');
    setNewLabel('');
  };

  const handleRestoreA4R = () => {
    if (onLoadA4RBlueprint) {
      onLoadA4RBlueprint();
    } else {
      onUpdateEdges(A4R_MEXICO_EDGES);
    }
  };

  const handleRestore35Days = () => {
    onUpdateEdges(DEFAULT_35DAY_EDGES);
  };

  const handleClearAll = () => {
    if (confirm('¿Estás seguro de desconectar todos los nodos del flujo?')) {
      onUpdateEdges([]);
    }
  };

  const selectedSourceNode = getNode(newSourceId);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#202123] border border-[#DEDEDE]/15 rounded-2xl max-w-2xl w-full flex flex-col max-h-[85vh] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#DEDEDE]/15 flex items-center justify-between bg-[#303133]/65">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FCDD27]/10 text-[#FCDD27] flex items-center justify-center border border-[#FCDD27]/20">
              <Link2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">Gestor de Conexiones del Flujo</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-[#FCDD27]">
                  {edges.length} activas
                </span>
              </div>
              <p className="text-[11px] text-[#B8CDDE] mt-0.5">
                Configura, reconecta o crea cables entre los módulos de tu automatización.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#B8CDDE] hover:text-white hover:bg-[#45474A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center px-6 border-b border-[#DEDEDE]/15 bg-[#303133]/30 gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('list')}
            className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'list'
                ? 'border-[#FCDD27] text-[#FCDD27]'
                : 'border-transparent text-[#B8CDDE] hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Conexiones Activas ({edges.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('create')}
            className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'create'
                ? 'border-[#FCDD27] text-[#FCDD27]'
                : 'border-transparent text-[#B8CDDE] hover:text-slate-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Crear Conexión Manual</span>
          </button>

          <button
            onClick={() => setActiveTab('presets')}
            className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'presets'
                ? 'border-[#FCDD27] text-[#FCDD27]'
                : 'border-transparent text-[#B8CDDE] hover:text-slate-200'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Plantillas y Restablecer</span>
          </button>
        </div>

        {/* Tab 1: Conexiones Activas */}
        {activeTab === 'list' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-3">
            {edges.length === 0 ? (
              <div className="text-center py-12 px-4 space-y-3">
                <AlertCircle className="w-8 h-8 text-[#B8CDDE]/75 mx-auto" />
                <h4 className="text-sm font-semibold text-[#F0F0F0]">No hay conexiones activas</h4>
                <p className="text-xs text-[#B8CDDE]/75 max-w-sm mx-auto">
                  Tus nodos están desconectados. Puedes unirlos arrastrando cables en el constructor, creándolas manualmente o cargando una plantilla.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab('create')}
                    className="px-3 py-1.5 rounded-lg bg-[#FCDD27] text-[#202123] hover:bg-[#ffe347] text-white text-xs font-semibold"
                  >
                    + Crear Conexión
                  </button>
                  <button
                    onClick={handleRestoreA4R}
                    className="px-3 py-1.5 rounded-lg bg-amber-600/30 border border-amber-600/60 hover:bg-amber-600/40 text-amber-200 text-xs font-semibold"
                  >
                    Cargar Blueprint A4R
                  </button>
                </div>
              </div>
            ) : (
              edges.map((edge, idx) => {
                const sourceNode = getNode(edge.source);
                const targetNode = getNode(edge.target);

                return (
                  <div
                    key={edge.id}
                    className="p-3.5 rounded-xl bg-[#303133]/85 border border-[#DEDEDE]/15 hover:border-[#DEDEDE]/20/80 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
                  >
                    {/* Left: Source -> Target flow */}
                    <div className="flex-1 flex items-center gap-2.5 flex-wrap">
                      <span className="w-5 h-5 rounded-full bg-[#45474A] text-[#B8CDDE] flex items-center justify-center text-[10px] font-mono shrink-0">
                        {idx + 1}
                      </span>

                      {/* Source badge */}
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#45474A]/80 border border-[#DEDEDE]/20 text-slate-200 font-medium">
                        <span className="truncate max-w-[130px] font-semibold text-slate-100">
                          {sourceNode?.title || edge.source}
                        </span>
                        {edge.sourceHandle && edge.sourceHandle !== 'out' && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] bg-indigo-950 text-[#FCDD27] font-mono border border-indigo-800/50">
                            {edge.sourceHandle}
                          </span>
                        )}
                      </div>

                      {/* Cable Indicator */}
                      <div className="flex items-center gap-1 text-[#B8CDDE]/75">
                        <ArrowRight className="w-3.5 h-3.5 text-[#FCDD27] shrink-0" />
                        {editingEdgeId === edge.id ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="text"
                              value={editLabelValue}
                              onChange={(e) => setEditLabelValue(e.target.value)}
                              placeholder="Etiqueta..."
                              className="px-1.5 py-0.5 rounded bg-[#202123] border border-[#FCDD27] text-[#ECFBFE] text-[11px] focus:outline-none w-24"
                            />
                            <button
                              onClick={() => handleSaveLabel(edge.id)}
                              className="p-1 rounded bg-[#FCDD27] text-[#202123] text-white hover:bg-[#ffe347]"
                            >
                              <Check className="w-3 h-3" />
                            </button>
                          </div>
                        ) : edge.label ? (
                          <button
                            onClick={() => handleStartEditLabel(edge)}
                            className="px-2 py-0.5 rounded-full bg-[#202123] text-[10px] text-[#FCDD27] border border-[#FCDD27]/35 hover:border-[#FCDD27] cursor-pointer flex items-center gap-1"
                            title="Haz clic para renombrar etiqueta"
                          >
                            <span>{edge.label}</span>
                            <Edit2 className="w-2.5 h-2.5 opacity-50" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStartEditLabel(edge)}
                            className="text-[10px] text-slate-600 hover:text-[#B8CDDE] underline decoration-dotted"
                          >
                            + Etiqueta
                          </button>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 text-[#FCDD27] shrink-0" />
                      </div>

                      {/* Target Dropdown to easily switch destination */}
                      <div className="relative">
                        <select
                          value={edge.target}
                          onChange={(e) => handleUpdateTarget(edge.id, e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-indigo-950/40 border border-indigo-800/60 text-[#ECFBFE] font-medium text-xs focus:outline-none focus:border-indigo-400 cursor-pointer"
                        >
                          {nodes
                            .filter((n) => n.id !== edge.source && n.type !== 'trigger_whatsapp' && n.type !== 'trigger_google_sheets')
                            .map((n) => (
                              <option key={n.id} value={n.id} className="bg-[#303133] text-slate-100">
                                {n.title}
                              </option>
                            ))}
                        </select>
                      </div>
                    </div>

                    {/* Right: Delete button */}
                    <button
                      onClick={() => handleDeleteConnection(edge.id)}
                      className="p-1.5 rounded-lg text-[#B8CDDE]/75 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                      title="Eliminar esta conexión"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 2: Crear Conexión Manual */}
        {activeTab === 'create' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <p className="text-xs text-[#B8CDDE]">
              Selecciona el nodo de origen, su puerto de salida, y el nodo de destino para vincularlos directamente:
            </p>

            {creationError && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{creationError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Source Node */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#F0F0F0] uppercase tracking-wider">
                  Nodo de Origen
                </label>
                <select
                  value={newSourceId}
                  onChange={(e) => {
                    setNewSourceId(e.target.value);
                    const n = getNode(e.target.value);
                    if (n?.type === 'router_condition') {
                      setNewSourceHandle('yes');
                    } else if (n?.type === 'randomizer') {
                      setNewSourceHandle('route-a');
                    } else if (n?.type === 'basic_router') {
                      setNewSourceHandle('route-call');
                    } else {
                      setNewSourceHandle('out');
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white text-xs focus:outline-none focus:border-[#FCDD27]"
                >
                  {nodes.map((node) => (
                    <option key={node.id} value={node.id}>
                      {node.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Source Handle / Port */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#F0F0F0] uppercase tracking-wider">
                  Puerto de Salida (Socket)
                </label>
                <select
                  value={newSourceHandle}
                  onChange={(e) => setNewSourceHandle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white text-xs focus:outline-none focus:border-[#FCDD27]"
                >
                  {selectedSourceNode?.type === 'basic_router' ? (
                    <>
                      <option value="route-call">Ruta 1: Llamada IA (Synthflow)</option>
                      <option value="route-wa">Ruta 2: WhatsApp (Gemini)</option>
                      <option value="route-email">Ruta 3: Gmail (Workspace)</option>
                    </>
                  ) : selectedSourceNode?.type === 'router_condition' ? (
                    <>
                      <option value="yes">SÍ (True)</option>
                      <option value="no">NO (False)</option>
                    </>
                  ) : selectedSourceNode?.type === 'randomizer' ? (
                    <>
                      <option value="route-a">Ruta A (Split Test A)</option>
                      <option value="route-b">Ruta B (Split Test B)</option>
                    </>
                  ) : (
                    <option value="out">Salida Principal (Continuar Flujo)</option>
                  )}
                </select>
              </div>

              {/* Target Node */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#F0F0F0] uppercase tracking-wider">
                  Nodo de Destino
                </label>
                <select
                  value={newTargetId}
                  onChange={(e) => setNewTargetId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white text-xs focus:outline-none focus:border-[#FCDD27]"
                >
                  {nodes
                    .filter((n) => n.id !== newSourceId && n.type !== 'trigger_whatsapp' && n.type !== 'trigger_google_sheets')
                    .map((node) => (
                      <option key={node.id} value={node.id}>
                        {node.title}
                      </option>
                    ))}
                </select>
              </div>

              {/* Optional Label */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#F0F0F0] uppercase tracking-wider">
                  Etiqueta Visible en el Cable (Opcional)
                </label>
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="Ej. Ruta 1, Confirmó, 2 Días después..."
                  className="w-full px-3 py-2 rounded-xl bg-[#303133] border border-[#DEDEDE]/20 text-white text-xs focus:outline-none focus:border-[#FCDD27]"
                />
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={handleCreateConnection}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FCDD27] text-[#202123] hover:bg-[#ffe347] text-white text-xs font-bold shadow-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Crear Conexión Ahora</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Plantillas & Restablecimiento */}
        {activeTab === 'presets' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <p className="text-xs text-[#B8CDDE]">
              Restaura conexiones preconfiguradas y probadas para evitar errores de orquestación en la ejecución:
            </p>

            <div className="space-y-3">
              {/* Preset 1: Blueprint A4R Mexico */}
              <div className="p-4 rounded-xl bg-[#303133] border border-amber-600/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-bold text-white">Blueprint A4R México (Make.com)</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 font-mono">
                    8 Conexiones
                  </span>
                </div>
                <p className="text-[11px] text-[#B8CDDE] leading-relaxed">
                  Conexiones del flujo multicanal: Trigger Google Sheets ➔ BasicRouter (Llamada Synthflow AI + WhatsApp Gemini + Gmail) ➔ Google Calendar ➔ Google Sheets updateRow.
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleRestoreA4R}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
                  >
                    Restablecer Conexiones A4R México
                  </button>
                </div>
              </div>

              {/* Preset 2: 35-Day ManyChat Journey */}
              <div className="p-4 rounded-xl bg-[#303133] border border-[#DEDEDE]/15 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-[#FCDD27]" />
                    <h4 className="text-xs font-bold text-white">Secuencia ManyChat 35 Días</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-[#FCDD27] font-mono">
                    6 Conexiones
                  </span>
                </div>
                <p className="text-[11px] text-[#B8CDDE] leading-relaxed">
                  Conexión secuencial: Inbound WhatsApp ➔ Gemini Agent ➔ Cloud Tasks Delay ➔ Router Condicional (SÍ / NO) ➔ Meta Template HSM / CRM.
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleRestore35Days}
                    className="px-3.5 py-1.5 rounded-lg bg-[#45474A] hover:bg-[#45474A] text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Restablecer Conexiones 35 Días
                  </button>
                </div>
              </div>

              {/* Clear All Connections */}
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-rose-300">Desconectar Todo</h4>
                  <p className="text-[11px] text-[#B8CDDE] mt-0.5">
                    Elimina todos los cables de conexión del lienzo para reconfigurar desde cero.
                  </p>
                </div>
                <button
                  onClick={handleClearAll}
                  className="px-3 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-800 border border-rose-700/60 text-rose-200 text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Eliminar Conexiones
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-[#DEDEDE]/15 bg-[#303133]/65 flex items-center justify-between text-xs">
          <span className="text-[#B8CDDE]/75">
            Los cambios se guardan y reflejan inmediatamente en el Flow Builder.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#45474A] hover:bg-[#45474A] text-white font-semibold cursor-pointer transition-colors"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
};
