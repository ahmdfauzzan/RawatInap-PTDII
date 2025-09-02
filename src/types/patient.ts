export interface Patient {
  id: string;
  nama: string;
  nik: string;
  diagnosaMasuk: string;
  tanggalMasuk: string;
  dokterPenanggungJawab: string;
  ruangan: string;
  createdAt: string;
}

export interface FormErrors {
  nama?: string;
  nik?: string;
  diagnosaMasuk?: string;
  tanggalMasuk?: string;
  dokterPenanggungJawab?: string;
  ruangan?: string;
}