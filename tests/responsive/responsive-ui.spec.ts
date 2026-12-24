import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Responsive UI', () => {
  test('keeps sign-in controls visible at mobile, tablet, and desktop sizes', async ({ page }) => {
    await page.goto('/login');
    for (const viewport of [{ width: 375, height: 812 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
      await page.setViewportSize(viewport);
      await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeVisible();
      await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `Horizontal overflow at width ${viewport.width}`).toBe(false);
    }
  });
});
