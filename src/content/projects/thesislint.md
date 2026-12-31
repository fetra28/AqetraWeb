---
title: 'ThesisLint v2.0 — Academic Quality Inspector'
slug: 'thesislint'
summary: 'Aplikasi desktop offline-first berbasis Python dan PySide6 untuk memeriksa kepatuhan format naskah akademis (.docx dan .pdf) menggunakan 14 aturan baku dan analisis morfologi bahasa Indonesia.'
category: 'Internal Products'
industry: 'Pendidikan Tinggi & Otomatisasi Dokumen'
client: 'Aqetra Dev (Produk Internal)'
clientDisclosure: 'internal'
year: '2026'
status: 'Internal Product'
featured: true
published: true
coverImage: '../../assets/projects/thesislint-cover.png'
coverAlt: 'Ilustrasi arsitektur aplikasi desktop inspeksi dokumen akademis ThesisLint v2.0'
gallery: []
technologies:
  - name: 'PySide6 (Qt Desktop UI)'
    group: 'Frontend'
  - name: 'Python'
    group: 'Backend'
  - name: 'python-docx & ReportLab'
    group: 'Integration'
  - name: 'PySastrawi (Indonesian Stemmer)'
    group: 'Backend'
  - name: 'Inno Setup Windows Installer'
    group: 'Infrastructure'
  - name: 'Automated Test Suite & Loguru'
    group: 'Quality Assurance'
responsibilities:
  - 'Perancangan Rule Engine Pemeriksaan Tata Tulis Akademis'
  - 'Pengembangan Antarmuka Desktop PySide6 & Profile Builder'
  - 'Integrasi Stemmer Bahasa Indonesia & Generator Laporan Audit'
  - 'Pengemasan Distribusi Installer Windows'
challenge: 'Pemeriksaan format naskah skripsi, tesis, dan jurnal secara manual memakan waktu panjang dan rentan terlewat pada detail seperti hirarki bab, posisi judul tabel/gambar, cetak miring kata asing, serta referensi silang.'
approach: 'Kami membangun aplikasi desktop offline-first dengan tiga mode kedalaman pemindaian (Quick, Normal, Over Analysis) serta manajer profil kustom agar aturan dapat disesuaikan dengan pedoman masing-masing kampus.'
solution: 'ThesisLint memindai dokumen Word (.docx) dan PDF secara lokal menggunakan 14 aturan baku akademis, Indonesian Morphological Stemmer (PySastrawi), pemeriksaan kata asing berbasis N-Gram, dan validasi referensi silang, lalu menghasilkan laporan temuan terstruktur.'
architectureSummary: 'Aplikasi desktop standalone Python + PySide6 yang memproses dokumen lokal melalui pipeline parser, rule engine modular, dan generator laporan ReportLab tanpa mengunggah naskah ke server eksternal.'
outcomes:
  - 'Menyediakan pemeriksaan format naskah akademis secara lokal dan menjaga privasi dokumen pengguna.'
  - 'Mendukung konfigurasi aturan multikampus melalui Custom Profile Manager.'
  - 'Dikemas menjadi installer desktop Windows siap distribusi.'
links:
  - label: 'Repository GitHub'
    url: 'https://github.com/maa040424/ThesisLint'
confidentiality: 'public'
---

ThesisLint adalah produk internal untuk mengotomatisasi penjaminan kualitas format dokumen akademis seperti skripsi, tesis, proposal, dan jurnal.

Dirancang bekerja sepenuhnya secara offline di desktop, aplikasi ini membantu mahasiswa, dosen pembimbing, dan tim penjamin mutu mendeteksi ketidaksesuaian tata tulis secara sistematis sebelum naskah diajukan.
