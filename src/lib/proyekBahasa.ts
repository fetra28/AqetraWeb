import { getCollection } from 'astro:content';
import type { Bahasa } from './bahasa';
import { filterPublishedProjects } from './projects';

// Proyek terbit dengan teks sesuai bahasa. Proyek tanpa terjemahan tetap tampil dalam bahasa Indonesia.
// shortcut: alt dan keterangan galeri belum diterjemahkan, tambahkan ke teksProyek saat galeri mulai dipakai.
export const ambilProyek = async (bhs: Bahasa) => {
  const terbit = filterPublishedProjects(await getCollection('projects'));
  if (bhs === 'id') return terbit;
  const terjemahan = new Map((await getCollection('projectsEn')).map((e) => [e.id, e.data]));
  return terbit.map((p) => ({
    ...p,
    data: { ...p.data, ...terjemahan.get(p.data.slug), year: p.data.year.replace('Sekarang', 'Present') },
  }));
};
