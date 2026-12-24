
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Button Visibility', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Restricted buttons visibility`, async ({ browser }) => {
      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        const restrictedButtons = (
          process.env.RBAC_RESTRICTED_BUTTONS || 'Delete,Manage Users'
        ).split(',').map(value => value.trim()).filter(Boolean);

        const expected = process.env[
          `RBAC_${role.toUpperCase()}_CAN_SEE_RESTRICTED_BUTTONS`
        ];

        test.skip(
          !['true', 'false'].includes(expected || ''),
          'Configure restricted button visibility'
        );

        for (const name of restrictedButtons) {
          const button = page.getByRole('button', {
            name: new RegExp(name, 'i')
          }).first();

          if (expected === 'true') {
            await expect(button).toBeVisible();
          } else {
            await expect(button).toBeHidden();
          }
        }
      } finally {
        await close();
      }
    });
  }
});
