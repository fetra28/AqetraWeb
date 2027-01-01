// Posisi card terhadap card aktif: 0 di depan, negatif di kiri, positif di kanan.
export const posisiTumpukan = (index: number, aktif: number, jumlah: number) => {
  const jarak = (index - aktif + jumlah) % jumlah;
  const posisi = jarak > jumlah / 2 ? jarak - jumlah : jarak;
  // Pada jumlah genap, card tepat di seberang tidak punya pasangan, jadi disembunyikan agar kiri dan kanan seimbang.
  const sembunyi = Math.abs(posisi) > 2 || (jumlah > 2 && jarak === jumlah / 2);
  return { posisi, sembunyi };
};
