import { z } from 'zod';

// Schema untuk validasi form pasien
export const patientFormSchema = z.object({
  nama: z
    .string()
    .min(1, 'Nama tidak boleh kosong')
    .min(2, 'Nama minimal 2 karakter')
    .max(100, 'Nama maksimal 100 karakter')
    .regex(/^[a-zA-Z\s]+$/, 'Nama hanya boleh berisi huruf dan spasi'),
  
  nik: z
    .string()
    .min(1, 'NIK tidak boleh kosong')
    .length(16, 'NIK harus tepat 16 digit')
    .regex(/^\d+$/, 'NIK hanya boleh berisi angka'),
  
  diagnosaMasuk: z
    .string()
    .min(1, 'Diagnosa tidak boleh kosong')
    .min(3, 'Diagnosa minimal 3 karakter')
    .max(200, 'Diagnosa maksimal 200 karakter'),
  
  tanggalMasuk: z
    .string()
    .min(1, 'Tanggal masuk harus diisi')
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate <= today;
    }, 'Tanggal masuk tidak boleh di masa depan'),
  
  dokterPenanggungJawab: z
    .string()
    .min(1, 'Pilih dokter penanggung jawab'),
  
  ruangan: z
    .string()
    .min(1, 'Pilih ruangan rawat inap'),
});

// Type yang dihasilkan dari schema
export type PatientFormData = z.infer<typeof patientFormSchema>;

// Fungsi helper untuk validasi
export const validatePatientForm = (data: unknown) => {
  return patientFormSchema.safeParse(data);
};