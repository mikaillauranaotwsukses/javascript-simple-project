import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('Fungsi sum() harus mengembalikan nilai yang sesuai berdasarkan skenario', () => {
    // Skenario 1: Mengembalikan 0 jika salah satu argumen bukan angka (typeof !== 'number')
    const bknAngka = sum('5', 10);
    assert.strictEqual(bknAngka, 0);

    // Skenario 2: Mengembalikan 0 jika salah satu angka bernilai negatif (< 0)
    const minus = sum(-1, 0);
    assert.strictEqual(minus, 0);

    // Skenario 3: Mengembalikan hasil penjumlahan jika kedua angka valid dan positif
    const sesuai = sum(5, 10);
    assert.strictEqual(sesuai, 15);
});