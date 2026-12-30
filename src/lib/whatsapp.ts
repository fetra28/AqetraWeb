import { kontak } from './situs.ts';

export const pesanAwal = {
  umum: 'Halo Aqetra Dev, saya ingin berdiskusi tentang kebutuhan sistem di bisnis saya.',
  konsultasi: 'Halo Aqetra Dev, saya ingin menjadwalkan konsultasi tentang kebutuhan sistem di bisnis saya.',
  web: 'Halo Aqetra Dev, saya ingin berdiskusi tentang sistem web untuk bisnis saya.',
  erp: 'Halo Aqetra Dev, saya ingin berdiskusi tentang ERP untuk bisnis saya.',
  integrasi: 'Halo Aqetra Dev, saya ingin berdiskusi tentang integrasi sistem di bisnis saya.',
};

// Tanpa nomor, wa.me meminta pengguna memilih kontak, jadi tautan tetap bisa dicoba selama draf.
// toWellFormed: maxlength bisa memotong emoji di tengah, dan encodeURIComponent akan gagal karenanya.
export const tautanWa = (pesan: string, nomor = kontak.whatsapp) =>
  `https://wa.me/${nomor}?text=${encodeURIComponent(pesan.toWellFormed())}`;

// Selama tautan Cal.com kosong, tombol konsultasi memakai WhatsApp.
export const tautanKonsultasi = kontak.cal || tautanWa(pesanAwal.konsultasi);

export const susunPesan = (isian: { nama: string; usaha: string; layanan: string; kebutuhan: string }) =>
  `Halo Aqetra Dev, saya ${isian.nama.trim()} dari ${isian.usaha.trim()}.

Layanan: ${isian.layanan}
Kebutuhan: ${isian.kebutuhan.trim()}`;
