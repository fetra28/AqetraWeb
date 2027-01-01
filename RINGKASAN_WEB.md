# Ringkasan Website — Aqetra Dev (`aqetra-web`)

Website **Company Profile & Project Portfolio** untuk **Aqetra Dev** — *Software Development Studio & Technology Solutions* yang berbasis di **Banjarmasin, Kalimantan Selatan, Indonesia**.

---

## 1. Status Saat Ini

Website berjalan dalam **mode draf** (`draf = true` di `src/lib/situs.ts`) sampai nomor WhatsApp resmi dan domain produksi diisi:

- **Sudah terisi:** Email (`aqetradev@gmail.com`), lokasi (`Banjarmasin, Kalimantan Selatan`), arsitektur halaman lengkap, sistem Content Collections untuk proyek, unit test, sitemap, dan Open Graph image (`public/og-image.png`).
- **Menunggu data pemilik:** Nomor WhatsApp (`kontak.whatsapp`), tautan Cal.com opsional (`kontak.cal`), domain produksi (`site` di `astro.config.mjs`), studi kasus proyek terverifikasi (`src/content/projects/`), dan profil tim opsional (`anggotaTim`).

---

## 2. Arsitektur Halaman

| Rute | Fungsi |
| --- | --- |
| `/` | Beranda studio (Hero, Selected Projects, About, Core Expertise, How We Work, Collaboration CTA) |
| `/proyek` | Katalog proyek dengan filter kategori otomatis & empty state profesional |
| `/proyek/[slug]` | Halaman studi kasus statis berbasis Astro Content Collections + Breadcrumb & JSON-LD |
| `/keahlian` | Detail 6 kompetensi utama, skala UMKM & perusahaan, tahapan kerja, dan stack teknologi |
| `/tentang` | Profil studio, prinsip rekayasa, kompetensi lintas disiplin, kolaborasi, dan daftar tim |
| `/kontak` | Form diskusi proyek tanpa backend (WhatsApp + fallback email/salin pesan) & saluran komunikasi |
| `/kebijakan-privasi` | Kebijakan privasi sesuai UU PDP No. 27 Tahun 2022 & kerahasiaan data proyek |
| `/en/...` | Versi Inggris dari setiap halaman di atas, termasuk studi kasus |
| `/sitemap.xml` | Peta situs XML statis mencakup seluruh halaman dan studi kasus yang dipublikasikan |

---

Tema terang dan gelap tersedia di semua halaman. Tema awal mengikuti perangkat, dan pengunjung dapat menggantinya lewat tombol di header.

---

## 3. Teknologi & Perintah

- **Stack:** Astro `^7.5.3` (SSG), TypeScript `^6.0.3` (strict), Plus Jakarta Sans Variable, Node built-in test runner.
- **Perintah:**
  - `npm run dev` — jalankan server pengembangan (`http://localhost:4321/`)
  - `npm test` — jalankan 12 unit test (`src/lib/*.test.ts`)
  - `npm run build` — pengecekan tipe (`astro check`) dan build statis (`astro build`)

---

## 4. Dokumentasi Terkait

- Panduan menambah proyek & konfigurasi rilis: `docs/PENGELOLAAN_PORTOFOLIO.md`
- Laporan QA & checkpoint handover: `docs/CHECKPOINT_HANDOVER.md`
- Template studi kasus: `src/content/projects/_template.md`
