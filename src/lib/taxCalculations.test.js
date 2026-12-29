import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateVat, formatUgx, searchPages } from './taxCalculations.js';

test('VAT exclusive calculation separates net, VAT and gross', () => {
  const result = calculateVat(100_000, 'exclusive', 0.18);
  assert.equal(result.net, 100_000);
  assert.equal(result.vat, 18_000);
  assert.equal(result.gross, 118_000);
});

test('VAT inclusive calculation extracts the tax portion', () => {
  const result = calculateVat(118_000, 'inclusive', 0.18);
  assert.equal(Math.round(result.net), 100_000);
  assert.equal(Math.round(result.vat), 18_000);
  assert.equal(result.gross, 118_000);
});

test('VAT calculation rejects invalid values', () => {
  assert.throws(() => calculateVat(-1), TypeError);
  assert.throws(() => calculateVat('not money'), TypeError);
  assert.throws(() => calculateVat(10, 'exclusive', 1.5), TypeError);
});

test('search is case-insensitive and searches service metadata', () => {
  const pages = [
    { path: '/services/tin', title: 'Get a TIN', description: 'Tax registration', keywords: ['individual'] },
    { path: '/customs/import', title: 'Import goods', description: 'Customs guidance', keywords: ['declaration'] },
  ];
  assert.deepEqual(searchPages(pages, 'tin').map((page) => page.path), ['/services/tin']);
  assert.deepEqual(searchPages(pages, 'DECLARATION').map((page) => page.path), ['/customs/import']);
  assert.deepEqual(searchPages(pages, '  '), []);
});

test('UGX formatter emits a currency string', () => {
  assert.match(formatUgx(1000), /UGX/);
});
