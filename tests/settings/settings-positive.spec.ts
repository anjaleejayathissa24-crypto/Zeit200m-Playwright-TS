import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Settings - positive', () => {
  test('confirms settings are not exposed in the account navigation', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /settings/i);
  });
});
