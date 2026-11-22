export const specialties = [
  { id: 'general', name: 'General Physician', bn: 'মেডিসিন', icon: 'Stethoscope', description: 'Everyday health concerns and first consultations.' },
  { id: 'cardiology', name: 'Cardiology', bn: 'হৃদরোগ', icon: 'HeartPulse', description: 'Heart health, blood pressure and cardiac follow-up.' },
  { id: 'dermatology', name: 'Dermatology', bn: 'চর্মরোগ', icon: 'ScanFace', description: 'Skin, hair and nail concerns.' },
  { id: 'pediatrics', name: 'Pediatrics', bn: 'শিশু রোগ', icon: 'Baby', description: 'Care for babies, children and adolescents.' },
  { id: 'gynecology', name: 'Gynecology', bn: 'গাইনি ও প্রসূতি', icon: 'HeartHandshake', description: 'Women’s health and reproductive care.' },
  { id: 'orthopedics', name: 'Orthopedics', bn: 'অর্থোপেডিক', icon: 'Bone', description: 'Bone, joint and musculoskeletal care.' },
  { id: 'mental', name: 'Mental Health', bn: 'মানসিক স্বাস্থ্য', icon: 'Brain', description: 'Support from appropriately registered professionals.' },
  { id: 'nutrition', name: 'Nutrition', bn: 'পুষ্টি', icon: 'Apple', description: 'Nutrition assessment and healthy habits.' }
];

export const doctors = [
  { id: 'd1', name: 'Dr. Nusrat Jahan', initials: 'NJ', specialty: 'General Physician', specialtyId: 'general', degree: 'MBBS, FCPS (Medicine)', experience: '12 years', fee: 500, rating: 4.9, reviews: 186, city: 'Dhaka', languages: ['বাংলা', 'English'], nextSlot: 'Today, 7:30 PM', color: 'rose', availability: 'online', bio: 'Focused on practical, patient-centred primary care and continuity of care.', sample: true },
  { id: 'd2', name: 'Dr. Mahmud Hasan', initials: 'MH', specialty: 'Cardiologist', specialtyId: 'cardiology', degree: 'MBBS, MD (Cardiology)', experience: '15 years', fee: 900, rating: 4.9, reviews: 241, city: 'Dhaka', languages: ['বাংলা', 'English'], nextSlot: 'Today, 8:00 PM', color: 'blue', availability: 'online', bio: 'Provides cardiac consultations and follow-up planning for stable patients.', sample: true },
  { id: 'd3', name: 'Dr. Samira Rahman', initials: 'SR', specialty: 'Dermatologist', specialtyId: 'dermatology', degree: 'MBBS, DDV', experience: '9 years', fee: 700, rating: 4.8, reviews: 132, city: 'Chattogram', languages: ['বাংলা', 'English'], nextSlot: 'Tomorrow, 10:00 AM', color: 'violet', availability: 'available', bio: 'Provides evidence-informed assessment of common skin, hair and nail concerns.', sample: true },
  { id: 'd4', name: 'Dr. Arif Hossain', initials: 'AH', specialty: 'Pediatrician', specialtyId: 'pediatrics', degree: 'MBBS, FCPS (Pediatrics)', experience: '11 years', fee: 650, rating: 4.9, reviews: 204, city: 'Dhaka', languages: ['বাংলা', 'English'], nextSlot: 'Today, 9:15 PM', color: 'amber', availability: 'online', bio: 'Child health consultations, growth concerns and parent guidance.', sample: true },
  { id: 'd5', name: 'Dr. Farzana Kabir', initials: 'FK', specialty: 'Gynecologist', specialtyId: 'gynecology', degree: 'MBBS, FCPS (Gynae & Obs)', experience: '14 years', fee: 850, rating: 4.8, reviews: 176, city: 'Dhaka', languages: ['বাংলা', 'English'], nextSlot: 'Tomorrow, 11:30 AM', color: 'pink', availability: 'available', bio: 'Women’s health consultations, counselling and appropriate referrals.', sample: true },
  { id: 'd6', name: 'Dr. Tanvir Ahmed', initials: 'TA', specialty: 'Orthopedic Surgeon', specialtyId: 'orthopedics', degree: 'MBBS, MS (Orthopedics)', experience: '10 years', fee: 800, rating: 4.7, reviews: 98, city: 'Sylhet', languages: ['বাংলা', 'English'], nextSlot: 'Tomorrow, 4:00 PM', color: 'teal', availability: 'available', bio: 'Musculoskeletal assessment and follow-up for suitable non-emergency cases.', sample: true },
  { id: 'd7', name: 'Dr. Rafiq Islam', initials: 'RI', specialty: 'Mental Health Professional', specialtyId: 'mental', degree: 'MBBS, MD (Psychiatry)', experience: '8 years', fee: 750, rating: 4.8, reviews: 87, city: 'Dhaka', languages: ['বাংলা', 'English'], nextSlot: 'Today, 6:45 PM', color: 'indigo', availability: 'online', bio: 'Mental health consultations with a focus on respectful, confidential care.', sample: true },
  { id: 'd8', name: 'Dr. Mehnaz Sultana', initials: 'MS', specialty: 'Nutrition Specialist', specialtyId: 'nutrition', degree: 'BSc, MSc (Nutrition)', experience: '7 years', fee: 550, rating: 4.8, reviews: 76, city: 'Rajshahi', languages: ['বাংলা', 'English'], nextSlot: 'Tomorrow, 12:00 PM', color: 'green', availability: 'available', bio: 'Nutrition assessment and practical food planning for everyday wellbeing.', sample: true }
];

