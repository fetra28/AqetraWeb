---
title: 'TLTS Dashboard — Prototipe Monitoring Tower Light Real-Time'
slug: 'tlts-monitoring-dashboard'
summary: 'Prototipe dashboard pemantauan unit Tower Light (TLTS) secara real-time menggunakan Flask, Socket.IO, dan komunikasi serial untuk melacak Hour Meter (HM) serta level bahan bakar.'
category: 'Automation & Integration'
industry: 'Operasional Lapangan & Alat Pendukung Industri'
client: 'Aqetra Dev (Prototipe R&D)'
clientDisclosure: 'internal'
year: '2026'
status: 'Prototype'
featured: true
published: true
coverImage: '../../assets/projects/tlts-monitoring-cover.png'
coverAlt: 'Ilustrasi arsitektur prototipe dashboard pemantauan Tower Light real-time'
gallery: []
technologies:
  - name: 'JavaScript & Bootstrap 5'
    group: 'Frontend'
  - name: 'Python & Flask 3.0'
    group: 'Backend'
  - name: 'Flask-SocketIO'
    group: 'Integration'
  - name: 'PySerial (Serial Communication)'
    group: 'Integration'
responsibilities:
  - 'Perancangan Prototipe Alur Pembacaan Data Serial'
  - 'Pengembangan Server Real-Time Flask & Socket.IO'
  - 'Pembuatan Dashboard Pemantauan HM dan Level Bahan Bakar'
challenge: 'Pemantauan jam kerja (Hour Meter) dan ketersediaan bahan bakar pada unit lampu penerangan lapangan secara manual membutuhkan pengecekan berkala di lokasi yang tersebar.'
approach: 'Kami membangun prototipe integrasi langsung dari komunikasi serial perangkat ke server Flask yang mendorong pembaruan data secara real-time ke antarmuka web melalui Socket.IO.'
solution: 'Dashboard menampilkan status unit secara langsung tanpa perlu memuat ulang halaman, mencakup pelacakan Hour Meter (HM) dengan format lokal serta indikator level bahan bakar yang responsif di desktop maupun perangkat seluler.'
architectureSummary: 'Layanan Python Flask membaca aliran data melalui PySerial, memproses parameter telemetri, lalu menyiarkannya ke browser klien secara real-time via WebSocket (Socket.IO).'
outcomes:
  - 'Membuktikan alur integrasi end-to-end dari komunikasi serial ke dashboard web real-time.'
  - 'Menyediakan fondasi prototipe untuk pemantauan Hour Meter dan level bahan bakar unit operasional.'
links:
  - label: 'Repository GitHub'
    url: 'https://github.com/maa040424/prototipe_monitoring_towerlamp_code'
confidentiality: 'sanitized'
---

Proyek ini merupakan prototipe teknis untuk mengevaluasi pendekatan pemantauan perangkat lapangan Tower Light (TLTS) berbasis web real-time.

Fokus utamanya adalah menguji kestabilan pembacaan data dari antarmuka serial dan penyajian informasi operasional penting — seperti jam operasional dan sisa bahan bakar — secara instan di layar pemantauan.
