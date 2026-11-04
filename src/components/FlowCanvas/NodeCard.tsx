import React from 'react';
import {
  MessageSquare,
  Bot,
  Clock,
  GitBranch,
  FileText,
  Calendar,
  Database,
  Mail,
  Trash2,
  Settings,
  ShieldCheck,
  AlertTriangle,
  FileSpreadsheet,
  PhoneCall,
  Send,
  Shuffle,
  Zap,
  Tag,
  Split,
  Instagram,
} from 'lucide-react';
import { FlowNode } from '../../types/flow';

export interface NodeCardProps {
  node: FlowNode;
  isSelected: boolean;
  isConnecting?: boolean;
  isConnectSource?: boolean;
  onSelect: (node: FlowNode) => void;
  onDelete: (id: string) => void;
  onStartConnect: (e: React.MouseEvent, nodeId: string, handleId: string) => void;
  onCompleteConnect?: (nodeId: string) => void;
  onToggleEnabled?: (nodeId: string) => void;
}

export const NodeCard: React.FC<NodeCardProps> = ({
  node,
  isSelected,
  isConnecting = false,
  isConnectSource = false,
  onSelect,
  onDelete,
  onStartConnect,
  onCompleteConnect,
  onToggleEnabled,
}) => {
  const isEnabled = node.data.enabled !== false;

  const getHeaderAccent = () => {
    switch (node.type) {
      case 'channel_source':
        return 'bg-[#202123] border-b border-[#DEDEDE]/15 text-[#F0F0F0]';
      case 'ai_commercial_hub':
        return 'bg-[#FCDD27] border-b border-[#dfb900] text-[#202123]';
      case 'closing_funnel':
        return 'bg-[#202123] border-b border-[#FCDD27]/60 text-[#FCDD27]';
      case 'trigger_whatsapp':
      case 'trigger_google_sheets':
        return 'bg-[#202123] border-b border-emerald-500/30 text-emerald-300';
      case 'gemini_agent':
        return 'bg-[#202123] border-b border-[#B8CDDE]/40 text-[#ECFBFE]';
      case 'whatsapp_send_message':
        return node.data.channel === 'instagram'
          ? 'bg-[#202123] border-b border-pink-500/30 text-pink-200'
          : 'bg-[#202123] border-b border-[#B8CDDE]/40 text-[#ECFBFE]';
      case 'router_condition':
      case 'basic_router':
        return 'bg-[#202123] border-b border-[#B8CDDE]/40 text-[#B8CDDE]';
      case 'randomizer':
        return 'bg-[#202123] border-b border-fuchsia-500/30 text-fuchsia-200';
      case 'manychat_action':
      case 'synthflow_ai_call':
      case 'cloud_tasks_wait':
        return 'bg-[#202123] border-b border-[#FCDD27]/45 text-[#FCDD27]';
      case 'meta_template_hsm':
        return 'bg-[#202123] border-b border-purple-500/30 text-purple-200';
      default:
        return 'bg-[#202123] border-b border-[#DEDEDE]/15 text-[#F0F0F0]';
    }
  };

  const getIcon = () => {
    switch (node.type) {
      case 'channel_source':
        return <Zap className="w-3.5 h-3.5 text-[#FCDD27]" />;
      case 'ai_commercial_hub':
        return <Bot className="w-3.5 h-3.5 text-[#FCDD27]" />;
      case 'closing_funnel':
        return <ShieldCheck className="w-3.5 h-3.5 text-[#FCDD27]" />;
      case 'trigger_whatsapp':
        return <Zap className="w-3.5 h-3.5 text-emerald-400" />;
      case 'trigger_google_sheets':
        return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />;
      case 'basic_router':
        return <Shuffle className="w-3.5 h-3.5 text-[#B8CDDE]" />;
      case 'randomizer':
        return <Split className="w-3.5 h-3.5 text-fuchsia-400" />;
      case 'manychat_action':
        return <Tag className="w-3.5 h-3.5 text-[#FCDD27]" />;
      case 'synthflow_ai_call':
        return <PhoneCall className="w-3.5 h-3.5 text-[#FCDD27]" />;
      case 'gemini_agent':
        return <Bot className="w-3.5 h-3.5 text-[#B8CDDE]" />;
      case 'whatsapp_send_message':
        return node.data.channel === 'instagram' ? (
          <Instagram className="w-3.5 h-3.5 text-pink-400" />
        ) : (
          <Send className="w-3.5 h-3.5 text-[#B8CDDE]" />
        );
      case 'cloud_tasks_wait':
        return <Clock className="w-3.5 h-3.5 text-[#FCDD27]" />;
      case 'router_condition':
        return <GitBranch className="w-3.5 h-3.5 text-[#B8CDDE]" />;
      case 'meta_template_hsm':
        return <FileText className="w-3.5 h-3.5 text-purple-400" />;
      case 'google_calendar':
        return <Calendar className="w-3.5 h-3.5 text-[#B8CDDE]" />;
      case 'cloud_sql_crm':
        return <Database className="w-3.5 h-3.5 text-teal-400" />;
      case 'google_sheets_update':
        return <FileSpreadsheet className="w-3.5 h-3.5 text-teal-400" />;
      case 'workspace_email':
        return <Mail className="w-3.5 h-3.5 text-[#B8CDDE]" />;
    }
  };

  const getSubtext = () => {
    switch (node.type) {
      case 'channel_source':
        return `Canal de Captación · ${node.data.attributionTag || 'Origen Conservado'}`;
      case 'ai_commercial_hub':
        return 'CRM · agentes de IA · dashboard';
      case 'closing_funnel':
        return 'Despacho en Vivo al CRM (Webhook)';
      case 'trigger_whatsapp':
        return `${node.data.triggers?.length || 1} Trigger(s) activos · Starting Step`;
      case 'trigger_google_sheets':
        return 'watchRows · A4R México';
      case 'basic_router':
        return 'Router · 3 Canales';
      case 'randomizer':
        return `A/B Split (${node.data.randomizerRatioA ?? 50}% / ${node.data.randomizerRatioB ?? 50}%)`;
      case 'manychat_action':
        return `Action · ${node.data.tagName ? `+Tag: ${node.data.tagName}` : 'Update Contact'}`;
      case 'synthflow_ai_call':
        return isEnabled ? 'Llamada IA Activa · Synthflow' : 'Llamada IA Pausada por Cliente';
      case 'gemini_agent':
        return isEnabled ? 'Agente IA Gemini · Ventana 24h & HSM' : 'WhatsApp IA Pausado';
      case 'whatsapp_send_message':
        return node.data.channel === 'instagram'
          ? 'Instagram Auto-DM · Send Message'
          : 'WhatsApp Cloud · Send Message';
      case 'cloud_tasks_wait':
        return `Repetir cada ${node.data.delayValue || 2} ${node.data.delayUnit === 'hours' ? 'Horas' : 'Días'} · Ciclo 35 Días`;
      case 'router_condition':
        return 'Condición · True / False';
      case 'meta_template_hsm':
        return 'HSM Aprobado Meta · Fuera 24h';
      case 'google_calendar':
        return 'Google Calendar · Bloquear Cita';
      case 'cloud_sql_crm':
        return `Action · Etapa: ${node.data.crmStage || 'Cita Agendada'}`;
      case 'google_sheets_update':
        return 'Action · Google Sheets updateRow';
      case 'workspace_email':
        return isEnabled ? 'Gmail · Brochure & Seguimiento' : 'Correo Pausado por Cliente';
    }
  };

  const isTrigger =
    node.type === 'trigger_whatsapp' ||
    node.type === 'trigger_google_sheets' ||
    node.type === 'channel_source';
  const isTargetCandidate = isConnecting && !isConnectSource && !isTrigger;
  const isGoldHub = node.type === 'ai_commercial_hub';
  const isClosingFunnel = node.type === 'closing_funnel';

  return (
    <div
      data-node-id={node.id}
      onClick={(e) => {
        if (isTargetCandidate) {
          e.stopPropagation();
          onCompleteConnect?.(node.id);
        } else {
          onSelect(node);
        }
      }}
      style={{
        transform: `translate(${node.position.x}px, ${node.position.y}px)`,
      }}
      className={`absolute w-72 h-[148px] rounded-xl border transition-all cursor-grab active:cursor-grabbing select-none flex flex-col justify-between ${
        !isEnabled ? 'opacity-50 grayscale-[45%]' : ''
      } ${
        isGoldHub
          ? 'bg-gradient-to-br from-[#FCDD27] to-[#e5c210] text-[#202123] border-[#fff085] shadow-2xl shadow-[#FCDD27]/25'
          : isClosingFunnel
          ? 'bg-[#202123] border-[#FCDD27]/80 shadow-xl shadow-[#FCDD27]/15'
          : 'bg-[#303133]'
      } ${
        isSelected
          ? 'border-[#FCDD27] shadow-xl shadow-[#FCDD27]/25 ring-2 ring-[#FCDD27]/50 z-20'
          : isTargetCandidate
          ? 'border-emerald-500 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/60 bg-[#303133] cursor-pointer z-20'
          : isGoldHub || isClosingFunnel
          ? 'z-10'
          : 'border-[#DEDEDE]/20 hover:border-[#B8CDDE]/60 shadow-lg z-10'
      }`}
    >
      {/* Input Socket (Left - exact Y=74px / 50%) */}
      {!isTrigger && (
        <div
          data-node-id={node.id}
          data-handle-id="in"
          onClick={(e) => {
            if (isTargetCandidate) {
              e.stopPropagation();
              onCompleteConnect?.(node.id);
            }
          }}
          className={`absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-all z-30 ${
            isTargetCandidate
              ? 'scale-125 bg-emerald-500 ring-4 ring-emerald-500/40 text-white animate-pulse'
              : isGoldHub || isClosingFunnel
              ? 'bg-[#202123] border-2 border-[#FCDD27] hover:scale-110 shadow-md'
              : 'bg-[#202123] border-2 border-[#B8CDDE] hover:border-[#FCDD27] hover:scale-110 shadow-md'
          }`}
          title={isConnecting ? 'Haz clic para conectar aquí' : 'Conector de Entrada'}
        >
          <div
            className={`w-2 h-2 rounded-full pointer-events-none ${
              isTargetCandidate
                ? 'bg-white'
                : isGoldHub || isClosingFunnel
                ? 'bg-[#FCDD27]'
                : 'bg-[#B8CDDE]'
            }`}
          />
        </div>
      )}

      {/* Target candidate prompt badge */}
      {isTargetCandidate && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FCDD27] text-[#202123] font-bold text-[10px] px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1 z-30 pointer-events-none animate-bounce">
          <span>Conectar Paso Aquí</span>
        </div>
      )}

      {/* A4R Card Header */}
      <div className={`px-3 py-2 rounded-t-xl flex items-center justify-between ${getHeaderAccent()}`}>
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1 rounded-md bg-[#202123] shrink-0">
            {getIcon()}
          </div>
          <div className="min-w-0">
            <h4
              className={`text-xs font-extrabold truncate leading-tight ${
                isGoldHub ? 'text-[#202123]' : 'text-white'
              }`}
            >
              {node.title}
            </h4>
            <span
              className={`text-[9px] block truncate font-semibold ${
                isGoldHub ? 'text-[#303133]' : 'text-[#B8CDDE]'
              }`}
            >
              {getSubtext()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-1">
          {onToggleEnabled && !isGoldHub && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleEnabled(node.id);
              }}
              className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold transition-colors cursor-pointer ${
                isEnabled
                  ? 'bg-[#FCDD27]/20 text-[#FCDD27] border border-[#FCDD27]/40 hover:bg-[#FCDD27]/30'
                  : 'bg-[#45474A] text-[#B8CDDE] border border-[#DEDEDE]/20 hover:text-white'
              }`}
              title={isEnabled ? 'Haz clic para pausar este paso' : 'Haz clic para activar este paso'}
            >
              {isEnabled ? 'ON' : 'OFF'}
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node);
            }}
            className={`p-1 rounded transition-colors cursor-pointer ${
              isGoldHub
                ? 'text-[#202123] hover:text-black hover:bg-black/10'
                : 'text-[#B8CDDE] hover:text-white hover:bg-black/30'
            }`}
            title="Configurar bloque"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(node.id);
            }}
            className={`p-1 rounded transition-colors cursor-pointer ${
              isGoldHub
                ? 'text-[#202123] hover:text-rose-900 hover:bg-black/10'
                : 'text-[#B8CDDE] hover:text-rose-400 hover:bg-black/30'
            }`}
            title="Eliminar bloque"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`px-3 py-2 flex-1 flex flex-col justify-between text-xs overflow-hidden ${
          isGoldHub ? 'text-[#181409]' : 'text-[#F0F0F0]'
        }`}
      >
        {/* Starting step trigger pills or description */}
        {node.type === 'closing_funnel' ? (
          <div className="space-y-1 my-auto">
            <div className="px-2.5 py-1 rounded bg-[#202123]/95 border border-[#cba246]/40 text-white font-bold text-[11px] flex items-center justify-between">
              <span>Citas → Visitas</span>
              <span className="text-[#e8c674] font-mono text-[10px]">
                {node.data.citasCount ?? 642} → {node.data.visitasCount ?? 318}
              </span>
            </div>
            <div className="px-2.5 py-1 rounded bg-[#202123]/95 border border-[#cba246]/40 text-white font-bold text-[11px] flex items-center justify-between">
              <span>Apartados → Firmas</span>
              <span className="text-emerald-400 font-mono text-[10px]">
                {node.data.apartadosCount ?? 114} → {node.data.firmasCount ?? 48}
              </span>
            </div>
          </div>
        ) : node.type === 'ai_commercial_hub' ? (
          <div className="space-y-1.5 my-auto">
            <div className="flex flex-wrap gap-1">
              {(node.data.hubSubmodules || ['CRM', 'agentes de IA', 'dashboard']).map((mod) => (
                <span
                  key={mod}
                  className="px-2 py-0.5 rounded bg-black/80 text-[#f3d47c] font-bold text-[10px]"
                >
                  {mod}
                </span>
              ))}
            </div>
            <p className="line-clamp-1 leading-snug text-[#1c1608] font-semibold text-[10px]">
              {node.description}
            </p>
          </div>
        ) : node.type === 'trigger_whatsapp' && node.data.triggers && node.data.triggers.length > 0 ? (
          <div className="space-y-1 overflow-hidden">
            {node.data.triggers.slice(0, 2).map((t) => (
              <div
                key={t.id}
                className="flex items-center gap-1.5 text-[10px] bg-[#202123]/85 border border-[#DEDEDE]/15 px-2 py-0.5 rounded-md truncate text-slate-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">{t.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="line-clamp-2 leading-snug text-[#F0F0F0] text-[11px]">
            {node.description}
          </p>
        )}

        {/* Button pills preview for Send Message / HSM or ManyChat Node Stats */}
        <div
          className={`pt-1.5 border-t flex items-center justify-between text-[10px] ${
            isGoldHub ? 'border-black/20' : 'border-[#DEDEDE]/15/70'
          }`}
        >
          {isGoldHub ? (
            <div className="w-full flex items-center justify-between text-[10px] font-extrabold text-[#141005]">
              <span>● 6 Canales Unificados</span>
              <span className="px-1.5 py-0.2 rounded bg-black/15 font-mono text-[9px]">
                Dato Único
              </span>
            </div>
          ) : node.data.buttons && node.data.buttons.length > 0 ? (
            <div className="w-full flex items-center gap-1 overflow-hidden">
              {node.data.buttons.slice(0, 2).map((b) => (
                <span
                  key={b.id}
                  className="px-2 py-0.5 rounded bg-[#FCDD27]/15 border border-[#FCDD27]/40 text-[#ffe347] font-semibold text-[9px] truncate flex-1 text-center"
                >
                  {b.label}
                </span>
              ))}
            </div>
          ) : node.type === 'randomizer' ? (
            <div className="w-full flex items-center justify-between font-semibold text-[10px]">
              <span className="text-fuchsia-400">Ruta A: {node.data.randomizerRatioA ?? 50}%</span>
              <span className="text-sky-400">Ruta B: {node.data.randomizerRatioB ?? 50}%</span>
            </div>
          ) : node.type === 'manychat_action' ? (
            <div className="w-full flex items-center justify-between text-amber-300">
              <span className="flex items-center gap-1 font-semibold truncate">
                <Tag className="w-3 h-3 text-amber-400 shrink-0" />
                <span>{node.data.tagName || 'Etiqueta CRM'}</span>
              </span>
              <span className="font-mono text-[#B8CDDE] text-[9px]">Action</span>
            </div>
          ) : node.type === 'router_condition' ? (
            <div className="w-full flex items-center justify-between font-semibold">
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                True (Sí)
              </span>
              <span className="text-rose-400 flex items-center gap-1">
                False (No)
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              </span>
            </div>
          ) : node.type === 'basic_router' ? (
            <div className="w-full flex items-center justify-between font-semibold">
              <span className="text-amber-400">1.Llamada</span>
              <span className="text-emerald-400">2.WhatsApp</span>
              <span className="text-rose-400">3.Email</span>
            </div>
          ) : node.stats ? (
            <div className="w-full flex items-center justify-between text-[9px] text-[#B8CDDE] font-mono">
              <span>
                Sent <strong className="text-slate-200">{node.stats.sent}</strong>
              </span>
              <span>
                Deliv <strong className="text-emerald-400">{node.stats.deliveredRate}</strong>
              </span>
              <span>
                CTR <strong className="text-sky-400">{node.stats.clickedRate}</strong>
              </span>
            </div>
          ) : node.type === 'gemini_agent' ? (
            <div className="w-full flex items-center justify-between">
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>AI Tools Activas</span>
              </span>
              <span className="text-[#FCDD27] font-mono">Gemini 3.8</span>
            </div>
          ) : (
            <div className="w-full flex items-center justify-between text-[#B8CDDE]">
              <span className="font-medium text-[#F0F0F0]">Paso del Flujo</span>
              <span className="font-mono text-[9px] text-emerald-400">Activo</span>
            </div>
          )}
        </div>
      </div>

      {/* Output Sockets (Right side) */}
      {node.type === 'basic_router' ? (
        <>
          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-call');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-call');
            }}
            className="absolute -right-3 top-[25%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-amber-500 hover:bg-amber-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Ruta 1: Llamada Telefónica IA (Synthflow)"
          >
            <div className="w-2 h-2 rounded-full bg-amber-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-950 text-amber-300 border border-amber-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              Ruta 1 (Llamada)
            </span>
          </div>

          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-wa');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-wa');
            }}
            className="absolute -right-3 top-[50%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-emerald-500 hover:bg-emerald-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Ruta 2: WhatsApp Conversacional (Gemini)"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              Ruta 2 (WhatsApp)
            </span>
          </div>

          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-email');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-email');
            }}
            className="absolute -right-3 top-[75%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-rose-500 hover:bg-rose-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Ruta 3: Notificación Correo (Gmail)"
          >
            <div className="w-2 h-2 rounded-full bg-rose-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-950 text-rose-300 border border-rose-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              Ruta 3 (Email)
            </span>
          </div>
        </>
      ) : node.type === 'randomizer' ? (
        <>
          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-a');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-a');
            }}
            className="absolute -right-3 top-[33%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-fuchsia-500 hover:bg-fuchsia-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Conectar Variante A (50%)"
          >
            <div className="w-2 h-2 rounded-full bg-fuchsia-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              Variante A ({node.data.randomizerRatioA ?? 50}%)
            </span>
          </div>

          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-b');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'route-b');
            }}
            className="absolute -right-3 top-[67%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-sky-500 hover:bg-sky-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Conectar Variante B (50%)"
          >
            <div className="w-2 h-2 rounded-full bg-sky-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-950 text-sky-300 border border-sky-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              Variante B ({node.data.randomizerRatioB ?? 50}%)
            </span>
          </div>
        </>
      ) : node.type === 'router_condition' ? (
        <>
          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'yes');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'yes');
            }}
            className="absolute -right-3 top-[33%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-emerald-500 hover:bg-emerald-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Conectar rama True / SÍ"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              True (Sí)
            </span>
          </div>

          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'no');
            }}
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(e, node.id, 'no');
            }}
            className="absolute -right-3 top-[67%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-rose-500 hover:bg-rose-600 hover:scale-125 transition-all z-30 group shadow-md"
            title="Conectar rama False / NO"
          >
            <div className="w-2 h-2 rounded-full bg-rose-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-950 text-rose-300 border border-rose-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              False (No)
            </span>
          </div>
        </>
      ) : (
        <div
          onMouseDown={(e) => {
            e.stopPropagation();
            onStartConnect(e, node.id, 'out');
          }}
          onClick={(e) => {
            e.stopPropagation();
            onStartConnect(e, node.id, 'out');
          }}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-[#303133] border-2 border-[#FCDD27] hover:bg-[#FCDD27] hover:scale-125 transition-all z-30 group shadow-md"
          title="Arrastra o haz clic para conectar con siguiente paso"
        >
          <div className="w-2 h-2 rounded-full bg-[#ffe347] group-hover:bg-white pointer-events-none transition-colors" />
          <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#202123] text-[#ffe347] border border-[#FCDD27]/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
            Next Step
          </span>
        </div>
      )}
    </div>
  );
};
