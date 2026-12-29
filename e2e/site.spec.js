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

test('mobile bottom dock opens a keyboard-accessible navigation sheet', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Mobile primary navigation' })).toBeVisible();
  await page.getByRole('button', { name: 'More navigation' }).click();
  const sheet = page.getByRole('dialog', { name: 'Explore the portal' });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole('link', { name: 'Digital services overview' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
});

test('mobile breakpoints fit the viewport without horizontal overflow', async ({ page }) => {
  for (const width of [320, 360, 390, 430, 540, 768, 844, 900]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('.civic-mobile-dock')).toBeVisible();
    await expect(page.locator('.civic-nav-band')).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `unexpected horizontal overflow at ${width}px`).toBe(false);
  }
});

test('desktop navigation returns above the content and hides the mobile dock', async ({ page }) => {
  for (const width of [901, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('.civic-nav-band')).toBeVisible();
    await expect(page.locator('.civic-mobile-dock')).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `unexpected horizontal overflow at ${width}px`).toBe(false);
  }
});

test('route metadata, canonical URL and discoverability metadata are present', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Uganda Tax, Customs & Revenue Information/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ura-revenue-authority-portal.netlify.app/');
  await expect(page.locator('script#page-structured-data')).toHaveAttribute('type', 'application/ld+json');
  await page.goto('/customs/import');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Importing goods into Uganda/);
  await expect(page.locator('.topic-photo img')).toHaveAttribute('src', /markets01pix/);
});

test('customs and EFRIS routes have subject-matched topic images', async ({ page }) => {
  await page.goto('/customs/osbp');
  await expect(page.locator('.topic-photo img')).toHaveAttribute('src', /F8ju0EcXcAAyfN6/);
  await page.goto('/digital/efris');
  await expect(page.locator('.topic-photo img')).toHaveAttribute('src', /Fxgq7QhWcAEUMXx/);
});

test('search results are excluded from indexing', async ({ page }) => {
  await page.goto('/search?q=customs');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('.civic-search-result img').first()).toBeVisible();
});

test('footer credits the portfolio creator', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('contentinfo').getByRole('link', { name: /Built by Perez.*kweeziperez.com/i })).toHaveAttribute('href', 'https://kweeziperez.com/');
});

test('homepage parallax responds to scroll and back-to-top control is keyboard operable', async ({ page }) => {
  await page.goto('/');
  const media = page.locator('.civic-hero-media');
  await expect(media).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 640));
  await expect.poll(() => media.evaluate((node) => node.style.getPropertyValue('--hero-parallax-y'))).not.toBe('');
  const backToTop = page.getByRole('button', { name: 'Back to top' });
  await expect(backToTop).toBeVisible();
  await backToTop.focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
});

test('sitemap and robots rules are published', async ({ page }) => {
  const sitemap = await page.request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain('<urlset');
  expect(xml).toContain('/customs/import');
  expect(xml).toContain('/digital/efris');
  const robots = await page.request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap: https://ura-revenue-authority-portal.netlify.app/sitemap.xml');
});
