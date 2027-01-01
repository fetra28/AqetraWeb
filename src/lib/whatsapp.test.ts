import assert from 'node:assert/strict';
import { test } from 'node:test';
import { susunPesan, tautanMailto, tautanWa } from './whatsapp.ts';

test('pesan proyek utuh setelah di-encode, termasuk karakter khusus, emoji, dan field opsional', () => {
  const pesan = susunPesan({
    nama: ' Sari ',
    perusahaan: 'PT Maju & Bersama',
    kontakPengirim: 'sari@maju.co.id',
    jenisProyek: 'ERP & Operational Systems',
    kebutuhan: 'Stok #1 antar 2 gudang tidak sinkron?\nButuh integrasi akuntansi 📦',
    anggaran: 'Menyesuaikan analisis',
    targetWaktu: 'Q3 2026',
  });

  const url = new URL(tautanWa(pesan, '6281234567890'));
  assert.equal(url.pathname, '/6281234567890');
  assert.equal(url.hash, '');
  assert.equal(url.searchParams.get('text'), pesan);
  assert.match(pesan, /saya Sari dari PT Maju & Bersama\./);
  assert.match(pesan, /Perkiraan anggaran: Menyesuaikan analisis/);
  assert.match(pesan, /Target waktu: Q3 2026/);
});

test('pesan berbahasa Inggris tidak menyisakan label Indonesia', () => {
  const pesan = susunPesan(
    { nama: 'Ann', perusahaan: 'Acme', kontakPengirim: 'a@b.co', jenisProyek: 'ERP', kebutuhan: 'Stock', anggaran: 'TBD', targetWaktu: 'Q3' },
    'en',
  );
  assert.equal(
    pesan,
    'Hello Aqetra Dev, I am Ann from Acme.\n\nContact: a@b.co\nProject type: ERP\nNeeds: Stock\nEstimated budget: TBD\nTarget timeline: Q3',
  );
});

test('tautanWa mengembalikan string kosong jika nomor belum dikonfigurasi', () => {
  assert.equal(tautanWa('Halo', ''), '');
});

test('emoji yang terpotong tidak membuat tautanWa atau tautanMailto gagal', () => {
  const brokenEmoji = '📦'.slice(0, 1);
  assert.doesNotThrow(() => tautanWa(brokenEmoji, '628000'));
  assert.doesNotThrow(() => tautanMailto('Subjek', brokenEmoji, 'aqetradev@gmail.com'));
});
