import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('File upload', () => {
  test('confirms no attachment upload page is exposed in navigation', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /attachments|files|uploads/i);
  });
});
