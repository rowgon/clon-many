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
  Sparkles,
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
  const getIcon = () => {
    switch (node.type) {
      case 'trigger_whatsapp':
        return <MessageSquare className="w-4 h-4 text-emerald-400" />;
      case 'trigger_google_sheets':
        return <FileSpreadsheet className="w-4 h-4 text-emerald-400" />;
      case 'basic_router':
        return <Shuffle className="w-4 h-4 text-cyan-400" />;
      case 'synthflow_ai_call':
        return <PhoneCall className="w-4 h-4 text-amber-400" />;
      case 'gemini_agent':
        return <Bot className="w-4 h-4 text-indigo-400" />;
      case 'whatsapp_send_message':
        return <Send className="w-4 h-4 text-emerald-400" />;
      case 'cloud_tasks_wait':
        return <Clock className="w-4 h-4 text-amber-400" />;
      case 'router_condition':
        return <GitBranch className="w-4 h-4 text-cyan-400" />;
      case 'meta_template_hsm':
        return <FileText className="w-4 h-4 text-purple-400" />;
      case 'google_calendar':
        return <Calendar className="w-4 h-4 text-sky-400" />;
      case 'cloud_sql_crm':
        return <Database className="w-4 h-4 text-teal-400" />;
      case 'google_sheets_update':
        return <FileSpreadsheet className="w-4 h-4 text-teal-400" />;
      case 'workspace_email':
        return <Mail className="w-4 h-4 text-rose-400" />;
    }
  };

  const getSubtext = () => {
    switch (node.type) {
      case 'trigger_whatsapp':
        return 'Webhook · Cloud Run';
      case 'trigger_google_sheets':
        return 'watchRows · A4R México';
      case 'basic_router':
        return 'Make Router · 3 Canales';
      case 'synthflow_ai_call':
        return 'Synthflow AI · makeCall';
      case 'gemini_agent':
        return 'Gemini 3.8 Flash · Redacción';
      case 'whatsapp_send_message':
        return 'Cloud API · sendMessage';
      case 'cloud_tasks_wait':
        return `Retardo: ${node.data.delayValue || 2} ${node.data.delayUnit === 'hours' ? 'Horas' : 'Días'} · Tasks`;
      case 'router_condition':
        return 'Bifurcación Cloud SQL';
      case 'meta_template_hsm':
        return 'HSM Aprobado Meta · Fuera 24h';
      case 'google_calendar':
        return 'createAnEvent · Workspace';
      case 'cloud_sql_crm':
        return `Etapa: ${node.data.crmStage || 'Cita Agendada'}`;
      case 'google_sheets_update':
        return 'updateRow · Sincronizar CRM';
      case 'workspace_email':
        return 'ActionSendEmail · Gmail';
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
      className={`absolute w-72 h-[148px] rounded-xl bg-slate-900 border transition-all cursor-grab active:cursor-grabbing select-none flex flex-col justify-between ${
        isSelected
          ? 'border-indigo-500 shadow-xl shadow-indigo-500/25 ring-2 ring-indigo-500/40 z-20'
          : isTargetCandidate
          ? 'border-emerald-500 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/60 bg-slate-900/95 cursor-pointer z-20'
          : 'border-slate-800 hover:border-slate-700 shadow-md z-10'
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
              : 'bg-slate-900 border-2 border-slate-600 hover:border-indigo-400 hover:scale-110 shadow-md'
          }`}
          title={isConnecting ? 'Haz clic para conectar aquí' : 'Conector de Entrada'}
        >
          <div
            className={`w-2 h-2 rounded-full pointer-events-none ${
              isTargetCandidate ? 'bg-white' : 'bg-slate-400'
            }`}
          />
        </div>
      )}

      {/* Target candidate prompt badge */}
      {isTargetCandidate && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-bold text-[10px] px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1 z-30 pointer-events-none animate-bounce">
          <span>Soltar o Clic Aquí</span>
        </div>
      )}

      {/* Card Header */}
      <div className="p-3 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-1.5 rounded-lg bg-slate-800/80 shrink-0">
            {getIcon()}
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-semibold text-slate-100 truncate">
              {node.title}
            </h4>
            <span className="text-[10px] text-slate-400 block truncate">
              {getSubtext()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node);
            }}
            className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Configurar nodo"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(node.id);
            }}
            className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Eliminar nodo"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3 pt-2 flex-1 flex flex-col justify-between text-xs text-slate-300">
        <p className="line-clamp-2 leading-snug text-slate-400 text-[11px]">
          {node.description}
        </p>

        {/* Node-specific status/type badges */}
        <div className="pt-1.5 border-t border-slate-800/60 flex items-center justify-between text-[10px]">
          {node.type === 'trigger_google_sheets' && (
            <div className="w-full flex items-center justify-between text-emerald-400 font-mono">
              <span className="truncate">Cols: A, C, D, E</span>
              <span className="text-slate-400">watchRows</span>
            </div>
          )}

          {node.type === 'basic_router' && (
            <div className="w-full flex items-center justify-between font-semibold">
              <span className="text-amber-400">1.Llamada</span>
              <span className="text-emerald-400">2.WhatsApp</span>
              <span className="text-rose-400">3.Email</span>
            </div>
          )}

          {node.type === 'synthflow_ai_call' && (
            <div className="w-full flex items-center justify-between text-amber-400">
              <span className="flex items-center gap-1 font-medium">
                <PhoneCall className="w-3 h-3" />
                <span>Voz IA Automática</span>
              </span>
              <span className="font-mono text-slate-400 text-[9px]">makeCall</span>
            </div>
          )}

          {node.type === 'whatsapp_send_message' && (
            <div className="w-full flex items-center justify-between text-emerald-400">
              <span className="flex items-center gap-1 font-medium">
                <Send className="w-3 h-3" />
                <span>Meta Cloud API</span>
              </span>
              <span className="font-mono text-slate-400 text-[9px]">sendMessage</span>
            </div>
          )}

          {node.type === 'google_sheets_update' && (
            <div className="w-full flex items-center justify-between text-teal-400">
              <span className="font-medium">updateRow CRM</span>
              <span className="font-mono text-slate-400 text-[9px]">A4R México</span>
            </div>
          )}

          {node.type === 'trigger_whatsapp' && (
            <div className="w-full flex items-center justify-between text-emerald-400">
              <span className="font-medium">Webhook Inbound</span>
              <span className="text-[10px] text-slate-500">Paso Inicial</span>
            </div>
          )}

          {node.type === 'gemini_agent' && (
            <div className="w-full flex items-center justify-between">
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Prompt Redacción</span>
              </span>
              <span className="text-indigo-400 font-mono">Gemini Flash</span>
            </div>
          )}

          {node.type === 'cloud_tasks_wait' && (
            <div className="w-full flex items-center justify-between text-amber-400">
              <span className="flex items-center gap-1 font-medium">
                <Clock className="w-3 h-3" />
                <span>Delay Serverless</span>
              </span>
              <span className="font-mono text-slate-400">scheduleTime</span>
            </div>
          )}

          {node.type === 'router_condition' && (
            <div className="w-full flex items-center justify-between font-semibold">
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                SÍ (Cita)
              </span>
              <span className="text-rose-400 flex items-center gap-1">
                NO (HSM)
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              </span>
            </div>
          )}

          {node.type === 'meta_template_hsm' && (
            <div className="w-full flex items-center gap-1 text-purple-300">
              <AlertTriangle className="w-3 h-3 text-purple-400 shrink-0" />
              <span className="truncate">Ventana 24h Meta: HSM Aprobado</span>
            </div>
          )}

          {node.type === 'google_calendar' && (
            <div className="w-full flex items-center justify-between text-sky-400 font-medium">
              <span>Google Calendar</span>
              <span className="text-slate-400 font-mono">createAnEvent</span>
            </div>
          )}

          {node.type === 'cloud_sql_crm' && (
            <div className="w-full flex items-center justify-between text-teal-400 font-medium">
              <span>Cloud SQL CRM</span>
              <span className="text-slate-400 font-mono">RLS Activo</span>
            </div>
          )}

          {node.type === 'workspace_email' && (
            <div className="w-full flex items-center justify-between text-rose-400 font-medium">
              <span>Gmail Workspace</span>
              <span className="text-slate-400 font-mono">ActionSendEmail</span>
            </div>
          )}
        </div>
      </div>

      {/* Output Sockets (Right side) */}
      {node.type === 'basic_router' ? (
        /* Multi-branch Router (Make.com builtin:BasicRouter with 3 handles) */
        <>
          {/* Route 1: Synthflow AI Call (Top - 25% = 37px) */}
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

          {/* Route 2: WhatsApp Gemini (Middle - 50% = 74px) */}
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

          {/* Route 3: Email Workspace (Bottom - 75% = 111px) */}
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
      ) : node.type === 'router_condition' ? (
        <>
          {/* Output Yes (Top - exact Y=49px / 33%) */}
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
            title="Conectar rama SÍ (Agendó) - Arrastra o haz clic"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              SÍ (Agendó)
            </span>
          </div>

          {/* Output No (Bottom - exact Y=99px / 67%) */}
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
            title="Conectar rama NO (No agendó) - Arrastra o haz clic"
          >
            <div className="w-2 h-2 rounded-full bg-rose-400 group-hover:bg-white pointer-events-none transition-colors" />
            <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-950 text-rose-300 border border-rose-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
              NO (No Agendó)
            </span>
          </div>
        </>
      ) : (
        /* Standard Output Socket (exact Y=74px / 50%) */
        <div
          onMouseDown={(e) => {
            e.stopPropagation();
            onStartConnect(e, node.id, 'out');
          }}
          onClick={(e) => {
            e.stopPropagation();
            onStartConnect(e, node.id, 'out');
          }}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-crosshair bg-slate-900 border-2 border-indigo-500 hover:bg-indigo-600 hover:scale-125 transition-all z-30 group shadow-md"
          title="Arrastra o haz clic para conectar con siguiente nodo"
        >
          <div className="w-2 h-2 rounded-full bg-indigo-400 group-hover:bg-white pointer-events-none transition-colors" />
          <span className="absolute left-full ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-700/60 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-40">
            Conectar
          </span>
        </div>
      )}
    </div>
  );
};
