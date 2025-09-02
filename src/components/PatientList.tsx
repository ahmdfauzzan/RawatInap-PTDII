import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/Table';
import { Search, ArrowUpDown, Plus, Users } from 'lucide-react';
import { usePatientStore } from '../store/patientStore';

interface PatientListProps {
  onAddPatient: () => void;
}

export const PatientList: React.FC<PatientListProps> = ({ onAddPatient }) => {
  // Menggunakan Zustand store - lebih sederhana!
  const {
    loading,
    error,
    searchTerm,
    sortBy,
    sortOrder,
    currentPage,
    setSearchTerm,
    setSortBy,
    setCurrentPage,
    getFilteredPatients,
    getTotalPages,
    getCurrentPagePatients,
  } = usePatientStore();

  // Mendapatkan data yang sudah diproses
  const filteredPatients = getFilteredPatients();
  const totalPages = getTotalPages();
  const patients = getCurrentPagePatients();

  // Fungsi untuk sorting (disederhanakan)
  const handleSort = (field: 'nama' | 'tanggalMasuk') => {
    setSortBy(field);
  };

  // Fungsi untuk format tanggal
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  if (error) {
    return (
      <Card>
        <CardContent className="text-center py-12 p-6">
          <div className="text-red-600 text-lg font-semibold mb-2">Terjadi Kesalahan</div>
          <p className="text-gray-600">{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Muat Ulang
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Daftar Pasien Aktif</h2>
          <p className="text-gray-600">
            {loading ? 'Memuat data...' : `${filteredPatients.length} pasien rawat inap`}
          </p>
        </div>
        <Button onClick={onAddPatient} className="w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Tambah Pasien
        </Button>
      </div>

      <Card>
        <CardHeader className="border-b">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Cari berdasarkan nama atau NIK..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSort('nama')}
                className="whitespace-nowrap"
              >
                <ArrowUpDown className="w-4 h-4 mr-1" />
                Nama {sortBy === 'nama' && (sortOrder === 'asc' ? '↑' : '↓')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSort('tanggalMasuk')}
                className="whitespace-nowrap"
              >
                <ArrowUpDown className="w-4 h-4 mr-1" />
                Tanggal {sortBy === 'tanggalMasuk' && (sortOrder === 'asc' ? '↑' : '↓')}
              </Button>
            </div>
          </div>
        </CardHeader>

        {loading ? (
          <CardContent className="p-12 pt-6">
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
            <p className="text-center text-gray-600 mt-4">Memuat data pasien...</p>
          </CardContent>
        ) : filteredPatients.length === 0 ? (
          <CardContent className="p-12 pt-6 text-center">
            <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {searchTerm ? 'Tidak ada pasien yang ditemukan' : 'Belum ada pasien'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm
                ? `Tidak ada pasien yang sesuai dengan pencarian "${searchTerm}"`
                : 'Belum ada pasien yang dirawat inap saat ini'
              }
            </p>
            {!searchTerm && (
              <Button onClick={onAddPatient}>
                <Plus className="w-4 h-4 mr-2" />
                Tambah Pasien Pertama
              </Button>
            )}
          </CardContent>
        ) : (
          <>
            <CardContent className="p-0 pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Pasien</TableHead>
                    <TableHead>NIK</TableHead>
                    <TableHead className="hidden md:table-cell">Diagnosa</TableHead>
                    <TableHead>Tanggal Masuk</TableHead>
                    <TableHead className="hidden lg:table-cell">Dokter</TableHead>
                    <TableHead className="hidden sm:table-cell">Ruangan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell>
                        <div className="font-medium text-gray-900">{patient.nama}</div>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {patient.nik}
                      </TableCell>
                      <TableCell className="text-gray-600 hidden md:table-cell">
                        {patient.diagnosaMasuk}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {formatDate(patient.tanggalMasuk)}
                      </TableCell>
                      <TableCell className="text-gray-600 hidden lg:table-cell">
                        {patient.dokterPenanggungJawab}
                      </TableCell>
                      <TableCell className="text-gray-600 hidden sm:table-cell">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {patient.ruangan}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>

            {totalPages > 1 && (
              <CardContent className="border-t pt-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Halaman {currentPage} dari {totalPages}
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Sebelumnya
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Selanjutnya
                    </Button>
                  </div>
                </div>
              </CardContent>
            )}
          </>
        )}
      </Card>
    </div>
  );
};