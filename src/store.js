import { demoAppointments, demoPrescriptions, doctors } from './data';

const keys = {
  appointments: 'shustho_appointments_v1',
  prescriptions: 'shustho_prescriptions_v1',
  support: 'shustho_support_v1',
  cart: 'shustho_cart_v1',
  user: 'shustho_user_v1',
  language: 'shustho_language_v1',
  family: 'shustho_family_v1',
  healthProfile: 'shustho_health_profile_v1',
  followUps: 'shustho_follow_ups_v1'
};

// Seeded demo profile so the continuous-care features have data to show.
const demoHealthProfile = {
  name: 'Demo Patient',
  conditions: ['diabetes', 'hypertension'],
  medications: [
    { name: 'Metformin', dose: '500 mg', frequency: 'Twice daily' },
    { name: 'Amlodipine', dose: '5 mg', frequency: 'Once daily' }
  ],
  allergies: [],
  reports: [{ name: 'Blood test report', date: '2026-11-12' }, { name: 'BP monitoring log', date: '2026-10-28' }],
  vitals: { weight: 78, height: 170 },
  updatedAt: '2026-11-17'
};

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  return value;
}

export const getAppointments = () => read(keys.appointments, demoAppointments);
export const saveAppointments = (items) => write(keys.appointments, items);
export const getPrescriptions = () => read(keys.prescriptions, demoPrescriptions);
export const savePrescriptions = (items) => write(keys.prescriptions, items);
export const getSupportRequests = () => read(keys.support, []);
export const addSupportRequest = (request) => write(keys.support, [...getSupportRequests(), request]);
export const getCart = () => read(keys.cart, []);
export const saveCart = (items) => write(keys.cart, items);
export const getUser = () => read(keys.user, null);
export const saveUser = (user) => write(keys.user, user);
export const clearUser = () => localStorage.removeItem(keys.user);
export const getLanguage = () => read(keys.language, 'en');
export const saveLanguage = (lang) => write(keys.language, lang);
export const getFamily = () => read(keys.family, [{ id: 'f1', name: 'Demo Patient', relation: 'Self', age: 29 }]);
export const saveFamily = (items) => write(keys.family, items);

export const getHealthProfile = () => read(keys.healthProfile, demoHealthProfile);
export const saveHealthProfile = (profile) => write(keys.healthProfile, { ...profile, updatedAt: new Date().toISOString().slice(0, 10) });
export function updateHealthProfile(updates) {
  const next = { ...getHealthProfile(), ...updates, medications: updates.medications ?? getHealthProfile().medications, conditions: updates.conditions ?? getHealthProfile().conditions };
  saveHealthProfile(next);
  return next;
}

export const getFollowUps = () => read(keys.followUps, [
  { id: 'FU-101', appointmentId: 'APT-2048', patientName: 'Demo Patient', doctorName: 'Dr. Nusrat Jahan', question: 'Is your gastric pain better? Any side effects from the new medicine?', dueDate: '2026-11-20', status: 'Pending' },
  { id: 'FU-102', appointmentId: 'APT-2049', patientName: 'Demo Patient', doctorName: 'Dr. Mahmud Hasan', question: 'How are your recent BP readings? Any chest discomfort?', dueDate: '2026-11-22', status: 'Pending' }
]);
export const saveFollowUps = (items) => write(keys.followUps, items);
export function answerFollowUp(id, answer) {
  const items = getFollowUps().map((item) => item.id === id ? { ...item, status: 'Answered', answer, answeredAt: new Date().toISOString() } : item);
  saveFollowUps(items);
  return items.find((item) => item.id === id);
}
export function addFollowUp(followUp) {
  const item = { ...followUp, id: `FU-${Math.floor(100 + Math.random() * 900)}`, status: 'Pending', createdAt: new Date().toISOString() };
  saveFollowUps([item, ...getFollowUps()]);
  return item;
}

export function createAppointment(payload) {
  const id = `APT-${Math.floor(2000 + Math.random() * 7000)}`;
  const appointment = { ...payload, id, status: 'Pending', createdAt: new Date().toISOString().slice(0, 10) };
  const next = [appointment, ...getAppointments()];
  saveAppointments(next);
  return appointment;
}

export function createPrescription(payload) {
  const id = `RX-${Math.floor(1000 + Math.random() * 9000)}`;
  const item = { ...payload, id, date: new Date().toISOString().slice(0, 10), status: 'Draft — demo only' };
  const next = [item, ...getPrescriptions()];
  savePrescriptions(next);
  return item;
}

export function resetDemoData() {
  Object.values(keys).forEach((key) => localStorage.removeItem(key));
  localStorage.setItem(keys.appointments, JSON.stringify(demoAppointments));
  localStorage.setItem(keys.prescriptions, JSON.stringify(demoPrescriptions));
}

export function getDoctorById(id) {
  return doctors.find((doctor) => doctor.id === id) || doctors[0];
}
