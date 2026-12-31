import { kontak } from './situs.ts';

export const pesanAwal = {
  umum: 'Halo Aqetra Dev, saya ingin berdiskusi tentang kebutuhan sistem di bisnis kami.',
  konsultasi: 'Halo Aqetra Dev, saya ingin menjadwalkan diskusi mengenai rencana pengembangan sistem.',
  proyek: 'Halo Aqetra Dev, saya ingin meminta informasi lebih lanjut mengenai proyek dan kapabilitas tim Anda.',
};

// toWellFormed: maxlength bisa memotong emoji (surrogate pair) di tengah, mencegah URIError pada encodeURIComponent.
export const tautanWa = (pesan: string, nomor = kontak.whatsapp) => {
  const bersih = nomor.replace(/\D/g, '');
  if (!bersih) return '';
  return `https://wa.me/${bersih}?text=${encodeURIComponent(pesan.toWellFormed())}`;
};

export const tautanMailto = (subjek: string, isi: string, email = kontak.email) => {
  if (!email) return '';
  const s = encodeURIComponent(subjek.toWellFormed());
  const b = encodeURIComponent(isi.toWellFormed());
  return `mailto:${email}?subject=${s}&body=${b}`;
};

export interface IsianProyek {
  nama: string;
  perusahaan: string;
  kontakPengirim: string;
  jenisProyek: string;
  kebutuhan: string;
  anggaran?: string;
  targetWaktu?: string;
}

export const susunPesan = (isian: IsianProyek) => {
  const baris = [
    `Halo Aqetra Dev, saya ${isian.nama.trim()} dari ${isian.perusahaan.trim()}.`,
    '',
    `Kontak: ${isian.kontakPengirim.trim()}`,
    `Jenis proyek: ${isian.jenisProyek}`,
    `Kebutuhan: ${isian.kebutuhan.trim()}`,
  ];
  if (isian.anggaran?.trim()) baris.push(`Perkiraan anggaran: ${isian.anggaran.trim()}`);
  if (isian.targetWaktu?.trim()) baris.push(`Target waktu: ${isian.targetWaktu.trim()}`);
  return baris.join('\n');
};
