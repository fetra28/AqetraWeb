import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pakaiBahasa } from './bahasa.ts';

test('bahasa dibaca dari alamat dan tautan pindah bahasa menuju halaman yang sama', () => {
  for (const [pathname, bhs, asal, id, en] of [
    ['/', 'id', '/', '/', '/en'],
    ['/en', 'en', '/', '/', '/en'],
    ['/en/', 'en', '/', '/', '/en'],
    ['/keahlian/', 'id', '/keahlian', '/keahlian', '/en/keahlian'],
    ['/en/proyek/thesislint/', 'en', '/proyek/thesislint', '/proyek/thesislint', '/en/proyek/thesislint'],
    ['/energi', 'id', '/energi', '/energi', '/en/energi'],
  ]) {
    const hasil = pakaiBahasa({ pathname });
    assert.deepEqual([hasil.bhs, hasil.asal, hasil.ke(hasil.asal, 'id'), hasil.ke(hasil.asal, 'en')], [bhs, asal, id, en]);
  }
});
