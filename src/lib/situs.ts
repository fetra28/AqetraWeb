// Konfigurasi terpusat Aqetra Dev.
// Selama data kontak penting belum terisi, situs berjalan dalam mode draf dan tidak diindeks mesin pencari.

export const studio = {
  nama: 'Aqetra Dev',
  kategori: 'Software Development Studio & Technology Solutions',
  eyebrow: 'Software Development Studio — Indonesia',
  posisi:
    'Aqetra Dev membantu bisnis membangun sistem digital yang sesuai dengan kebutuhan operasional mereka, melalui pendekatan analisis, rekayasa perangkat lunak, dan pengembangan teknologi yang terstruktur.',
  lokasi: 'Banjarmasin, Kalimantan Selatan, Indonesia',
  kota: 'Banjarmasin, Kalimantan Selatan',
};

export const kontak = {
  whatsapp: '', // Format internasional tanpa + atau spasi, contoh: '6281234567890'
  cal: '', // Tautan resmi Cal.com, contoh: 'https://cal.com/aqetradev/konsultasi'
  email: 'aqetradev@gmail.com',
  lokasi: studio.kota,
};

// Mode draf aktif otomatis jika WhatsApp belum dikonfigurasi.
export const draf = !kontak.whatsapp;

export const navigasi = [
  { label: 'Beranda', href: '/' },
  { label: 'Proyek', href: '/proyek' },
  { label: 'Keahlian', href: '/keahlian' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Kontak', href: '/kontak' },
] as const;

export interface TeamMember {
  nama: string;
  peran: string;
  keahlian: string[];
  foto?: string;
  tautan?: { label: string; url: string }[];
}

// Isi dengan profil anggota tim yang terverifikasi. Bagian tim otomatis disembunyikan di produksi jika kosong.
export const anggotaTim: TeamMember[] = [];

export const keahlianUtama = [
  {
    kode: '01',
    judul: 'Custom Business Software',
    ringkasan:
      'Merancang aplikasi operasional yang mengikuti aturan bisnis perusahaan, menggantikan pencatatan manual dan spreadsheet yang sulit dikendalikan.',
    manfaat: 'Mengurangi input berulang, menjaga konsistensi data antar divisi, dan mempercepat pengambilan keputusan.',
  },
  {
    kode: '02',
    judul: 'ERP & Operational Systems',
    ringkasan:
      'Membangun modul persediaan, pembelian, produksi, penjualan, hingga pemantauan keuangan secara bertahap sesuai skala dan prioritas usaha.',
    manfaat: 'Memberi visibilitas real-time terhadap stok, pesanan, dan arus operasional dari gudang hingga manajemen.',
  },
  {
    kode: '03',
    judul: 'Web Application Development',
    ringkasan:
      'Mengembangkan portal pelanggan, sistem persetujuan internal, dashboard manajemen, dan platform operasional berbasis web yang cepat dan aman.',
    manfaat: 'Memudahkan kolaborasi lintas cabang, mitra, dan tim tanpa ketergantungan pada perangkat tertentu.',
  },
  {
    kode: '04',
    judul: 'System Integration & Automation',
    ringkasan:
      'Menghubungkan aplikasi yang sudah dipakai — seperti akuntansi, marketplace, pembayaran, atau perangkat operasional — ke dalam satu alur data.',
    manfaat: 'Menghilangkan pekerjaan salin-tempel antar sistem dan meminimalkan kesalahan sinkronisasi data.',
  },
  {
    kode: '05',
    judul: 'Data Management & Reporting',
    ringkasan:
      'Menyusun struktur basis data yang rapi, audit trail yang jelas, serta laporan operasional otomatis yang siap digunakan manajemen.',
    manfaat: 'Laporan tersedia tepat waktu tanpa proses rekapitulasi manual yang memakan hari kerja.',
  },
  {
    kode: '06',
    judul: 'System Analysis & Architecture',
    ringkasan:
      'Memetakan proses bisnis, merumuskan spesifikasi kebutuhan, dan merancang arsitektur perangkat lunak sebelum baris kode pertama ditulis.',
    manfaat: 'Menghindari pemborosan fitur, menjaga skalabilitas jangka panjang, dan memastikan cakupan proyek terukur.',
  },
] as const;

export const prosesKerja = [
  {
    nomor: '01',
    tahap: 'Discovery & Business Analysis',
    deskripsi: 'Memahami alur kerja saat ini, kendala operasional, peran pengguna, dan prioritas bisnis.',
    deliverable: 'Dokumen ringkasan masalah, peta alur proses, dan prioritas modul.',
  },
  {
    nomor: '02',
    tahap: 'Requirements & System Planning',
    deskripsi: 'Menyusun cakupan fungsional, batasan sistem, tahapan rilis, serta estimasi jadwal dan biaya.',
    deliverable: 'Spesifikasi kebutuhan sistem, rencana tahapan, dan penawaran tertulis.',
  },
  {
    nomor: '03',
    tahap: 'Design & Architecture',
    deskripsi: 'Merancang struktur basis data, arsitektur integrasi, serta prototipe antarmuka yang mudah digunakan tim operasional.',
    deliverable: 'Rancangan arsitektur teknis, skema data, dan desain antarmuka.',
  },
  {
    nomor: '04',
    tahap: 'Development & Quality Assurance',
    deskripsi: 'Pengembangan bertahap disertai peninjauan berkala dan pengujian fungsional sebelum masuk tahap rilis.',
    deliverable: 'Versi uji coba berkala, laporan pengujian, dan kode sumber terstruktur.',
  },
  {
    nomor: '05',
    tahap: 'Deployment & Knowledge Transfer',
    deskripsi: 'Peluncuran sistem ke lingkungan produksi, migrasi data awal, serta pendampingan dan pelatihan pengguna.',
    deliverable: 'Sistem siap pakai di produksi, dokumentasi penggunaan, dan sesi pelatihan tim.',
  },
  {
    nomor: '06',
    tahap: 'Maintenance & Continuous Improvement',
    deskripsi: 'Pemantauan pascarilis, perbaikan kendala, dan pengembangan modul lanjutan mengikuti pertumbuhan bisnis.',
    deliverable: 'Dukungan pemeliharaan berkala dan peta pengembangan lanjutan.',
  },
] as const;

export const prinsipRekayasa = [
  {
    judul: 'Dimulai dari proses bisnis, bukan teknologi',
    deskripsi:
      'Setiap keputusan teknis berangkat dari bagaimana tim Anda benar-benar bekerja di lapangan, bukan dari tren framework atau template siap pakai.',
  },
  {
    judul: 'Arsitektur modular dan bertahap',
    deskripsi:
      'Sistem dapat dimulai dari modul paling mendesak lalu berkembang ke divisi lain tanpa harus membangun ulang fondasinya.',
  },
  {
    judul: 'Kejelasan data dan keamanan operasional',
    deskripsi:
      'Struktur data dirancang ketat agar mudah diaudit, minim duplikasi, dan menjaga kerahasiaan informasi bisnis perusahaan.',
  },
  {
    judul: 'Dokumentasi dan serah terima yang transparan',
    deskripsi:
      'Setiap tahap menghasilkan luaran tertulis yang dapat diperiksa bersama sehingga tidak ada ketergantungan sepihak yang tidak jelas.',
  },
] as const;

// Teknologi terverifikasi yang digunakan pada fondasi web studio ini.
// Teknologi proyek klien secara otomatis digabungkan dari studi kasus yang berstatus published: true.
export const teknologiFondasi = {
  Frontend: ['Astro', 'TypeScript', 'Semantic HTML & CSS'],
  Backend: ['Node.js'],
  Database: [] as string[],
  Infrastructure: ['Static Site Generation'],
  Integration: [] as string[],
  'Quality Assurance': ['TypeScript Strict Check', 'Node Test Runner'],
} as const;
