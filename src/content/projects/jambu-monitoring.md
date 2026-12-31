---
title: 'Sistem Monitoring Budidaya Jambu Kristal'
slug: 'jambu-monitoring'
summary: 'Platform web pemantauan data sensor budidaya jambu kristal yang terhubung dengan layanan analitik Python dan generator rekap laporan PDF berbasis Docker.'
category: 'Web Applications'
industry: 'Agrikultur & Pemantauan Lingkungan'
client: 'Unit Budidaya Agrikultur'
clientDisclosure: 'anonymous'
year: '2026'
status: 'Completed'
featured: true
published: true
coverImage: '../../assets/projects/jambu-monitoring-cover.png'
coverAlt: 'Ilustrasi arsitektur dan modul utama Sistem Monitoring Budidaya Jambu Kristal'
gallery: []
technologies:
  - name: 'Blade & Tailwind CSS'
    group: 'Frontend'
  - name: 'Laravel 12 (PHP 8.2)'
    group: 'Backend'
  - name: 'Python (ML & Reporting Service)'
    group: 'Backend'
  - name: 'MySQL / SQLite'
    group: 'Database'
  - name: 'Docker & Docker Compose'
    group: 'Infrastructure'
  - name: 'PHPUnit'
    group: 'Quality Assurance'
responsibilities:
  - 'Analisis Sistem & Perancangan Alur Data Sensor'
  - 'Pengembangan Aplikasi Web Laravel & Dashboard'
  - 'Integrasi Layanan Analitik Python & Generator Laporan PDF'
  - 'Konfigurasi Docker untuk Deployment VPS'
challenge: 'Pemantauan kondisi budidaya secara manual menyulitkan pencatatan tren lingkungan secara konsisten serta memperlambat penyusunan rekap berkala untuk evaluasi lapangan.'
approach: 'Kami memisahkan aplikasi web operasional (Laravel 12) dari layanan pemrosesan data dan machine learning (Python) dalam kontainer Docker agar setiap komponen mudah dikelola, diuji, dan dideploy ke VPS.'
solution: 'Sistem menyediakan pencatatan data sensor terstruktur melalui model SensorData, dashboard pemantauan web, layanan analitik Python pada direktori ml, serta skrip pembuatan rekap PDF otomatis untuk kebutuhan dokumentasi.'
architectureSummary: 'Arsitektur multi-layanan berbasis Docker Compose yang menggabungkan web server Laravel 12, basis data relasional, serta layanan Python terpisah untuk evaluasi analitik dan ekspor rekap PDF.'
outcomes:
  - 'Data sensor tersimpan terpusat dan dapat dipantau melalui antarmuka web.'
  - 'Layanan web dan analitik Python terkemas dalam konfigurasi Docker untuk mempermudah deployment VPS.'
  - 'Penyusunan laporan rekap tersedia otomatis dalam format PDF.'
links:
  - label: 'Repository GitHub'
    url: 'https://github.com/maa040424/jambu-monitoring'
confidentiality: 'sanitized'
---

Proyek ini dikembangkan untuk menjembatani pencatatan data sensor lingkungan pada budidaya jambu kristal dengan pemantauan berbasis web dan evaluasi analitik otomatis.

Dengan memadukan aplikasi web Laravel, layanan pemrosesan Python, serta konfigurasi Docker, tim pengelola dapat memantau data historis sekaligus menghasilkan dokumentasi rekap berkala tanpa proses pengolahan manual yang berulang.
