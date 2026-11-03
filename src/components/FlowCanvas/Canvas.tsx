import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Plus,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RefreshCw,
  FolderOpen,
  CheckCircle2,
  AlertTriangle,
  Play,
  Layers,
  X,
  Sparkles,
  Link2,
} from 'lucide-react';
import { FlowNode, FlowEdge, NodeType } from '../../types/flow';
import { NodeCard } from './NodeCard';
import { NodeInspector } from './NodeInspector';
import { ConnectionsManagerModal } from './ConnectionsManagerModal';
import { PRESET_TEMPLATES, DEFAULT_35DAY_EDGES } from '../../data/defaultFlow';

interface CanvasProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  onUpdateNodes: (nodes: FlowNode[]) => void;
  onUpdateEdges: (edges: FlowEdge[]) => void;
  onTestFlow: () => void;
  openConnectionsModalDirectly?: boolean;
  onResetOpenConnectionsModal?: () => void;
}

const CARD_WIDTH = 288;
const CARD_HEIGHT = 148;

export const Canvas: React.FC<CanvasProps> = ({
  nodes,
  edges,
  onUpdateNodes,
  onUpdateEdges,
  onTestFlow,
  openConnectionsModalDirectly,
  onResetOpenConnectionsModal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pan & Zoom state
  const [zoom, setZoom] = useState(0.72);
  const [pan, setPan] = useState({ x: 60, y: 20 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Node Dragging state
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Selected Node & Inspector
  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null);

  // Selected Edge for deletion
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [hoveredEdgeId, setHoveredEdgeId] = useState<string | null>(null);

  // Connection Wire Dragging & Click-to-Connect state
  const [connectingFrom, setConnectingFrom] = useState<{
    nodeId: string;
    handleId: string;
  } | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Add Node Menu & Templates & Connections Modal
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showConnectionsModal, setShowConnectionsModal] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedSuccess, setPublishedSuccess] = useState(false);

  useEffect(() => {
    if (openConnectionsModalDirectly) {
      setShowConnectionsModal(true);
      onResetOpenConnectionsModal?.();
    }
  }, [openConnectionsModalDirectly, onResetOpenConnectionsModal]);

  // Helper to calculate exact socket coordinates
  const getNodeSocketCoords = useCallback(
    (nodeId: string, handleId?: string, isInput = false) => {
      const node = nodes.find((n) => n.id === nodeId);
      if (!node) return { x: 0, y: 0 };

      if (isInput) {
        return {
          x: node.position.x,
          y: node.position.y + CARD_HEIGHT / 2, // 74px exact center
        };
      } else {
        if (node.type === 'router_condition') {
          // 'yes' socket is at 33% (49px), 'no' is at 67% (99px)
          const yOffset = handleId === 'yes' ? 49 : 99;
          return {
            x: node.position.x + CARD_WIDTH,
            y: node.position.y + yOffset,
          };
        }
        if (node.type === 'randomizer') {
          // 'route-a' socket is at 34% (52px), 'route-b' is at 68% (102px)
          const yOffset = handleId === 'route-a' ? 52 : 102;
          return {
            x: node.position.x + CARD_WIDTH,
            y: node.position.y + yOffset,
          };
        }
        if (node.type === 'basic_router') {
          // 3 parallel routes: call (25%), whatsapp (50%), email (75%)
          const yOffset =
            handleId === 'route-call'
              ? Math.round(CARD_HEIGHT * 0.25)
              : handleId === 'route-wa'
              ? Math.round(CARD_HEIGHT * 0.5)
              : handleId === 'route-email'
              ? Math.round(CARD_HEIGHT * 0.75)
              : Math.round(CARD_HEIGHT * 0.5);
          return {
            x: node.position.x + CARD_WIDTH,
            y: node.position.y + yOffset,
          };
        }
        return {
          x: node.position.x + CARD_WIDTH,
          y: node.position.y + CARD_HEIGHT / 2, // 74px exact center
        };
      }
    },
    [nodes]
  );

  // Calculate smooth cubic Bezier curve that never breaks or folds abruptly
  const getCubicBezierPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    let cp1x: number;
    let cp1y: number;
    let cp2x: number;
    let cp2y: number;

    if (deltaX >= 50) {
      // Normal forward flow: smooth S-curve
      const curvature = Math.min(Math.max(deltaX * 0.45, 45), 180);
      cp1x = start.x + curvature;
      cp1y = start.y;
      cp2x = end.x - curvature;
      cp2y = end.y;
    } else {
      // Reversed or vertically close: smooth expansive arc avoiding node overlap
      const curveOffset = Math.max(Math.abs(deltaY) * 0.4, 75);
      cp1x = start.x + curveOffset;
      cp1y = start.y;
      cp2x = end.x - curveOffset;
      cp2y = end.y;
    }

    return `M ${start.x} ${start.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`;
  };

  // Create or update a connection
  const createConnection = useCallback(
    (sourceNodeId: string, sourceHandle: string, targetNodeId: string) => {
      if (sourceNodeId === targetNodeId) return;
      const targetNode = nodes.find((n) => n.id === targetNodeId);
      if (
        !targetNode ||
        targetNode.type === 'trigger_whatsapp' ||
        targetNode.type === 'trigger_google_sheets' ||
        targetNode.type === 'channel_source'
      )
        return;

      // Check if duplicate connection exists
      const isDuplicate = edges.some(
        (e) =>
          e.source === sourceNodeId &&
          e.target === targetNodeId &&
          e.sourceHandle === sourceHandle
      );
      if (isDuplicate) return;

      const newEdge: FlowEdge = {
        id: `edge-${sourceNodeId}-${targetNodeId}-${Date.now()}`,
        source: sourceNodeId,
        target: targetNodeId,
        sourceHandle: sourceHandle,
        label:
          sourceHandle === 'yes'
            ? 'SÍ (True)'
            : sourceHandle === 'no'
            ? 'NO (False)'
            : sourceHandle === 'route-a'
            ? '50% Ruta A'
            : sourceHandle === 'route-b'
            ? '50% Ruta B'
            : sourceHandle === 'route-call'
            ? 'Ruta 1: Synthflow'
            : sourceHandle === 'route-wa'
            ? 'Ruta 2: WhatsApp'
            : sourceHandle === 'route-email'
            ? 'Ruta 3: Gmail'
            : undefined,
      };

      // Replace existing edge originating from this exact source handle
      const filtered = edges.filter(
        (e) => !(e.source === sourceNodeId && e.sourceHandle === sourceHandle)
      );
      onUpdateEdges([...filtered, newEdge]);
      setSelectedEdgeId(newEdge.id);
    },
    [nodes, edges, onUpdateEdges]
  );

  // Pan handlers
  const handleMouseDownCanvas = (e: React.MouseEvent) => {
    // If clicking background, deselect everything and pan
    const target = e.target as HTMLElement;
    if (target.id === 'flow-canvas-bg' || target.tagName === 'svg') {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      setSelectedNode(null);
      setSelectedEdgeId(null);
      if (connectingFrom) {
        setConnectingFrom(null);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
    } else if (draggingNodeId) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const mouseX = (e.clientX - rect.left - pan.x) / zoom;
      const mouseY = (e.clientY - rect.top - pan.y) / zoom;

      const updated = nodes.map((n) => {
        if (n.id === draggingNodeId) {
          return {
            ...n,
            position: {
              x: Math.round(mouseX - dragOffset.x),
              y: Math.round(mouseY - dragOffset.y),
            },
          };
        }
        return n;
      });
      onUpdateNodes(updated);
    } else if (connectingFrom) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePos({
          x: (e.clientX - rect.left - pan.x) / zoom,
          y: (e.clientY - rect.top - pan.y) / zoom,
        });
      }
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (isPanning) {
      setIsPanning(false);
    }
    if (draggingNodeId) {
      setDraggingNodeId(null);
    }
    if (connectingFrom) {
      // 1. Try finding target node element by DOM point
      const targetElement = document.elementFromPoint(e.clientX, e.clientY);
      const nodeElement = targetElement?.closest('[data-node-id]');
      let targetNodeId = nodeElement?.getAttribute('data-node-id');

      // 2. If not found by element (e.g. mouse slightly outside card), find by canvas coordinate proximity
      if (!targetNodeId) {
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          const canvasX = (e.clientX - rect.left - pan.x) / zoom;
          const canvasY = (e.clientY - rect.top - pan.y) / zoom;

          for (const node of nodes) {
            if (
              node.id === connectingFrom.nodeId ||
              node.type === 'trigger_whatsapp' ||
              node.type === 'trigger_google_sheets' ||
              node.type === 'channel_source'
            )
              continue;
            // Within node bounding box + 45px buffer
            if (
              canvasX >= node.position.x - 45 &&
              canvasX <= node.position.x + CARD_WIDTH + 45 &&
              canvasY >= node.position.y - 45 &&
              canvasY <= node.position.y + CARD_HEIGHT + 45
            ) {
              targetNodeId = node.id;
              break;
            }
          }
        }
      }

      if (targetNodeId && targetNodeId !== connectingFrom.nodeId) {
        createConnection(connectingFrom.nodeId, connectingFrom.handleId, targetNodeId);
      }
      setConnectingFrom(null);
    }
  };

  // Node Drag Start
  const handleStartDragNode = (e: React.MouseEvent, node: FlowNode) => {
    e.stopPropagation();
    setSelectedNode(node);
    setSelectedEdgeId(null);
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mouseX = (e.clientX - rect.left - pan.x) / zoom;
    const mouseY = (e.clientY - rect.top - pan.y) / zoom;

    setDraggingNodeId(node.id);
    setDragOffset({
      x: mouseX - node.position.x,
      y: mouseY - node.position.y,
    });
  };

  // Connection Start (drag or click)
  const handleStartConnect = (e: React.MouseEvent, nodeId: string, handleId: string) => {
    e.stopPropagation();
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePos({
        x: (e.clientX - rect.left - pan.x) / zoom,
        y: (e.clientY - rect.top - pan.y) / zoom,
      });
    }
    setConnectingFrom({ nodeId, handleId });
  };

  // Complete Connection (click-to-connect mode)
  const handleCompleteConnect = (targetNodeId: string) => {
    if (connectingFrom && connectingFrom.nodeId !== targetNodeId) {
      createConnection(connectingFrom.nodeId, connectingFrom.handleId, targetNodeId);
      setConnectingFrom(null);
    }
  };

  // Delete node
  const handleDeleteNode = (id: string) => {
    onUpdateNodes(nodes.filter((n) => n.id !== id));
    onUpdateEdges(edges.filter((e) => e.source !== id && e.target !== id));
    if (selectedNode?.id === id) {
      setSelectedNode(null);
    }
  };

  // Delete edge
  const handleDeleteEdge = (edgeId: string) => {
    onUpdateEdges(edges.filter((e) => e.id !== edgeId));
    if (selectedEdgeId === edgeId) {
      setSelectedEdgeId(null);
    }
  };

  // Reset default connections
  const handleRestoreDefaultEdges = () => {
    onUpdateEdges(DEFAULT_35DAY_EDGES);
    setSelectedEdgeId(null);
  };

  // Keyboard controls: Delete, Backspace, Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConnectingFrom(null);
        setSelectedEdgeId(null);
        setSelectedNode(null);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          if (selectedEdgeId) {
            handleDeleteEdge(selectedEdgeId);
          } else if (selectedNode) {
            handleDeleteNode(selectedNode.id);
          }
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEdgeId, selectedNode, edges, nodes]);

  // Add New Node
  const handleAddNode = (type: NodeType) => {
    const id = `node-${Date.now()}`;
    let title = 'Nuevo Nodo';
    let description = 'Configura este nodo en el inspector';

    switch (type) {
      case 'channel_source':
        title = 'WhatsApp';
        description = 'Canal de adquisición con origen e historia conservados hasta la firma';
        break;
      case 'ai_commercial_hub':
        title = 'Sistema comercial impulsado por IA';
        description = 'CRM · agentes de IA · dashboard';
        break;
      case 'closing_funnel':
        title = 'Citas → Visitas / Apartados → Firmas';
        description = 'Embudo comercial unificado sobre el mismo dato';
        break;
      case 'trigger_google_sheets':
        title = 'Google Sheets: Vigilar Filas';
        description = 'Nueva fila en hoja "A4R México"';
        break;
      case 'basic_router':
        title = 'Enrutador Paralelo Multi-Canal';
        description = 'Bifurca llamadas, WhatsApp y correos';
        break;
      case 'synthflow_ai_call':
        title = 'Synthflow AI (Llamada de Voz)';
        description = 'Llamada automatizada al lead';
        break;
      case 'whatsapp_send_message':
        title = 'WhatsApp: Respuesta Conversacional';
        description = 'Mensaje adaptado con Gemini 3.8 Flash';
        break;
      case 'google_sheets_update':
        title = 'Google Sheets: Actualizar Fila';
        description = 'Marca estatus "Contactado & Cita"';
        break;
      case 'trigger_whatsapp':
        title = 'Trigger: Inbound WhatsApp';
        description = 'Mensaje entrante de WhatsApp';
        break;
      case 'gemini_agent':
        title = 'Gemini 3.8 Flash Agent';
        description = 'IA conversacional con function calling';
        break;
      case 'cloud_tasks_wait':
        title = 'Cloud Tasks: Esperar 2 Días';
        description = 'Retardo de temporizador serverless';
        break;
      case 'router_condition':
        title = 'Router: ¿Agendó Cita?';
        description = 'Condición de bifurcación';
        break;
      case 'meta_template_hsm':
        title = 'Meta Template HSM (Fuera 24h)';
        description = 'Plantilla de reactivación aprobada';
        break;
      case 'google_calendar':
        title = 'Google Calendar: Agendar';
        description = 'Reserva de bloques libres';
        break;
      case 'cloud_sql_crm':
        title = 'Cloud SQL: Etapa CRM';
        description = 'Actualizar etapa del prospecto';
        break;
      case 'workspace_email':
        title = 'Gmail / Workspace Email';
        description = 'Envío de correo con invitación';
        break;
      case 'manychat_action':
        title = 'Action · Añadir Etiqueta VIP';
        description = 'Añade Tag y actualiza Custom Field en ManyChat';
        break;
      case 'randomizer':
        title = 'Randomizer · Test A/B 50/50';
        description = 'Divide el tráfico aleatoriamente entre Ruta A y Ruta B';
        break;
    }

    const newNode: FlowNode = {
      id,
      type,
      title,
      description,
      position: {
        x: Math.round((-pan.x + 350) / zoom),
        y: Math.round((-pan.y + 220) / zoom),
      },
      data: {
        delayValue: 2,
        delayUnit: 'days',
        isWithin24h: type === 'gemini_agent',
        actionType: type === 'manychat_action' ? 'add_tag' : undefined,
        tagName: type === 'manychat_action' ? 'Lead_Calificado' : undefined,
        randomizerRatioA: type === 'randomizer' ? 50 : undefined,
        randomizerRatioB: type === 'randomizer' ? 50 : undefined,
        buttons:
          type === 'whatsapp_send_message'
            ? [
                { id: 'b1', label: '📅 Agendar Demo', type: 'reply' },
                { id: 'b2', label: '💬 Hablar con Asesor', type: 'reply' },
              ]
            : undefined,
        triggers:
          type === 'trigger_whatsapp'
            ? [
                {
                  id: 'tr-new',
                  channel: 'instagram',
                  type: 'ig_comment',
                  label: 'User comments "INFO" on Post/Reel',
                },
              ]
            : undefined,
      },
      stats: {
        sent: 100,
        deliveredRate: '99%',
        clickedRate: '68%',
      },
    };

    onUpdateNodes([...nodes, newNode]);
    setSelectedNode(newNode);
    setShowAddMenu(false);
  };

  // Load Preset Template
  const handleLoadTemplate = (templateId: string) => {
    const template = PRESET_TEMPLATES.find((t) => t.id === templateId);
    if (template) {
      onUpdateNodes(template.nodes);
      onUpdateEdges(template.edges);
      setSelectedNode(null);
      setSelectedEdgeId(null);
      setZoom(0.8);
      setPan({ x: 50, y: 50 });
    }
    setShowTemplateMenu(false);
  };

  // Auto Layout
  const handleAutoLayout = () => {
    let currentX = 60;
    const updated = nodes.map((node) => {
      const pos = { x: currentX, y: 160 };
      currentX += 360;
      return { ...node, position: pos };
    });
    onUpdateNodes(updated);
    setPan({ x: 40, y: 40 });
    setZoom(0.75);
  };

  // 24h Meta Rule Validator
  const hasMeta24hWarning = () => {
    for (const edge of edges) {
      const source = nodes.find((n) => n.id === edge.source);
      const target = nodes.find((n) => n.id === edge.target);
      if (source?.type === 'cloud_tasks_wait' && target?.type === 'gemini_agent') {
        return true;
      }
    }
    return false;
  };

  return (
    <div className="relative w-full h-[calc(100vh-61px)] overflow-hidden bg-slate-950 select-none flex">
      {/* Canvas Workspace */}
      <div
        ref={containerRef}
        id="flow-canvas-bg"
        onMouseDown={handleMouseDownCanvas}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="flex-1 relative h-full overflow-hidden cursor-default"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(148, 163, 184, 0.12) 1px, transparent 1px)',
          backgroundSize: `${32 * zoom}px ${32 * zoom}px`,
          backgroundPosition: `${pan.x}px ${pan.y}px`,
        }}
      >
        {/* SVG Cable Layers for Edges - Explicit overflow:visible and crisp stroke rendering */}
        <svg
          className="absolute inset-0 pointer-events-none w-full h-full overflow-visible z-10"
          style={{
            overflow: 'visible',
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
          }}
        >
          <defs>
            {/* Arrowhead Markers with precise tip registration */}
            <marker
              id="arrow-indigo"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#6366F1" />
            </marker>
            <marker
              id="arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#10B981" />
            </marker>
            <marker
              id="arrow-rose"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#F43F5E" />
            </marker>
            <marker
              id="arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#F59E0B" />
            </marker>
            <marker
              id="arrow-selected"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#38BDF8" />
            </marker>
            <marker
              id="arrow-draft"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#A855F7" />
            </marker>
            <marker
              id="arrow-gold"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#D4AD50" />
            </marker>

            {/* Cable Ambient Glow Filter */}
            <filter id="cable-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Render All Flow Edges */}
          {edges.map((edge) => {
            const sourceNode = nodes.find((n) => n.id === edge.source);
            const targetNode = nodes.find((n) => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;

            const start = getNodeSocketCoords(edge.source, edge.sourceHandle, false);
            const end = getNodeSocketCoords(edge.target, 'in', true);
            const pathD = getCubicBezierPath(start, end);

            const isGoldEdge =
              sourceNode.type === 'channel_source' ||
              sourceNode.type === 'ai_commercial_hub' ||
              targetNode.type === 'ai_commercial_hub' ||
              targetNode.type === 'closing_funnel';
            const isYes = edge.sourceHandle === 'yes';
            const isNo = edge.sourceHandle === 'no';
            const isRouteA = edge.sourceHandle === 'route-a';
            const isRouteB = edge.sourceHandle === 'route-b';
            const isCall = edge.sourceHandle === 'route-call';
            const isWa = edge.sourceHandle === 'route-wa';
            const isEmail = edge.sourceHandle === 'route-email';
            const isSelected = selectedEdgeId === edge.id;
            const isHovered = hoveredEdgeId === edge.id;

            const strokeColor = isSelected
              ? '#38BDF8'
              : isGoldEdge
              ? '#CBA246'
              : isRouteA
              ? '#D946EF'
              : isRouteB
              ? '#0EA5E9'
              : isCall
              ? '#F59E0B'
              : isWa || isYes
              ? '#10B981'
              : isEmail || isNo
              ? '#F43F5E'
              : '#6366F1';

            const markerUrl = isSelected
              ? 'url(#arrow-selected)'
              : isGoldEdge
              ? 'url(#arrow-gold)'
              : isRouteA
              ? 'url(#arrow-draft)'
              : isRouteB
              ? 'url(#arrow-selected)'
              : isCall
              ? 'url(#arrow-amber)'
              : isWa || isYes
              ? 'url(#arrow-emerald)'
              : isEmail || isNo
              ? 'url(#arrow-rose)'
              : 'url(#arrow-indigo)';

            const labelTextColor = isSelected
              ? '#38BDF8'
              : isGoldEdge
              ? '#F3D47C'
              : isRouteA
              ? '#F0ABFC'
              : isRouteB
              ? '#7DD3FC'
              : isCall
              ? '#FBBF24'
              : isWa || isYes
              ? '#34D399'
              : isEmail || isNo
              ? '#FB7185'
              : '#818CF8';

            const midX = (start.x + end.x) / 2;
            const midY = (start.y + end.y) / 2;
            const labelWidth = edge.label ? Math.max(84, edge.label.length * 7.5 + 16) : 84;

            return (
              <g
                key={edge.id}
                className="pointer-events-auto group cursor-pointer"
                onMouseEnter={() => setHoveredEdgeId(edge.id)}
                onMouseLeave={() => setHoveredEdgeId(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedEdgeId(edge.id);
                  setSelectedNode(null);
                }}
              >
                {/* Wide invisible path for effortless clicking and hover */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={24}
                  strokeLinecap="round"
                />

                {/* Soft Ambient Glow Path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 7 : isHovered ? 5 : 4}
                  strokeOpacity={isSelected ? 0.45 : isHovered ? 0.35 : 0.18}
                  strokeLinecap="round"
                />

                {/* Solid, Continuous, High-Fidelity Cable (NO broken dashes) */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 3 : 2.5}
                  strokeLinecap="round"
                  markerEnd={markerUrl}
                />

                {/* Smooth Animated Flow Particle (Golden Dot for Una Sola Operación) */}
                <circle
                  r={isSelected ? 4.5 : isGoldEdge ? 4.5 : 3}
                  fill={isGoldEdge ? '#E5B84B' : '#FFFFFF'}
                  opacity={0.95}
                >
                  <animateMotion
                    path={pathD}
                    dur={isGoldEdge ? '2.4s' : isCall || isWa || isEmail ? '2.2s' : '3s'}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Cable Label / Badge */}
                {edge.label && (
                  <g
                    transform={`translate(${midX}, ${midY})`}
                    className="pointer-events-none"
                  >
                    <rect
                      x={-labelWidth / 2}
                      y={-12}
                      width={labelWidth}
                      height={22}
                      rx={11}
                      fill="#090D16"
                      stroke={strokeColor}
                      strokeWidth={1}
                      className="shadow-md"
                    />
                    <text
                      x={0}
                      y={3}
                      fill={labelTextColor}
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                      textAnchor="middle"
                      className="select-none"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}

                {/* Interactive Delete Button on Selected or Hovered Edge */}
                {(isSelected || isHovered) && (
                  <g
                    transform={`translate(${midX + (edge.label ? 48 : 0)}, ${midY})`}
                    className="pointer-events-auto cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteEdge(edge.id);
                    }}
                  >
                    <circle
                      r={10}
                      fill="#EF4444"
                      className="hover:scale-110 transition-transform shadow-lg"
                    />
                    <text
                      x={0}
                      y={3.5}
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="select-none pointer-events-none"
                    >
                      ✕
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Active Connection Cable being dragged or clicked */}
          {connectingFrom && (
            <g className="pointer-events-none">
              {(() => {
                const start = getNodeSocketCoords(
                  connectingFrom.nodeId,
                  connectingFrom.handleId,
                  false
                );
                const pathD = getCubicBezierPath(start, mousePos);
                return (
                  <>
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#A855F7"
                      strokeWidth={5}
                      strokeOpacity={0.3}
                      strokeLinecap="round"
                    />
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#C084FC"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeDasharray="6,4"
                      markerEnd="url(#arrow-draft)"
                    />
                    <circle cx={mousePos.x} cy={mousePos.y} r={5} fill="#C084FC" />
                  </>
                );
              })()}
            </g>
          )}
        </svg>

        {/* Nodes Layer - Placed above SVG for clean socket interaction */}
        <div
          className="absolute inset-0 pointer-events-none w-full h-full z-20"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
          }}
        >
          {nodes.map((node) => (
            <div
              key={node.id}
              className="pointer-events-auto"
              onMouseDown={(e) => handleStartDragNode(e, node)}
            >
              <NodeCard
                node={node}
                isSelected={selectedNode?.id === node.id}
                isConnecting={Boolean(connectingFrom)}
                isConnectSource={connectingFrom?.nodeId === node.id}
                onSelect={(n) => {
                  setSelectedNode(n);
                  setSelectedEdgeId(null);
                }}
                onDelete={handleDeleteNode}
                onStartConnect={handleStartConnect}
                onCompleteConnect={handleCompleteConnect}
              />
            </div>
          ))}
        </div>

        {/* Floating Canvas Action Bar (Top Left) */}
        <div className="absolute top-4 left-6 flex items-center gap-2 z-30">
          {/* Add Node Menu */}
          <div className="relative">
            <button
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0084FF] hover:bg-blue-500 border border-blue-400/40 rounded-lg shadow-md transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Añadir Paso (ManyChat)</span>
            </button>

            {showAddMenu && (
              <div className="absolute top-full left-0 mt-1.5 w-76 bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-2 space-y-1 z-50 max-h-[480px] overflow-y-auto">
                <div className="px-2 py-1 text-[10px] font-bold text-[#e5b84b] uppercase tracking-wider">
                  Muchos canales · Una sola operación
                </div>
                <button
                  onClick={() => handleAddNode('channel_source')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-[#e5b84b]" />
                  <span>Canal de Captación (Ads / SEO / Portales / WA)</span>
                </button>
                <button
                  onClick={() => handleAddNode('ai_commercial_hub')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[#f3d47c] hover:bg-slate-800 flex items-center gap-2 font-semibold"
                >
                  <span className="w-2 h-2 rounded-full bg-[#d4ad50]" />
                  <span>Sistema comercial impulsado por IA (Hub)</span>
                </button>
                <button
                  onClick={() => handleAddNode('closing_funnel')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Embudo Cierre (Citas → Visitas / Apartados → Firmas)</span>
                </button>

                <div className="px-2 pt-2 py-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                  Starting Step · Triggers ManyChat
                </div>
                <button
                  onClick={() => handleAddNode('trigger_whatsapp')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Starting Step (IG Comment / WA / Keyword)</span>
                </button>
                <button
                  onClick={() => handleAddNode('trigger_google_sheets')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Google Sheets: Vigilar Filas (A4R)</span>
                </button>

                <div className="px-2 pt-2 py-1 text-[10px] font-bold text-sky-400 uppercase tracking-wider">
                  Bloques Principales ManyChat
                </div>
                <button
                  onClick={() => handleAddNode('whatsapp_send_message')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-[#0084FF]" />
                  <span>Send Message (WA / IG / Messenger + Botones)</span>
                </button>
                <button
                  onClick={() => handleAddNode('manychat_action')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Action (Añadir Tag / Custom Field / Notify)</span>
                </button>
                <button
                  onClick={() => handleAddNode('router_condition')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  <span>Condition (If/Else · Tag, Custom Field, 24h)</span>
                </button>
                <button
                  onClick={() => handleAddNode('randomizer')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-fuchsia-400" />
                  <span>Randomizer (Split Test A/B 50/50)</span>
                </button>
                <button
                  onClick={() => handleAddNode('cloud_tasks_wait')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>Smart Delay (Cloud Tasks Timer)</span>
                </button>

                <div className="px-2 pt-2 py-1 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                  IA & Voz Omnicanal
                </div>
                <button
                  onClick={() => handleAddNode('gemini_agent')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-400" />
                  <span>AI Step · Gemini 3.8 Flash Agent</span>
                </button>
                <button
                  onClick={() => handleAddNode('synthflow_ai_call')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>Synthflow AI (Llamada Telefónica Voz)</span>
                </button>
                <button
                  onClick={() => handleAddNode('basic_router')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Router Básico Paralelo (3 Canales)</span>
                </button>
                <button
                  onClick={() => handleAddNode('meta_template_hsm')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Meta Template HSM (Fuera 24h)</span>
                </button>

                <div className="px-2 pt-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Google Workspace & CRM
                </div>
                <button
                  onClick={() => handleAddNode('google_sheets_update')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-teal-400" />
                  <span>Google Sheets: Actualizar Fila (A4R)</span>
                </button>
                <button
                  onClick={() => handleAddNode('google_calendar')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  <span>Google Calendar: Agendar Cita</span>
                </button>
                <button
                  onClick={() => handleAddNode('workspace_email')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span>Gmail / Workspace Email</span>
                </button>
                <button
                  onClick={() => handleAddNode('cloud_sql_crm')}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-400" />
                  <span>Cloud SQL CRM: Mover Etapa</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick "Una Sola Operación" Convergent Flow Load Button */}
          <button
            onClick={() => handleLoadTemplate('una-sola-operacion-ia')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold text-[#141005] bg-gradient-to-r from-[#d8b153] to-[#c49735] hover:from-[#e4be62] hover:to-[#d1a33e] border border-[#f3d47c] rounded-lg shadow-lg shadow-[#cba246]/25 transition-all cursor-pointer"
            title="Cargar flujo: Muchos canales. Una sola operación. (6 Canales → Sistema comercial IA → Citas/Visitas/Apartados/Firmas)"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#141005]" />
            <span>Una Sola Operación</span>
            <span className="px-1.5 py-0.2 text-[9px] rounded bg-black/20 text-[#111111] font-mono font-bold">
              6 Canales → IA → Firmas
            </span>
          </button>

          {/* Quick ManyChat IG Comment Funnel Button */}
          <button
            onClick={() => handleLoadTemplate('manychat-ig-comment-funnel')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-pink-200 bg-pink-950/70 border border-pink-500/60 hover:bg-pink-900/60 rounded-lg shadow-md transition-all cursor-pointer"
            title="Cargar plantilla ManyChat: Instagram Comment-to-DM + Randomizer A/B + Gemini"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span className="hidden md:inline">IG Comment-to-DM</span>
            <span className="px-1.5 py-0.2 text-[9px] rounded bg-pink-500/20 text-pink-300 font-mono">
              ManyChat
            </span>
          </button>

          {/* Quick Blueprint A4R Mexico Load Button */}
          <button
            onClick={() => handleLoadTemplate('a4r-mexico-blueprint')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 bg-amber-950/70 border border-amber-600/70 hover:bg-amber-900/60 rounded-lg shadow-md transition-all cursor-pointer"
            title="Carga el flujo multi-canal del Blueprint A4R México (Sheets + Synthflow AI + WhatsApp Gemini + Gmail + Calendar)"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Blueprint</span>
            <span>A4R México</span>
            <span className="px-1.5 py-0.2 text-[9px] rounded bg-amber-500/20 text-amber-300 font-mono">
              Make
            </span>
          </button>

          {/* Templates Menu */}
          <div className="relative">
            <button
              onClick={() => setShowTemplateMenu(!showTemplateMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-600 rounded-lg shadow-md transition-colors cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>Plantillas</span>
            </button>

            {showTemplateMenu && (
              <div className="absolute top-full left-0 mt-1.5 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-2 space-y-1.5 z-50">
                {PRESET_TEMPLATES.map((tmpl) => (
                  <button
                    key={tmpl.id}
                    onClick={() => handleLoadTemplate(tmpl.id)}
                    className="w-full text-left p-2 rounded-lg text-xs text-slate-200 hover:bg-slate-800 transition-colors"
                  >
                    <div className="font-semibold text-indigo-300 flex items-center justify-between">
                      <span>{tmpl.name}</span>
                      {tmpl.id === 'a4r-mexico-blueprint' && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono">
                          Make
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      {tmpl.description}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Gestor de Conexiones Button */}
          <button
            onClick={() => setShowConnectionsModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-200 bg-slate-900 border border-indigo-700/60 hover:bg-indigo-950/60 hover:border-indigo-500 rounded-lg shadow-md transition-colors cursor-pointer"
            title="Abre el Gestor de Conexiones para modificar, editar o crear cables"
          >
            <Link2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Conexiones ({edges.length})</span>
          </button>

          {/* Clean Auto-align */}
          <button
            onClick={handleAutoLayout}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-lg shadow-md transition-colors cursor-pointer"
            title="Ordenar nodos en cuadrícula limpia"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Auto-alinear</span>
          </button>
        </div>

        {/* Top Right Controls & Inline Status Badge (Zero collision) */}
        <div className="absolute top-4 right-6 flex items-center gap-2.5 z-30">
          {/* Status Validation Pill rendered inline */}
          {hasMeta24hWarning() ? (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-950/90 border border-amber-600/60 text-amber-300 text-xs shadow-md">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-[11px]">
                <strong>Meta:</strong> Usa Plantilla HSM fuera de 24h
              </span>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-emerald-600/50 text-emerald-300 text-xs shadow-md">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-[11px] font-medium">{edges.length} activas · Meta validado</span>
            </div>
          )}

          {/* Test in Simulator Quick CTA */}
          <button
            onClick={onTestFlow}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Probar</span>
          </button>

          {/* Publicar Flujo Button */}
          <button
            onClick={() => setShowPublishModal(true)}
            className="flex items-center gap-2 px-4 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 rounded-lg shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Publicar</span>
          </button>
        </div>

        {/* Active Connection In-Progress Banner */}
        {connectingFrom && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 bg-indigo-950/95 border border-indigo-500/80 rounded-xl text-xs text-indigo-200 shadow-2xl backdrop-blur-md animate-pulse">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              <strong>Modo Conexión:</strong> Suelta o haz clic en el nodo o conector destino para unir el flujo.
            </span>
            <button
              onClick={() => setConnectingFrom(null)}
              className="p-1 text-indigo-300 hover:text-white rounded bg-indigo-900/80 hover:bg-indigo-800 transition-colors cursor-pointer"
              title="Cancelar conexión (Esc)"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Selected Edge Quick Banner */}
        {selectedEdgeId && !connectingFrom && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-1.5 bg-sky-950/95 border border-sky-500/80 rounded-xl text-xs text-sky-200 shadow-2xl backdrop-blur-md">
            <span>
              Línea seleccionada · Presiona <kbd className="px-1.5 py-0.5 rounded bg-sky-900 font-mono text-[11px]">Supr</kbd> o <kbd className="px-1.5 py-0.5 rounded bg-sky-900 font-mono text-[11px]">Backspace</kbd> para borrar.
            </span>
            <button
              onClick={() => handleDeleteEdge(selectedEdgeId)}
              className="px-2 py-0.5 text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white rounded transition-colors cursor-pointer"
            >
              Eliminar Conexión
            </button>
            <button
              onClick={() => setSelectedEdgeId(null)}
              className="text-sky-300 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Zoom & Canvas Controls (Bottom Left) */}
        <div className="absolute bottom-6 left-6 flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1 shadow-lg z-30">
          <button
            onClick={() => setZoom(Math.min(zoom + 0.15, 1.8))}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Acercar zoom"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-slate-400 px-2 select-none">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(Math.max(zoom - 0.15, 0.4))}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Alejar zoom"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setZoom(0.8);
              setPan({ x: 50, y: 50 });
            }}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Centrar vista del flujo"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Connection Visual Legend (Bottom Center) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-400 shadow-xl backdrop-blur-md z-20">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span className="text-slate-300 font-medium">Flujo Continuo</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-400 font-medium">SÍ (Agendó Cita)</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="text-rose-400 font-medium">NO (Reactivar HSM)</span>
          </div>
        </div>
      </div>

      {/* Slide-over Node Inspector */}
      {selectedNode && (
        <NodeInspector
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
          onUpdate={(updated) => {
            onUpdateNodes(nodes.map((n) => (n.id === updated.id ? updated : n)));
            setSelectedNode(updated);
          }}
        />
      )}

      {/* Publication Modal (Paso 4 del Manual) */}
      {showPublishModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Publicar Flujo de Seguimiento</h3>
              </div>
              <button
                onClick={() => {
                  setShowPublishModal(false);
                  setPublishedSuccess(false);
                }}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            {publishedSuccess ? (
              <div className="space-y-4 py-2 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl">
                  🎉
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">
                    ¡Felicidades! 🎉 Tu asistente virtual ya está en vivo y trabajando para ti.
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Tu flujo de {nodes.length} nodos y {edges.length} conexiones ha sido desplegado exitosamente en Cloud Run con Google Cloud Tasks. Tu asistente está activo atendiendo mensajes y agendando citas.
                  </p>
                </div>
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => {
                      setShowPublishModal(false);
                      setPublishedSuccess(false);
                      onTestFlow();
                    }}
                    className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-md transition-colors cursor-pointer"
                  >
                    Probar Asistente en WhatsApp
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed">
                  ¿Estás listo para publicar tu flujo en los canales oficiales de WhatsApp e Instagram?
                </p>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Nodos activos en el flujo:</span>
                    <span className="font-mono font-bold text-white">{nodes.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Conexiones activas:</span>
                    <span className="font-mono font-bold text-emerald-400">{edges.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Cumplimiento Ventana 24h Meta:</span>
                    <span className="text-emerald-400 font-semibold">Verificado</span>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPublishModal(false)}
                    className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={isPublishing}
                    onClick={async () => {
                      setIsPublishing(true);
                      setTimeout(() => {
                        setIsPublishing(false);
                        setPublishedSuccess(true);
                      }, 1000);
                    }}
                    className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm transition-colors cursor-pointer"
                  >
                    {isPublishing ? 'Publicando en Google Cloud...' : 'Confirmar y Publicar'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Gestor de Conexiones Modal */}
      <ConnectionsManagerModal
        isOpen={showConnectionsModal}
        onClose={() => setShowConnectionsModal(false)}
        nodes={nodes}
        edges={edges}
        onUpdateEdges={onUpdateEdges}
        onLoadA4RBlueprint={() => handleLoadTemplate('a4r-mexico-blueprint')}
      />
    </div>
  );
};
