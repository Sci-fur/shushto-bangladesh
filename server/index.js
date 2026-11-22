import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { doctors } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_STORE_PATH = path.join(__dirname, 'data', 'store.json');
export const app = express();
const PORT = Number(process.env.PORT || 4000);
const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: allowedOrigin.split(',').map((value) => value.trim()), methods: ['GET', 'POST', 'PATCH', 'OPTIONS'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '100kb' }));

// Tests and the smoke script point STORE_PATH at a temporary file so the
// committed demo store is never mutated.
function storePath() {
  return process.env.STORE_PATH ? path.resolve(process.env.STORE_PATH) : DEFAULT_STORE_PATH;
}
async function readStore() {
  try {
    return JSON.parse(await readFile(storePath(), 'utf8'));
  } catch {
    const empty = { appointments: [], supportRequests: [], createdAt: new Date().toISOString() };
    await writeStore(empty);
    return empty;
  }
}
async function writeStore(data) {
  const target = storePath();
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(data, null, 2), 'utf8');
}
function validBangladeshPhone(phone) {
  return /^(\+?88)?01[3-9]\d{8}$/.test(String(phone || '').replace(/[\s-]/g, ''));
}
function cleanText(value, max = 500) {
  return String(value || '').trim().slice(0, max);
}

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'shustho-demo-api', mode: 'demo-only', timestamp: new Date().toISOString() }));
app.get('/api/doctors', (_req, res) => res.json(doctors.map((doctor) => ({ ...doctor, verificationStatus: 'NOT_VERIFIED_SAMPLE' }))));
app.get('/api/appointments', async (req, res) => {
  const store = await readStore();
  const phone = cleanText(req.query.phone, 20);
  const items = phone ? store.appointments.filter((item) => item.phone === phone) : store.appointments;
  res.json(items);
});
app.post('/api/appointments', async (req, res) => {
  const body = req.body || {};
  const patientName = cleanText(body.patientName, 120);
  const phone = cleanText(body.phone, 20).replace(/[\s-]/g, '');
  const doctor = doctors.find((item) => item.id === body.doctorId);
  const date = cleanText(body.date, 10);
  const mode = ['Video', 'Audio', 'Chat'].includes(body.mode) ? body.mode : '';
  if (!patientName || !validBangladeshPhone(phone) || !doctor || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !mode || body.consent !== true) {
    return res.status(400).json({ error: 'Please provide valid demo booking details and explicit telemedicine consent.' });
  }
  const store = await readStore();
  const appointment = {
    id: `APT-${randomUUID().slice(0, 8).toUpperCase()}`,
    patientName,
    phone,
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    date,
    time: cleanText(body.time, 30),
    mode,
    reason: cleanText(body.reason, 800),
    fee: doctor.fee,
    status: 'Pending',
    demo: true,
    createdAt: new Date().toISOString()
  };
  store.appointments.unshift(appointment);
  await writeStore(store);
  res.status(201).json(appointment);
});
app.patch('/api/appointments/:id/status', async (req, res) => {
  const allowed = ['Pending', 'Confirmed', 'Cancelled (demo)', 'Completed (demo)'];
  const status = cleanText(req.body?.status, 40);
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid demo status.' });
  const store = await readStore();
  const appointment = store.appointments.find((item) => item.id === req.params.id);
  if (!appointment) return res.status(404).json({ error: 'Appointment not found.' });
  appointment.status = status;
  await writeStore(store);
  res.json(appointment);
});
const GEMINI_MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-2.5-flash-lite'];
async function callGemini(prompt) {
  const key = process.env.GEMINI_API;
  if (!key) throw new Error('GEMINI_API not configured');
  let lastError;
  for (const model of GEMINI_MODELS) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 1200, responseMimeType: 'application/json' }
        })
      });
      if (!response.ok) { lastError = new Error(`Gemini ${model} HTTP ${response.status}`); continue; }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text).join('') || '';
      const parsed = JSON.parse(text);
      return { ...parsed, source: `gemini:${model}` };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Gemini request failed');
}

app.post('/api/ai/prescription-draft', async (req, res) => {
  const body = req.body || {};
  const patient = cleanText(body.patientName || body.patient, 120) || 'the patient';
  const reason = cleanText(body.reason || body.symptoms, 800);
  const conditions = Array.isArray(body.conditions) ? body.conditions.slice(0, 12).map((c) => cleanText(c, 60)) : [];
  const medications = Array.isArray(body.medications) ? body.medications.slice(0, 20).map((m) => cleanText(typeof m === 'string' ? m : `${m?.name || ''} ${m?.dose || ''}`, 120)) : [];
  const allergies = Array.isArray(body.allergies) ? body.allergies.slice(0, 12).map((a) => cleanText(a, 60)) : [];
  if (!reason && !medications.length) return res.status(400).json({ error: 'Provide a reason or medication list for the draft.' });
  const prompt = [
    'You are assisting a doctor in a DEMO telehealth app. Produce a structured draft for clinician review only — it is NOT a valid prescription.',
    `Patient: ${patient}. Conditions: ${conditions.join(', ') || 'unknown'}. Current medications: ${medications.join('; ') || 'unknown'}. Allergies: ${allergies.join(', ') || 'unknown'}.`,
    `Chief concern: ${reason || 'general review'}.`,
    'Return ONLY JSON: {"summary": string, "medications": string[], "advice": string[], "followUpDays": number, "safetyNotes": string[]}.',
    'Rules: avoid drugs interacting with the listed conditions; flag any safety concern in safetyNotes; keep doses generic; include a disclaimer that the doctor must verify everything.'
  ].join('\n');
  try {
    const draft = await callGemini(prompt);
    res.json(draft);
  } catch (error) {
    res.status(503).json({ error: 'AI draft unavailable', detail: String(error?.message || error) });
  }
});

app.post('/api/support', async (req, res) => {
  const body = req.body || {};
  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 180);
  const subject = cleanText(body.subject, 160);
  const message = cleanText(body.message, 1500);
  if (!name || !subject || !message || (email && !/^\S+@\S+\.\S+$/.test(email))) return res.status(400).json({ error: 'Please provide valid support details.' });
  const store = await readStore();
  const request = { id: `SUP-${randomUUID().slice(0, 8).toUpperCase()}`, name, email, subject, message, status: 'Received (demo)', createdAt: new Date().toISOString() };
  store.supportRequests.unshift(request);
  await writeStore(store);
  res.status(201).json(request);
});
app.get('/api/admin/metrics', async (_req, res) => {
  const store = await readStore();
  res.json({ sampleDoctors: doctors.length, appointments: store.appointments.length, supportRequests: store.supportRequests.length, mode: 'demo-only' });
});
app.get('/api/admin/support', async (_req, res) => {
  const store = await readStore();
  res.json(store.supportRequests);
});
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Unexpected demo API error.' });
});

export function startServer(port = PORT) {
  return app.listen(port, () => {
    console.log(`Shustho demo API listening on http://localhost:${port}`);
    console.log('DEMO ONLY: do not use this server for real patient data or live clinical services.');
  });
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) startServer();
