import { Patient } from '../types/patient';
import { PatientFormData } from '../schemas/patientSchema';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).substr(2, 9);

const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    nama: 'Ahmad Wijaya',
    nik: '3201234567890123',
    diagnosaMasuk: 'Pneumonia',
    tanggalMasuk: '2024-01-15',
    dokterPenanggungJawab: 'Dr. Sarah Johnson',
    ruangan: 'VIP A-101',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    nama: 'Siti Nurhaliza',
    nik: '3301234567890124',
    diagnosaMasuk: 'Diabetes Mellitus Type 2',
    tanggalMasuk: '2024-01-14',
    dokterPenanggungJawab: 'Dr. Michael Chen',
    ruangan: 'Kelas 1-205',
    createdAt: '2024-01-14T14:20:00Z'
  },
  {
    id: '3',
    nama: 'Budi Santoso',
    nik: '3101234567890125',
    diagnosaMasuk: 'Appendicitis',
    tanggalMasuk: '2024-01-13',
    dokterPenanggungJawab: 'Dr. Lisa Wang',
    ruangan: 'Kelas 2-301',
    createdAt: '2024-01-13T08:45:00Z'
  },
  {
    id: '4',
    nama: 'Maya Sari',
    nik: '3501234567890126',
    diagnosaMasuk: 'Hypertension',
    tanggalMasuk: '2024-01-12',
    dokterPenanggungJawab: 'Dr. James Wilson',
    ruangan: 'VIP B-202',
    createdAt: '2024-01-12T16:15:00Z'
  },
  {
    id: '5',
    nama: 'Rio Pratama',
    nik: '3601234567890127',
    diagnosaMasuk: 'Gastroenteritis',
    tanggalMasuk: '2024-01-11',
    dokterPenanggungJawab: 'Dr. Amanda Smith',
    ruangan: 'Kelas 1-108',
    createdAt: '2024-01-11T11:30:00Z'
  }
];

let patients = [...MOCK_PATIENTS];

export const mockPatients = async (): Promise<Patient[]> => {
  await delay(500);
  return [...patients];
};

export const createPatient = async (patientData: Omit<Patient, 'id' | 'createdAt'>): Promise<Patient> => {
  await delay(300);
  
  const newPatient: Patient = {
    ...patientData,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  
  patients.unshift(newPatient);
  return newPatient;
};