// @vitest-environment node
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';

let app;
let tempDir;
let storeFile;

const validBooking = {
  patientName: 'Demo Patient',
  phone: '01700000000',
  doctorId: 'd1',
  date: '2026-11-20',
  time: '07:30 PM',
  mode: 'Video',
  reason: 'Demo reason only',
  consent: true
};

beforeAll(async () => {
  tempDir = await mkdtemp(path.join(os.tmpdir(), 'shustho-api-'));
  storeFile = path.join(tempDir, 'store.json');
  process.env.STORE_PATH = storeFile;
  ({ app } = await import('./index.js'));
});

afterAll(async () => {
  delete process.env.STORE_PATH;
  await rm(tempDir, { recursive: true, force: true });
});

beforeEach(async () => {
  await writeFile(storeFile, JSON.stringify({ appointments: [], supportRequests: [], createdAt: new Date().toISOString() }), 'utf8');
});

describe('GET /api/health', () => {
  it('reports demo mode', async () => {
    const res = await request(app).get('/api/health').expect(200);
    expect(res.body).toMatchObject({ ok: true, service: 'shustho-demo-api', mode: 'demo-only' });
    expect(res.body.timestamp).toEqual(expect.any(String));
  });
});

describe('GET /api/doctors', () => {
  it('returns sample doctors and marks every one unverified', async () => {
    const res = await request(app).get('/api/doctors').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    for (const doctor of res.body) {
      expect(doctor.verificationStatus).toBe('NOT_VERIFIED_SAMPLE');
      expect(doctor).toHaveProperty('id');
      expect(doctor).toHaveProperty('fee');
    }
  });
});

describe('POST /api/appointments', () => {
  it('creates a pending demo appointment and persists it', async () => {
    const res = await request(app).post('/api/appointments').send(validBooking).expect(201);
    expect(res.body).toMatchObject({
      patientName: 'Demo Patient',
      phone: '01700000000',
      doctorId: 'd1',
      doctorName: 'Dr. Nusrat Jahan',
      status: 'Pending',
      demo: true
    });
    expect(res.body.id).toMatch(/^APT-[A-Z0-9]{8}$/);
    expect(res.body.fee).toEqual(expect.any(Number));

    const saved = JSON.parse(await readFile(storeFile, 'utf8'));
    expect(saved.appointments).toHaveLength(1);
    expect(saved.appointments[0].id).toBe(res.body.id);
  });

  it.each([
    ['an invalid phone number', { phone: '12345' }],
    ['missing consent', { consent: false }],
    ['an unknown doctor', { doctorId: 'not-a-doctor' }],
    ['a malformed date', { date: '20-11-2026' }],
    ['an unsupported mode', { mode: 'Carrier pigeon' }],
    ['a missing patient name', { patientName: '' }]
  ])('rejects %s with 400', async (_label, override) => {
    const res = await request(app)
      .post('/api/appointments')
      .send({ ...validBooking, ...override })
      .expect(400);
    expect(res.body.error).toMatch(/valid demo booking details/i);
  });

  it('accepts Bangladesh numbers with spaces, dashes and the +88 prefix', async () => {
    await request(app)
      .post('/api/appointments')
      .send({ ...validBooking, phone: '+880 1700-000000' })
      .expect(201);
  });
});

describe('GET /api/appointments', () => {
  it('filters stored appointments by phone', async () => {
    await request(app).post('/api/appointments').send(validBooking).expect(201);
    await request(app).post('/api/appointments').send({ ...validBooking, phone: '01812345678' }).expect(201);

    const all = await request(app).get('/api/appointments').expect(200);
    expect(all.body).toHaveLength(2);

    const filtered = await request(app).get('/api/appointments?phone=01700000000').expect(200);
    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].phone).toBe('01700000000');
  });
});

describe('PATCH /api/appointments/:id/status', () => {
  it('updates allowed statuses', async () => {
    const created = await request(app).post('/api/appointments').send(validBooking).expect(201);
    const res = await request(app)
      .patch(`/api/appointments/${created.body.id}/status`)
      .send({ status: 'Confirmed' })
      .expect(200);
    expect(res.body.status).toBe('Confirmed');
  });

  it('rejects statuses outside the demo list', async () => {
    const created = await request(app).post('/api/appointments').send(validBooking).expect(201);
    await request(app)
      .patch(`/api/appointments/${created.body.id}/status`)
      .send({ status: 'Bogus' })
      .expect(400);
  });

  it('returns 404 for an unknown appointment', async () => {
    await request(app)
      .patch('/api/appointments/APT-DOESNOT1/status')
      .send({ status: 'Confirmed' })
      .expect(404);
  });
});

describe('POST /api/support', () => {
  it('stores a support request', async () => {
    const res = await request(app)
      .post('/api/support')
      .send({ name: 'Demo', email: 'demo@example.com', subject: 'Test', message: 'Testing' })
      .expect(201);

    expect(res.body.id).toMatch(/^SUP-[A-Z0-9]{8}$/);
    expect(res.body.status).toBe('Received (demo)');

    const inbox = await request(app).get('/api/admin/support').expect(200);
    expect(inbox.body).toHaveLength(1);
  });

  it('rejects missing fields and invalid email addresses', async () => {
    await request(app).post('/api/support').send({ name: '', subject: '', message: '' }).expect(400);
    await request(app)
      .post('/api/support')
      .send({ name: 'Demo', email: 'not-an-email', subject: 'Test', message: 'Testing' })
      .expect(400);
  });
});

describe('GET /api/admin/metrics', () => {
  it('counts sample doctors, appointments and support requests', async () => {
    await request(app).post('/api/appointments').send(validBooking).expect(201);
    await request(app)
      .post('/api/support')
      .send({ name: 'Demo', subject: 'Test', message: 'Testing' })
      .expect(201);

    const res = await request(app).get('/api/admin/metrics').expect(200);
    expect(res.body).toEqual({ sampleDoctors: 8, appointments: 1, supportRequests: 1, mode: 'demo-only' });
  });
});
