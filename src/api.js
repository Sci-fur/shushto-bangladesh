import { doctors } from './data';
import { addSupportRequest, createAppointment, getAppointments, saveAppointments } from './store';
import { localPrescriptionDraft } from './health';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

async function request(path, options = {}) {
  if (!API_BASE) throw new Error('API not configured');
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) throw new Error(`API error ${response.status}`);
  return response.json();
}

export async function fetchDoctors() {
  try { return await request('/api/doctors'); } catch { return doctors; }
}

export async function fetchAppointments() {
  try { return await request('/api/appointments'); } catch { return getAppointments(); }
}

export async function submitAppointment(payload) {
  try {
    const appointment = await request('/api/appointments', { method: 'POST', body: JSON.stringify(payload) });
    const current = getAppointments();
    saveAppointments([appointment, ...current.filter((item) => item.id !== appointment.id)]);
    return appointment;
  } catch { return createAppointment(payload); }
}

// AI-assisted prescription draft. Tries the demo API (Gemini); falls back to
// a local rule-based draft so the workflow always works offline.
export async function requestPrescriptionDraft(payload) {
  try {
    const result = await request('/api/ai/prescription-draft', { method: 'POST', body: JSON.stringify(payload) });
    if (result?.draft) return { ...result.draft, source: result.source || 'ai' };
  } catch { /* fall through to local rules */ }
  return { ...localPrescriptionDraft(payload), source: 'local-rules' };
}

export async function submitSupport(payload) {
  try {
    const item = await request('/api/support', { method: 'POST', body: JSON.stringify(payload) });
    addSupportRequest(item);
    return item;
  } catch { const item = { ...payload, id: payload.id || `SUP-${Date.now()}`, status: 'Received in demo mode' }; addSupportRequest(item); return item; }
}
