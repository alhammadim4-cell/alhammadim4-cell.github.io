import { test, expect } from '@playwright/test';

// User Story 2 — bilingual EN/AR with correct direction.
test.describe('Bilingual + RTL (US2)', () => {
  test('English page is LTR with an Arabic toggle', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const toggle = page.locator('[data-lang-toggle]');
    await expect(toggle).toHaveText('العربية');
    await expect(toggle).toHaveAttribute('href', /\/ar\//);
  });

  test('Arabic page is RTL and localized', async ({ page }) => {
    await page.goto('/ar/');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('h1#hero-name')).toHaveText('محمد الحمادي');
    const toggle = page.locator('[data-lang-toggle]');
    await expect(toggle).toHaveText('English');
  });

  test('reciprocal hreflang alternates are present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="ar"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
  });

  test('toggle preserves the current section hash', async ({ page }) => {
    await page.goto('/#experience');
    // the progressive-enhancement script syncs the hash onto the toggle href
    await expect(page.locator('[data-lang-toggle]')).toHaveAttribute('href', /\/ar\/#experience/);
  });
});
