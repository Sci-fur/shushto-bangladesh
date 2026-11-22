// Continuous-care domain logic for Shustho.
// Pure functions shared by booking, patient and doctor dashboards.
// Everything here is rule-based demo logic — no clinical advice is produced.

export const CONDITIONS = [
  { id: 'diabetes', label: 'Diabetes', bn: 'ডায়াবেটিস' },
  { id: 'hypertension', label: 'High blood pressure', bn: 'উচ্চ রক্তচাপ' },
  { id: 'asthma', label: 'Asthma / breathing problem', bn: 'হাঁপানি' },
  { id: 'kidney', label: 'Kidney disease', bn: 'কিডনি রোগ' },
  { id: 'ulcer', label: 'Stomach ulcer / acidity', bn: 'পেটের সমস্যা' },
  { id: 'thyroid', label: 'Thyroid disorder', bn: 'থাইরয়েড' },
  { id: 'heart', label: 'Heart disease', bn: 'হৃদরোগ' },
  { id: 'none', label: 'No known conditions', bn: 'কোনো সমস্যা নেই' }
];

export const MEDICATION_CATALOG = [
  { name: 'Metformin', dose: '500 mg', for: 'diabetes', frequency: 'Twice daily' },
  { name: 'Metformin', dose: '850 mg', for: 'diabetes', frequency: 'Twice daily' },
  { name: 'Amlodipine', dose: '5 mg', for: 'hypertension', frequency: 'Once daily' },
  { name: 'Amlodipine', dose: '10 mg', for: 'hypertension', frequency: 'Once daily' },
  { name: 'Losartan', dose: '50 mg', for: 'hypertension', frequency: 'Once daily' },
  { name: 'Atorvastatin', dose: '10 mg', for: 'cholesterol', frequency: 'At night' },
  { name: 'Thyroxine', dose: '50 mcg', for: 'thyroid', frequency: 'Empty stomach' },
  { name: 'Salbutamol inhaler', dose: '100 mcg', for: 'asthma', frequency: 'As needed' },
  { name: 'Omeprazole', dose: '20 mg', for: 'ulcer', frequency: 'Before breakfast' },
  { name: 'Cetirizine', dose: '10 mg', for: 'allergy', frequency: 'Once daily' },
  { name: 'Amoxicillin', dose: '500 mg', for: 'infection', frequency: 'Three times daily' },
  { name: 'Prednisolone', dose: '5 mg', for: 'steroid', frequency: 'As prescribed' },
  { name: 'Ibuprofen', dose: '400 mg', for: 'pain', frequency: 'As needed' },
  { name: 'Diclofenac', dose: '50 mg', for: 'pain', frequency: 'As needed' },
  { name: 'Paracetamol', dose: '500 mg', for: 'pain', frequency: 'As needed' },
  { name: 'Vitamin D3', dose: '60,000 IU', for: 'supplement', frequency: 'Weekly' },
  { name: 'Iron + folic acid', dose: '65 mg', for: 'supplement', frequency: 'Once daily' }
];

export const VITAL_RULES = {
  weight: { min: 20, max: 300, unit: 'kg', label: 'Weight' },
  height: { min: 50, max: 250, unit: 'cm', label: 'Height' },
  systolic: { min: 60, max: 260, unit: 'mmHg', label: 'Systolic BP' },
  diastolic: { min: 30, max: 160, unit: 'mmHg', label: 'Diastolic BP' },
  temperature: { min: 30, max: 43, unit: '°C', label: 'Temperature' },
  pulse: { min: 30, max: 220, unit: 'bpm', label: 'Pulse' },
  glucose: { min: 20, max: 600, unit: 'mg/dL', label: 'Blood glucose' }
};

// Smart validation: plausible physiological ranges, not clinical thresholds.
export function validateVital(field, raw) {
  const rule = VITAL_RULES[field];
  if (!rule) return { ok: true };
  const value = Number(String(raw).replace(',', '.'));
  if (raw === '' || raw === undefined || raw === null) return { ok: true, empty: true };
  if (!Number.isFinite(value)) return { ok: false, message: `${rule.label} must be a number.` };
  if (value < rule.min || value > rule.max) {
    return { ok: false, message: `Please verify — ${rule.label} of ${value} ${rule.unit} is outside the plausible range (${rule.min}–${rule.max} ${rule.unit}).` };
  }
  return { ok: true, value };
}

const EMERGENCY_TERMS = ['chest pain', 'heart attack', 'cannot breathe', 'can\'t breathe', 'breathless', 'unconscious', 'stroke', 'face drooping', 'severe bleeding', 'overdose', 'suicid', 'severe chest'];
const URGENT_TERMS = ['high fever', 'fever not coming down', 'vomiting blood', 'blood in', 'fainted', 'fainting', 'severe abdominal', 'palpitation', 'very weak', 'cannot urinate'];

// Risk-aware prioritisation: keyword triage on the stated reason.
export function triageReason(text) {
  const t = String(text || '').toLowerCase();
  const emergency = EMERGENCY_TERMS.filter((term) => t.includes(term));
  if (emergency.length) {
    return { level: 'emergency', matched: emergency, message: 'Possible emergency symptoms detected. Call 999 or go to the nearest emergency department — do not wait for an online consultation.' };
  }
  const urgent = URGENT_TERMS.filter((term) => t.includes(term));
  if (urgent.length) return { level: 'urgent', matched: urgent, message: 'These symptoms may need prompt in-person care. Consider visiting a doctor or emergency service soon.' };
  return { level: 'routine', matched: [], message: '' };
}

