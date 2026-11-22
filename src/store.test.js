import { beforeEach, describe, expect, it } from 'vitest';
import { createAppointment, getAppointments, getDoctorById, getLanguage, resetDemoData, saveUser, getUser } from './store';
import { demoAppointments, doctors } from './data';

beforeEach(() => {
  localStorage.clear();
});

describe('demo store', () => {
  it('falls back to the bundled demo appointments when nothing is saved', () => {
    expect(getAppointments()).toEqual(demoAppointments);
  });

  it('creates a pending appointment at the top of the list', () => {
    const created = createAppointment({
      patientName: 'Demo Patient',
      phone: '01700000000',
      doctorId: 'd1',
      date: '2026-11-20',
      mode: 'Video',
      consent: true
    });

    expect(created.id).toMatch(/^APT-\d{4}$/);
    expect(created.status).toBe('Pending');

    const appointments = getAppointments();
    expect(appointments[0]).toMatchObject({ id: created.id, patientName: 'Demo Patient' });
    expect(JSON.parse(localStorage.getItem('shustho_appointments_v1'))).toHaveLength(demoAppointments.length + 1);
  });

  it('resets appointments and prescriptions to the demo seed', () => {
    createAppointment({ patientName: 'Temp', phone: '01700000000' });
    saveUser({ name: 'Temp User', role: 'patient' });
    localStorage.setItem('shustho_language_v1', JSON.stringify('bn'));

    resetDemoData();

    expect(getAppointments()).toEqual(demoAppointments);
    expect(getUser()).toBeNull();
    expect(getLanguage()).toBe('en');
  });

  it('looks up a doctor by id and falls back to the first doctor', () => {
    expect(getDoctorById(doctors[2].id)).toEqual(doctors[2]);
    expect(getDoctorById('missing')).toEqual(doctors[0]);
  });
});
