import { create } from 'zustand';
import { Patient } from '../types/patient';
import { PatientFormData } from '../schemas/patientSchema';
import { mockPatients, createPatient } from '../services/patientService';

// Interface untuk state store kita
interface PatientState {
  // Data
  patients: Patient[];
  loading: boolean;
  error: string | null;
  
  // Filter dan sorting
  searchTerm: string;
  sortBy: 'nama' | 'tanggalMasuk';
  sortOrder: 'asc' | 'desc';
  currentPage: number;
  
  // Actions (fungsi-fungsi untuk mengubah state)
  loadPatients: () => Promise<void>;
  addPatient: (patient: PatientFormData) => Promise<void>;
  setSearchTerm: (term: string) => void;
  setSortBy: (field: 'nama' | 'tanggalMasuk') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setCurrentPage: (page: number) => void;
  
  // Computed values (nilai yang dihitung dari state)
  getFilteredPatients: () => Patient[];
  getTotalPages: () => number;
  getCurrentPagePatients: () => Patient[];
}

const ITEMS_PER_PAGE = 10;

// Membuat store dengan Zustand
export const usePatientStore = create<PatientState>((set, get) => ({
  // Initial state (nilai awal)
  patients: [],
  loading: false,
  error: null,
  searchTerm: '',
  sortBy: 'tanggalMasuk',
  sortOrder: 'desc',
  currentPage: 1,

  // Action untuk memuat data pasien
  loadPatients: async () => {
    set({ loading: true, error: null });
    try {
      const data = await mockPatients();
      set({ patients: data, loading: false });
    } catch (error) {
      set({ 
        error: 'Gagal memuat data pasien', 
        loading: false 
      });
    }
  },

  // Action untuk menambah pasien baru
  addPatient: async (patientData: PatientFormData) => {
    try {
      const newPatient = await createPatient(patientData);
      // Menambahkan pasien baru ke awal array
      set(state => ({
        patients: [newPatient, ...state.patients]
      }));
    } catch (error) {
      set({ error: 'Gagal menambah pasien' });
      throw error;
    }
  },

  // Actions untuk mengubah filter dan sorting
  setSearchTerm: (term: string) => {
    set({ searchTerm: term, currentPage: 1 });
  },

  setSortBy: (field: 'nama' | 'tanggalMasuk') => {
    const currentSortBy = get().sortBy;
    const currentSortOrder = get().sortOrder;
    
    // Jika field yang sama diklik, balik urutan
    if (currentSortBy === field) {
      set({ sortOrder: currentSortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      set({ sortBy: field, sortOrder: 'asc' });
    }
  },

  setSortOrder: (order: 'asc' | 'desc') => {
    set({ sortOrder: order });
  },

  setCurrentPage: (page: number) => {
    set({ currentPage: page });
  },

  // Computed value: mendapatkan pasien yang sudah difilter dan disort
  getFilteredPatients: () => {
    const { patients, searchTerm, sortBy, sortOrder } = get();
    
    // Filter berdasarkan pencarian
    let filtered = patients.filter(patient => {
      const searchLower = searchTerm.toLowerCase();
      return patient.nama.toLowerCase().includes(searchLower) ||
             patient.nik.includes(searchTerm);
    });

    // Sort berdasarkan field yang dipilih
    filtered.sort((a, b) => {
      if (sortBy === 'nama') {
        const comparison = a.nama.localeCompare(b.nama);
        return sortOrder === 'asc' ? comparison : -comparison;
      } else {
        const dateA = new Date(a.tanggalMasuk).getTime();
        const dateB = new Date(b.tanggalMasuk).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      }
    });

    return filtered;
  },

  // Computed value: mendapatkan total halaman
  getTotalPages: () => {
    const filteredPatients = get().getFilteredPatients();
    return Math.ceil(filteredPatients.length / ITEMS_PER_PAGE);
  },

  // Computed value: mendapatkan pasien untuk halaman saat ini
  getCurrentPagePatients: () => {
    const { currentPage } = get();
    const filteredPatients = get().getFilteredPatients();
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredPatients.slice(startIndex, endIndex);
  },
}));