import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const responsiveCss = readFileSync(new URL('../styles/responsive.css', import.meta.url), 'utf8');
const mainEntry = readFileSync(new URL('../main.jsx', import.meta.url), 'utf8');
const htmlEntry = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

test('responsive guardrails load last and keep mobile navigation pinned', () => {
  assert.match(mainEntry, /import '\.\/styles\/responsive\.css';/);
  assert.ok(mainEntry.indexOf("import './styles/responsive.css';") > mainEntry.indexOf("import './styles/discoverability-layout.css';"));
  assert.match(responsiveCss, /\.civic-mobile-dock\s*\{[\s\S]*?position:\s*fixed\s*!important/);
  assert.match(responsiveCss, /visibility:\s*visible\s*!important/);
  assert.match(responsiveCss, /animation:\s*none\s*!important/);
  assert.match(responsiveCss, /env\(safe-area-inset-bottom\)/);
  assert.match(responsiveCss, /overflow-x:\s*clip/);
  assert.match(htmlEntry, /name="viewport" content="width=device-width, initial-scale=1\.0, viewport-fit=cover"/);
});
