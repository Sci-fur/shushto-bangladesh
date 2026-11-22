#!/usr/bin/env node
// End-to-end smoke test for the demo API. Starts the real server against a
// temporary store, exercises every endpoint and exits non-zero on failure.
// Usage: npm run test:smoke
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

const port = Number(process.env.SMOKE_PORT) || (await freePort());
const base = `http://127.0.0.1:${port}`;
const tempDir = await mkdtemp(path.join(os.tmpdir(), 'shustho-smoke-'));
const storePath = path.join(tempDir, 'store.json');

let passed = 0;
let failed = 0;
function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`  PASS  ${name}`);
  } else {
    failed += 1;
    console.error(`  FAIL  ${name}${detail ? `\n        ${detail}` : ''}`);
  }
}

async function api(pathname, options = {}) {
  const response = await fetch(`${base}${pathname}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  let body = null;
  try {
    body = await response.json();
  } catch {
    // Some responses may have no JSON body.
  }
  return { status: response.status, body };
}

const logs = [];
const child = spawn(process.execPath, ['server/index.js'], {
  cwd: root,
  env: {
    ...process.env,
    PORT: String(port),
    STORE_PATH: storePath,
    CLIENT_ORIGIN: 'http://localhost:5173'
  },
  stdio: ['ignore', 'pipe', 'pipe']
});
child.stdout.on('data', (chunk) => logs.push(chunk.toString()));
child.stderr.on('data', (chunk) => logs.push(chunk.toString()));

let started = false;
try {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`${base}/api/health`);
      if (response.ok) {
        started = true;
        break;
      }
    } catch {
      // Server not listening yet.
    }
    await sleep(200);
  }
  if (!started) throw new Error('Server did not become healthy within 12 seconds.');

  console.log(`\nSmoke testing ${base}\n`);

  const health = await api('/api/health');
  check('GET /api/health returns demo status', health.status === 200 && health.body?.ok === true, JSON.stringify(health.body));

  const doctors = await api('/api/doctors');
  check(
    'GET /api/doctors returns unverified sample doctors',
    doctors.status === 200 &&
      Array.isArray(doctors.body) &&
      doctors.body.length > 0 &&
      doctors.body.every((doctor) => doctor.verificationStatus === 'NOT_VERIFIED_SAMPLE'),
    `status=${doctors.status} count=${doctors.body?.length}`
  );

  const booking = {
    patientName: 'Demo Smoke Patient',
    phone: '01700000000',
    doctorId: 'd1',
    date: '2026-11-20',
    time: '07:30 PM',
    mode: 'Video',
    reason: 'Smoke test only',
    consent: true
  };
  const created = await api('/api/appointments', { method: 'POST', body: JSON.stringify(booking) });
  const appointmentId = created.body?.id;
  check(
    'POST /api/appointments creates a pending demo appointment',
    created.status === 201 &&
      created.body?.status === 'Pending' &&
      created.body?.demo === true &&
      typeof appointmentId === 'string',
    `status=${created.status} body=${JSON.stringify(created.body)}`
  );

  const invalid = await api('/api/appointments', {
    method: 'POST',
    body: JSON.stringify({ ...booking, phone: '12345', consent: false })
  });
  check('POST /api/appointments rejects an invalid booking', invalid.status === 400, `status=${invalid.status}`);

  const listed = await api(`/api/appointments?phone=01700000000`);
  check(
    'GET /api/appointments filters by phone',
    listed.status === 200 && Array.isArray(listed.body) && listed.body.some((item) => item.id === appointmentId),
    `status=${listed.status} count=${listed.body?.length}`
  );

  const patched = await api(`/api/appointments/${appointmentId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Confirmed' })
  });
  check('PATCH /api/appointments/:id/status updates the status', patched.status === 200 && patched.body?.status === 'Confirmed', `status=${patched.status}`);

  const badStatus = await api(`/api/appointments/${appointmentId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Bogus' })
  });
  check('PATCH /api/appointments/:id/status rejects an unknown status', badStatus.status === 400, `status=${badStatus.status}`);

  const support = await api('/api/support', {
    method: 'POST',
    body: JSON.stringify({ name: 'Demo', email: 'demo@example.com', subject: 'Smoke test', message: 'Testing' })
  });
  check(
    'POST /api/support stores a support request',
    support.status === 201 && support.body?.status === 'Received (demo)' && typeof support.body?.id === 'string',
    `status=${support.status} body=${JSON.stringify(support.body)}`
  );

  const inbox = await api('/api/admin/support');
  check(
    'GET /api/admin/support lists the request',
    inbox.status === 200 && Array.isArray(inbox.body) && inbox.body.some((item) => item.id === support.body?.id),
    `status=${inbox.status} count=${inbox.body?.length}`
  );

  const metrics = await api('/api/admin/metrics');
  check(
    'GET /api/admin/metrics reports demo counts',
    metrics.status === 200 &&
      metrics.body?.mode === 'demo-only' &&
      metrics.body?.appointments === 1 &&
      metrics.body?.supportRequests === 1 &&
      metrics.body?.sampleDoctors > 0,
    JSON.stringify(metrics.body)
  );

  const missing = await api('/api/appointments/APT-NOTFOUND/status', {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Confirmed' })
  });
  check('PATCH /api/appointments/:id/status returns 404 for unknown ids', missing.status === 404, `status=${missing.status}`);
} catch (error) {
  failed += 1;
  console.error(`\n  FAIL  ${error.message}`);
  if (logs.length) console.error(`\nServer output:\n${logs.join('')}`);
} finally {
  child.kill('SIGTERM');
  await rm(tempDir, { recursive: true, force: true });
}

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed === 0 ? 0 : 1);
