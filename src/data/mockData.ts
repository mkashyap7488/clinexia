// Mock data for Clinexia Healthcare System

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  status: 'Stable' | 'Critical' | 'Recovering';
  assignedDoctor: string;
  assignedNurse: string;
  condition: string;
  height?: number; // in cm
  weight?: number; // in kg
}

export interface Nurse {
  id: string;
  name: string;
  status: 'Available' | 'Assigned' | 'Busy';
  assignedPatients?: string[];
}

export interface VitalReading {
  heartRate: number;
  spo2: number;
  temperature: number;
  timestamp: Date;
}

export interface DailyVitals {
  morning: VitalReading;
  afternoon: VitalReading;
  evening: VitalReading;
}

export interface Alert {
  id: string;
  patientId: string;
  patientName: string;
  type: 'Critical' | 'Warning' | 'Info';
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface Notification {
  id: string;
  type: 'alert' | 'update' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface MedicalReport {
  id: string;
  title: string;
  patientId: string;
  patientName: string;
  reportType: 'Summary' | 'Analysis' | 'Trends' | 'Diagnostic';
  status: 'Completed' | 'Pending';
  generatedDate: Date;
  assignedDoctor: string;
  content: {
    vitalSummary?: string;
    criticalObservations?: string;
    recoveryIndicators?: string;
    recommendations?: string;
  };
}

export type TimeSlot = 'Morning' | 'Afternoon' | 'Evening' | 'Night';
export type MedicationFrequency = 'Once Daily' | 'Twice Daily' | 'Thrice Daily' | 'Four Times Daily';

export interface Medication {
  id: string;
  patientId: string;
  patientName: string;
  medicineName: string;
  dosage: string;
  frequency: MedicationFrequency;
  timeSlots: TimeSlot[];
  duration: number; // in days
  prescribedBy: string;
  prescribedDate: Date;
  startDate: Date;
  endDate: Date;
  notes?: string;
}

export interface MedicationAdministration {
  id: string;
  medicationId: string;
  patientId: string;
  timeSlot: TimeSlot;
  scheduledDate: Date;
  administeredBy?: string;
  administeredAt?: Date;
  status: 'Pending' | 'Given' | 'Missed';
  notes?: string;
}

export const mockPatients: Patient[] = [
  {
    id: 'P001',
    name: 'John Anderson',
    age: 45,
    gender: 'Male',
    status: 'Stable',
    assignedDoctor: 'Dr. Sarah Johnson',
    assignedNurse: 'Emily Chen',
    condition: 'Hypertension - Stage 2 (High Blood Pressure)',
    height: 175,
    weight: 78,
  },
  {
    id: 'P002',
    name: 'Maria Garcia',
    age: 62,
    gender: 'Female',
    status: 'Critical',
    assignedDoctor: 'Dr. Sarah Johnson',
    assignedNurse: 'Emily Chen',
    condition: 'Severe Pneumonia with Respiratory Distress',
    height: 162,
    weight: 65,
  },
  {
    id: 'P003',
    name: 'Robert Smith',
    age: 38,
    gender: 'Male',
    status: 'Recovering',
    assignedDoctor: 'Dr. Michael Chen',
    assignedNurse: 'James Wilson',
    condition: 'Post-Operative Appendectomy',
    height: 182,
    weight: 85,
  },
  {
    id: 'P004',
    name: 'Lisa Thompson',
    age: 29,
    gender: 'Female',
    status: 'Stable',
    assignedDoctor: 'Dr. Sarah Johnson',
    assignedNurse: 'Sarah Miller',
    condition: 'Acute Viral Influenza - Type A',
    height: 168,
    weight: 62,
  },
  {
    id: 'P005',
    name: 'David Brown',
    age: 55,
    gender: 'Male',
    status: 'Recovering',
    assignedDoctor: 'Dr. Michael Chen',
    assignedNurse: 'Emily Chen',
    condition: 'Myocardial Infarction (Heart Attack)',
    height: 178,
    weight: 92,
  },
  {
    id: 'P006',
    name: 'Jennifer Lee',
    age: 41,
    gender: 'Female',
    status: 'Stable',
    assignedDoctor: 'Dr. Sarah Johnson',
    assignedNurse: 'James Wilson',
    condition: 'Type 2 Diabetes Mellitus',
    height: 165,
    weight: 58,
  },
];

export const mockNurses: Nurse[] = [
  {
    id: 'N001',
    name: 'Emily Chen',
    status: 'Assigned',
    assignedPatients: ['P001', 'P002', 'P005'],
  },
  {
    id: 'N002',
    name: 'James Wilson',
    status: 'Assigned',
    assignedPatients: ['P003', 'P006'],
  },
  {
    id: 'N003',
    name: 'Sarah Miller',
    status: 'Available',
    assignedPatients: ['P004'],
  },
  {
    id: 'N004',
    name: 'Michael Rodriguez',
    status: 'Available',
    assignedPatients: [],
  },
  {
    id: 'N005',
    name: 'Amanda Davis',
    status: 'Busy',
    assignedPatients: [],
  },
];

export const mockDailyVitals: Record<string, DailyVitals> = {
  P001: {
    morning: { heartRate: 72, spo2: 98, temperature: 36.8, timestamp: new Date() },
    afternoon: { heartRate: 75, spo2: 97, temperature: 37.0, timestamp: new Date() },
    evening: { heartRate: 70, spo2: 98, temperature: 36.9, timestamp: new Date() },
  },
  P002: {
    morning: { heartRate: 95, spo2: 92, temperature: 38.2, timestamp: new Date() },
    afternoon: { heartRate: 98, spo2: 91, temperature: 38.5, timestamp: new Date() },
    evening: { heartRate: 92, spo2: 93, temperature: 38.1, timestamp: new Date() },
  },
  P003: {
    morning: { heartRate: 68, spo2: 96, temperature: 36.7, timestamp: new Date() },
    afternoon: { heartRate: 72, spo2: 97, temperature: 36.9, timestamp: new Date() },
    evening: { heartRate: 69, spo2: 96, temperature: 36.8, timestamp: new Date() },
  },
  P004: {
    morning: { heartRate: 65, spo2: 99, temperature: 36.6, timestamp: new Date() },
    afternoon: { heartRate: 68, spo2: 98, temperature: 36.8, timestamp: new Date() },
    evening: { heartRate: 66, spo2: 99, temperature: 36.7, timestamp: new Date() },
  },
  P005: {
    morning: { heartRate: 78, spo2: 95, temperature: 37.2, timestamp: new Date() },
    afternoon: { heartRate: 80, spo2: 94, temperature: 37.4, timestamp: new Date() },
    evening: { heartRate: 76, spo2: 95, temperature: 37.1, timestamp: new Date() },
  },
  P006: {
    morning: { heartRate: 70, spo2: 98, temperature: 36.8, timestamp: new Date() },
    afternoon: { heartRate: 73, spo2: 97, temperature: 37.0, timestamp: new Date() },
    evening: { heartRate: 71, spo2: 98, temperature: 36.9, timestamp: new Date() },
  },
};

export const mockAlerts: Alert[] = [
  {
    id: 'A001',
    patientId: 'P002',
    patientName: 'Maria Garcia',
    type: 'Critical',
    message: 'High temperature detected - 38.5°C',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    read: false,
  },
  {
    id: 'A002',
    patientId: 'P002',
    patientName: 'Maria Garcia',
    type: 'Critical',
    message: 'Low SpO₂ level - 91%',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: false,
  },
  {
    id: 'A003',
    patientId: 'P005',
    patientName: 'David Brown',
    type: 'Warning',
    message: 'Elevated heart rate - 80 bpm',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    read: true,
  },
  {
    id: 'A004',
    patientId: 'P003',
    patientName: 'Robert Smith',
    type: 'Info',
    message: 'Vitals returning to normal range',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true,
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'NOT001',
    type: 'alert',
    title: 'Critical Alert',
    message: 'Patient Maria Garcia requires immediate attention',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    read: false,
  },
  {
    id: 'NOT002',
    type: 'update',
    title: 'Patient Update',
    message: 'Robert Smith vitals showing improvement',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    read: false,
  },
  {
    id: 'NOT003',
    type: 'system',
    title: 'System Maintenance',
    message: 'Scheduled maintenance tonight at 2:00 AM',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: 'NOT004',
    type: 'alert',
    title: 'Medication Reminder',
    message: 'Time to administer medication for P001',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: 'NOT005',
    type: 'update',
    title: 'New Patient Assigned',
    message: 'Jennifer Lee has been assigned to your care',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
  },
];

export const mockMedicalReports: MedicalReport[] = [
  {
    id: 'R001',
    title: 'Patient Summary Report',
    patientId: 'P001',
    patientName: 'John Anderson',
    reportType: 'Summary',
    status: 'Completed',
    generatedDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
    assignedDoctor: 'Dr. Sarah Johnson',
    content: {
      vitalSummary: 'Heart rate: 72 bpm, SpO₂: 98%, Temperature: 36.8°C',
      criticalObservations: 'No critical observations',
      recoveryIndicators: 'Stable vitals',
      recommendations: 'Continue monitoring',
    },
  },
  {
    id: 'R002',
    title: 'Patient Analysis Report',
    patientId: 'P002',
    patientName: 'Maria Garcia',
    reportType: 'Analysis',
    status: 'Pending',
    generatedDate: new Date(Date.now() - 12 * 60 * 60 * 1000),
    assignedDoctor: 'Dr. Sarah Johnson',
    content: {
      vitalSummary: 'Heart rate: 95 bpm, SpO₂: 92%, Temperature: 38.2°C',
      criticalObservations: 'High temperature and low SpO₂',
      recoveryIndicators: 'Critical condition',
      recommendations: 'Immediate medical attention required',
    },
  },
  {
    id: 'R003',
    title: 'Patient Trends Report',
    patientId: 'P003',
    patientName: 'Robert Smith',
    reportType: 'Trends',
    status: 'Completed',
    generatedDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
    assignedDoctor: 'Dr. Michael Chen',
    content: {
      vitalSummary: 'Heart rate: 68 bpm, SpO₂: 96%, Temperature: 36.7°C',
      criticalObservations: 'No critical observations',
      recoveryIndicators: 'Stable vitals',
      recommendations: 'Continue monitoring',
    },
  },
  {
    id: 'R004',
    title: 'Patient Diagnostic Report',
    patientId: 'P004',
    patientName: 'Lisa Thompson',
    reportType: 'Diagnostic',
    status: 'Completed',
    generatedDate: new Date(Date.now() - 48 * 60 * 60 * 1000),
    assignedDoctor: 'Dr. Sarah Johnson',
    content: {
      vitalSummary: 'Heart rate: 65 bpm, SpO₂: 99%, Temperature: 36.6°C',
      criticalObservations: 'No critical observations',
      recoveryIndicators: 'Stable vitals',
      recommendations: 'Continue monitoring',
    },
  },
  {
    id: 'R005',
    title: 'Patient Summary Report',
    patientId: 'P005',
    patientName: 'David Brown',
    reportType: 'Summary',
    status: 'Completed',
    generatedDate: new Date(Date.now() - 72 * 60 * 60 * 1000),
    assignedDoctor: 'Dr. Michael Chen',
    content: {
      vitalSummary: 'Heart rate: 78 bpm, SpO₂: 95%, Temperature: 37.2°C',
      criticalObservations: 'Elevated heart rate',
      recoveryIndicators: 'Warning condition',
      recommendations: 'Monitor vitals closely',
    },
  },
  {
    id: 'R006',
    title: 'Patient Update Report',
    patientId: 'P006',
    patientName: 'Jennifer Lee',
    reportType: 'Summary',
    status: 'Pending',
    generatedDate: new Date(Date.now() - 96 * 60 * 60 * 1000),
    assignedDoctor: 'Dr. Sarah Johnson',
    content: {
      vitalSummary: 'Heart rate: 70 bpm, SpO₂: 98%, Temperature: 36.8°C',
      criticalObservations: 'No critical observations',
      recoveryIndicators: 'Stable vitals',
      recommendations: 'Continue monitoring',
    },
  },
];

// Generate live vital history for graphs (last 30 minutes)
export const generateLiveVitalsHistory = (patientId: string) => {
  const baseVitals = mockDailyVitals[patientId]?.afternoon || {
    heartRate: 75,
    spo2: 97,
    temperature: 37.0,
  };

  const history = [];
  const now = Date.now();
  
  for (let i = 30; i >= 0; i--) {
    const timestamp = new Date(now - i * 60 * 1000); // Every minute
    
    // Add some realistic variation
    const heartRate = baseVitals.heartRate + (Math.random() - 0.5) * 8;
    const spo2 = Math.min(100, baseVitals.spo2 + (Math.random() - 0.5) * 3);
    const temperature = baseVitals.temperature + (Math.random() - 0.5) * 0.3;
    
    history.push({
      timestamp,
      heartRate: Math.round(heartRate),
      spo2: Math.round(spo2),
      temperature: Math.round(temperature * 10) / 10,
    });
  }
  
  return history;
};

export const getVitalStatus = (
  vitalType: 'heartRate' | 'spo2' | 'temperature',
  value: number
): 'stable' | 'warning' | 'critical' => {
  switch (vitalType) {
    case 'heartRate':
      if (value < 60 || value > 100) return 'critical';
      if (value < 65 || value > 90) return 'warning';
      return 'stable';
    
    case 'spo2':
      if (value < 92) return 'critical';
      if (value < 95) return 'warning';
      return 'stable';
    
    case 'temperature':
      if (value < 36.0 || value > 38.0) return 'critical';
      if (value < 36.5 || value > 37.5) return 'warning';
      return 'stable';
    
    default:
      return 'stable';
  }
};

// Mock Medications
export const mockMedications: Medication[] = [
  {
    id: 'MED001',
    patientId: 'P001',
    patientName: 'John Anderson',
    medicineName: 'Amlodipine',
    dosage: '5mg (1 tablet)',
    frequency: 'Once Daily',
    timeSlots: ['Morning'],
    duration: 30,
    prescribedBy: 'Dr. Sarah Johnson',
    prescribedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
    notes: 'For hypertension management',
  },
  {
    id: 'MED002',
    patientId: 'P002',
    patientName: 'Maria Garcia',
    medicineName: 'Azithromycin',
    dosage: '500mg (1 tablet)',
    frequency: 'Once Daily',
    timeSlots: ['Morning'],
    duration: 5,
    prescribedBy: 'Dr. Sarah Johnson',
    prescribedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    notes: 'Antibiotic for pneumonia',
  },
  {
    id: 'MED003',
    patientId: 'P002',
    patientName: 'Maria Garcia',
    medicineName: 'Paracetamol',
    dosage: '500mg (2 tablets)',
    frequency: 'Thrice Daily',
    timeSlots: ['Morning', 'Afternoon', 'Night'],
    duration: 7,
    prescribedBy: 'Dr. Sarah Johnson',
    prescribedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    notes: 'For fever management',
  },
  {
    id: 'MED004',
    patientId: 'P003',
    patientName: 'Robert Smith',
    medicineName: 'Ibuprofen',
    dosage: '400mg (1 tablet)',
    frequency: 'Twice Daily',
    timeSlots: ['Morning', 'Night'],
    duration: 5,
    prescribedBy: 'Dr. Michael Chen',
    prescribedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    notes: 'Post-operative pain management',
  },
  {
    id: 'MED005',
    patientId: 'P005',
    patientName: 'David Brown',
    medicineName: 'Aspirin',
    dosage: '75mg (1 tablet)',
    frequency: 'Once Daily',
    timeSlots: ['Morning'],
    duration: 90,
    prescribedBy: 'Dr. Michael Chen',
    prescribedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 85 * 24 * 60 * 60 * 1000),
    notes: 'Blood thinner post heart attack',
  },
  {
    id: 'MED006',
    patientId: 'P005',
    patientName: 'David Brown',
    medicineName: 'Atorvastatin',
    dosage: '20mg (1 tablet)',
    frequency: 'Once Daily',
    timeSlots: ['Night'],
    duration: 90,
    prescribedBy: 'Dr. Michael Chen',
    prescribedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 85 * 24 * 60 * 60 * 1000),
    notes: 'Cholesterol management',
  },
  {
    id: 'MED007',
    patientId: 'P006',
    patientName: 'Jennifer Lee',
    medicineName: 'Metformin',
    dosage: '500mg (1 tablet)',
    frequency: 'Twice Daily',
    timeSlots: ['Morning', 'Night'],
    duration: 180,
    prescribedBy: 'Dr. Sarah Johnson',
    prescribedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 170 * 24 * 60 * 60 * 1000),
    notes: 'Diabetes management - take with meals',
  },
];

