import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hitungStok } from './stok.ts';

test('status stok berubah di batas menipis, habis, dan kurang', () => {
  assert.equal(hitungStok(40).stok, '80 dus tersisa');
  assert.equal(hitungStok(99).status, 'Siap kirim Kamis');
  assert.equal(hitungStok(100).status, 'Siap kirim Kamis, stok menipis');
  assert.equal(hitungStok(120).stok, '0 dus tersisa');
  assert.deepEqual([hitungStok(130).sisa, hitungStok(130).status], [0, 'Perlu beli 10 dus lagi']);
});
