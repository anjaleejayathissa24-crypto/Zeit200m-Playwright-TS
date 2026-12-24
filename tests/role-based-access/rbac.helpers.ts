
import { test, expect, type Page, type Browser } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export type UserRole = 'admin' | 'partner' | 'user';

export function getRoleState(role: UserRole): string {
  const key = `RBAC_${role.toUpperCase()}_STATE`;
  const statePath = process.env[key];

  if (!statePath) {
    test.skip(true, `Configure ${key} with this role's Playwright storage state.`);
    throw new Error(`Missing environment variable: ${key}`);
  }

  const resolvedPath = path.resolve(statePath);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Storage state file not found: ${resolvedPath}`);
  }

  return resolvedPath;
}

export async function openRolePage(
  browser: Browser,
  role: UserRole,
  url: string
): Promise<{ page: Page; close: () => Promise<void> }> {
  const context = await browser.newContext({
    storageState: getRoleState(role),
  });

  const page = await context.newPage();

  await page.goto(url, {
    waitUntil: 'domcontentloaded',
  });

  return {
    page,
    close: () => context.close(),
  };
}

export function getRoleUrl(role: UserRole): string {
  const key = `RBAC_${role.toUpperCase()}_URL`;
  const url = process.env[key];

  if (!url) {
    test.skip(true, `Configure ${key} with a page URL for this role.`);
    throw new Error(`Missing environment variable: ${key}`);
  }

  return url;
}

export async function expectAccessDenied(page: Page) {
  const currentUrl = page.url();

  const deniedUrl =
    /login|signin|unauthorized|forbidden|access-denied/i.test(currentUrl);

  const deniedMessage = page.getByText(
    /access denied|unauthorized|forbidden|permission denied/i
  ).first();

  const deniedStatus = page.locator('body');

  await expect
    .poll(async () => {
      if (deniedUrl) return true;

      if (await deniedMessage.isVisible().catch(() => false)) {
        return true;
      }

      return false;
    })
    .toBe(true);
}

export async function expectAccessAllowed(page: Page) {
  await expect(page.locator('body')).toBeVisible();

  await expect(page).not.toHaveURL(
    /login|signin|unauthorized|forbidden|access-denied/i
  );
}

export function requireEnvironment(...keys: string[]) {
  const missing = keys.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    test.skip(true, `Configure environment variables: ${missing.join(', ')}`);
  }
}
