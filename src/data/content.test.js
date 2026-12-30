import test from 'node:test';
import assert from 'node:assert/strict';
import { contentPages, pageByPath } from './content.js';
import { navigation } from './navigation.js';

test('content routes are unique and have complete basic metadata', () => {
  assert.equal(Object.keys(pageByPath).length, contentPages.length);
  for (const page of contentPages) {
    assert.ok(page.path.startsWith('/'));
    assert.ok(page.title);
    assert.ok(page.description);
    assert.ok(Array.isArray(page.points));
  }
});

test('all primary navigation destinations resolve to a content page', () => {
  const paths = navigation.flatMap((group) => [group.path, ...group.links.map((link) => link.path)]);
  for (const path of paths) {
    assert.ok(path === '/' || pageByPath[path], `Missing navigation destination: ${path}`);
  }
});

test('legal safeguard routes are present', () => {
  for (const path of [
    '/legal/privacy', '/legal/terms', '/legal/cookies', '/legal/accessibility',
    '/legal/copyright', '/legal/disclaimer', '/legal/data-protection',
    '/legal/whistleblowing', '/legal/access-to-information', '/verify-official-site',
  ]) assert.ok(pageByPath[path], `Missing legal page: ${path}`);
});

test('new high-priority taxpayer service routes are registered', () => {
  for (const path of ['/services/nin-as-tin', '/services/instant-tin', '/services/group-tin', '/services/tax-agent-registration', '/customs/uesw', '/customs/valuation']) {
    assert.ok(pageByPath[path], 'Missing service route: ' + path);
  }
});

test('no duplicate menu labels point to the same destination in a section', () => {
  for (const group of navigation) {
    const paths = group.links.map((link) => link.path);
    assert.equal(new Set(paths).size, paths.length, 'Duplicate navigation destination in ' + group.label);
  }
});

test('legacy URA navigation families are represented in the independent concept', () => {
  for (const path of [
    '/legal-policy', '/legal-policy/laws-acts-regulations', '/legal-policy/case-summary-reports',
    '/legal-policy/debt-collections', '/legal-policy/financial-intelligence-authority',
    '/legal-policy/double-taxation-agreements', '/legal-policy/delegated-competent-authority',
    '/opportunities', '/research-publications', '/research-publications/research-lab',
    '/research-publications/corporate-plans', '/research-publications/research-bulletins',
    '/research-publications/revenue-performance', '/research-publications/statistics',
    '/research-publications/strategic-documents', '/research-publications/innovations',
    '/research-publications/trade-reports',
  ]) assert.ok(pageByPath[path], 'Missing original public navigation topic: ' + path);
});
