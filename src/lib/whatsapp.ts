import type { Bahasa } from './bahasa.ts';
import { kontak } from './situs.ts';

export const pesanAwal = {
  umum: {
    id: 'Halo Aqetra Dev, saya ingin berdiskusi tentang kebutuhan sistem di bisnis kami.',
    en: 'Hello Aqetra Dev, I would like to discuss the system needs of our business.',
  },
  konsultasi: {
    id: 'Halo Aqetra Dev, saya ingin menjadwalkan diskusi mengenai rencana pengembangan sistem.',
    en: 'Hello Aqetra Dev, I would like to schedule a discussion about a system development plan.',
  },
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

export const susunPesan = (isian: IsianProyek, bhs: Bahasa = 'id') => {
  const t = (id: string, en: string) => (bhs === 'en' ? en : id);
  const baris = [
    `${t('Halo Aqetra Dev, saya', 'Hello Aqetra Dev, I am')} ${isian.nama.trim()} ${t('dari', 'from')} ${isian.perusahaan.trim()}.`,
    '',
    `${t('Kontak', 'Contact')}: ${isian.kontakPengirim.trim()}`,
    `${t('Jenis proyek', 'Project type')}: ${isian.jenisProyek}`,
    `${t('Kebutuhan', 'Needs')}: ${isian.kebutuhan.trim()}`,
  ];
  if (isian.anggaran?.trim()) baris.push(`${t('Perkiraan anggaran', 'Estimated budget')}: ${isian.anggaran.trim()}`);
  if (isian.targetWaktu?.trim()) baris.push(`${t('Target waktu', 'Target timeline')}: ${isian.targetWaktu.trim()}`);
  return baris.join('\n');
};
