import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export interface AuthCredentials {
  email: string;
  password: string;
}

export function findAuthCredentials(
  env: NodeJS.ProcessEnv,
  projectName: string,
): AuthCredentials | undefined {
  const prefix = projectName.toLowerCase().includes('testhub') ? 'TESTHUB' : 'PARTNER';
  const email =
    env[`${prefix}_TEST_USER_EMAIL`] || env.TEST_USER_EMAIL || env.TEST_EMAIL;
  const password =
    env[`${prefix}_TEST_USER_PASSWORD`] || env.TEST_USER_PASSWORD || env.TEST_PASSWORD;

  return email && password ? { email, password } : undefined;
}

export function getAuthCredentials(
  env: NodeJS.ProcessEnv = process.env,
  projectName = 'partner',
): AuthCredentials {
  const credentials = findAuthCredentials(env, projectName);
  if (!credentials) {
    const prefix = projectName.toLowerCase().includes('testhub') ? 'TESTHUB' : 'PARTNER';
    throw new Error(
      `Set ${prefix}_TEST_USER_EMAIL and ${prefix}_TEST_USER_PASSWORD to use authenticated tests.`,
    );
  }

  return credentials;
}

export async function loginAndSaveState(
  page: Page,
  credentials: AuthCredentials,
  statePath = 'playwright/auth/admin-auth.json',
): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(credentials.email, credentials.password);
  await page.context().storageState({ path: statePath });
}
