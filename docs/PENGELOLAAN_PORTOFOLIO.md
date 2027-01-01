# Panduan Pengelolaan Portofolio & Konfigurasi — Aqetra Dev

Dokumen ini menjelaskan cara menambahkan proyek baru, mengelola profil tim, dan mengonfigurasi situs untuk rilis produksi tanpa perlu mengubah komponen UI.

---

## 1. Menambahkan Proyek / Studi Kasus Baru

Seluruh studi kasus dikelola menggunakan **Astro Content Collections** di folder `src/content/projects/` dengan validasi skema otomatis pada waktu build (`src/content.config.ts`).

### Langkah-langkah

1. Salin file template `src/content/projects/_template.md` menjadi file baru **tanpa awalan underscore (`_`)**, misalnya:
   ```text
   src/content/projects/erp-distribusi-logistik.md
   ```
2. Simpan gambar cover dan galeri proyek (yang sudah disanitasi dari data sensitif) di `src/assets/projects/`, lalu referensikan lewat path relatif pada frontmatter:
   ```yaml
   coverImage: '../../assets/projects/erp-cover.png'
   coverAlt: 'Tampilan dashboard operasional dengan data demonstrasi'
   ```
3. Lengkapi seluruh field frontmatter yang diwajibkan skema:
   - `title`, `slug` (huruf kecil & tanda hubung), `summary`
   - `category`: `'Business Systems' | 'ERP & Operations' | 'Web Applications' | 'Automation & Integration' | 'Internal Products'`
   - `industry`, `client`, `clientDisclosure`: `'public' | 'anonymous' | 'internal'`
   - `year` (contoh: `'2025'` atau `'2025–2026'`)
   - `status`: `'Completed' | 'In Development' | 'Internal Product' | 'Prototype' | 'Confidential'`
   - `featured`: `true` agar muncul di bagian *Selected Projects* pada halaman Beranda (maks. 5 proyek)
   - `published`: `false` selama peninjauan internal; ubah ke `true` jika siap tayang
   - `technologies`: daftar `{ name, group }` — otomatis diagregasi ke halaman `/keahlian`
   - `responsibilities`, `challenge`, `approach`, `solution`, `outcomes`
   - `confidentiality`: `'public' | 'sanitized' | 'restricted'`
4. Tuliskan latar belakang (*Background*) di bagian body Markdown di bawah batas `---`.
5. Buat versi Inggrisnya di `src/content/projects-en/` dengan **nama berkas sama persis dengan `slug`** proyek. Isinya hanya teks yang diterjemahkan (`title`, `summary`, `industry`, `client`, `coverAlt`, `responsibilities`, `challenge`, `approach`, `solution`, `architectureSummary`, `outcomes`, `links`) dan body Markdown. Salin salah satu berkas yang ada sebagai contoh. Tanpa berkas ini, proyek tetap tampil di `/en` dalam bahasa Indonesia dengan keterangan.
6. Jalankan validasi:
   ```bash
   npm test
   npm run build
   ```

> **Perlindungan Publikasi:** Proyek dengan `published: false` tidak akan pernah tampil di Beranda, `/proyek`, rute statis `/proyek/[slug]`, `/sitemap.xml`, maupun daftar teknologi.

---

## 2. Checklist Kerahasiaan Sebelum `published: true`

- [ ] Tidak ada data transaksi asli, angka keuangan, atau data pribadi pengguna pada teks maupun screenshot.
- [ ] Tidak ada kredensial, API key, URL internal, atau detail infrastruktur sensitif.
- [ ] Izin penyebutan nama klien telah terkonfirmasi; jika belum, set `clientDisclosure: 'anonymous'` dan gunakan nama deskriptif (contoh: `Perusahaan Logistik`).
- [ ] Seluruh hasil (`outcomes`) berbasis bukti yang dapat diverifikasi — tanpa persentase atau statistik fiktif.

---

## 3. Bahasa & Tema

- Satu berkas di `src/pages/[...lang]/` menghasilkan dua halaman: `/keahlian` (Indonesia) dan `/en/keahlian` (Inggris).
- Teks halaman ditulis berdampingan: `t('Teks Indonesia', 'English text')`. Data di `src/lib/situs.ts` memakai `{ id: '...', en: '...' }`. Ubah keduanya sekaligus.
- Tautan internal ditulis `href={ke('/kontak')}` supaya pengunjung tetap di bahasanya.
- Warna kedua tema ada di `src/styles/global.css` sebagai `light-dark(terang, gelap)`. Pakai token itu, jangan menulis kode warna langsung di komponen.
- Tema awal mengikuti perangkat pengunjung. Pilihan lewat tombol disimpan di browser pengunjung (`localStorage`, kunci `tema`).

---

## 4. Konfigurasi Kontak, Tim, & Rilis Produksi

### A. Kontak & Mode Draf (`src/lib/situs.ts`)
- Isi `kontak.whatsapp` dalam format internasional tanpa `+` atau spasi (contoh: `'6281234567890'`).
  - Selama `kontak.whatsapp` kosong, `draf = true` aktif: banner draf tampil, `<meta name="robots" content="noindex, nofollow" />` aktif, dan form kontak menggunakan fallback email + salin pesan.
  - Setelah `kontak.whatsapp` diisi, mode draf otomatis nonaktif dan form kontak langsung membuka WhatsApp dengan pesan terstruktur.
- Isi `kontak.cal` jika tautan penjadwalan resmi Cal.com tersedia (jika kosong, tombol Cal.com tidak ditampilkan).
- Isi `anggotaTim` jika profil anggota tim sudah diverifikasi (jika kosong, bagian tim disembunyikan pada mode produksi).

### B. Domain Produksi (`astro.config.mjs`)
Isi properti `site` dengan domain final, misalnya:
```js
export default defineConfig({
  site: 'https://aqetradev.com',
});
```
Mengisi `site` akan mengaktifkan tag `<link rel="canonical">`, URL absolut pada Open Graph & JSON-LD, serta URL absolut pada `/sitemap.xml`.
