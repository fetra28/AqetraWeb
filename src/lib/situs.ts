// Konfigurasi terpusat Aqetra Dev.
// Selama data kontak penting belum terisi, situs berjalan dalam mode draf dan tidak diindeks mesin pencari.
import type { Teks } from './bahasa.ts';

export const studio = {
  nama: 'Aqetra Dev',
  kategori: 'Software Development Studio & Technology Solutions',
  eyebrow: 'Software Development Studio — Indonesia',
  posisi: {
    id: 'Aqetra Dev membantu bisnis membangun sistem digital yang sesuai dengan kebutuhan operasional mereka, melalui pendekatan analisis, rekayasa perangkat lunak, dan pengembangan teknologi yang terstruktur.',
    en: 'Aqetra Dev helps businesses build digital systems that fit the way they operate, through structured analysis, software engineering, and technology development.',
  },
  lokasi: {
    id: 'Banjarmasin, Kalimantan Selatan, Indonesia',
    en: 'Banjarmasin, South Kalimantan, Indonesia',
  },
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
  { label: { id: 'Beranda', en: 'Home' }, href: '/' },
  { label: { id: 'Proyek', en: 'Projects' }, href: '/proyek' },
  { label: { id: 'Keahlian', en: 'Expertise' }, href: '/keahlian' },
  { label: { id: 'Tentang Kami', en: 'About Us' }, href: '/tentang' },
  { label: { id: 'Kontak', en: 'Contact' }, href: '/kontak' },
] as const;

export interface TeamMember {
  nama: string;
  peran: Teks;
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
    ringkasan: {
      id: 'Merancang aplikasi operasional yang mengikuti aturan bisnis perusahaan, menggantikan pencatatan manual dan spreadsheet yang sulit dikendalikan.',
      en: 'We design operational applications that follow your business rules and replace manual records and spreadsheets that have become hard to control.',
    },
    manfaat: {
      id: 'Mengurangi input berulang, menjaga konsistensi data antar divisi, dan mempercepat pengambilan keputusan.',
      en: 'Less repeated data entry, consistent data across divisions, and faster decisions.',
    },
  },
  {
    kode: '02',
    judul: 'ERP & Operational Systems',
    ringkasan: {
      id: 'Membangun modul persediaan, pembelian, produksi, penjualan, hingga pemantauan keuangan secara bertahap sesuai skala dan prioritas usaha.',
      en: 'We build inventory, purchasing, production, sales, and financial monitoring modules in stages that match the scale and priorities of your business.',
    },
    manfaat: {
      id: 'Memberi visibilitas real-time terhadap stok, pesanan, dan arus operasional dari gudang hingga manajemen.',
      en: 'A real-time view of stock, orders, and operations from the warehouse to management.',
    },
  },
  {
    kode: '03',
    judul: 'Web Application Development',
    ringkasan: {
      id: 'Mengembangkan portal pelanggan, sistem persetujuan internal, dashboard manajemen, dan platform operasional berbasis web yang cepat dan aman.',
      en: 'We develop customer portals, internal approval systems, management dashboards, and web-based operational platforms that are fast and secure.',
    },
    manfaat: {
      id: 'Memudahkan kolaborasi lintas cabang, mitra, dan tim tanpa ketergantungan pada perangkat tertentu.',
      en: 'Branches, partners, and teams can work together without depending on a specific device.',
    },
  },
  {
    kode: '04',
    judul: 'System Integration & Automation',
    ringkasan: {
      id: 'Menghubungkan aplikasi yang sudah dipakai — seperti akuntansi, marketplace, pembayaran, atau perangkat operasional — ke dalam satu alur data.',
      en: 'We connect the applications you already use, such as accounting, marketplaces, payments, or operational devices, into one flow of data.',
    },
    manfaat: {
      id: 'Menghilangkan pekerjaan salin-tempel antar sistem dan meminimalkan kesalahan sinkronisasi data.',
      en: 'No more copying and pasting between systems, and fewer data synchronization errors.',
    },
  },
  {
    kode: '05',
    judul: 'Data Management & Reporting',
    ringkasan: {
      id: 'Menyusun struktur basis data yang rapi, audit trail yang jelas, serta laporan operasional otomatis yang siap digunakan manajemen.',
      en: 'We set up a well-organized database structure, a clear audit trail, and automated operational reports that management can use right away.',
    },
    manfaat: {
      id: 'Laporan tersedia tepat waktu tanpa proses rekapitulasi manual yang memakan hari kerja.',
      en: 'Reports are ready on time, without manual recaps that take up working days.',
    },
  },
  {
    kode: '06',
    judul: 'System Analysis & Architecture',
    ringkasan: {
      id: 'Memetakan proses bisnis, merumuskan spesifikasi kebutuhan, dan merancang arsitektur perangkat lunak sebelum baris kode pertama ditulis.',
      en: 'We map business processes, write the requirements specification, and design the software architecture before the first line of code is written.',
    },
    manfaat: {
      id: 'Menghindari pemborosan fitur, menjaga skalabilitas jangka panjang, dan memastikan cakupan proyek terukur.',
      en: 'You avoid paying for features you do not need, keep room to scale, and know the scope of the project.',
    },
  },
] as const;

