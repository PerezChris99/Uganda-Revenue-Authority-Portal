import { test, expect } from '@playwright/test';

test('home renders a permanent non-official notice and primary services', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/Concept redesign — demonstration only/i)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Make complex service journeys easier to understand/i })).toBeVisible();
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

test('home navigation keeps the hero carousel free of visible controls', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(page.locator('.civic-hero-image.is-active img')).toBeVisible();
  await expect(page.locator('.civic-slide-controls, .civic-slide-progress, .civic-slide-count')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Pause slideshow|Play slideshow|Next featured story|Previous featured story/ })).toHaveCount(0);
});

test('topic page shows a relevant editorial image', async ({ page }) => {
  await page.goto('/customs/import');
  const photo = page.locator('.topic-photo img');
  await expect(photo).toBeVisible();
  await expect(photo.first()).toHaveAttribute('alt', /cargo|port|freight|forklift|warehouse|container/i);
  await expect(photo).toHaveCount(4);
  const sources = await photo.evaluateAll((images) => images.map((image) => new URL(image.currentSrc || image.src).pathname));
  expect(new Set(sources).size).toBe(4);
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
    const mobileDock = page.locator('.civic-mobile-dock');
    await expect(mobileDock).toBeVisible();
    const dockLayout = await mobileDock.evaluate((node) => {
      const rect = node.getBoundingClientRect();
      return {
        position: getComputedStyle(node).position,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
      };
    });
    expect(dockLayout.position, 'mobile dock must use fixed positioning').toBe('fixed');
    expect(Math.abs(dockLayout.left), 'dock must start at the viewport edge').toBeLessThanOrEqual(1);
    expect(Math.abs(dockLayout.width - width), 'dock must fit the viewport width').toBeLessThanOrEqual(1);
    expect(Math.abs(dockLayout.bottom - 844), 'dock must stay flush with the viewport bottom').toBeLessThanOrEqual(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `unexpected horizontal overflow at ${width}px`).toBe(false);

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const dockBottomAfterScroll = await mobileDock.evaluate((node) => node.getBoundingClientRect().bottom);
    expect(Math.abs(dockBottomAfterScroll - 844), 'dock must remain pinned after scrolling').toBeLessThanOrEqual(1);
  }
});


test('mobile internal routes stay inside the viewport without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const routes = [
    '/',
    '/services',
    '/taxes/vat',
    '/customs/import',
    '/digital/efris',
    '/about',
    '/search?q=EFRIS',
  ];

  for (const route of routes) {
    await page.goto(route);
    const dock = page.locator('.civic-mobile-dock');
    await expect(dock, route + ' should keep mobile navigation visible').toBeVisible();
    await expect(dock, route + ' should keep mobile navigation fixed').toHaveCSS('position', 'fixed');

    const layout = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
    }));
    expect(layout.documentWidth, route + ' document width').toBeLessThanOrEqual(layout.viewportWidth);
    expect(layout.bodyWidth, route + ' body width').toBeLessThanOrEqual(layout.viewportWidth);

    await page.evaluate(() => window.scrollTo({ left: 10000, top: window.scrollY }));
    expect(await page.evaluate(() => window.scrollX), route + ' must not scroll sideways').toBe(0);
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
  await expect(page).toHaveTitle('Uganda Revenue Information Concept | Independent Redesign');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Uganda Revenue Information Concept | Independent Redesign');
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', 'Uganda Revenue Information Concept | Independent Redesign');
  await expect(page.locator('meta[property="og:title"]')).not.toContainText('Kweezi');
  await expect(page.locator('meta[name="twitter:title"]')).not.toContainText('Kweezi');
  await expect(page.locator('meta[name="author"]')).toHaveAttribute('content', 'Kweezi Perez Christopher');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ura-revenue-authority-portal.netlify.app/');
  await expect(page.locator('script#page-structured-data')).toHaveAttribute('type', 'application/ld+json');
  await page.goto('/customs/import');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Importing goods into Uganda/);
  await expect(page.locator('.topic-photo img').first()).toHaveAttribute('src', /images/);
});

