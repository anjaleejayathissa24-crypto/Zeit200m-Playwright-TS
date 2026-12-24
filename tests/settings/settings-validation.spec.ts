import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Settings - validation', () => {
  test('confirms settings controls are unavailable without a settings page', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /settings/i);
  });
});
