
import { test, expect } from '../../src/fixtures/auth.fixture';
import { SessionManagementPage } from '../../src/pages/SessionManagementPage';

test.describe('Session Management - UI', () => {
  test('shows the session controls and table', async ({ authenticatedPage }) => {
    const sessionsPage = new SessionManagementPage(authenticatedPage);
    await sessionsPage.open();

    await expect(sessionsPage.sessionManagementContainer).toBeVisible();
    await expect(sessionsPage.searchInput).toBeVisible();
    await expect(sessionsPage.revokeButton).toBeVisible();
    await expect(sessionsPage.sessionTable).toBeVisible();
    await expect(sessionsPage.tableToolbarButton).toBeVisible();
  });
});