// Cross-condition risk analysis: medication patterns × patient conditions.
const RISK_RULES = [
  {
    pattern: /prednisolone|dexamethasone|steroid|corticosteroid/i,
    risks: {
      diabetes: 'Corticosteroids can raise blood sugar levels in patients with diabetes.',
      hypertension: 'Corticosteroids can raise blood pressure.',
      ulcer: 'Corticosteroids may worsen stomach ulcer or acidity.',
      heart: 'Corticosteroids may worsen fluid retention in heart disease.'
    }
  },
  {
    pattern: /ibuprofen|diclofenac|naproxen|aspirin|nsaids?/i,
    risks: {
      hypertension: 'NSAIDs can raise blood pressure and reduce the effect of BP medicines.',
      kidney: 'NSAIDs can harm kidney function, especially with existing kidney disease.',
      ulcer: 'NSAIDs can irritate the stomach and worsen ulcer/acidity.',
      diabetes: 'Some NSAIDs may affect kidney function used to manage diabetes.',
      heart: 'NSAIDs may increase cardiovascular risk in heart disease.'
    }
  },
  {
    pattern: /metoprolol|propranolol|atenolol|betaxolol|beta.?blocker/i,
    risks: {
      asthma: 'Non-selective beta-blockers can trigger bronchospasm in asthma.'
    }
  },
  {
    pattern: /hydrochlorothiazide|furosemide|diuretic/i,
    risks: {
      diabetes: 'Thiazide diuretics can raise blood sugar levels.',
      kidney: 'Diuretics need dose review in kidney disease.'
    }
  },
  {
    pattern: /metformin/i,
    risks: {
      kidney: 'Metformin dose must be reviewed in kidney disease (lactic acidosis risk).'
    }
  }
];

export function medicationNames(list) {
  return (Array.isArray(list) ? list : []).map((item) => (typeof item === 'string' ? item : `${item.name || ''} ${item.dose || ''}`)).join(' ');
}

// Returns [{ medication, condition, message }] warnings for a draft prescription.
export function checkMedicationRisks(medicationText, profile) {
  const conditions = new Set((profile?.conditions || []).map((c) => (typeof c === 'string' ? c : c.id)));
  const text = medicationNames(medicationText) || String(medicationText || '');
  if (!text.trim()) return [];
  const warnings = [];
  RISK_RULES.forEach((rule) => {
    if (!rule.pattern.test(text)) return;
    const matchedMeds = text.match(new RegExp(rule.pattern.source, 'gi')) || [];
    Object.entries(rule.risks).forEach(([condition, message]) => {
      if (conditions.has(condition)) {
        warnings.push({ medication: [...new Set(matchedMeds.map((m) => m.toLowerCase()))].join(', '), condition, message });
      }
    });
  });
  return warnings;
}

// Feature 1+2: a concise pre-consultation brief assembled from stored data.
export function buildConsultationBrief(appointment, profile) {
  const conditions = (profile?.conditions || []).map((id) => CONDITIONS.find((c) => c.id === id)?.label || id);
  const meds = (profile?.medications || []).map((m) => (typeof m === 'string' ? m : `${m.name} ${m.dose || ''}`.trim()));
  const health = appointment?.healthSummary || {};
  const symptoms = health.symptoms || appointment?.reason || '';
  const allergies = profile?.allergies?.length ? profile.allergies : (health.allergies || 'None recorded');
  return {
    patient: appointment?.patientName || profile?.name || 'Patient',
    conditions: conditions.length ? conditions : ['None recorded'],
    medications: meds.length ? meds : ['None recorded'],
    allergies,
    symptoms,
    reports: profile?.reports?.length ? profile.reports.map((r) => r.name || r) : ['No reports on file'],
    vitals: profile?.vitals || {}
  };
}

// Feature 5 fallback: rule-based draft used when the AI endpoint is unavailable.
export function localPrescriptionDraft(input) {
  const symptoms = String(input?.reason || input?.symptoms || '').toLowerCase();
  const draft = {
    summary: '',
    medications: [],
    advice: [],
    followUpDays: 3,
    source: 'rule-based demo draft'
  };
  if (/gastric|acidity|heartburn|stomach|abdomen/.test(symptoms)) {
    draft.summary = 'Gastric discomfort with heartburn. Review current medication list before prescribing acid-related treatment.';
    draft.medications = ['Omeprazole 20 mg — once daily before breakfast (verify against current medicines)'];
    draft.advice = ['Avoid spicy and fried food', 'Eat smaller, regular meals', 'Review metformin tolerability'];
  } else if (/fever/.test(symptoms)) {
    draft.summary = 'Fever evaluation. Check hydration and look for focus of infection.';
    draft.medications = ['Paracetamol 500 mg — as needed for fever (max per label)'];
    draft.advice = ['Increase fluid intake', 'Return if fever persists beyond 3 days'];
  } else if (/cough|cold|sore throat/.test(symptoms)) {
    draft.summary = 'Upper respiratory symptoms. Symptomatic care unless red flags appear.';
    draft.medications = ['Paracetamol 500 mg — as needed', 'Cetirizine 10 mg — once daily if allergic symptoms'];
    draft.advice = ['Rest and fluids', 'Seek care if breathing difficulty develops'];
  } else {
    draft.summary = `Consultation for: ${input?.reason || 'general review'}. History and medication list reviewed from health profile.`;
    draft.advice = ['Continue current medicines unless advised otherwise', 'Return if symptoms worsen'];
  }
  draft.disclaimer = 'AI/rule-based draft for clinician review only — not a valid prescription.';
  return draft;
}
