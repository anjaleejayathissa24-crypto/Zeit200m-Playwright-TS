
import { test, expect } from '../../src/fixtures/auth.fixture';
import { SessionManagementPage } from '../../src/pages/SessionManagementPage';

test.describe('Session Management - table controls', () => {
  test('offers page-size options in the table toolbar', async ({ authenticatedPage }) => {
    const sessionsPage = new SessionManagementPage(authenticatedPage);
    await sessionsPage.open();
    await sessionsPage.tableToolbarButton.click();

    for (const pageSize of ['10', '20', '50', 'All']) {
      await expect(authenticatedPage.getByRole('option', { name: pageSize, exact: true }))
        .toBeVisible();
    }

    await authenticatedPage.keyboard.press('Escape');
    await expect(authenticatedPage.getByRole('option')).toHaveCount(0);
  });
});
