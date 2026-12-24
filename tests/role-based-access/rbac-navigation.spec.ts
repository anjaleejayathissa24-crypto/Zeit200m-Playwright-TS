
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Navigation', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Navigation visibility`, async ({ browser }) => {
      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        const menuItems = (process.env[`RBAC_${role.toUpperCase()}_MENU`] || '')
          .split(',')
          .map(item => item.trim())
          .filter(Boolean);

        test.skip(menuItems.length === 0, 'Configure the role menu items');

        for (const item of menuItems) {
          await expect(
            page.getByText(item, { exact: true }).first()
          ).toBeVisible();
        }
      } finally {
        await close();
      }
    });
  }
});
