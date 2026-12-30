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
  assert.match(homepage, /className="civic-pillar-gallery"/);
  assert.match(homepage, /className="civic-insight-gallery"/);
  assert.match(homepage, /className="civic-feature-gallery"/);

  assert.match(cssRule('.civic-pillar-gallery'), /display:\\s*grid/);
  assert.match(cssRule('.civic-insight-row'), /grid-template-columns:\\s*32px\\s+minmax\\(126px,\\s*164px\\)/);
  assert.match(cssRule('.civic-insight-row > .civic-insight-gallery'), /display:\\s*grid/);
  assert.match(cssRule('.civic-feature-gallery > img.civic-feature-gallery-main'), /position:\\s*static/);
  assert.match(cssRule('.civic-feature-gallery > div > img'), /position:\\s*static/);
});

test('homepage gallery layouts define mobile-specific arrangements', () => {
  const mobileRules = layout.slice(layout.lastIndexOf('/* Homepage editorial gallery repair.'));
  assert.match(mobileRules, /@media \\(max-width: 780px\\)/);
  assert.match(mobileRules, /@media \\(max-width: 540px\\)/);
  assert.match(mobileRules, /\\.civic-insight-row > \\.civic-insight-gallery\\s*\\{[\\s\\S]*?grid-column:\\s*2/);
  assert.match(mobileRules, /\\.civic-feature-gallery > div\\s*\\{[\\s\\S]*?grid-template-columns:\\s*repeat\\(2/);
});
