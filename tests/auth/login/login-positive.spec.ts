import { test, expect, updateAuthStorageState } from '../../../src/fixtures/auth.fixture';
import { hasTestCredentials } from '../../support';
import { LoginPage } from '../../../src/pages/LoginPage';

test.describe('Login - positive', () => {
  test.skip(!hasTestCredentials, 'Configure credentials for the active frontend project.');

  test('signs in with the active frontend account', async ({ page, authCredentials, authStorageState }) => {
    if (!authStorageState) {
      throw new Error('Authenticated storage state was not created for this project.');
    }

    const login = new LoginPage(page);
    await login.goto();
    await login.login(authCredentials.email, authCredentials.password);

    await expect(page).not.toHaveURL(/\/login(?:\/)?(?:[?#].*)?$/);
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeHidden();
    await updateAuthStorageState(page, authStorageState);
  });
});
