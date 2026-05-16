export const specialties = [
  { id: 'spec-1', name: 'General physician' },
  { id: 'spec-2', name: 'Gynecologist' },
  { id: 'spec-3', name: 'Dermatologist' },
  { id: 'spec-4', name: 'Pediatricians' },
  { id: 'spec-5', name: 'Neurologist' },
  { id: 'spec-6', name: 'Gastroenterologist' },
]

export const doctors = [
  {
    id: 'doc1',
    name: 'Dr. Richard James',
    specialty: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about:
      'Focused on preventive medicine, early diagnosis, and treatment plans that feel clear and practical for patients.',
    fees: 50,
    address: {
      line1: '17th Cross, Richmond',
      line2: 'Circle, Ring Road, London',
    },
    available: true,
  },
  {
    id: 'doc2',
    name: 'Dr. Emily Larson',
    specialty: 'Gynecologist',
    degree: 'MBBS',
    experience: '3 Years',
    about:
      'Supports women through routine checkups, treatment planning, and consistent follow-up care.',
    fees: 60,
    address: {
      line1: '27th Cross, Richmond',
      line2: 'Circle, Ring Road, London',
    },
    available: true,
  },
  {
    id: 'doc3',
    name: 'Dr. Sarah Patel',
    specialty: 'Dermatologist',
    degree: 'MBBS',
    experience: '1 Year',
    about:
      'Provides approachable dermatology care with attention to treatment clarity and comfort.',
    fees: 30,
    address: {
      line1: '37th Cross, Richmond',
      line2: 'Circle, Ring Road, London',
    },
    available: true,
  },
  {
    id: 'doc4',
    name: 'Dr. Christopher Lee',
    specialty: 'Pediatricians',
    degree: 'MBBS',
    experience: '2 Years',
    about:
      'Helps families manage child wellness visits, consultations, and common pediatric concerns.',
    fees: 40,
    address: {
      line1: '47th Cross, Richmond',
      line2: 'Circle, Ring Road, London',
    },
    available: true,
  },
  {
    id: 'doc5',
    name: 'Dr. Jennifer Garcia',
    specialty: 'Neurologist',
    degree: 'MBBS',
    experience: '4 Years',
    about:
      'Works with patients on neurologic symptoms, diagnostics, and follow-up treatment plans.',
    fees: 50,
    address: {
      line1: '57th Cross, Richmond',
      line2: 'Circle, Ring Road, London',
    },
    available: true,
  },
  {
    id: 'doc6',
    name: 'Dr. Andrew Williams',
    specialty: 'Gastroenterologist',
    degree: 'MBBS',
    experience: '4 Years',
    about:
      'Supports digestive health through consultation, symptom tracking, and ongoing review.',
    fees: 55,
    address: {
      line1: '67th Cross, Richmond',
      line2: 'Circle, Ring Road, London',
    },
    available: true,
  },
]

export const users = [
  {
    id: 'user-1',
    name: 'Emily Carter',
    email: 'emily.carter@example.com',
    password: 'password123',
    phone: '+91 98765 43210',
  },
]

export const appointments = [
  {
    id: 'appt-1',
    doctorId: 'doc1',
    patientId: 'user-1',
    patientName: 'Emily Carter',
    date: '2026-04-02',
    time: '10:00 AM',
    status: 'Confirmed',
    paymentMethod: 'Pay at clinic',
    paymentStatus: 'Not required',
    confirmationCode: 'APT-DOC1-402',
    notes: 'Bring your last prescription and any lab reports.',
  },
  {
    id: 'appt-2',
    doctorId: 'doc2',
    patientId: 'user-1',
    patientName: 'Emily Carter',
    date: '2026-04-06',
    time: '1:30 PM',
    status: 'Awaiting payment',
    paymentMethod: 'Online payment',
    paymentStatus: 'Pending',
    confirmationCode: 'APT-DOC2-406',
    notes: 'Complete payment to lock the slot.',
  },
]
