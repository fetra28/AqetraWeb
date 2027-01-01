---
# TEMPLATE STUDI KASUS PROYEK — AQETRA DEV
# Salin file ini ke nama file baru (tanpa awalan underscore `_`), misalnya:
#   src/content/projects/sistem-operasional-logistik.md
#
# Versi Inggris: src/content/projects-en/<slug>.md (lihat docs/PENGELOLAAN_PORTOFOLIO.md).
#
# File dengan awalan `_` tidak diproses oleh Astro Content Collections.
# Ubah `published: true` HANYA setelah data diverifikasi, izin klien dikonfirmasi,
# dan seluruh screenshot telah disanitasi dari data sensitif.

title: 'Nama Proyek'
slug: 'nama-proyek-huruf-kecil'
summary: 'Ringkasan singkat 1-2 kalimat mengenai konteks sistem yang dibangun dan nilai bisnisnya.'
category: 'Business Systems' # Pilihan: 'Business Systems' | 'ERP & Operations' | 'Web Applications' | 'Automation & Integration' | 'Internal Products'
industry: 'Nama Industri (mis. Distribusi & Logistik)'
client: 'Perusahaan Distribusi' # Gunakan nama anonim jika clientDisclosure: 'anonymous'
clientDisclosure: 'anonymous' # Pilihan: 'public' | 'anonymous' | 'internal'
year: '2025' # Format: '2025' atau '2025–2026' atau '2025–Sekarang'
status: 'In Development' # Pilihan: 'Completed' | 'In Development' | 'Internal Product' | 'Prototype' | 'Confidential'
featured: false # true untuk ditampilkan di bagian Selected Projects pada homepage (maks. 3-4)
published: false # WAJIB false selama draf; proyek dengan published: false tidak muncul di produksi
# coverImage: '../../assets/projects/nama-proyek-cover.png'
# coverAlt: 'Deskripsi singkat tampilan utama sistem menggunakan data demonstrasi.'
gallery: []
# Contoh gallery:
# gallery:
#   - image: '../../assets/projects/nama-proyek-dashboard.png'
#     alt: 'Tampilan dashboard ringkasan operasional dengan data demonstrasi'
#     caption: 'Dashboard pemantauan harian dengan data simulasi.'
technologies:
  - name: 'TypeScript'
    group: 'Frontend' # Pilihan group: 'Frontend' | 'Backend' | 'Database' | 'Infrastructure' | 'Integration' | 'Quality Assurance'
responsibilities:
  - 'Analisis Kebutuhan & Proses Bisnis'
  - 'Arsitektur Sistem & Desain Antarmuka'
  - 'Pengembangan Aplikasi Web'
challenge: 'Jelaskan permasalahan operasional yang dihadapi klien sebelum sistem dibangun secara faktual.'
approach: 'Jelaskan bagaimana tim memetakan proses, menyusun arsitektur, dan merencanakan tahapan pengembangan.'
solution: 'Jelaskan sistem dan modul utama yang dibangun serta bagaimana sistem menjawab kebutuhan pengguna.'
architectureSummary: 'Opsional. Gambaran umum arsitektur sistem di tingkat konseptual tanpa mengekspos detail infrastruktur sensitif.'
outcomes:
  - 'Tuliskan hasil kualitatif atau kuantitatif yang benar-benar terverifikasi.'
links: []
# Contoh links (opsional):
# links:
#   - label: 'Kunjungi Website'
#     url: 'https://contoh.com'
confidentiality: 'sanitized' # Pilihan: 'public' | 'sanitized' | 'restricted'
---

Tuliskan latar belakang (**Background**) proyek di bagian isi Markdown ini.

Jelaskan konteks organisasi, alur operasional sebelum digitalisasi, dan alasan strategis mengapa sistem ini dibutuhkan. Hindari menyebut data keuangan asli, identitas klien tanpa izin, atau statistik yang tidak dapat diverifikasi.
