import pg from 'pg';
const { Pool } = pg;

export interface DbTenant {
  id: string;
  name: string;
  industry: string;
  currency: string;
  businessMode?: string;
  defaultSlots: string[];
  knowledgeBase: Array<{ id: string; title: string; content: string }>;
  systemPrompt: string;
  toneOfVoice?: string;
  servicesPricing?: string;
  faqList?: Array<{ id: string; question: string; answer: string }>;
  whatsappNumber?: string;
}

export interface DbAppointment {
  id: string;
  tenantId: string;
  fullName: string;
  email: string;
  phone: string;
  startDateTime: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
  source: 'gemini_whatsapp' | 'manual' | 'ai_agent';
}

export interface DbLead {
  id: string;
  tenantId: string;
  fullName: string;
  phone: string;
  email?: string;
  lastCustomerMessageAt: string;
  crmStage: string;
  hasAppointment: boolean;
  appointmentId?: string;
}

const connectionString = process.env.DATABASE_URL;

export const pool = connectionString
  ? new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    })
  : null;

if (pool) {
  console.log('[PostgreSQL] Conexión configurada con éxito hacia PostgreSQL.');
} else {
  console.warn('[PostgreSQL] AVISO: DATABASE_URL no definida. Operando en memoria volátil.');
}

export async function initDatabase(
  initialTenants: Record<string, DbTenant>,
  initialAppointments: DbAppointment[]
): Promise<{ tenants: Record<string, DbTenant>; appointments: DbAppointment[] }> {
  if (!pool) {
    return { tenants: initialTenants, appointments: initialAppointments };
  }

  try {
    // 1. Asegurar esquema relacional
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tenants (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        industry VARCHAR(100),
        currency VARCHAR(10) DEFAULT 'USD',
        business_mode VARCHAR(100),
        default_slots JSONB DEFAULT '[]'::jsonb,
        knowledge_base JSONB DEFAULT '[]'::jsonb,
        system_prompt TEXT,
        tone_of_voice VARCHAR(100),
        services_pricing TEXT,
        faq_list JSONB DEFAULT '[]'::jsonb,
        whatsapp_number VARCHAR(50),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS appointments (
        id VARCHAR(100) PRIMARY KEY,
        tenant_id VARCHAR(100) REFERENCES tenants(id) ON DELETE CASCADE,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(100),
        start_date_time VARCHAR(100) NOT NULL,
        status VARCHAR(50) DEFAULT 'confirmed',
        notes TEXT,
        source VARCHAR(50) DEFAULT 'gemini_whatsapp',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS leads (
        id VARCHAR(100) PRIMARY KEY,
        tenant_id VARCHAR(100) REFERENCES tenants(id) ON DELETE CASCADE,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(100),
        last_customer_message_at VARCHAR(100),
        crm_stage VARCHAR(50) DEFAULT 'lead',
        has_appointment BOOLEAN DEFAULT FALSE,
        appointment_id VARCHAR(100),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS channels_state (
        tenant_id VARCHAR(100) PRIMARY KEY REFERENCES tenants(id) ON DELETE CASCADE,
        state JSONB DEFAULT '{}'::jsonb,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS integrations_state (
        tenant_id VARCHAR(100) PRIMARY KEY REFERENCES tenants(id) ON DELETE CASCADE,
        state JSONB DEFAULT '{}'::jsonb,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Cargar Tenants existentes o sembrar iniciales
    const tenantsRes = await pool.query('SELECT * FROM tenants');
    const loadedTenants: Record<string, DbTenant> = {};

    if (tenantsRes.rows.length === 0) {
      console.log('[PostgreSQL] Sembrando tenants iniciales...');
      for (const t of Object.values(initialTenants)) {
        await pool.query(
          `INSERT INTO tenants (id, name, industry, currency, business_mode, default_slots, knowledge_base, system_prompt, tone_of_voice, services_pricing, faq_list, whatsapp_number)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
           ON CONFLICT (id) DO NOTHING`,
          [
            t.id,
            t.name,
            t.industry,
            t.currency,
            t.businessMode || 'booking_services',
            JSON.stringify(t.defaultSlots || []),
            JSON.stringify(t.knowledgeBase || []),
            t.systemPrompt,
            t.toneOfVoice || '',
            t.servicesPricing || '',
            JSON.stringify(t.faqList || []),
            t.whatsappNumber || '',
          ]
        );
        loadedTenants[t.id] = t;
      }
    } else {
      for (const row of tenantsRes.rows) {
        loadedTenants[row.id] = {
          id: row.id,
          name: row.name,
          industry: row.industry,
          currency: row.currency,
          businessMode: row.business_mode,
          defaultSlots: Array.isArray(row.default_slots) ? row.default_slots : [],
          knowledgeBase: Array.isArray(row.knowledge_base) ? row.knowledge_base : [],
          systemPrompt: row.system_prompt || '',
          toneOfVoice: row.tone_of_voice,
          servicesPricing: row.services_pricing,
          faqList: Array.isArray(row.faq_list) ? row.faq_list : [],
          whatsappNumber: row.whatsapp_number,
        };
      }
      console.log(`[PostgreSQL] ${Object.keys(loadedTenants).length} tenants cargados desde la base de datos.`);
    }

    // 3. Cargar Citas existentes
    const aptsRes = await pool.query('SELECT * FROM appointments ORDER BY created_at DESC');
    const loadedAppointments: DbAppointment[] = aptsRes.rows.map((row: any) => ({
      id: row.id,
      tenantId: row.tenant_id,
      fullName: row.full_name,
      email: row.email,
      phone: row.phone,
      startDateTime: row.start_date_time,
      status: row.status,
      notes: row.notes,
      source: row.source || 'gemini_whatsapp',
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
    }));

    console.log(`[PostgreSQL] ${loadedAppointments.length} citas cargadas desde la base de datos.`);
    return { tenants: loadedTenants, appointments: loadedAppointments };
  } catch (error) {
    console.error('[PostgreSQL] Error al inicializar tablas en base de datos:', error);
    return { tenants: initialTenants, appointments: initialAppointments };
  }
}

export async function dbUpsertTenant(tenant: DbTenant): Promise<void> {
  if (!pool) return;
  try {
    await pool.query(
      `INSERT INTO tenants (id, name, industry, currency, business_mode, default_slots, knowledge_base, system_prompt, tone_of_voice, services_pricing, faq_list, whatsapp_number, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         industry = EXCLUDED.industry,
         currency = EXCLUDED.currency,
         business_mode = EXCLUDED.business_mode,
         default_slots = EXCLUDED.default_slots,
         knowledge_base = EXCLUDED.knowledge_base,
         system_prompt = EXCLUDED.system_prompt,
         tone_of_voice = EXCLUDED.tone_of_voice,
         services_pricing = EXCLUDED.services_pricing,
         faq_list = EXCLUDED.faq_list,
         whatsapp_number = COALESCE(EXCLUDED.whatsapp_number, tenants.whatsapp_number),
         updated_at = NOW()`,
      [
        tenant.id,
        tenant.name,
        tenant.industry,
        tenant.currency,
        tenant.businessMode || 'booking_services',
        JSON.stringify(tenant.defaultSlots || []),
        JSON.stringify(tenant.knowledgeBase || []),
        tenant.systemPrompt,
        tenant.toneOfVoice || '',
        tenant.servicesPricing || '',
        JSON.stringify(tenant.faqList || []),
        tenant.whatsappNumber || '',
      ]
    );
  } catch (err) {
    console.error(`[PostgreSQL] Error al guardar tenant ${tenant.id}:`, err);
  }
}

export async function dbDeleteTenant(id: string): Promise<void> {
  if (!pool) return;
  try {
    await pool.query('DELETE FROM tenants WHERE id = $1', [id]);
  } catch (err) {
    console.error(`[PostgreSQL] Error al eliminar tenant ${id}:`, err);
  }
}

export async function dbSaveAppointment(apt: DbAppointment): Promise<void> {
  if (!pool) return;
  try {
    await pool.query(
      `INSERT INTO appointments (id, tenant_id, full_name, email, phone, start_date_time, status, notes, source, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
       ON CONFLICT (id) DO UPDATE SET
         status = EXCLUDED.status,
         notes = EXCLUDED.notes,
         start_date_time = EXCLUDED.start_date_time`,
      [
        apt.id,
        apt.tenantId,
        apt.fullName,
        apt.email,
        apt.phone,
        apt.startDateTime,
        apt.status,
        apt.notes || '',
        apt.source || 'gemini_whatsapp',
      ]
    );
  } catch (err) {
    console.error(`[PostgreSQL] Error al guardar cita ${apt.id}:`, err);
  }
}

export async function dbUpdateAppointment(id: string, updates: Partial<DbAppointment>): Promise<void> {
  if (!pool) return;
  try {
    if (updates.status) {
      await pool.query('UPDATE appointments SET status = $1 WHERE id = $2', [updates.status, id]);
    }
  } catch (err) {
    console.error(`[PostgreSQL] Error al actualizar cita ${id}:`, err);
  }
}

export async function dbSaveLead(lead: DbLead): Promise<void> {
  if (!pool) return;
  try {
    await pool.query(
      `INSERT INTO leads (id, tenant_id, full_name, phone, email, last_customer_message_at, crm_stage, has_appointment, appointment_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET
         full_name = EXCLUDED.full_name,
         phone = EXCLUDED.phone,
         email = EXCLUDED.email,
         last_customer_message_at = EXCLUDED.last_customer_message_at,
         crm_stage = EXCLUDED.crm_stage,
         has_appointment = EXCLUDED.has_appointment,
         appointment_id = EXCLUDED.appointment_id`,
      [
        lead.id,
        lead.tenantId,
        lead.fullName,
        lead.phone,
        lead.email || null,
        lead.lastCustomerMessageAt,
        lead.crmStage,
        lead.hasAppointment,
        lead.appointmentId || null,
      ]
    );
  } catch (err) {
    console.error(`[PostgreSQL] Error al guardar lead ${lead.id}:`, err);
  }
}
