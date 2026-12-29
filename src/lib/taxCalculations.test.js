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

test('VAT calculation rejects invalid values, rates and modes', () => {
  assert.throws(() => calculateVat(-1), TypeError);
  assert.throws(() => calculateVat('not money'), TypeError);
  assert.throws(() => calculateVat(10, 'exclusive', 1.5), TypeError);
  assert.throws(() => calculateVat(10, 'invalid', 0.18), TypeError);
});

test('search is case-insensitive and ranks title matches above broad matches', () => {
  const pages = [
    { path: '/services/tin', title: 'Get a TIN', description: 'Tax registration', keywords: ['individual'] },
    { path: '/taxes/income', title: 'Income tax', description: 'TIN is used for taxpayer registration', keywords: ['tax'] },
    { path: '/customs/import', title: 'Import goods', description: 'Customs guidance', keywords: ['declaration'] },
  ];
  assert.deepEqual(searchPages(pages, 'tin').map((page) => page.path), ['/services/tin', '/taxes/income']);
  assert.deepEqual(searchPages(pages, 'DECLARATION').map((page) => page.path), ['/customs/import']);
  assert.deepEqual(searchPages(pages, '  '), []);
});

test('search includes page checklists, related subjects and multi-word phrases', () => {
  const pages = [
    { path: '/services/nin-as-tin', title: 'NIN and ERN transition', description: 'Taxpayer identifiers', keywords: ['NIN', 'BRN'], points: ['Update your national identity details'] },
    { path: '/services/file', title: 'File a tax return', description: 'Tax reporting', sections: ['Return filing'], points: ['Submit returns and keep records'] },
  ];
  assert.equal(searchPages(pages, 'national identity details')[0].path, '/services/nin-as-tin');
  assert.equal(searchPages(pages, 'return filing')[0].path, '/services/file');
});

test('UGX formatter emits a currency string and rejects invalid input', () => {
  assert.match(formatUgx(1000), /UGX/);
  assert.throws(() => formatUgx('not-money'), TypeError);
});
