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
}) => {
  const getHeaderAccent = () => {
    switch (node.type) {
      case 'trigger_whatsapp':
      case 'trigger_google_sheets':
        return 'bg-emerald-600/20 border-b border-emerald-500/30 text-emerald-300';
      case 'gemini_agent':
        return 'bg-indigo-600/25 border-b border-indigo-500/30 text-indigo-200';
      case 'whatsapp_send_message':
        return node.data.channel === 'instagram'
          ? 'bg-pink-600/20 border-b border-pink-500/30 text-pink-200'
          : 'bg-sky-600/20 border-b border-sky-500/30 text-sky-200';
      case 'router_condition':
      case 'basic_router':
        return 'bg-cyan-600/20 border-b border-cyan-500/30 text-cyan-200';
      case 'randomizer':
        return 'bg-fuchsia-600/20 border-b border-fuchsia-500/30 text-fuchsia-200';
      case 'manychat_action':
      case 'synthflow_ai_call':
      case 'cloud_tasks_wait':
        return 'bg-amber-600/20 border-b border-amber-500/30 text-amber-200';
      case 'meta_template_hsm':
        return 'bg-purple-600/20 border-b border-purple-500/30 text-purple-200';
      default:
        return 'bg-slate-800/90 border-b border-slate-700/80 text-slate-200';
    }
  };

  const getIcon = () => {
    switch (node.type) {
      case 'trigger_whatsapp':
        return <Zap className="w-3.5 h-3.5 text-emerald-400" />;
      case 'trigger_google_sheets':
        return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />;
      case 'basic_router':
        return <Shuffle className="w-3.5 h-3.5 text-cyan-400" />;
      case 'randomizer':
        return <Split className="w-3.5 h-3.5 text-fuchsia-400" />;
      case 'manychat_action':
        return <Tag className="w-3.5 h-3.5 text-amber-400" />;
      case 'synthflow_ai_call':
        return <PhoneCall className="w-3.5 h-3.5 text-amber-400" />;
      case 'gemini_agent':
        return <Bot className="w-3.5 h-3.5 text-indigo-400" />;
      case 'whatsapp_send_message':
        return node.data.channel === 'instagram' ? (
          <Instagram className="w-3.5 h-3.5 text-pink-400" />
        ) : (
          <Send className="w-3.5 h-3.5 text-sky-400" />
        );
      case 'cloud_tasks_wait':
        return <Clock className="w-3.5 h-3.5 text-amber-400" />;
      case 'router_condition':
        return <GitBranch className="w-3.5 h-3.5 text-cyan-400" />;
      case 'meta_template_hsm':
        return <FileText className="w-3.5 h-3.5 text-purple-400" />;
      case 'google_calendar':
        return <Calendar className="w-3.5 h-3.5 text-sky-400" />;
      case 'cloud_sql_crm':
        return <Database className="w-3.5 h-3.5 text-teal-400" />;
      case 'google_sheets_update':
        return <FileSpreadsheet className="w-3.5 h-3.5 text-teal-400" />;
      case 'workspace_email':
        return <Mail className="w-3.5 h-3.5 text-rose-400" />;
    }
  };

  const getSubtext = () => {
    switch (node.type) {
      case 'trigger_whatsapp':
        return `${node.data.triggers?.length || 1} Trigger(s) activos · Starting Step`;
      case 'trigger_google_sheets':
        return 'watchRows · A4R México';
      case 'basic_router':
        return 'Make Router · 3 Canales';
      case 'randomizer':
        return `A/B Split (${node.data.randomizerRatioA ?? 50}% / ${node.data.randomizerRatioB ?? 50}%)`;
      case 'manychat_action':
        return `Action · ${node.data.tagName ? `+Tag: ${node.data.tagName}` : 'Update Contact'}`;
      case 'synthflow_ai_call':
        return 'Synthflow AI · makeCall';
      case 'gemini_agent':
        return 'ManyChat AI Step · Gemini 3.8';
      case 'whatsapp_send_message':
        return node.data.channel === 'instagram'
          ? 'Instagram Auto-DM · Send Message'
          : 'WhatsApp Cloud · Send Message';
      case 'cloud_tasks_wait':
        return `Smart Delay: ${node.data.delayValue || 2} ${node.data.delayUnit === 'hours' ? 'Horas' : 'Días'}`;
      case 'router_condition':
        return 'ManyChat Condition · True / False';
      case 'meta_template_hsm':
        return 'HSM Aprobado Meta · Fuera 24h';
      case 'google_calendar':
        return 'Action · Google Calendar Event';
      case 'cloud_sql_crm':
        return `Action · Etapa: ${node.data.crmStage || 'Cita Agendada'}`;
      case 'google_sheets_update':
        return 'Action · Google Sheets updateRow';
      case 'workspace_email':
        return 'Action · Send Email Gmail';
    }
  };

  const isTrigger = node.type === 'trigger_whatsapp' || node.type === 'trigger_google_sheets';
  const isTargetCandidate = isConnecting && !isConnectSource && !isTrigger;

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
      className={`absolute w-72 h-[148px] rounded-xl bg-slate-900/95 border transition-all cursor-grab active:cursor-grabbing select-none flex flex-col justify-between ${
        isSelected
          ? 'border-[#0084ff] shadow-xl shadow-[#0084ff]/25 ring-2 ring-[#0084ff]/40 z-20'
          : isTargetCandidate
          ? 'border-emerald-500 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/60 bg-slate-900 cursor-pointer z-20'
          : 'border-slate-800 hover:border-slate-600 shadow-lg z-10'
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
              : 'bg-slate-900 border-2 border-slate-500 hover:border-[#0084ff] hover:scale-110 shadow-md'
          }`}
          title={isConnecting ? 'Haz clic para conectar aquí' : 'Conector de Entrada'}
        >
          <div
            className={`w-2 h-2 rounded-full pointer-events-none ${
              isTargetCandidate ? 'bg-white' : 'bg-slate-300'
            }`}
          />
        </div>
      )}

      {/* Target candidate prompt badge */}
      {isTargetCandidate && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-bold text-[10px] px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1 z-30 pointer-events-none animate-bounce">
          <span>Conectar Paso Aquí</span>
        </div>
      )}

      {/* ManyChat Colored Card Header */}
      <div className={`px-3 py-2 rounded-t-xl flex items-center justify-between ${getHeaderAccent()}`}>
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1 rounded-md bg-slate-950/60 shrink-0">
            {getIcon()}
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-white truncate leading-tight">
              {node.title}
            </h4>
            <span className="text-[9px] text-slate-300/80 block truncate">
              {getSubtext()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0 ml-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node);
            }}
            className="p-1 text-slate-300 hover:text-white hover:bg-slate-950/50 rounded transition-colors cursor-pointer"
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
            className="p-1 text-slate-300 hover:text-rose-400 hover:bg-slate-950/50 rounded transition-colors cursor-pointer"
            title="Eliminar bloque"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="px-3 py-2 flex-1 flex flex-col justify-between text-xs text-slate-300 overflow-hidden">
        {/* Starting step trigger pills or description */}
        {node.type === 'trigger_whatsapp' && node.data.triggers && node.data.triggers.length > 0 ? (
          <div className="space-y-1 overflow-hidden">
            {node.data.triggers.slice(0, 2).map((t) => (
              <div
                key={t.id}
                className="flex items-center gap-1.5 text-[10px] bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded-md truncate text-slate-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">{t.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="line-clamp-2 leading-snug text-slate-300 text-[11px]">
            {node.description}
          </p>
        )}

        {/* Button pills preview for Send Message / HSM or ManyChat Node Stats */}
        <div className="pt-1.5 border-t border-slate-800/70 flex items-center justify-between text-[10px]">
          {node.data.buttons && node.data.buttons.length > 0 ? (
            <div className="w-full flex items-center gap-1 overflow-hidden">
              {node.data.buttons.slice(0, 2).map((b) => (
                <span
                  key={b.id}
                  className="px-2 py-0.5 rounded bg-[#0084ff]/15 border border-[#0084ff]/40 text-[#38a1ff] font-semibold text-[9px] truncate flex-1 text-center"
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
              <span className="font-mono text-slate-400 text-[9px]">Action</span>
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
            <div className="w-full flex items-center justify-between text-[9px] text-slate-400 font-mono">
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
              <span className="text-indigo-400 font-mono">Gemini 3.8</span>
            </div>
          ) : (
            <div className="w-full flex items-center justify-between text-slate-400">
              <span className="font-medium text-slate-300">ManyChat Step</span>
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
            className="absolute -right-3 top-[25%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-amber-500 hover:bg-amber-600 hover:scale-125 transition-all z-30 group shadow-md"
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
            className="absolute -right-3 top-[50%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-emerald-500 hover:bg-emerald-600 hover:scale-125 transition-all z-30 group shadow-md"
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
            className="absolute -right-3 top-[75%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-rose-500 hover:bg-rose-600 hover:scale-125 transition-all z-30 group shadow-md"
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
            className="absolute -right-3 top-[33%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-fuchsia-500 hover:bg-fuchsia-600 hover:scale-125 transition-all z-30 group shadow-md"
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
            className="absolute -right-3 top-[67%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-sky-500 hover:bg-sky-600 hover:scale-125 transition-all z-30 group shadow-md"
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
            className="absolute -right-3 top-[33%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-emerald-500 hover:bg-emerald-600 hover:scale-125 transition-all z-30 group shadow-md"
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
            className="absolute -right-3 top-[67%] -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-rose-500 hover:bg-rose-600 hover:scale-125 transition-all z-30 group shadow-md"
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
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-[#0084ff] hover:bg-[#0084ff] hover:scale-125 transition-all z-30 group shadow-md"
          title="Arrastra o haz clic para conectar con siguiente paso"
        >
          <div className="w-2 h-2 rounded-full bg-[#38a1ff] group-hover:bg-white pointer-events-none transition-colors" />
          <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-950 text-[#38a1ff] border border-[#0084ff]/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
            Next Step
          </span>
        </div>
      )}
    </div>
  );
};