export const diagnosticTests = [
  { id: 't1', name: 'Complete Blood Count (CBC)', category: 'Blood test', price: 450, turnaround: 'Same day', home: true, description: 'A common blood test requested by clinicians.' },
  { id: 't2', name: 'Fasting Blood Glucose', category: 'Diabetes', price: 180, turnaround: 'Same day', home: true, description: 'Blood glucose measurement after fasting.' },
  { id: 't3', name: 'HbA1c', category: 'Diabetes', price: 850, turnaround: 'Within 24 hours', home: true, description: 'A longer-term blood glucose marker.' },
  { id: 't4', name: 'Lipid Profile', category: 'Heart health', price: 950, turnaround: 'Same day', home: true, description: 'A panel used to assess blood lipids.' },
  { id: 't5', name: 'Thyroid Profile (TSH)', category: 'Hormone', price: 650, turnaround: 'Within 24 hours', home: true, description: 'A thyroid-stimulating hormone test.' },
  { id: 't6', name: 'Urine R/E', category: 'Urine test', price: 250, turnaround: 'Same day', home: true, description: 'Routine urine examination.' }
];

export const pharmacyItems = [
  { id: 'm1', name: 'Digital Thermometer', category: 'Health devices', price: 280, tag: 'Everyday essential', rx: false, description: 'For home temperature monitoring.' },
  { id: 'm2', name: 'ORS Sachet', category: 'OTC', price: 12, tag: 'Oral rehydration', rx: false, description: 'Use according to packet instructions and professional advice.' },
  { id: 'm3', name: 'First Aid Kit', category: 'First aid', price: 520, tag: 'Home care', rx: false, description: 'A basic household first-aid kit.' },
  { id: 'm4', name: 'Digital BP Monitor', category: 'Health devices', price: 1850, tag: 'Home monitoring', rx: false, description: 'A home blood-pressure monitoring device.' },
  { id: 'm5', name: 'Prescription medicine order', category: 'Prescription', price: null, tag: 'Prescription required', rx: true, description: 'Upload a valid prescription for licensed-pharmacy review.' },
  { id: 'm6', name: 'Glucose Meter', category: 'Health devices', price: 1250, tag: 'Home monitoring', rx: false, description: 'A home blood glucose monitoring device.' }
];

export const partnerCenters = [
  { id: 'p1', name: 'CarePoint Diagnostics', area: 'Dhanmondi, Dhaka', city: 'Dhaka', rating: 4.7, services: 'Blood tests · Imaging · Home collection', color: 'mint' },
  { id: 'p2', name: 'Metro Health Lab', area: 'Uttara, Dhaka', city: 'Dhaka', rating: 4.6, services: 'Pathology · Home collection', color: 'blue' },
  { id: 'p3', name: 'Bay Diagnostic Centre', area: 'Panchlaish, Chattogram', city: 'Chattogram', rating: 4.8, services: 'Pathology · Imaging', color: 'violet' },
  { id: 'p4', name: 'NorthCare Lab', area: 'Zindabazar, Sylhet', city: 'Sylhet', rating: 4.6, services: 'Pathology · Home collection', color: 'amber' }
];

export const demoAppointments = [
  { id: 'APT-2048', doctorId: 'd1', doctorName: 'Dr. Nusrat Jahan', specialty: 'General Physician', patientName: 'Demo Patient', phone: '01700000000', date: '2026-11-18', time: '07:30 PM', mode: 'Video', status: 'Confirmed', fee: 500, createdAt: '2026-11-17' },
  { id: 'APT-2049', doctorId: 'd2', doctorName: 'Dr. Mahmud Hasan', specialty: 'Cardiologist', patientName: 'Demo Patient', phone: '01700000000', date: '2026-11-20', time: '08:00 PM', mode: 'Audio', status: 'Pending', fee: 900, createdAt: '2026-11-17' }
];

export const demoPrescriptions = [
  { id: 'RX-1007', doctor: 'Dr. Nusrat Jahan', date: '2026-11-10', summary: 'Follow-up note and care plan', status: 'Demo record' },
  { id: 'RX-1002', doctor: 'Dr. Mahmud Hasan', date: '2026-10-21', summary: 'Cardiology review note', status: 'Demo record' }
];

export const packages = [
  { id: 'basic', name: 'Shustho Basic', price: 99, period: 'month', description: 'A simple starting point for personal health organisation.', features: ['Personal health profile', 'Secure report organiser', 'Appointment reminders', 'Standard support'], featured: false },
  { id: 'family', name: 'Shustho Family', price: 299, period: 'month', description: 'One convenient health space for the whole household.', features: ['Up to 5 family profiles', 'Shared health records with permission', 'Priority booking access', 'Family health reminders', 'Member-only service offers'], featured: true },
  { id: 'plus', name: 'Shustho Plus', price: 599, period: 'month', description: 'More support for households managing ongoing care.', features: ['Up to 8 family profiles', 'Care coordination support', 'Priority customer support', 'Health summary exports', 'Selected follow-up benefits'], featured: false }
];

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Find doctors', path: '/doctors' },
  { label: 'Diagnostics', path: '/diagnostics' },
  { label: 'Pharmacy', path: '/pharmacy' },
  { label: 'Health plans', path: '/plans' }
];
