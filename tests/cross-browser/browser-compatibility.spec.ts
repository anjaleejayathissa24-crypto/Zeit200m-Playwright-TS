import { test } from '../../src/fixtures/base.fixture';
import { expectSignInPageSmoke } from '../../src/helpers/ui-smoke.helper';

test.describe('Browser compatibility', () => {
  test('@cross-browser renders accessible sign-in controls', async ({ page }) => {
    await page.goto('/login');
    await expectSignInPageSmoke(page);
  });
});
