import { test, expect } from '../../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectSignInPage, featureRoutes } from '../../support';

test.describe('Session management', () => {
  test.skip(!hasTestCredentials || !featureRoutes.dashboard, 'Set credentials and DASHBOARD_ROUTE to run this feature test.');
  test('keeps the signed-in session across a reload', async ({ authenticatedPage }) => {
    await authenticatedPage.goto(featureRoutes.dashboard!);
    await authenticatedPage.reload();
    await expect(authenticatedPage).not.toHaveURL(/\/login/);
  });
});
