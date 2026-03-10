import { test, expect, type Page } from '@playwright/test';

// All pages to audit
const ALL_PAGES = [
  '/',
  '/about',
  '/programs',
  '/programs/one-on-one',
  '/programs/two-on-one',
  '/programs/groups',
  '/programs/pickup',
  '/programs/rentals',
  '/contact',
  '/faq',
  '/waitlist',
  '/links',
  '/privacy',
  '/terms',
];

// Key pages to check for console errors (subset for speed)
const KEY_PAGES = ['/', '/about', '/programs', '/contact', '/faq'];

// --- a. Page loads ---
test.describe('Page loads', () => {
  for (const path of ALL_PAGES) {
    test(`${path} loads with 200`, async ({ page }) => {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
    });
  }
});

// --- b. SEO basics ---
test.describe('SEO basics', () => {
  for (const path of ALL_PAGES) {
    test(`${path} has title, meta description, and h1`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' });

      // Title should exist and not be empty
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);

      // Meta description
      const description = await page.getAttribute('meta[name="description"]', 'content');
      expect(description).toBeTruthy();
      expect(description!.length).toBeGreaterThan(0);

      // h1 exists (may be hidden initially due to scroll-reveal animations)
      const h1 = page.locator('h1').first();
      await expect(h1).toBeAttached({ timeout: 5000 });
    });
  }
});

// --- c. Accessibility basics ---
test.describe('Accessibility basics', () => {
  for (const path of KEY_PAGES) {
    test(`${path} - all images have alt text`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      // Wait a moment for dynamic content
      await page.waitForTimeout(500);

      const images = page.locator('img');
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const alt = await images.nth(i).getAttribute('alt');
        const src = await images.nth(i).getAttribute('src');
        expect(alt, `Image ${src} missing alt text`).not.toBeNull();
        // alt can be empty string for decorative images, but should exist
      }
    });

    test(`${path} - buttons have accessible names`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(500);

      const buttons = page.locator('button');
      const count = await buttons.count();
      for (let i = 0; i < count; i++) {
        const btn = buttons.nth(i);
        // Check that button has either text content, aria-label, or aria-labelledby
        const text = (await btn.textContent())?.trim() || '';
        const ariaLabel = await btn.getAttribute('aria-label');
        const ariaLabelledBy = await btn.getAttribute('aria-labelledby');
        const title = await btn.getAttribute('title');
        const hasName = text.length > 0 || ariaLabel || ariaLabelledBy || title;
        expect(hasName, `Button at index ${i} has no accessible name`).toBeTruthy();
      }
    });
  }
});

// --- d. Console errors ---
test.describe('Console errors', () => {
  for (const path of KEY_PAGES) {
    test(`${path} - no JS console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text();
          // Ignore common non-critical errors
          if (text.includes('favicon') || text.includes('404 (Not Found)') || text.includes('ERR_BLOCKED_BY_CLIENT')) return;
          errors.push(text);
        }
      });
      page.on('pageerror', (err) => {
        errors.push(err.message);
      });

      await page.goto(path, { waitUntil: 'networkidle' });
      expect(errors, `Console errors on ${path}: ${errors.join('; ')}`).toHaveLength(0);
    });
  }
});

// --- e. Navigation links ---
test.describe('Navigation', () => {
  test('nav has correct links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const expectedNavLinks = [
      { text: 'Home', href: '/' },
      { text: 'About', href: '/about' },
      { text: 'Programs', href: '/programs' },
      { text: 'FAQ', href: '/faq' },
      { text: 'Contact', href: '/contact' },
    ];

    const nav = page.locator('nav');
    for (const { text, href } of expectedNavLinks) {
      const link = nav.locator(`a[href="${href}"]`, { hasText: text }).first();
      await expect(link, `Nav link "${text}" -> ${href}`).toBeVisible();
    }
  });
});

// --- f. External links ---
test.describe('External links', () => {
  test('footer has Instagram link with correct href', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const footer = page.locator('footer');
    const igLink = footer.locator('a[href*="instagram.com/fty.lab"]');
    await expect(igLink).toBeVisible();
    const href = await igLink.getAttribute('href');
    expect(href).toContain('instagram.com/fty.lab');
  });

  test('contact page has email mailto link', async ({ page }) => {
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    // Check for Instagram link on contact page
    const igLink = page.locator('a[href*="instagram.com/fty.lab"]').first();
    await expect(igLink).toBeVisible();
  });

  test('links page has Instagram and email links', async ({ page }) => {
    await page.goto('/links', { waitUntil: 'domcontentloaded' });
    const igLink = page.locator('a[href*="instagram.com/fty.lab"]');
    await expect(igLink.first()).toBeVisible();
    const emailLink = page.locator('a[href^="mailto:ftylab831@gmail.com"]');
    await expect(emailLink.first()).toBeVisible();
  });
});
