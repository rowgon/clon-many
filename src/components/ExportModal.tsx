import React, { useState } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  Code,
  FileText,
  Cloud,
  CheckCircle2,
} from 'lucide-react';
import { FlowNode, FlowEdge } from '../types/flow';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  nodes,
  edges,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'flow' | 'tools' | 'terraform' | 'run'>('tools');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const flowJson = JSON.stringify({ nodes, edges, exportedAt: new Date().toISOString() }, null, 2);

  const toolsSchema = JSON.stringify(
    [
      {
        name: 'check_calendar_availability',
        description: 'Verifica los bloques de horarios disponibles en el calendario para una fecha específica.',
        parameters: {
          type: 'object',
          properties: {
            date: {
              type: 'string',
              description: 'Fecha a consultar en formato AAAA-MM-DD (ej: 2026-11-04)',
            },
          },
          required: ['date'],
        },
      },
      {
        name: 'book_appointment',
        description: 'Agenda formalmente la cita tras confirmar la selección del usuario.',
        parameters: {
          type: 'object',
          properties: {
            fullName: { type: 'string', description: 'Nombre completo del prospecto' },
            email: { type: 'string', description: 'Correo electrónico del prospecto' },
            phone: { type: 'string', description: 'Número de WhatsApp con código de país' },
            startDateTime: { type: 'string', description: 'Fecha y hora de inicio en formato ISO 8601' },
          },
          required: ['fullName', 'email', 'phone', 'startDateTime'],
        },
      },
    ],
    null,
    2
  );

  const terraformConfig = `# Terraform GCP Configuration (FlowStack AI Production Stack)
terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
  }
}

provider "google" {
  project = var.project_id
  region  = "us-central1"
}

# 1. Cloud Pub/Sub Topic & Subscription
resource "google_pubsub_topic" "whatsapp_inbound" {
  name = "whatsapp-inbound-messages"
}

resource "google_pubsub_subscription" "worker_sub" {
  name  = "whatsapp-worker-subscription"
  topic = google_pubsub_topic.whatsapp_inbound.name
  ack_deadline_seconds = 60
}

# 2. Cloud Tasks Queue (35-Day Journey Orchestrator)
resource "google_cloud_tasks_queue" "journey_queue" {
  name     = "whatsapp-35day-journey"
  location = "us-central1"
  rate_limits {
    max_dispatches_per_second = 100
    max_concurrent_dispatches = 50
  }
  retry_config {
    max_attempts = 5
  }
}

# 3. Cloud SQL PostgreSQL 16 with pgvector
resource "google_sql_database_instance" "crm_instance" {
  name             = "flowstack-crm-pg"
  database_version = "POSTGRES_16"
  region           = "us-central1"
  settings {
    tier = "db-f1-micro" # Developer free-tier / cost-effective
    database_flags {
      name  = "cloudsql.enable_pgvector"
      value = "on"
    }
  }
}`;

  const cloudRunDockerfile = `# Dockerfile for Cloud Run Production Deployment
FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 8080
ENV PORT=8080
ENV NODE_ENV=production

CMD ["node", "server.js"]`;

  const downloadJson = () => {
    const blob = new Blob([flowJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowstack-journey-35d-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl w-full max-w-2xl h-[560px] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#DEDEDE]/15 flex items-center justify-between bg-[#202123]">
          <div className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-[#FCDD27]" />
            <div>
              <h3 className="text-sm font-bold text-white">
                Exportar Configuración de Producción
              </h3>
              <p className="text-[11px] text-[#B8CDDE]">
                Lleva tus flujos, herramientas de Vertex AI y código de Cloud Run a producción.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#B8CDDE] hover:text-white hover:bg-[#45474A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="flex items-center gap-1 p-2 bg-[#202123]/85 border-b border-[#DEDEDE]/15 text-xs">
          <button
            onClick={() => setActiveTab('tools')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === 'tools'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-white'
            }`}
          >
            Tools Schema JSON
          </button>
          <button
            onClick={() => setActiveTab('terraform')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === 'terraform'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-white'
            }`}
          >
            Terraform (GCP Stack)
          </button>
          <button
            onClick={() => setActiveTab('run')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === 'run'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-white'
            }`}
          >
            Dockerfile (Cloud Run)
          </button>
          <button
            onClick={() => setActiveTab('flow')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === 'flow'
                ? 'bg-[#FCDD27] text-[#202123] text-white'
                : 'text-[#B8CDDE] hover:text-white'
            }`}
          >
            Visual Flow JSON
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-4 overflow-y-auto">
          {activeTab === 'tools' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#B8CDDE]">
                <span>Esquema exacto para Google AI Studio & Vertex AI:</span>
                <button
                  onClick={() => handleCopy(toolsSchema, 'tools')}
                  className="flex items-center gap-1 text-[#FCDD27] hover:text-[#FCDD27] cursor-pointer"
                >
                  {copiedKey === 'tools' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar JSON</span>
                </button>
              </div>
              <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto">
                {toolsSchema}
              </pre>
            </div>
          )}

          {activeTab === 'terraform' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#B8CDDE]">
                <span>Despliegue de Pub/Sub, Cloud Tasks y Cloud SQL:</span>
                <button
                  onClick={() => handleCopy(terraformConfig, 'tf')}
                  className="flex items-center gap-1 text-[#FCDD27] hover:text-[#FCDD27] cursor-pointer"
                >
                  {copiedKey === 'tf' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar HCL</span>
                </button>
              </div>
              <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto">
                {terraformConfig}
              </pre>
            </div>
          )}

          {activeTab === 'run' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#B8CDDE]">
                <span>Contenedor Serverless para Google Cloud Run:</span>
                <button
                  onClick={() => handleCopy(cloudRunDockerfile, 'docker')}
                  className="flex items-center gap-1 text-[#FCDD27] hover:text-[#FCDD27] cursor-pointer"
                >
                  {copiedKey === 'docker' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar Dockerfile</span>
                </button>
              </div>
              <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto">
                {cloudRunDockerfile}
              </pre>
            </div>
          )}

          {activeTab === 'flow' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#B8CDDE]">
                <span>Configuración de Nodos y Conexiones del Canvas:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(flowJson, 'flow')}
                    className="flex items-center gap-1 text-[#FCDD27] hover:text-[#FCDD27] cursor-pointer"
                  >
                    {copiedKey === 'flow' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copiar</span>
                  </button>
                  <button
                    onClick={downloadJson}
                    className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar .json</span>
                  </button>
                </div>
              </div>
              <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto">
                {flowJson}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
