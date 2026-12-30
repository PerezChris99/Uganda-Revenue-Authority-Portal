import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const homepage = readFileSync(new URL('../pages/HomePage.jsx', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../styles/discoverability-layout.css', import.meta.url), 'utf8');

function cssRule(selector) {
  const start = layout.indexOf(selector);
  assert.notEqual(start, -1, 'Missing homepage layout rule for ' + selector);
  const open = layout.indexOf('{', start);
  const close = layout.indexOf('}', open);
  assert.ok(open > start && close > open, 'Invalid CSS rule for ' + selector);
  return layout.slice(open + 1, close);
}

test('homepage multi-image sections have explicit layout rules for every gallery wrapper', () => {
  assert.ok(homepage.includes('className="civic-pillar-gallery"'));
  assert.ok(homepage.includes('className="civic-insight-gallery"'));
  assert.ok(homepage.includes('className="civic-feature-gallery"'));

  assert.ok(cssRule('.civic-pillar-gallery').includes('display: grid'));
  assert.ok(cssRule('.civic-insight-row').includes('grid-template-columns: 32px minmax(126px, 164px) minmax(0, 1fr) 20px'));
  assert.ok(cssRule('.civic-insight-row > .civic-insight-gallery').includes('display: grid'));
  assert.ok(cssRule('.civic-feature-gallery > img.civic-feature-gallery-main').includes('position: static'));
  assert.ok(cssRule('.civic-feature-gallery > div > img').includes('position: static'));
});

test('homepage gallery layouts define mobile-specific arrangements', () => {
  const mobileRules = layout.slice(layout.lastIndexOf('/* Homepage editorial gallery repair.'));
  assert.ok(mobileRules.includes('@media (max-width: 780px)'));
  assert.ok(mobileRules.includes('@media (max-width: 540px)'));
  assert.ok(mobileRules.includes('.civic-insight-row > .civic-insight-gallery'));
  assert.ok(mobileRules.includes('.civic-feature-gallery > div'));
  assert.ok(mobileRules.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'));
});
