import { test, expect } from '../../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectSignInPage, featureRoutes } from '../../support';

test.describe('Session expiry', () => {
  test.skip(!hasTestCredentials || !featureRoutes.dashboard, 'Set credentials and DASHBOARD_ROUTE to run this feature test.');
  test('requires sign-in after cookies and local session data are cleared', async ({ authenticatedPage }) => {
    await authenticatedPage.goto(featureRoutes.dashboard!);
    await authenticatedPage.context().clearCookies();
    await authenticatedPage.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await authenticatedPage.goto(featureRoutes.dashboard!);
    await expectSignInPage(authenticatedPage);
  });
});
