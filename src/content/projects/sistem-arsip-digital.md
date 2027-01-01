---
title: 'Sistem Arsip Digital dengan OCR & Klasifikasi Dokumen'
slug: 'sistem-arsip-digital'
summary: 'Aplikasi web pengelolaan arsip yang membaca isi dokumen pindaian dengan OCR, menyarankan kode klasifikasi, dan mencatat verifikasi, peminjaman, serta penyusutan arsip.'
category: 'Web Applications'
industry: 'Penyiaran & Kearsipan'
client: 'Lembaga Penyiaran'
clientDisclosure: 'anonymous'
year: '2025–2026'
status: 'Completed'
featured: true
published: true
coverImage: '../../assets/projects/sistem-arsip-digital-cover.png'
coverAlt: 'Ilustrasi arsitektur dan modul utama Sistem Arsip Digital'
gallery: []
technologies:
  - name: 'React 19 & TypeScript'
    group: 'Frontend'
  - name: 'Inertia.js'
    group: 'Frontend'
  - name: 'Laravel 12 (PHP 8.2)'
    group: 'Backend'
  - name: 'Python & FastAPI'
    group: 'Backend'
  - name: 'MySQL / SQLite'
    group: 'Database'
  - name: 'Tesseract OCR & OpenCV'
    group: 'Integration'
  - name: 'scikit-learn'
    group: 'Integration'
  - name: 'GitHub Actions'
    group: 'Infrastructure'
  - name: 'Pest & pytest'
    group: 'Quality Assurance'
responsibilities:
  - 'Analisis Alur Kerja Kearsipan & Hak Akses Pengguna'
  - 'Pengembangan Aplikasi Web Laravel & React'
  - 'Pengembangan Layanan OCR & Klasifikasi Dokumen'
  - 'Penyusunan Laporan & Ekspor PDF'
challenge: 'Setiap dokumen arsip perlu diberi kode klasifikasi dari ratusan pilihan, diverifikasi, lalu dipantau masa simpannya. Bila dikerjakan manual, petugas harus membaca dokumen satu per satu dan mencari kode yang tepat.'
approach: 'Kami memisahkan aplikasi web (Laravel dan React) dari layanan OCR dan klasifikasi (Python). Pembacaan dokumen berjalan di antrean latar belakang, jadi petugas tetap bisa bekerja selama dokumen diproses.'
solution: 'Petugas mengunggah dokumen PDF atau gambar, lalu sistem mengekstrak teksnya dan menyarankan kode klasifikasi yang dapat diterima atau ditolak. Arsip kemudian diverifikasi dan dikelompokkan ke dalam berkas. Sistem juga mencatat peminjaman, menyediakan laporan penyusutan dan berita acara penyerahan, serta menyimpan riwayat aktivitas.'
architectureSummary: 'Aplikasi Laravel 12 dengan antarmuka React melalui Inertia.js, pekerja antrean untuk proses latar belakang, dan layanan FastAPI terpisah. Layanan tersebut membersihkan gambar dengan OpenCV, membaca teks dengan Tesseract, lalu memprediksi grup dan kode klasifikasi secara bertahap memakai TF-IDF dan Naive Bayes.'
outcomes:
  - 'Teks dokumen PDF dan gambar diekstrak otomatis setelah diunggah.'
  - 'Model klasifikasi mencakup 415 kode dalam 19 grup, dan dapat dilatih ulang dari arsip yang sudah berlabel.'
  - 'Verifikasi, peminjaman, penyusutan, dan laporan PDF tersedia dalam satu sistem dengan peran Admin, Operator, dan User.'
confidentiality: 'sanitized'
---

Sistem ini dikembangkan sebagai proyek skripsi dengan studi kasus pengelolaan arsip di sebuah lembaga penyiaran.

Cakupannya dimulai dari pencatatan dokumen sampai penyusutan. OCR dan klasifikasi otomatis membantu petugas pada tahap yang paling banyak menyita waktu, yaitu membaca dokumen dan menentukan kodenya.
