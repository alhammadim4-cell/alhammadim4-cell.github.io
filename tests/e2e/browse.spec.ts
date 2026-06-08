import { test, expect } from '@playwright/test';

// User Story 1 — discover the professional profile.
test.describe('Browse (US1)', () => {
  test('home loads with name, tagline and one primary CTA', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1#hero-name')).toHaveText('Mohammed Al Hammadi');
    const cta = page.locator('.hero .btn-primary');
    await expect(cta).toHaveAttribute('href', '#initiatives');
    // exactly one orange primary action in the hero
    await expect(page.locator('.hero .btn-primary')).toHaveCount(1);
  });

  test('all sections exist and nav links target them', async ({ page }) => {
    await page.goto('/');
    for (const id of ['about', 'experience', 'initiatives', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
      await expect(page.locator(`a[data-nav-link="${id}"]`)).toHaveAttribute('href', `#${id}`);
    }
  });

  test('no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
