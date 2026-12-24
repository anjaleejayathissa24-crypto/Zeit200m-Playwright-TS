import type { BrowserContext, Page } from '@playwright/test';
import { test as baseTest, expect } from './base.fixture';
import { findAuthCredentials, type AuthCredentials } from '../helpers/auth.helper';
import { environment } from '../../config/environment.config';
import { LoginPage } from '../pages/LoginPage';

const AUTH_SESSION_REFRESH_INTERVAL_MS = 60 * 1000;

type AuthStorageState = Awaited<ReturnType<BrowserContext['storageState']>>;

type SessionStorageEntry = {
  name: string;
  value: string;
};

export type AuthStorageStateHolder = {
  current: AuthStorageState;
  sessionStorageByOrigin: Record<string, SessionStorageEntry[]>;
  needsLogin: boolean;
  authenticatedAt: number;
};

type AuthWorkerFixtures = {
  authStorageState: AuthStorageStateHolder | undefined;
};

export const test = baseTest.extend<{
  authCredentials: AuthCredentials;
  authenticatedPage: Page;
}, AuthWorkerFixtures>({
  authStorageState: [async ({ browser }, use, workerInfo) => {
    const credentials = findAuthCredentials(process.env, workerInfo.project.name);
    if (!credentials) {
      await use(undefined);
      return;
    }

    const isTestHub = workerInfo.project.name.toLowerCase().includes('testhub');
    const baseURL = isTestHub ? environment.testHubBaseURL : environment.partnerBaseURL;
    const loginContext = await browser.newContext({ baseURL });
    const loginPage = new LoginPage(await loginContext.newPage());
    let storageState: AuthStorageState;
    let sessionStorageByOrigin: Record<string, SessionStorageEntry[]>;
    try {
      await loginPage.goto();
      await loginPage.login(credentials.email, credentials.password);
      await expect(loginPage.page.getByRole('button', { name: 'Logout' })).toBeVisible();
      storageState = await loginContext.storageState();
      sessionStorageByOrigin = {
        [new URL(loginPage.page.url()).origin]: await captureSessionStorage(loginPage.page),
      };
    } finally {
      await loginContext.close();
    }

    await use({
      current: storageState,
      sessionStorageByOrigin,
      needsLogin: false,
      authenticatedAt: Date.now(),
    });
  }, { scope: 'worker' }],
  authCredentials: async ({}, use, testInfo) => {
    const credentials = findAuthCredentials(process.env, testInfo.project.name);
    if (!credentials) {
      const prefix = testInfo.project.name.toLowerCase().includes('testhub') ? 'TESTHUB' : 'PARTNER';
      testInfo.skip(
        true,
        `Set ${prefix}_TEST_USER_EMAIL and ${prefix}_TEST_USER_PASSWORD for this project.`,
      );
      return;
    }

    await use(credentials);
  },
  authenticatedPage: async ({ page, authCredentials, authStorageState }, use, testInfo) => {
    if (!authStorageState) {
      throw new Error('Authenticated storage state was not created for this project.');
    }

    const context = page.context();
    if (authStorageState.current.cookies.length) {
      await context.addCookies(authStorageState.current.cookies);
    }
    await page.addInitScript((origins) => {
      const { storageOrigins, sessionStorageByOrigin } = origins;
      const originState = storageOrigins.find(({ origin }) => origin === window.location.origin);
      for (const item of originState?.localStorage ?? []) {
        window.localStorage.setItem(item.name, item.value);
      }
      for (const item of sessionStorageByOrigin[window.location.origin] ?? []) {
        window.sessionStorage.setItem(item.name, item.value);
      }
    }, {
      storageOrigins: authStorageState.current.origins,
      sessionStorageByOrigin: authStorageState.sessionStorageByOrigin,
    });

    if (
      !authStorageState.needsLogin &&
      Date.now() - authStorageState.authenticatedAt < AUTH_SESSION_REFRESH_INTERVAL_MS
    ) {
      await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() =>
        /^\/login\/?$/.test(window.location.pathname) ||
        [...document.querySelectorAll('h1, h2, h3')]
          .some((heading) => heading.textContent?.trim() === 'Sign In') ||
        [...document.querySelectorAll('button')].some((button) =>
          button.getAttribute('aria-label')?.trim() === 'Logout' ||
          button.textContent?.trim() === 'Logout',
        ),
      );

      authStorageState.needsLogin =
        /^\/login\/?$/.test(new URL(page.url()).pathname) ||
        await page.getByRole('heading', { name: 'Sign In' }).isVisible();
    } else {
      authStorageState.needsLogin = true;
    }

    if (authStorageState.needsLogin) {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(authCredentials.email, authCredentials.password);
      await updateAuthStorageState(page, authStorageState);
      await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
      authStorageState.authenticatedAt = Date.now();
    } else {
      await updateAuthStorageState(page, authStorageState);
    }

    try {
      await use(page);
    } finally {
      if (page.isClosed()) {
        authStorageState.needsLogin = true;
        return;
      }

      const pageURL = new URL(page.url());
      const signedIn =
        !/^\/login\/?$/.test(pageURL.pathname) &&
        !(await page.getByRole('heading', { name: 'Sign In' }).isVisible()) &&
        await page.getByRole('button', { name: 'Logout', exact: true }).isVisible();

      if (signedIn) {
        await updateAuthStorageState(page, authStorageState);
      } else {
        authStorageState.needsLogin = true;
      }
    }
  },
});

export { expect };

export async function updateAuthStorageState(
  page: Page,
  holder: AuthStorageStateHolder,
): Promise<void> {
  holder.current = await page.context().storageState();
  const origin = new URL(page.url()).origin;
  if (origin !== 'null') {
    holder.sessionStorageByOrigin[origin] = await captureSessionStorage(page);
  }
  holder.needsLogin = false;
}

async function captureSessionStorage(page: Page): Promise<SessionStorageEntry[]> {
  return page.evaluate(() => {
    const entries: SessionStorageEntry[] = [];
    for (let index = 0; index < window.sessionStorage.length; index += 1) {
      const name = window.sessionStorage.key(index);
      if (name !== null) {
        entries.push({ name, value: window.sessionStorage.getItem(name) ?? '' });
      }
    }
    return entries;
  });
}
