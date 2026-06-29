import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('fungsi sum harus menjumlahkan dua nilai dengan benar', () => {
    const result = sum(1, 2);
    assert.strictEqual(result, 3);
});

test('fungsi sum harus menjumlahkan bilangan negatif', () => {
    const result = sum(-1, -1);
    assert.strictEqual(result, -2);
});

test('fungsi sum harus menjumlahkan bilangan positif dan negatif', () => {
    const result = sum(5, -3);
    assert.strictEqual(result, 2);
});