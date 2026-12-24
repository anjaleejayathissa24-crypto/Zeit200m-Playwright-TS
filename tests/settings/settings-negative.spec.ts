import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Settings - negative', () => {
  test('does not expose settings navigation for the signed-in account', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /settings/i);
  });
});
