import { test, expect } from '@playwright/test';

test('home renders a permanent non-official notice and primary services', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/Concept redesign — demonstration only/i)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Bringing services closer to people/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Get a TIN/i }).first()).toBeVisible();
});

test('every representative route carries the concept notice', async ({ page }) => {
  for (const path of ['/services/tin', '/taxes/vat', '/customs/import', '/digital/portal', '/legal/privacy']) {
    await page.goto(path);
    await expect(page.getByText(/Concept redesign — demonstration only/i)).toBeVisible();
  }
});

test('search returns a relevant local page', async ({ page }) => {
  await page.goto('/search?q=EFRIS');
  await expect(page.getByRole('heading', { name: 'Electronic Fiscal Receipting and Invoicing Solution (EFRIS)' })).toBeVisible();
});

test('VAT calculator performs local arithmetic and warns that it is illustrative', async ({ page }) => {
  await page.goto('/taxes/calculators');
  await expect(page.getByRole('heading', { name: /VAT illustration/i })).toBeVisible();
  await expect(page.getByText(/not an official URA calculator/i)).toBeVisible();
  await expect(page.getByText(/UGX 18,000/i)).toBeVisible();
});

test('route changes return the viewport to the top', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.getByRole('contentinfo').getByRole('link', { name: 'Taxpayer services' }).click();
    await expect(page).toHaveURL((url) => url.pathname === '/services');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(80);
});


test('home navigation and photo slideshow controls are available', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Home' })).toBeVisible();
  const heroImage = page.locator('.civic-hero-image.is-active img');
  await expect(heroImage).toBeVisible();
  await page.getByRole('button', { name: 'Next featured story' }).click();
  await expect(page.locator('.civic-slide-count')).toContainText('02');
  await page.getByRole('button', { name: 'Pause slideshow' }).click();
  await expect(page.getByRole('button', { name: 'Play slideshow' })).toHaveAttribute('aria-pressed', 'true');
});

test('topic page shows a relevant editorial image', async ({ page }) => {
  await page.goto('/customs/import');
  const photo = page.locator('.topic-photo img');
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute('alt', /customs officers|cargo truck/i);
});

test('mobile navigation is operable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: /Open navigation/i }).click();
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
});
