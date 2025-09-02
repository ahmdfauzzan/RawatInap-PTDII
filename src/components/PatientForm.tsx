import React, { useState } from 'react';
import { PatientFormData, validatePatientForm } from '../schemas/patientSchema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
import { usePatientStore } from '../store/patientStore';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface PatientFormProps {
  onCancel: () => void;
}

const DOCTORS = [
  { value: 'Dr. Sarah Johnson', label: 'Dr. Sarah Johnson - Spesialis Paru' },
  { value: 'Dr. Michael Chen', label: 'Dr. Michael Chen - Spesialis Dalam' },
  { value: 'Dr. Lisa Wang', label: 'Dr. Lisa Wang - Spesialis Bedah' },
  { value: 'Dr. James Wilson', label: 'Dr. James Wilson - Spesialis Jantung' },
  { value: 'Dr. Amanda Smith', label: 'Dr. Amanda Smith - Spesialis Pencernaan' },
];

const ROOMS = [
  { value: 'VIP A-101', label: 'VIP A-101' },
  { value: 'VIP A-102', label: 'VIP A-102' },
  { value: 'VIP B-201', label: 'VIP B-201' },
  { value: 'VIP B-202', label: 'VIP B-202' },
  { value: 'Kelas 1-105', label: 'Kelas 1-105' },
  { value: 'Kelas 1-106', label: 'Kelas 1-106' },
  { value: 'Kelas 1-205', label: 'Kelas 1-205' },
  { value: 'Kelas 2-301', label: 'Kelas 2-301' },
  { value: 'Kelas 2-302', label: 'Kelas 2-302' },
];

export const PatientForm: React.FC<PatientFormProps> = ({ onCancel }) => {
  // Menggunakan Zustand store
  const addPatient = usePatientStore(state => state.addPatient);
  
  // Local state untuk form dan loading
  const [formData, setFormData] = useState<PatientFormData>({
    nama: '',
    nik: '',
    diagnosaMasuk: '',
    tanggalMasuk: '',
    dokterPenanggungJawab: '',
    ruangan: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Hapus error jika user mulai mengetik
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Handler untuk select components
  const handleSelectChange = (name: keyof PatientFormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Hapus error jika user mulai memilih
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi menggunakan Zod
    const validation = validatePatientForm(formData);
    
    if (!validation.success) {
      // Konversi error Zod ke format yang mudah digunakan
      const newErrors: Record<string, string> = {};
      validation.error.errors.forEach((error) => {
        if (error.path[0]) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      // Menggunakan store action untuk menambah pasien
      await addPatient(validation.data);
      
      // Reset form setelah berhasil
      setFormData({
        nama: '',
        nik: '',
        diagnosaMasuk: '',
        tanggalMasuk: '',
        dokterPenanggungJawab: '',
        ruangan: '',
      });
      setErrors({});
      
      // Kembali ke halaman list
      onCancel();
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center">
          <AlertCircle className="w-6 h-6 text-blue-600 mr-2" />
          Formulir Pasien Masuk
        </CardTitle>
        <CardDescription>
          Silakan lengkapi data pasien yang akan dirawat inap dengan benar
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Nama Lengkap *"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap pasien"
                error={errors.nama}
              />
            </div>

            <div>
              <Input
                label="NIK (Nomor Induk Kependudukan) *"
                name="nik"
                value={formData.nik}
                onChange={handleChange}
                placeholder="Contoh: 3201234567890123"
                maxLength={16}
                error={errors.nik}
              />
            </div>

            <div>
              <Input
                label="Tanggal Masuk *"
                name="tanggalMasuk"
                type="date"
                value={formData.tanggalMasuk}
                onChange={handleChange}
                max={new Date().toISOString().split('T')[0]}
                error={errors.tanggalMasuk}
              />
            </div>

            <div className="md:col-span-2">
              <Input
                label="Diagnosa Masuk *"
                name="diagnosaMasuk"
                value={formData.diagnosaMasuk}
                onChange={handleChange}
                placeholder="Masukkan diagnosa awal"
                error={errors.diagnosaMasuk}
              />
            </div>

            <div>
              <Select
                label="Dokter Penanggung Jawab *"
                value={formData.dokterPenanggungJawab}
                onChange={(value) => handleSelectChange('dokterPenanggungJawab', value)}
                options={DOCTORS}
                placeholder="Pilih dokter penanggung jawab"
                error={errors.dokterPenanggungJawab}
              />
            </div>

            <div>
              <Select
                label="Ruangan *"
                value={formData.ruangan}
                onChange={(value) => handleSelectChange('ruangan', value)}
                options={ROOMS}
                placeholder="Pilih ruangan rawat inap"
                error={errors.ruangan}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button type="submit" disabled={loading} className="flex-1 sm:flex-none">
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Menyimpan...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Simpan Data Pasien
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={loading}
              className="flex-1 sm:flex-none"
            >
              Batal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};