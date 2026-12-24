
import { test } from '@playwright/test';
import { openRolePage, expectAccessAllowed } from './rbac.helpers';

test('RBAC_ADMIN_001 - Admin can access configured admin page', async ({ browser }) => {
  const route = process.env.RBAC_ADMIN_PAGE;
  test.skip(!route, 'Configure RBAC_ADMIN_PAGE');

  const { page, close } = await openRolePage(browser, 'admin', route!);

  try {
    await expectAccessAllowed(page);
  } finally {
    await close();
  }
});