export const prosesKerja = [
  {
    nomor: '01',
    tahap: 'Discovery & Business Analysis',
    deskripsi: {
      id: 'Memahami alur kerja saat ini, kendala operasional, peran pengguna, dan prioritas bisnis.',
      en: 'We learn your current workflow, operational obstacles, user roles, and business priorities.',
    },
    deliverable: {
      id: 'Dokumen ringkasan masalah, peta alur proses, dan prioritas modul.',
      en: 'Problem summary document, process flow map, and module priorities.',
    },
  },
  {
    nomor: '02',
    tahap: 'Requirements & System Planning',
    deskripsi: {
      id: 'Menyusun cakupan fungsional, batasan sistem, tahapan rilis, serta estimasi jadwal dan biaya.',
      en: 'We define the functional scope, system boundaries, release stages, and time and cost estimates.',
    },
    deliverable: {
      id: 'Spesifikasi kebutuhan sistem, rencana tahapan, dan penawaran tertulis.',
      en: 'System requirements specification, staged plan, and written quotation.',
    },
  },
  {
    nomor: '03',
    tahap: 'Design & Architecture',
    deskripsi: {
      id: 'Merancang struktur basis data, arsitektur integrasi, serta prototipe antarmuka yang mudah digunakan tim operasional.',
      en: 'We design the database structure, integration architecture, and interface prototypes that operational teams can use easily.',
    },
    deliverable: {
      id: 'Rancangan arsitektur teknis, skema data, dan desain antarmuka.',
      en: 'Technical architecture design, data schema, and interface design.',
    },
  },
  {
    nomor: '04',
    tahap: 'Development & Quality Assurance',
    deskripsi: {
      id: 'Pengembangan bertahap disertai peninjauan berkala dan pengujian fungsional sebelum masuk tahap rilis.',
      en: 'We develop in stages, with regular reviews and functional testing before each release.',
    },
    deliverable: {
      id: 'Versi uji coba berkala, laporan pengujian, dan kode sumber terstruktur.',
      en: 'Regular trial versions, test reports, and structured source code.',
    },
  },
  {
    nomor: '05',
    tahap: 'Deployment & Knowledge Transfer',
    deskripsi: {
      id: 'Peluncuran sistem ke lingkungan produksi, migrasi data awal, serta pendampingan dan pelatihan pengguna.',
      en: 'We launch the system to production, migrate the initial data, and train and support your users.',
    },
    deliverable: {
      id: 'Sistem siap pakai di produksi, dokumentasi penggunaan, dan sesi pelatihan tim.',
      en: 'A working production system, user documentation, and team training sessions.',
    },
  },
  {
    nomor: '06',
    tahap: 'Maintenance & Continuous Improvement',
    deskripsi: {
      id: 'Pemantauan pascarilis, perbaikan kendala, dan pengembangan modul lanjutan mengikuti pertumbuhan bisnis.',
      en: 'We monitor the system after release, fix issues, and develop further modules as your business grows.',
    },
    deliverable: {
      id: 'Dukungan pemeliharaan berkala dan peta pengembangan lanjutan.',
      en: 'Regular maintenance support and a plan for further development.',
    },
  },
] as const;

export const prinsipRekayasa = [
  {
    judul: { id: 'Dimulai dari proses bisnis, bukan teknologi', en: 'Business process first, technology second' },
    deskripsi: {
      id: 'Setiap keputusan teknis berangkat dari bagaimana tim Anda benar-benar bekerja di lapangan, bukan dari tren framework atau template siap pakai.',
      en: 'Every technical decision starts from how your team actually works, rather than from framework trends or ready-made templates.',
    },
  },
  {
    judul: { id: 'Arsitektur modular dan bertahap', en: 'Modular architecture, built in stages' },
    deskripsi: {
      id: 'Sistem dapat dimulai dari modul paling mendesak lalu berkembang ke divisi lain tanpa harus membangun ulang fondasinya.',
      en: 'A system can start with the most urgent module and grow into other divisions without rebuilding its foundation.',
    },
  },
  {
    judul: { id: 'Kejelasan data dan keamanan operasional', en: 'Clear data and operational security' },
    deskripsi: {
      id: 'Struktur data dirancang ketat agar mudah diaudit, minim duplikasi, dan menjaga kerahasiaan informasi bisnis perusahaan.',
      en: 'We design data structures strictly so they are easy to audit, keep duplication low, and protect confidential business information.',
    },
  },
  {
    judul: { id: 'Dokumentasi dan serah terima yang transparan', en: 'Transparent documentation and handover' },
    deskripsi: {
      id: 'Setiap tahap menghasilkan luaran tertulis yang dapat diperiksa bersama sehingga tidak ada ketergantungan sepihak yang tidak jelas.',
      en: 'Each stage produces written output that both sides can review, so you are never left with an unclear dependency on us.',
    },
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
