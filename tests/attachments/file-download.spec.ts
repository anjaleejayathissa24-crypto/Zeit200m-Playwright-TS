import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('File download', () => {
  test('confirms no attachment download page is exposed in navigation', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /attachments|files|uploads/i);
  });
});
