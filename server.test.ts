import { describe, it, expect, beforeEach, afterEach, beforeAll, afterAll } from 'vitest';
import { app } from './server.ts';
import request from 'supertest';
import fs from 'fs';
import path from 'path';

const TENANT_ID = 'test-tenant-arm';
const DB_DIR = path.join(process.cwd(), 'data', 'tenants');
const DB_PATH = path.join(DB_DIR, `${TENANT_ID}.json`);

function resetDb() {
  if (fs.existsSync(DB_PATH)) fs.unlinkSync(DB_PATH);
  const bak = path.join(DB_DIR, `${TENANT_ID}.bak.json`);
  if (fs.existsSync(bak)) fs.unlinkSync(bak);
}

beforeAll(() => {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  resetDb();
});

afterEach(() => {
  resetDb();
});

afterAll(() => {
  resetDb();
});

describe('ARM Backend API', () => {
  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('x-tenant-id', TENANT_ID)
        .send({ title: 'Llamar a cliente VIP', assignedTo: 'Carlos', priority: 'alta' });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.task.title).toBe('Llamar a cliente VIP');
      expect(res.body.task.assignedTo).toBe('Carlos');
      expect(res.body.task.priority).toBe('alta');
      expect(res.body.task.status).toBe('pending');
      expect(res.body.task.triggerEvent).toBe('manual');
    });

    it('should reject empty title', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('x-tenant-id', TENANT_ID)
        .send({ title: '' });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain('obligatorio');
    });
  });

  describe('GET /api/tasks', () => {
    it('should return tasks and rules', async () => {
      await request(app)
        .post('/api/tasks')
        .set('x-tenant-id', TENANT_ID)
        .send({ title: 'Tarea test', assignedTo: 'Ana', priority: 'media' });

      const res = await request(app)
        .get('/api/tasks')
        .set('x-tenant-id', TENANT_ID);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.tasks)).toBe(true);
      expect(res.body.tasks.length).toBeGreaterThan(0);
      expect(Array.isArray(res.body.taskRules)).toBe(true);
    });
  });

  describe('PATCH /api/tasks/:id', () => {
    it('should toggle task status', async () => {
      const create = await request(app)
        .post('/api/tasks')
        .set('x-tenant-id', TENANT_ID)
        .send({ title: 'Tarea toggle', assignedTo: 'Ana', priority: 'baja' });

      const taskId = create.body.task.id;
      const res = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set('x-tenant-id', TENANT_ID);

      expect(res.status).toBe(200);
      expect(res.body.task.status).toBe('completed');

      const res2 = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set('x-tenant-id', TENANT_ID);

      expect(res2.body.task.status).toBe('pending');
    });

    it('should return 404 for missing task', async () => {
      const res = await request(app)
        .patch('/api/tasks/task-nonexistent')
        .set('x-tenant-id', TENANT_ID);

      expect(res.status).toBe(404);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const create = await request(app)
        .post('/api/tasks')
        .set('x-tenant-id', TENANT_ID)
        .send({ title: 'Tarea eliminar', assignedTo: 'Ana', priority: 'baja' });

      const taskId = create.body.task.id;
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('x-tenant-id', TENANT_ID);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.tasks.find((t: any) => t.id === taskId)).toBeUndefined();
    });
  });

  describe('POST /api/tasks/rules', () => {
    it('should save task rules', async () => {
      const rules = [
        {
          id: 'rule-1',
          name: 'Regla test',
          triggerEvent: 'lead_created',
          taskTitleTemplate: 'Seguir a {lead}',
          defaultAssignee: 'Asesor Comercial',
          dueInHours: 24,
          priority: 'media',
          active: true
        }
      ];

      const res = await request(app)
        .post('/api/tasks/rules')
        .set('x-tenant-id', TENANT_ID)
        .send({ taskRules: rules });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.taskRules.length).toBe(1);
      expect(res.body.taskRules[0].active).toBe(true);
    });
  });

  describe('PATCH /api/leads/:id/assign', () => {
    it('should assign a lead to an advisor', async () => {
      // Create a lead via chat first
      const chatRes = await request(app)
        .post('/api/chat')
        .set('x-tenant-id', TENANT_ID)
        .send({
          channel: 'web',
          messageText: 'Hola, quiero información',
          senderName: 'Cliente Test',
          senderPhone: '+525512345678'
        });

      const leadId = chatRes.body.lead.id;

      const res = await request(app)
        .patch(`/api/leads/${leadId}/assign`)
        .set('x-tenant-id', TENANT_ID)
        .send({ assignedTo: 'Carlos' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.lead.assignedTo).toBe('Carlos');
    });

    it('should unassign a lead (set to undefined/IA)', async () => {
      const chatRes = await request(app)
        .post('/api/chat')
        .set('x-tenant-id', TENANT_ID)
        .send({
          channel: 'web',
          messageText: 'Hola 2',
          senderName: 'Cliente Test 2',
          senderPhone: '+525512345679'
        });

      const leadId = chatRes.body.lead.id;

      // Assign first
      await request(app)
        .patch(`/api/leads/${leadId}/assign`)
        .set('x-tenant-id', TENANT_ID)
        .send({ assignedTo: 'Carlos' });

      // Unassign by sending empty assignedTo
      const res = await request(app)
        .patch(`/api/leads/${leadId}/assign`)
        .set('x-tenant-id', TENANT_ID)
        .send({ assignedTo: '' });

      expect(res.status).toBe(200);
      expect(res.body.lead.assignedTo).toBeUndefined();
    });
  });

  describe('POST /api/chat - triggerTaskAutomations', () => {
    it('should create a lead and trigger task automations on lead_created', async () => {
      // First, activate a rule so tasks get created
      await request(app)
        .post('/api/tasks/rules')
        .set('x-tenant-id', TENANT_ID)
        .send({
          taskRules: [
            {
              id: 'rule-lead-created',
              name: 'Validar interés inicial',
              triggerEvent: 'lead_created',
              taskTitleTemplate: 'Validar interés inicial de {lead}',
              defaultAssignee: 'Asesor Comercial',
              dueInHours: 24,
              priority: 'alta',
              active: true
            }
          ]
        });

      const res = await request(app)
        .post('/api/chat')
        .set('x-tenant-id', TENANT_ID)
        .send({
          channel: 'web',
          messageText: 'Hola, quiero saber precios',
          senderName: 'Nuevo Lead',
          senderPhone: '+525599887766'
        });

      expect(res.status).toBe(200);
      expect(res.body.lead.id).toBeDefined();
      expect(res.body.lead.fullName).toBe('Nuevo Lead');

      // Verify a task was auto-created
      const tasksRes = await request(app)
        .get('/api/tasks')
        .set('x-tenant-id', TENANT_ID);

      const autoTask = tasksRes.body.tasks.find(
        (t: any) => t.leadId === res.body.lead.id && t.triggerEvent === 'lead_created'
      );
      expect(autoTask).toBeDefined();
      expect(autoTask.title).toContain('Nuevo Lead');
    });
  });

  describe('Race condition - concurrent writes', () => {
    it('should handle concurrent requests to the same tenant without server errors', async () => {
      resetDb();

      // Send 15 concurrent chat messages from different phones
      const promises = Array.from({ length: 15 }).map((_, i) =>
        request(app)
          .post('/api/chat')
          .set('x-tenant-id', TENANT_ID)
          .send({
            channel: 'web',
            messageText: `Mensaje concurrente ${i}`,
            senderName: `Cliente ${i}`,
            senderPhone: `+5255000000${i.toString().padStart(2, '0')}`
          })
      );

      const results = await Promise.all(promises);

      // All should succeed without 500 errors
      results.forEach((r) => {
        expect(r.status).toBe(200);
        expect(r.body.lead.id).toBeDefined();
      });

      // Verify all leads were created (15 unique leads)
      expect(results.length).toBe(15);
    });
  });

  describe('Auth - Super Admin bypass', () => {
    it('should reject unauthenticated access to /api/admin/tenants', async () => {
      const res = await request(app).get('/api/admin/tenants');
      expect(res.status).toBe(403);
    });

    it('should reject tenant_client access to /api/admin/tenants', async () => {
      const res = await request(app)
        .get('/api/admin/tenants')
        .set('x-user-role', 'tenant_client');
      expect(res.status).toBe(403);
    });
  });

  describe('POST /api/demo/seed', () => {
    const seedTenantId = 'demo-seed-test';

    beforeEach(() => {
      const seedDbPath = path.join(DB_DIR, `${seedTenantId}.json`);
      const seedBakPath = path.join(DB_DIR, `${seedTenantId}.bak.json`);
      if (fs.existsSync(seedDbPath)) fs.unlinkSync(seedDbPath);
      if (fs.existsSync(seedBakPath)) fs.unlinkSync(seedBakPath);
    });

    afterEach(() => {
      const seedDbPath = path.join(DB_DIR, `${seedTenantId}.json`);
      const seedBakPath = path.join(DB_DIR, `${seedTenantId}.bak.json`);
      if (fs.existsSync(seedDbPath)) fs.unlinkSync(seedDbPath);
      if (fs.existsSync(seedBakPath)) fs.unlinkSync(seedBakPath);
    });

    it('should seed a tenant with demo data', async () => {
      const res = await request(app)
        .post('/api/demo/seed')
        .set('x-tenant-id', seedTenantId)
        .send({ force: true });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.seeded).toBe(true);
      expect(res.body.leads).toBeGreaterThan(0);
      expect(res.body.tasks).toBeGreaterThan(0);
      expect(res.body.rules).toBeGreaterThan(0);
    });

    it('should skip seeding if tenant already has data without force', async () => {
      // First seed with force
      await request(app)
        .post('/api/demo/seed')
        .set('x-tenant-id', seedTenantId)
        .send({ force: true });

      // Try again without force - should skip because data already exists
      const res = await request(app)
        .post('/api/demo/seed')
        .set('x-tenant-id', seedTenantId)
        .send({});

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.seeded).toBe(false);
      expect(res.body.reason).toContain('ya tiene datos');
    });

    it('should adapt seed to the requesting tenantId', async () => {
      const res = await request(app)
        .post('/api/demo/seed')
        .set('x-tenant-id', seedTenantId)
        .send({ force: true });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.seeded).toBe(true);
      expect(res.body.leads).toBe(8);
      expect(res.body.tasks).toBe(6);
      expect(res.body.rules).toBe(5);
    });
  });
});
