import { test, expect } from '@playwright/test';

// User Story 3 — make contact and obtain the CV.
for (const path of ['/', '/ar/']) {
  test(`contact actions are present and correct (${path})`, async ({ page }) => {
    await page.goto(path);
    const section = page.locator('#contact');

    await expect(section.locator('a[href^="mailto:alhammadim4@gmail.com"]').first()).toBeVisible();
    await expect(section.locator('a[href^="tel:+971"]')).toHaveCount(1);

    const linkedin = section.locator('a[href*="linkedin.com/in/mohamed-al-hammadi"]').first();
    await expect(linkedin).toHaveAttribute('target', '_blank');
    await expect(linkedin).toHaveAttribute('rel', /noopener/);

    const cv = section.locator('a[href$="mohammed-al-hammadi-cv.pdf"]');
    await expect(cv).toHaveAttribute('download', '');
  });
}
