// Data pemilik. Selama kontak masih kosong, situs tampil sebagai draf dan tidak diindeks Google.
export const kontak = {
  whatsapp: '', // format internasional tanpa + atau spasi, misalnya 628xxxxxxxxxx
  cal: '', // tautan acara Cal.com, misalnya https://cal.com/nama/konsultasi
  email: 'aqetradev@gmail.com',
  lokasi: 'Banjarmasin, Kalimantan Selatan',
};

// Jawaban kosong hanya terlihat selama draf, lalu disembunyikan.
export const tanyaJawab = [
  {
    tanya: 'Bisakah UMKM mulai dari satu modul dulu?',
    jawab:
      'Bisa. Pilih satu kebutuhan yang paling mendesak, misalnya stok atau pesanan. Modul lain bisa ditambahkan kemudian.',
  },
  { tanya: 'Apakah data di Excel bisa dipindahkan ke sistem baru?', jawab: '' },
  { tanya: 'Siapa pemilik kode dan datanya setelah proyek selesai?', jawab: '' },
  { tanya: 'Apakah sistem custom cocok untuk usaha kecil, dan berapa kisaran biaya awalnya?', jawab: '' },
  { tanya: 'Bagaimana biaya dan pembayarannya dihitung?', jawab: '' },
  { tanya: 'Apakah sistem baru bisa terhubung dengan aplikasi yang sudah kami pakai?', jawab: '' },
  { tanya: 'Siapa yang menangani perbaikan setelah rilis?', jawab: '' },
];

export const draf = Object.values(kontak).some((nilai) => !nilai);
