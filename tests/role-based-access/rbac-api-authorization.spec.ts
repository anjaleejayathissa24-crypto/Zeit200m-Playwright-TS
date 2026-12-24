
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - API Authorization', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - API authorization`, async ({ browser }) => {
      const apiPath = process.env.RBAC_API_PATH;
      const expected = process.env[`RBAC_${role.toUpperCase()}_API_ALLOWED`];

      test.skip(!apiPath, 'Configure RBAC_API_PATH');
      test.skip(
        !['true', 'false'].includes(expected || ''),
        'Configure API permission for this role'
      );

      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        const response = await page.request.get(apiPath!);

        if (expected === 'true') {
          expect(response.status()).toBe(200);
        } else {
          expect([401, 403]).toContain(response.status());
        }
      } finally {
        await close();
      }
    });
  }
});
