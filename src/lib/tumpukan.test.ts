import assert from 'node:assert/strict';
import { test } from 'node:test';
import { posisiTumpukan } from './tumpukan.ts';

const susunan = (aktif: number, jumlah: number) =>
  Array.from({ length: jumlah }, (_, i) => {
    const { posisi, sembunyi } = posisiTumpukan(i, aktif, jumlah);
    return sembunyi ? 'x' : posisi;
  });

test('tumpukan card melingkar dan seimbang di kiri dan kanan', () => {
  assert.deepEqual(susunan(0, 1), [0]);
  assert.deepEqual(susunan(0, 2), [0, 1]);
  assert.deepEqual(susunan(0, 4), [0, 1, 'x', -1]);
  assert.deepEqual(susunan(3, 4), [1, 'x', -1, 0]);
  assert.deepEqual(susunan(0, 5), [0, 1, 2, -2, -1]);
  assert.deepEqual(susunan(0, 7), [0, 1, 2, 'x', 'x', -2, -1]);
});
