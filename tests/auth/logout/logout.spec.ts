import { test, expect } from '../../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectSignInPage, featureRoutes } from '../../support';

test.describe('Logout', () => {
  test.skip(!hasTestCredentials, 'Set TEST_USER_EMAIL and TEST_USER_PASSWORD to run authenticated tests.');
  test('signs out and returns to the sign-in page', async ({ authenticatedPage, authCredentials, pages }) => {
    await authenticatedPage.goto(featureRoutes.dashboard);
    const signOut = authenticatedPage.getByRole('button', { name: /sign out|log out|logout/i });
    const signInHeading = authenticatedPage.getByRole('heading', { name: 'Sign In' });
    await expect(signOut.or(signInHeading).first()).toBeVisible({ timeout: 15_000 });
    if (await signInHeading.isVisible()) {
      await pages.login.login(authCredentials.email, authCredentials.password);
    }
    await expect(signOut).toBeVisible();
    await signOut.click();
    await expectSignInPage(authenticatedPage);
  });
});