// Mock Medication Administration Records
export const mockMedicationAdministration: MedicationAdministration[] = [
  // Today's administrations for P001
  {
    id: 'ADM001',
    medicationId: 'MED001',
    patientId: 'P001',
    timeSlot: 'Morning',
    scheduledDate: new Date(),
    administeredBy: 'Emily Chen',
    administeredAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'Given',
    notes: 'Patient stable after administration',
  },
  // Today's administrations for P002
  {
    id: 'ADM002',
    medicationId: 'MED002',
    patientId: 'P002',
    timeSlot: 'Morning',
    scheduledDate: new Date(),
    administeredBy: 'Emily Chen',
    administeredAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'Given',
  },
  {
    id: 'ADM003',
    medicationId: 'MED003',
    patientId: 'P002',
    timeSlot: 'Morning',
    scheduledDate: new Date(),
    administeredBy: 'Emily Chen',
    administeredAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'Given',
  },
  {
    id: 'ADM004',
    medicationId: 'MED003',
    patientId: 'P002',
    timeSlot: 'Afternoon',
    scheduledDate: new Date(),
    status: 'Pending',
  },
  {
    id: 'ADM005',
    medicationId: 'MED003',
    patientId: 'P002',
    timeSlot: 'Night',
    scheduledDate: new Date(),
    status: 'Pending',
  },
  // Today's administrations for P003
  {
    id: 'ADM006',
    medicationId: 'MED004',
    patientId: 'P003',
    timeSlot: 'Morning',
    scheduledDate: new Date(),
    administeredBy: 'James Wilson',
    administeredAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    status: 'Given',
  },
  {
    id: 'ADM007',
    medicationId: 'MED004',
    patientId: 'P003',
    timeSlot: 'Night',
    scheduledDate: new Date(),
    status: 'Pending',
  },
  // Today's administrations for P005
  {
    id: 'ADM008',
    medicationId: 'MED005',
    patientId: 'P005',
    timeSlot: 'Morning',
    scheduledDate: new Date(),
    administeredBy: 'Emily Chen',
    administeredAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'Given',
  },
  {
    id: 'ADM009',
    medicationId: 'MED006',
    patientId: 'P005',
    timeSlot: 'Night',
    scheduledDate: new Date(),
    status: 'Pending',
  },
  // Today's administrations for P006
  {
    id: 'ADM010',
    medicationId: 'MED007',
    patientId: 'P006',
    timeSlot: 'Morning',
    scheduledDate: new Date(),
    administeredBy: 'James Wilson',
    administeredAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'Given',
  },
  {
    id: 'ADM011',
    medicationId: 'MED007',
    patientId: 'P006',
    timeSlot: 'Night',
    scheduledDate: new Date(),
    status: 'Pending',
  },
];