---
title: 'TallyPOS — Aplikasi Kasir & Operasional F&B Offline-First'
slug: 'tallypos-fb'
summary: 'Aplikasi Point of Sale (POS) berbasis Flutter yang bekerja 100% offline menggunakan SQLite, dilengkapi pemisahan peran Kasir dan Admin, pelacakan margin, serta laporan PDF harian.'
category: 'Business Systems'
industry: 'Food & Beverage (F&B) / UMKM'
client: 'Usaha Minuman & F&B'
clientDisclosure: 'anonymous'
year: '2026'
status: 'Completed'
featured: true
published: true
coverImage: '../../assets/projects/tallypos-cover.png'
coverAlt: 'Ilustrasi arsitektur dan modul utama aplikasi kasir offline-first TallyPOS'
gallery: []
technologies:
  - name: 'Flutter (Dart)'
    group: 'Frontend'
  - name: 'Provider State Management'
    group: 'Frontend'
  - name: 'SQLite (sqflite)'
    group: 'Database'
  - name: 'PDF & Thermal Printing'
    group: 'Integration'
  - name: 'Flutter Test & Lints'
    group: 'Quality Assurance'
responsibilities:
  - 'Analisis Alur Transaksi Kasir & Pengelolaan Menu F&B'
  - 'Desain Antarmuka Adaptif untuk Ponsel dan Tablet'
  - 'Pengembangan Aplikasi Offline-First dengan SQLite'
  - 'Implementasi Hak Akses Dual-Role dan Ekspor Laporan PDF'
challenge: 'Gerai F&B dengan konektivitas internet tidak stabil sering terkendala saat memakai kasir berbasis cloud, sementara pencatatan manual menyulitkan pemantauan margin keuntungan dan pengawasan akses antar peran.'
approach: 'Kami merancang aplikasi dengan pendekatan offline-first penuh berbasis SQLite lokal, memisahkan mode Kasir dan Admin untuk keamanan operasional, serta menyesuaikan tata letak layar agar nyaman di ponsel maupun tablet.'
solution: 'TallyPOS mendukung transaksi cepat dengan varian dan topping, catatan khusus per item, perhitungan persentase margin otomatis dari modal dan harga jual, grafik ringkasan penjualan, serta pembuatan laporan transaksi harian dalam format PDF.'
architectureSummary: 'Aplikasi klien Flutter lintas perangkat dengan penyimpanan SQLite lokal, manajemen state menggunakan Provider, serta modul pembangkit PDF dan cetak struk terintegrasi tanpa ketergantungan server eksternal.'
outcomes:
  - 'Transaksi harian berjalan penuh secara offline tanpa hambatan koneksi internet.'
  - 'Pemisahan peran Kasir dan Admin melindungi perubahan menu serta laporan keuangan.'
  - 'Laporan transaksi harian dan analisis produk terlaris dapat diekspor langsung ke PDF.'
links:
  - label: 'Repository GitHub'
    url: 'https://github.com/maa040424/ssc'
confidentiality: 'sanitized'
---

TallyPOS dibangun untuk menjawab kebutuhan operasional harian gerai makanan dan minuman skala UMKM yang membutuhkan kecepatan input transaksi sekaligus kontrol pengelolaan yang rapi.

Seluruh data transaksi, menu, varian topping, dan perhitungan margin dikelola langsung di perangkat secara lokal sehingga operasional gerai tetap berjalan lancar di lokasi mana pun.
