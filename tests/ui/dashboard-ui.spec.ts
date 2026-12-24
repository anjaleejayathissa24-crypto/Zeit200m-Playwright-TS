import { test, expect } from '../../src/fixtures/auth.fixture';

test('Dashboard', async ({ authenticatedPage }) => {
  await authenticatedPage.goto('/dashboard');
  await expect(authenticatedPage).toHaveURL(/\/dashboard(?:\/)?(?:\?.*)?$/);
  await expect(authenticatedPage.getByRole('main')).toBeVisible();
});