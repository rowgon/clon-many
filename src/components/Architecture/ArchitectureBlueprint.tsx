import React, { useState, useEffect } from 'react';
import {
  Cloud,
  Server,
  Database,
  Clock,
  ShieldCheck,
  Cpu,
  Layers,
  Copy,
  Check,
  ArrowRight,
  AlertTriangle,
  FileCode,
  Share2,
  Lock,
  Unlock,
  RefreshCw,
  Send,
  Sparkles,
  FileText,
} from 'lucide-react';
import { RlsSimulationResult, Lead } from '../../types/flow';

type ArchitecturePillar = 'rls' | 'metaHsm' | 'pubsub' | 'cloudtasks' | 'tools';

export const ArchitectureBlueprint: React.FC = () => {
  const [activePillar, setActivePillar] = useState<ArchitecturePillar>('rls');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // RLS Interactive Sandbox State
  const [sessionTenant, setSessionTenant] = useState('agency-mktn');
  const [simulateLeakWithoutRls, setSimulateLeakWithoutRls] = useState(false);
  const [rlsResult, setRlsResult] = useState<RlsSimulationResult | null>(null);
  const [isSimulatingRls, setIsSimulatingRls] = useState(false);

  // Run initial RLS simulation
  useEffect(() => {
    runRlsSimulation();
  }, [sessionTenant, simulateLeakWithoutRls]);

  const runRlsSimulation = async () => {
    setIsSimulatingRls(true);
    try {
      const res = await fetch('/api/rls/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionTenant,
          simulateLeakWithoutRls,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setRlsResult(data);
      }
    } catch (err) {
      console.error('Error simulating RLS:', err);
    } finally {
      setIsSimulatingRls(false);
    }
  };

  const handleCopy = (code: string, key: string) => {
    navigator.clipboard.writeText(code);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const codeSnippets = {
    // 1. RLS SQL Policies
    rlsSqlDdl: `-- 1. ACTIVACIÓN DE ROW-LEVEL SECURITY EN POSTGRESQL (Cloud SQL)
-- Garantiza aislamiento estricto directamente en el motor de base de datos
-- Si el desarrollador olvida 'WHERE tenant_id = X', RLS bloquea filas ajenas automáticamente.

-- Habilitar RLS en tablas críticas
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE flows ENABLE ROW LEVEL SECURITY;

-- Crear política de aislamiento estricto para leads
-- Solo permite leer y escribir filas cuyo tenant_id coincida con la variable de sesión
CREATE POLICY aislar_tenant_leads ON leads
FOR ALL
USING (tenant_id = current_setting('app.current_tenant')::VARCHAR)
WITH CHECK (tenant_id = current_setting('app.current_tenant')::VARCHAR);

-- Crear política similar para citas
CREATE POLICY aislar_tenant_appointments ON appointments
FOR ALL
USING (tenant_id = current_setting('app.current_tenant')::VARCHAR)
WITH CHECK (tenant_id = current_setting('app.current_tenant')::VARCHAR);

-- Nota: current_setting('app.current_tenant') es inyectada por el middleware en cada conexión.`,

    // 1b. Node.js Middleware for RLS
    rlsNodeMiddleware: `// 1b. MIDDLEWARE EN NODE.JS / EXPRESS (Inyección de Contexto en Postgres)
import { PoolClient } from 'pg';
import { Request, Response, NextFunction } from 'express';

// Middleware que ejecuta SET LOCAL dentro de la transacción del cliente
export async function withTenantContext(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const tenantId = req.headers['x-tenant-id'] || req.tenant?.id;

  if (!tenantId) {
    return res.status(403).json({ error: 'Tenant context required for DB access' });
  }

  // Obtener cliente del pool de Cloud SQL
  const client: PoolClient = await dbPool.connect();

  try {
    await client.query('BEGIN');
    
    // Inyectar el ID del tenant en la sesión transaccional de PostgreSQL:
    // SET LOCAL solo vive mientras dura esta transacción. Cero fugas en el pool.
    await client.query('SET LOCAL app.current_tenant = $1', [tenantId]);

    // Asignar el cliente contextual a la request
    req.dbClient = client;

    // Ejecutar el endpoint
    res.on('finish', async () => {
      try {
        await client.query('COMMIT');
      } finally {
        client.release();
      }
    });

    next();
  } catch (error) {
    await client.query('ROLLBACK');
    client.release();
    next(error);
  }
}

// Ejemplo de uso en Controller:
// Cualquier consulta normal ahora está 100% protegida por el motor PostgreSQL:
app.get('/api/leads', withTenantContext, async (req, res) => {
  // Aunque no pongas "WHERE tenant_id = ...", RLS filtra automáticamente
  const result = await req.dbClient.query('SELECT * FROM leads ORDER BY created_at DESC');
  res.json({ leads: result.rows });
});`,

    // 2. Meta WhatsApp HSM & 24h Guard
    metaHsmPayload: `{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "5215555555555",
  "type": "template",
  "template": {
    "name": "reactivacion_cita_lead",
    "language": {
      "code": "es_MX"
    },
    "components": [
      {
        "type": "body",
        "parameters": [
          {
            "type": "text",
            "text": "Juan Pérez"
          },
          {
            "type": "text",
            "text": "10 de Noviembre a las 4:00 PM"
          }
        ]
      }
    ]
  }
}`,

    meta24hRouter: `// 2b. ENRUTADOR DE GUARDIA DE 24 HORAS & DESPACHO HSM (Cloud Run)
import axios from 'axios';

export async function routeWhatsAppOutboundMessage({
  tenantId,
  leadPhone,
  lastCustomerMessageAt, // TIMESTAMP de la columna en Postgres
  aiResponseText,
  hsmTemplate,
}) {
  const now = Date.now();
  const lastInteraction = new Date(lastCustomerMessageAt).getTime();
  const elapsedHours = (now - lastInteraction) / (1000 * 60 * 60);

  const WABA_PHONE_ID = process.env.WHATSAPP_PHONE_ID;
  const ACCESS_TOKEN = process.env.META_CLOUD_API_TOKEN;
  const ENDPOINT = \`https://graph.facebook.com/v19.0/\${WABA_PHONE_ID}/messages\`;

  // 1. REGLA DE LAS 24 HORAS
  if (elapsedHours <= 24) {
    // Ventana abierta: respuesta libre generada por Gemini 3.8 Flash
    return await axios.post(
      ENDPOINT,
      {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: leadPhone,
        type: 'text',
        text: { body: aiResponseText },
      },
      { headers: { Authorization: \`Bearer \${ACCESS_TOKEN}\` } }
    );
  } else {
    // Ventana expirada: BLOQUEAR IA Y ENVIAR HSM APROBADO
    console.warn(\`Ventana 24h expirada (\${Math.round(elapsedHours)}h). Despachando plantilla HSM.\`);
    
    return await axios.post(
      ENDPOINT,
      {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: leadPhone,
        type: 'template',
        template: {
          name: hsmTemplate.name || 'reactivacion_cita_lead',
          language: { code: 'es_MX' },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: hsmTemplate.clientName || 'Estimado cliente' },
                { type: 'text', text: hsmTemplate.proposedSlot || 'mañana a las 10:00 AM' },
              ],
            },
          ],
        },
      },
      { headers: { Authorization: \`Bearer \${ACCESS_TOKEN}\` } }
    );
  }
}`,

    // 3. PubSub Webhook
    webhookPubSub: `// 3. WEBHOOK RECEIVER CON GOOGLE CLOUD PUB/SUB
// Responde 200 OK inmediatamente (< 300ms) y amortigua picos masivos de Meta Ads
import express from 'express';
import { PubSub } from '@google-cloud/pubsub';

const app = express();
const pubsub = new PubSub();
const TOPIC_NAME = 'whatsapp-inbound-queue';

app.use(express.json());

app.post('/webhook', async (req, res) => {
  // 1. Responder de inmediato a Meta para evitar retries automáticos
  res.status(200).send('EVENT_RECEIVED');

  // 2. Publicar en Pub/Sub de Google Cloud con tenant_id y timestamp
  try {
    const messageBuffer = Buffer.from(JSON.stringify(req.body));
    await pubsub.topic(TOPIC_NAME).publishMessage({
      data: messageBuffer,
      attributes: {
        timestamp: new Date().toISOString(),
        tenant_id: req.headers['x-tenant-id'] || 'default',
      },
    });
  } catch (error) {
    console.error('Error publicando a Pub/Sub:', error);
  }
});

app.listen(8080, () => console.log('Webhook listo en puerto 8080'));`,

    // 4. Cloud Tasks Journey
    cloudTasks: `// 4. CLOUD TASKS 35-DAY ORCHESTRATOR
// Programa tareas serverless con scheduleTime sin usar setTimeout en memoria
import { CloudTasksClient } from '@google-cloud/tasks';

const client = new CloudTasksClient();

export async function scheduleJourneyFollowUp({
  tenantId,
  leadPhone,
  stepId,
  delayInHours = 72, // Día 3: 72 horas
}) {
  const project = process.env.GOOGLE_CLOUD_PROJECT;
  const queue = 'whatsapp-35day-journey';
  const location = 'us-central1';
  const parent = client.queuePath(project, location, queue);

  const payload = {
    tenantId,
    leadPhone,
    stepId,
    timestamp: Date.now(),
  };

  const task = {
    httpRequest: {
      httpMethod: 'POST',
      url: \`https://\${project}.run.app/api/journey-callback\`,
      headers: { 'Content-Type': 'application/json' },
      body: Buffer.from(JSON.stringify(payload)).toString('base64'),
    },
    scheduleTime: {
      seconds: Math.floor(Date.now() / 1000) + delayInHours * 3600,
    },
  };

  const [response] = await client.createTask({ parent, task });
  console.log('Tarea de reactivación encolada en Cloud Tasks:', response.name);
  return response.name;
}`,

    // 5. Tools Schema
    toolsSchema: `// 5. HERRAMIENTAS (Function Calling para Gemini 3.8 Flash / Vertex AI)
[
  {
    "name": "check_calendar_availability",
    "description": "Busca horarios disponibles en el calendario del asesor para una fecha específica.",
    "parameters": {
      "type": "object",
      "properties": {
        "date": {
          "type": "string",
          "description": "La fecha en la que el usuario quiere la cita. Formato: YYYY-MM-DD"
        }
      },
      "required": ["date"]
    }
  },
  {
    "name": "book_appointment",
    "description": "Agenda la reunión en el calendario y guarda los datos en el CRM. Ejecutar solo cuando el usuario haya elegido una hora exacta y dado sus datos.",
    "parameters": {
      "type": "object",
      "properties": {
        "full_name": { "type": "string", "description": "Nombre completo del prospecto" },
        "email": { "type": "string", "description": "Correo electrónico del prospecto" },
        "phone": { "type": "string", "description": "Número de teléfono con código de país" },
        "datetime": { "type": "string", "description": "Fecha y hora confirmada para la cita. Formato ISO 8601: YYYY-MM-DDTHH:MM:SS" }
      },
      "required": ["full_name", "email", "phone", "datetime"]
    }
  }
]`,
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6">
      {/* Title */}
      <div className="pb-4 border-b border-[#DEDEDE]/15">
        <h2 className="text-xl font-bold tracking-tight text-white">
          Google Cloud Stack & Arquitectura Multi-Tenant
        </h2>
        <p className="text-xs text-[#B8CDDE] mt-0.5">
          Blueprint de ingeniería de grado de producción: Row-Level Security (RLS) en PostgreSQL, ciclo de vida de Plantillas HSM Meta, Pub/Sub y Cloud Tasks.
        </p>
      </div>

      {/* Visual High-Availability Google Cloud Pipeline */}
      <div className="p-5 rounded-2xl bg-[#303133] border border-[#DEDEDE]/15 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B8CDDE]">
            Pipeline de Producción en Google Cloud (Vertex AI + Cloud Run + Cloud SQL)
          </span>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
            RLS Engine: Activo · Meta API v19.0
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
          {/* Node 1: Webhook Cloud Run */}
          <div className="p-3.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 flex flex-col items-center text-center">
            <Server className="w-6 h-6 text-emerald-400 mb-1.5" />
            <h4 className="text-xs font-bold text-white">Cloud Run Ingest</h4>
            <span className="text-[10px] text-[#B8CDDE] mt-0.5">
              Webhook Meta (&lt;300ms)
            </span>
          </div>

          <div className="hidden md:flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Node 2: Pub/Sub */}
          <div className="p-3.5 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 flex flex-col items-center text-center">
            <Share2 className="w-6 h-6 text-sky-400 mb-1.5" />
            <h4 className="text-xs font-bold text-white">Cloud Pub/Sub</h4>
            <span className="text-[10px] text-[#B8CDDE] mt-0.5">
              Cola Anticolapsos
            </span>
          </div>

          <div className="hidden md:flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Node 3: Vertex AI & Worker */}
          <div className="p-3.5 rounded-xl bg-[#202123] border border-indigo-700/60 shadow-lg shadow-indigo-500/10 flex flex-col items-center text-center">
            <Cpu className="w-6 h-6 text-[#FCDD27] mb-1.5" />
            <h4 className="text-xs font-bold text-white">Vertex AI Worker</h4>
            <span className="text-[10px] text-[#B8CDDE] mt-0.5">
              Gemini 3.8 Flash + Tools
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {/* Cloud SQL with RLS */}
          <div className="p-3 rounded-xl bg-[#202123] border border-emerald-800/40 flex items-center gap-3">
            <Database className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <h5 className="text-xs font-semibold text-white flex items-center gap-1.5">
                <span>Cloud SQL (PostgreSQL con Row-Level Security)</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </h5>
              <p className="text-[11px] text-[#B8CDDE]">
                Aislamiento transaccional vía <code>SET LOCAL app.current_tenant</code>. Los datos de la Clínica y la Inmobiliaria jamás se mezclan.
              </p>
            </div>
          </div>

          {/* Cloud Tasks */}
          <div className="p-3 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <h5 className="text-xs font-semibold text-white">
                Cloud Tasks 35-Day Journey & HSM Scheduler
              </h5>
              <p className="text-[11px] text-[#B8CDDE]">
                Dispara reactivaciones en el día 3 y día 5 verificando la ventana de 24h antes del envío.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Pillars Tabs */}
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#DEDEDE]/15 no-scrollbar">
          <button
            onClick={() => setActivePillar('rls')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activePillar === 'rls'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-[#B8CDDE] hover:text-white bg-[#303133]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>1. Row-Level Security (RLS) & Sandbox</span>
          </button>

          <button
            onClick={() => setActivePillar('metaHsm')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activePillar === 'metaHsm'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-[#B8CDDE] hover:text-white bg-[#303133]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>2. Plantillas HSM Meta & Guardia 24h</span>
          </button>

          <button
            onClick={() => setActivePillar('pubsub')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activePillar === 'pubsub'
                ? 'bg-[#FCDD27] text-[#202123] text-white shadow-sm'
                : 'text-[#B8CDDE] hover:text-white bg-[#303133]'
            }`}
          >
            3. Cola Pub/Sub
          </button>

          <button
            onClick={() => setActivePillar('cloudtasks')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activePillar === 'cloudtasks'
                ? 'bg-[#FCDD27] text-[#202123] text-white shadow-sm'
                : 'text-[#B8CDDE] hover:text-white bg-[#303133]'
            }`}
          >
            4. Cloud Tasks (Journey 35d)
          </button>

          <button
            onClick={() => setActivePillar('tools')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activePillar === 'tools'
                ? 'bg-[#FCDD27] text-[#202123] text-white shadow-sm'
                : 'text-[#B8CDDE] hover:text-white bg-[#303133]'
            }`}
          >
            5. Tools JSON (Function Calling)
          </button>
        </div>

        {/* PILLAR 1: ROW-LEVEL SECURITY & INTERACTIVE SANDBOX */}
        {activePillar === 'rls' && (
          <div className="bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl p-5 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Aislamiento Multi-Tenant con Row-Level Security (RLS) en PostgreSQL</span>
                </h3>
                <p className="text-xs text-[#B8CDDE] mt-0.5">
                  RLS traslada la responsabilidad de la privacidad de los datos desde la capa de aplicación (Node.js) directamente al motor de PostgreSQL. Si un programador olvida <code>WHERE tenant_id = X</code>, RLS bloquea la filtración.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleCopy(codeSnippets.rlsSqlDdl, 'rls-sql')}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs text-emerald-300 hover:text-white bg-[#202123] border border-emerald-800/60 rounded-lg cursor-pointer"
                >
                  {copiedKey === 'rls-sql' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar SQL DDL</span>
                </button>

                <button
                  onClick={() => handleCopy(codeSnippets.rlsNodeMiddleware, 'rls-node')}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs text-[#FCDD27] hover:text-white bg-[#202123] border border-indigo-800/60 rounded-lg cursor-pointer"
                >
                  {copiedKey === 'rls-node' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar Middleware</span>
                </button>
              </div>
            </div>

            {/* LIVE RLS ENGINE INTERACTIVE SIMULATOR */}
            <div className="p-4 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#DEDEDE]/15">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                    Sandbox Interactivo: Simulación en Vivo del Motor PostgreSQL con RLS
                  </h4>
                </div>

                <div className="flex items-center gap-3">
                  {/* Tenant selector */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-[#B8CDDE]">Cliente de Sesión:</span>
                    <select
                      value={sessionTenant}
                      onChange={(e) => setSessionTenant(e.target.value)}
                      className="px-2.5 py-1 text-xs bg-[#303133] border border-[#DEDEDE]/20 rounded-md text-slate-200 focus:outline-none"
                    >
                      <option value="agency-mktn">MKTN Digital Agency</option>
                      <option value="dental-sonrisas">Clínica Dental Sonrisas</option>
                      <option value="inmobiliaria-prime">Inmobiliaria Prime Homes</option>
                    </select>
                  </div>

                  {/* Mode Toggle: Safe with RLS vs Vulnerable Leak */}
                  <button
                    onClick={() => setSimulateLeakWithoutRls(!simulateLeakWithoutRls)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                      simulateLeakWithoutRls
                        ? 'bg-rose-950/80 border border-rose-700 text-rose-300'
                        : 'bg-emerald-950/80 border border-emerald-700 text-emerald-300'
                    }`}
                  >
                    {simulateLeakWithoutRls ? (
                      <>
                        <Unlock className="w-3.5 h-3.5 text-rose-400" />
                        <span>Simulando Sin RLS (Vulnerable)</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <span>RLS Activado (Protegido)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Simulation Result Box */}
              {isSimulatingRls ? (
                <div className="p-8 text-center text-xs text-[#B8CDDE] flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#FCDD27]" />
                  <span>Consultando motor PostgreSQL con RLS...</span>
                </div>
              ) : rlsResult ? (
                <div className="space-y-3">
                  {/* Status Banner */}
                  {rlsResult.rlsEnabled ? (
                    <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/50 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-emerald-200">
                            Consulta Segura Ejecutada con RLS
                          </p>
                          <p className="text-[11px] text-emerald-300/80 mt-0.5">
                            Contexto inyectado:{' '}
                            <code className="font-mono text-white bg-[#303133] px-1 py-0.5 rounded">
                              {rlsResult.contextInjection}
                            </code>
                            . El motor PostgreSQL bloqueó automáticamente {rlsResult.rlsBlockedRowsCount} registros de otros tenants.
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 bg-emerald-900/60 px-2 py-0.5 rounded font-bold whitespace-nowrap">
                        Filtraciones: 0
                      </span>
                    </div>
                  ) : (
                    <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-800 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-rose-200">
                            ALERTA CRÍTICA: Filtración de Datos sin Row-Level Security
                          </p>
                          <p className="text-[11px] text-rose-300/80 mt-0.5">
                            La consulta <code>SELECT * FROM leads;</code> sin RLS devolvió registros de <strong>TODOS</strong> los clientes de la agencia en el mismo resultado.
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-rose-300 bg-rose-900/80 px-2 py-0.5 rounded font-bold whitespace-nowrap">
                        ⚠️ VIOLACIÓN MULTI-TENANT
                      </span>
                    </div>
                  )}

                  {/* Table of returned rows */}
                  <div className="overflow-x-auto border border-[#DEDEDE]/15 rounded-lg">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#303133] text-[#B8CDDE] text-[10px] uppercase font-semibold">
                        <tr>
                          <th className="p-2.5">ID Lead</th>
                          <th className="p-2.5">Tenant ID (Dueño)</th>
                          <th className="p-2.5">Nombre</th>
                          <th className="p-2.5">Teléfono</th>
                          <th className="p-2.5">Etapa CRM</th>
                          <th className="p-2.5">Aislamiento RLS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DEDEDE]/15/80 font-mono text-[11px]">
                        {(rlsResult.data as Lead[]).map((lead) => {
                          const isOwnLead = lead.tenantId === sessionTenant;

                          return (
                            <tr
                              key={lead.id}
                              className={
                                isOwnLead
                                  ? 'bg-[#202123]/70 hover:bg-[#303133]/65'
                                  : 'bg-rose-950/40 hover:bg-rose-900/50 text-rose-200'
                              }
                            >
                              <td className="p-2.5 text-[#F0F0F0]">{lead.id}</td>
                              <td className="p-2.5">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                                    isOwnLead
                                      ? 'bg-indigo-950 text-[#FCDD27] border border-indigo-800/60'
                                      : 'bg-rose-900 text-rose-100 border border-rose-600 font-bold'
                                  }`}
                                >
                                  {lead.tenantId}
                                </span>
                              </td>
                              <td className="p-2.5 font-sans font-medium text-white">
                                {lead.fullName}
                              </td>
                              <td className="p-2.5 text-[#B8CDDE]">{lead.phone}</td>
                              <td className="p-2.5 font-sans text-[#F0F0F0]">
                                {lead.crmStage}
                              </td>
                              <td className="p-2.5">
                                {isOwnLead ? (
                                  <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                                    <ShieldCheck className="w-3 h-3" />
                                    <span>Autorizado</span>
                                  </span>
                                ) : (
                                  <span className="flex items-center gap-1 text-[10px] text-rose-400 font-bold">
                                    <AlertTriangle className="w-3 h-3" />
                                    <span>¡Fila Filtrada!</span>
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Code Snippets Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#F0F0F0] flex items-center justify-between">
                  <span>Sentencias SQL para Habilitar RLS en Cloud SQL</span>
                  <button
                    onClick={() => handleCopy(codeSnippets.rlsSqlDdl, 'ddl-btn')}
                    className="text-[11px] text-[#FCDD27] hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'ddl-btn' ? 'Copiado!' : 'Copiar'}
                  </button>
                </span>
                <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[10px] text-[#F0F0F0] overflow-x-auto leading-relaxed max-h-80">
                  {codeSnippets.rlsSqlDdl}
                </pre>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#F0F0F0] flex items-center justify-between">
                  <span>Inyección de Contexto en Node.js (SET LOCAL)</span>
                  <button
                    onClick={() => handleCopy(codeSnippets.rlsNodeMiddleware, 'mid-btn')}
                    className="text-[11px] text-[#FCDD27] hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'mid-btn' ? 'Copiado!' : 'Copiar'}
                  </button>
                </span>
                <pre className="p-3 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[10px] text-[#F0F0F0] overflow-x-auto leading-relaxed max-h-80">
                  {codeSnippets.rlsNodeMiddleware}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* PILLAR 2: META HSM TEMPLATES & 24-HOUR GUARD */}
        {activePillar === 'metaHsm' && (
          <div className="bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl p-5 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  <span>Gestión y Envío de Plantillas HSM (Meta WhatsApp API)</span>
                </h3>
                <p className="text-xs text-[#B8CDDE] mt-0.5">
                  Las plantillas HSM (Highly Structured Messages) son obligatorias para recontactar a un lead o enviar confirmaciones cuando han pasado más de 24 horas desde su último mensaje.
                </p>
              </div>

              <button
                onClick={() => handleCopy(codeSnippets.metaHsmPayload, 'hsm-payload')}
                className="flex items-center gap-1 px-3 py-1.5 text-xs text-purple-300 hover:text-white bg-[#202123] border border-purple-800/60 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === 'hsm-payload' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar Payload Meta JSON</span>
              </button>
            </div>

            {/* 4-Step Lifecycle of HSM Templates */}
            <div className="p-4 rounded-xl bg-[#202123] border border-[#DEDEDE]/15 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F0F0F0]">
                Ciclo de Vida de una Plantilla HSM en el Sistema
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg bg-[#303133] border border-[#DEDEDE]/15">
                  <span className="text-[10px] font-bold text-purple-400">PASO 1</span>
                  <h5 className="text-xs font-semibold text-white mt-1">Creación en Dashboard</h5>
                  <p className="text-[11px] text-[#B8CDDE] mt-1 leading-snug">
                    El cliente redacta la plantilla con variables estructuradas (ej: <code>Hola {"{{1}}"}, tu cita es el {"{{2}}"}</code>).
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#303133] border border-[#DEDEDE]/15">
                  <span className="text-[10px] font-bold text-sky-400">PASO 2</span>
                  <h5 className="text-xs font-semibold text-white mt-1">Aprobación API Meta</h5>
                  <p className="text-[11px] text-[#B8CDDE] mt-1 leading-snug">
                    El backend envía el texto a <code>POST /v19.0/message_templates</code>. Meta valida la categoría en minutos.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#303133] border border-[#DEDEDE]/15">
                  <span className="text-[10px] font-bold text-amber-400">PASO 3</span>
                  <h5 className="text-xs font-semibold text-white mt-1">Webhook de Estado</h5>
                  <p className="text-[11px] text-[#B8CDDE] mt-1 leading-snug">
                    Meta envía evento <code>APPROVED</code> vía webhook. PostgreSQL actualiza el registro y la habilita en el Flow Builder.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#303133] border border-[#DEDEDE]/15">
                  <span className="text-[10px] font-bold text-emerald-400">PASO 4</span>
                  <h5 className="text-xs font-semibold text-white mt-1">Ejecución Flow Builder</h5>
                  <p className="text-[11px] text-[#B8CDDE] mt-1 leading-snug">
                    Cloud Tasks activa el nodo de reactivación (Día 3 o 5). Si la ventana de 24h expiró, despacha el HSM oficial.
                  </p>
                </div>
              </div>
            </div>

            {/* Exact WhatsApp Cloud API Payload */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#F0F0F0] flex items-center justify-between">
                <span>Estructura Oficial del Payload para WhatsApp Cloud API</span>
                <span className="text-[11px] font-mono text-purple-400">POST https://graph.facebook.com/v19.0/messages</span>
              </span>
              <pre className="p-4 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-emerald-400 overflow-x-auto leading-relaxed">
                {codeSnippets.metaHsmPayload}
              </pre>
            </div>

            {/* 24-Hour Guard Implementation */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#F0F0F0] flex items-center justify-between">
                <span>Guardia de las 24 Horas: Lógica de Enrutamiento en Node.js</span>
                <button
                  onClick={() => handleCopy(codeSnippets.meta24hRouter, 'router-code')}
                  className="text-[11px] text-[#FCDD27] hover:text-white cursor-pointer"
                >
                  {copiedKey === 'router-code' ? 'Copiado!' : 'Copiar'}
                </button>
              </span>
              <pre className="p-4 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[10px] text-[#F0F0F0] overflow-x-auto leading-relaxed max-h-80">
                {codeSnippets.meta24hRouter}
              </pre>
            </div>
          </div>
        )}

        {/* PILLAR 3: PUBSUB */}
        {activePillar === 'pubsub' && (
          <div className="bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Desacoplamiento con Cloud Pub/Sub</h3>
                <p className="text-xs text-[#B8CDDE]">
                  Evita que picos masivos de Meta Ads tiren Cloud Run o saturen Vertex AI.
                </p>
              </div>
              <button
                onClick={() => handleCopy(codeSnippets.webhookPubSub, 'pubsub')}
                className="flex items-center gap-1 px-3 py-1 text-xs text-[#FCDD27] hover:text-white bg-[#202123] border border-[#DEDEDE]/15 rounded-lg cursor-pointer"
              >
                {copiedKey === 'pubsub' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar Código</span>
              </button>
            </div>

            <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-800/40 text-xs text-sky-200">
              <strong>Diseño recomendado:</strong> Webhook (Cloud Run) → Google Cloud Pub/Sub → Worker (Cloud Run) → Vertex AI. El webhook responde <code>200 OK</code> en menos de 300 ms y la cola amortigua cualquier pico.
            </div>

            <pre className="p-3.5 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-[#F0F0F0] overflow-x-auto leading-relaxed">
              {codeSnippets.webhookPubSub}
            </pre>
          </div>
        )}

        {/* PILLAR 4: CLOUD TASKS */}
        {activePillar === 'cloudtasks' && (
          <div className="bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Orquestación del Journey de 35 Días con Cloud Tasks</h3>
                <p className="text-xs text-[#B8CDDE]">
                  Programa la reactivación a 48h, 7 días o 35 días sin memoria estancada ni cron jobs pesados.
                </p>
              </div>
              <button
                onClick={() => handleCopy(codeSnippets.cloudTasks, 'cloudtasks')}
                className="flex items-center gap-1 px-3 py-1 text-xs text-[#FCDD27] hover:text-white bg-[#202123] border border-[#DEDEDE]/15 rounded-lg cursor-pointer"
              >
                {copiedKey === 'cloudtasks' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar Código</span>
              </button>
            </div>

            <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200">
              Al cumplirse el plazo programado en Cloud Tasks, GCP invoca el webhook interno para verificar: <em>¿El prospecto ya agendó en Cloud SQL?</em> Si no agendó, dispara la plantilla de WhatsApp o correo de Workspace.
            </div>

            <pre className="p-3.5 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-[#F0F0F0] overflow-x-auto leading-relaxed">
              {codeSnippets.cloudTasks}
            </pre>
          </div>
        )}

        {/* PILLAR 5: TOOLS */}
        {activePillar === 'tools' && (
          <div className="bg-[#303133] border border-[#DEDEDE]/15 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Estructura Técnica de las Tools (Function Calling)</h3>
                <p className="text-xs text-[#B8CDDE]">
                  Esquema JSON validado para Google AI Studio y el SDK <code>@google/genai</code> en Vertex AI.
                </p>
              </div>
              <button
                onClick={() => handleCopy(codeSnippets.toolsSchema, 'tools')}
                className="flex items-center gap-1 px-3 py-1 text-xs text-[#FCDD27] hover:text-white bg-[#202123] border border-[#DEDEDE]/15 rounded-lg cursor-pointer"
              >
                {copiedKey === 'tools' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar JSON</span>
              </button>
            </div>

            <pre className="p-3.5 bg-[#202123] border border-[#DEDEDE]/15 rounded-xl font-mono text-[11px] text-[#F0F0F0] overflow-x-auto leading-relaxed">
              {codeSnippets.toolsSchema}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
