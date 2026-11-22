import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchDoctors, submitAppointment, submitSupport } from './api';
import { getAppointments, getSupportRequests } from './store';
import { doctors } from './data';

function jsonResponse(body) {
  return { ok: true, json: async () => body };
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('api client', () => {
  it('uses doctors returned by the demo API', async () => {
    const remote = [{ id: 'remote-1', name: 'Remote Doctor' }];
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(remote)));

    await expect(fetchDoctors()).resolves.toEqual(remote);
  });

  it('falls back to bundled doctors when the API is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    await expect(fetchDoctors()).resolves.toEqual(doctors);
  });

  it('persists a remotely created appointment in local storage', async () => {
    const created = { id: 'APT-REMOTE1', patientName: 'Remote Patient', status: 'Pending' };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(created)));

    await expect(submitAppointment({ patientName: 'Remote Patient' })).resolves.toEqual(created);
    expect(getAppointments()[0]).toEqual(created);
  });

  it('creates a local appointment when the API is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const appointment = await submitAppointment({ patientName: 'Offline Patient', phone: '01700000000' });

    expect(appointment).toMatchObject({ patientName: 'Offline Patient', status: 'Pending' });
    expect(getAppointments()[0].id).toBe(appointment.id);
  });

  it('records support requests locally when the API is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const item = await submitSupport({ name: 'Demo', subject: 'Help', message: 'Testing' });

    expect(item.status).toBe('Received in demo mode');
    expect(getSupportRequests()).toContainEqual(item);
  });
});
