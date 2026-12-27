import assert from 'node:assert/strict';
import { test } from 'node:test';
import { susunPesan, tautanWa } from './whatsapp.ts';

test('pesan utuh setelah di-encode, termasuk karakter khusus dan emoji', () => {
  const pesan = susunPesan({
    nama: ' Sari ',
    usaha: 'Toko A & B',
    layanan: 'ERP',
    kebutuhan: 'Stok #1 naik 50%?\nBaris dua + emoji 📦',
  });
  const url = new URL(tautanWa(pesan, '628000'));
  assert.equal(url.pathname, '/628000');
  assert.equal(url.hash, '');
  assert.equal(url.searchParams.get('text'), pesan);
  assert.match(pesan, /saya Sari dari Toko A & B\./);
});

test('emoji yang terpotong tidak membuat tautan gagal', () => {
  assert.doesNotThrow(() => tautanWa('📦'.slice(0, 1), '628000'));
});
