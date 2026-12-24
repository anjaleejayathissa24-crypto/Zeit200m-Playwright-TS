
import { test } from '@playwright/test';
import { openRolePage, expectAccessAllowed } from './rbac.helpers';

test('RBAC_PARTNER_001 - Partner can access configured partner page', async ({ browser }) => {
  const route = process.env.RBAC_PARTNER_PAGE;
  test.skip(!route, 'Configure RBAC_PARTNER_PAGE');

  const { page, close } = await openRolePage(browser, 'partner', route!);

  try {
    await expectAccessAllowed(page);
  } finally {
    await close();
  }
});
