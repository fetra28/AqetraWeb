// Indonesia di akar situs, Inggris di bawah /en. Teks ditulis berdampingan: t('Indonesia', 'English').
export type Bahasa = 'id' | 'en';
export type Teks = Record<Bahasa, string>;

export const jalurBahasa = () => [{ params: { lang: undefined } }, { params: { lang: 'en' } }];

export const pakaiBahasa = ({ pathname }: { pathname: string }) => {
  const bhs: Bahasa = /^\/en(\/|$)/.test(pathname) ? 'en' : 'id';
  // Alamat halaman tanpa awalan bahasa dan tanpa garis miring penutup.
  const asal = (bhs === 'en' ? pathname.slice(3) : pathname).replace(/\/$/, '') || '/';
  const ke = (path: string, tujuan: Bahasa = bhs) => (tujuan === 'id' ? path : path === '/' ? '/en' : `/en${path}`);
  const t = <T>(id: T, en: T): T => (bhs === 'en' ? en : id);
  return { bhs, asal, ke, t };
};
