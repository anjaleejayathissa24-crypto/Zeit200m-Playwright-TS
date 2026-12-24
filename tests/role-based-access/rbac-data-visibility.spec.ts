
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Data Visibility', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Data visibility`, async ({ browser }) => {
      const expectedText = process.env[
        `RBAC_${role.toUpperCase()}_VISIBLE_TEXT`
      ];

      test.skip(!expectedText, 'Configure expected visible data for this role');

      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        await expect(
          page.getByText(expectedText!, { exact: false }).first()
        ).toBeVisible();
      } finally {
        await close();
      }
    });
  }
});
