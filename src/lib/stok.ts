export const stokAwal = 120;

// Simulasi untuk ilustrasi pesanan di landing page.
export const hitungStok = (jumlah: number) => {
  const sisa = stokAwal - jumlah;
  if (sisa < 0)
    return { sisa: 0, stok: `Kurang ${-sisa} dus`, perubahan: `Stok ${stokAwal}, kurang ${-sisa} dus`, status: `Perlu beli ${-sisa} dus lagi` };
  return {
    sisa,
    stok: `${sisa} dus tersisa`,
    perubahan: `Stok ${stokAwal} menjadi ${sisa} dus`,
    status: sisa <= 20 ? 'Siap kirim Kamis, stok menipis' : 'Siap kirim Kamis',
  };
};