test('customs and EFRIS routes have subject-matched topic images', async ({ page }) => {
  await page.goto('/customs/osbp');
  await expect(page.locator('.topic-photo img').first()).toHaveAttribute('src', /images/);
  await page.goto('/digital/efris');
  await expect(page.locator('.topic-photo img').first()).toHaveAttribute('src', /images/);
});

test('search results are excluded from indexing', async ({ page }) => {
  await page.goto('/search?q=customs');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('.civic-search-result img').first()).toBeVisible();
});

test('footer credits the portfolio creator', async ({ page }) => {
  await page.goto('/');
  const creatorLink = page.getByRole('contentinfo').getByRole('link', { name: /Built by Perez/i });
  await expect(creatorLink).toHaveAttribute('href', 'https://kweeziperez.com/');
  await expect(creatorLink).toHaveAttribute('target', '_blank');
  await expect(creatorLink).toHaveText('Built by Perez');
  await expect(creatorLink).not.toContainText('kweeziperez.com');
  await expect(page.locator('.civic-footer-links')).toContainText('Cookies');
});

test('homepage parallax responds to scroll and back-to-top control is keyboard operable', async ({ page }) => {
  await page.goto('/');
  const media = page.locator('.civic-hero-media');
  await expect(media).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 640));
  await expect.poll(() => media.evaluate((node) => node.style.getPropertyValue('--hero-parallax-y'))).not.toBe('');
  const backToTop = page.getByRole('button', { name: 'Back to top' });
  await expect(backToTop).toBeVisible();
  await expect(backToTop.locator('svg')).toHaveCount(2);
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
  expect(xml).toContain('/legal-policy/laws-acts-regulations');
  expect(xml).toContain('/research-publications/trade-reports');
  const robots = await page.request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap: https://ura-revenue-authority-portal.netlify.app/sitemap.xml');
});


test('desktop navigation uses the full-width modern dropdown system', async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto('/');
  const navBand = page.locator('.civic-nav-band');
  const navInner = page.locator('.civic-nav-inner');
  await expect(navBand).toBeVisible();
  const bandBox = await navBand.boundingBox();
  const innerBox = await navInner.boundingBox();
  expect(bandBox.width).toBeGreaterThan(1590);
  expect(innerBox.width).toBeGreaterThan(1450);

  await page.locator('.civic-nav-menu summary').filter({ hasText: 'Services' }).click();
  const megaMenu = page.locator('.civic-nav-menu').filter({ has: page.locator('summary', { hasText: 'Services' }) }).locator('.civic-mega-menu');
  await expect(megaMenu).toBeVisible();
  await expect(megaMenu.getByRole('link', { name: /Group TIN registration/ })).toBeVisible();
  await expect(megaMenu.getByRole('link', { name: /Register as a tax agent/ })).toBeVisible();

  await page.locator('.civic-nav-menu summary').filter({ hasText: 'Taxes' }).click();
  await expect(page.locator('.civic-nav-menu[open]')).toHaveCount(1);
  await expect(page.locator('.civic-nav-menu').filter({ has: page.locator('summary', { hasText: 'Taxes' }) }).locator('.civic-mega-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.civic-nav-menu[open]')).toHaveCount(0);
});

test('all page content uses the expanded desktop canvas', async ({ page }) => {
  await page.setViewportSize({ width: 1720, height: 1000 });
  for (const path of ['/', '/services', '/taxes/paye', '/customs/import', '/digital/efris', '/about']) {
    await page.goto(path);
    const canvas = page.locator(path === '/' ? '.civic-home-finder' : '.civic-page-content').first();
    const box = await canvas.boundingBox();
    expect(box.width, 'page canvas too narrow for ' + path).toBeGreaterThan(1500);
  }
});

test('group TIN route preselects its own application path', async ({ page }) => {
  await page.goto('/services/group-tin');
  await expect(page.getByRole('combobox', { name: /Which situation applies/ })).toHaveValue('group');
  await expect(page.getByRole('heading', { name: /Group TIN registration/ })).toBeVisible();
});

test('homepage service cards display independent main and supporting photos', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('.civic-service-card');
  await expect(cards).toHaveCount(4);
  for (let index = 0; index < 4; index += 1) {
    await expect(cards.nth(index).locator('.civic-service-image-grid img')).toHaveCount(3);
  }
});

test('new public-navigation families are discoverable in desktop navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto('/');
  for (const label of ['Legal & Policy', 'Opportunities', 'Research & Publications']) {
    await expect(page.locator('.civic-nav-menu summary').filter({ hasText: label })).toBeVisible();
  }
});

test('full creator identity is present in structured metadata', async ({ page }) => {
  await page.goto('/');
  const data = await page.locator('#page-structured-data').textContent();
  expect(data).toContain('Kweezi Perez Christopher');
  expect(data).toContain('https://github.com/PerezChris99');
});
test('homepage image-led categories include supporting photos', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.civic-service-card .civic-service-image-grid img')).toHaveCount(12);
  await expect(page.locator('.civic-pillar-gallery img')).toHaveCount(9);
  await expect(page.locator('.civic-outreach-image img')).toHaveCount(3);
  await expect(page.locator('.civic-institution-image img')).toHaveCount(3);
  await expect(page.locator('.civic-insight-gallery img')).toHaveCount(12);
});

test('navigation subpages use four different images per page', async ({ page }) => {
  const routes = [
    '/services/tin/individual',
    '/services/tin/non-individual',
    '/services/group-tin',
    '/services/file',
    '/services/pay',
    '/taxes/vat',
    '/taxes/paye',
    '/taxes/rental',
    '/customs/import',
    '/customs/export',
    '/customs/warehousing',
    '/digital/efris',
    '/digital/askura',
    '/learn/publications',
    '/legal-policy/laws-acts-regulations',
    '/legal-policy/case-summary-reports',
    '/research-publications/statistics',
    '/research-publications/revenue-performance',
  ];
  for (const route of routes) {
    await page.goto(route);
    const photos = page.locator('.topic-photo-gallery img');
    await expect(photos, route + ' should show four topic photos').toHaveCount(4);
    const ids = await photos.evaluateAll((items) => items.map((image) => new URL(image.src).pathname));
    expect(new Set(ids).size, route + ' should not repeat a photo inside the gallery').toBe(4);
  }
});


test('homepage editorial galleries keep photos and section copy visible across breakpoints', async ({ page }) => {
  const gallerySelectors = [
    '.civic-pillar-gallery',
    '.civic-insight-gallery',
    '.civic-feature-gallery',
  ];

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /One clear route through a wide range of services/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Help people get the right step right the first time/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Mobilising revenue for national development/i })).toBeVisible();

    await expect(page.locator('.civic-pillar-copy')).toHaveCount(3);
    await expect(page.locator('.civic-pillar-copy').first()).toBeVisible();
    await expect(page.locator('.civic-insight-row')).toHaveCount(4);
    await expect(page.locator('.civic-insight-row > div').first()).toBeVisible();
    await expect(page.locator('.civic-outreach-copy')).toBeVisible();
    await expect(page.locator('.civic-institution-copy')).toBeVisible();

    for (const selector of gallerySelectors) {
      const galleries = page.locator(selector);
      await expect(galleries.first()).toBeVisible();
      const results = await galleries.evaluateAll((nodes) => nodes.map((gallery) => {
        const images = [...gallery.querySelectorAll('img')].map((image) => {
          const rect = image.getBoundingClientRect();
          return {
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height,
          };
        });
        const overlaps = images.some((image, index) => images.slice(index + 1).some((other) => (
          image.left < other.right - 1
          && image.right > other.left + 1
          && image.top < other.bottom - 1
          && image.bottom > other.top + 1
        )));
        return { images, overlaps };
      }));

      expect(results.length, selector + ' gallery count').toBeGreaterThan(0);
      for (const result of results) {
        expect(result.images, selector + ' should render three photos').toHaveLength(3);
        expect(result.images.every((image) => image.width > 20 && image.height > 20), selector + ' images should have visible dimensions').toBe(true);
        expect(result.overlaps, selector + ' images should not cover one another').toBe(false);
      }
    }
  }
});
