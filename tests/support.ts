import { expect, type APIResponse, type Page, type Response } from '@playwright/test';
import { environment } from '../config/environment.config';
import type { AuthCredentials } from '../src/helpers/auth.helper';
import { LoginPage } from '../src/pages/LoginPage';

export const hasTestCredentials = Boolean(
  ((process.env.PARTNER_TEST_USER_EMAIL || process.env.TEST_USER_EMAIL || process.env.TEST_EMAIL) &&
    (process.env.PARTNER_TEST_USER_PASSWORD || process.env.TEST_USER_PASSWORD || process.env.TEST_PASSWORD)) ||
    ((process.env.TESTHUB_TEST_USER_EMAIL || process.env.TEST_USER_EMAIL || process.env.TEST_EMAIL) &&
      (process.env.TESTHUB_TEST_USER_PASSWORD || process.env.TEST_USER_PASSWORD || process.env.TEST_PASSWORD)),
);

export const featureRoutes = {
  dashboard: process.env.DASHBOARD_ROUTE || '/dashboard',
  tasks: process.env.TASKS_ROUTE || '/development-task',
  reportedTasks: process.env.REPORTED_TASKS_ROUTE || '/reporting-tasks',
  projects: process.env.PROJECTS_ROUTE || '/brand',
  users: process.env.USERS_ROUTE || '/users',
  groupManagement: process.env.GROUP_MANAGEMENT_ROUTE || process.env.TEAMS_ROUTE || '/groups',
  moneySiteChecker: process.env.MONEY_SITE_CHECKER_ROUTE || '/nawala',
  screenshotTaker: process.env.SCREENSHOT_TAKER_ROUTE || '/screenshot-taker',
  manualWayback: process.env.MANUAL_WAYBACK_ROUTE || '/do-wayback',
  notifications: process.env.NOTIFICATIONS_ROUTE || '/announcements',
  comments: process.env.COMMENTS_ROUTE,
  attachments: process.env.ATTACHMENTS_ROUTE,
  settings: process.env.SETTINGS_ROUTE,
};

const defaultApiEndpoints: Record<string, string> = {
  AUTH_API_ENDPOINT: '/api/auth/me',
  DASHBOARD_API_ENDPOINT: '/api/dashboard/overview',
  TASKS_API_ENDPOINT: '/api/developer-tasks',
  REPORTED_TASKS_API_ENDPOINT: '/api/reporting-tasks',
  USERS_API_ENDPOINT: '/api/users',
  PROJECTS_API_ENDPOINT: '/api/brands',
  NOTIFICATIONS_API_ENDPOINT: '/api/notifications',
};

export function getInvalidTestCredentials(
  projectName: string,
): { email: string; password: string } {
  const prefix = projectName.toLowerCase().includes('testhub') ? 'TESTHUB' : 'PARTNER';
  const email = process.env[`${prefix}_INVALID_TEST_USER_EMAIL`];
  const password = process.env[`${prefix}_INVALID_TEST_USER_PASSWORD`];
  if (email && password) {
    return { email, password };
  }

  return {
    email: `invalid-${prefix.toLowerCase()}@example.test`,
    password: 'playwright-invalid-password',
  };
}

export async function expectSignInPage(page: Page): Promise<void> {
  await expect(page).toHaveURL(/\/login(?:\/)?(?:[?#].*)?$/);
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
}

export async function expectProtectedRoute(page: Page, route: string): Promise<void> {
  const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
  await throwIfRateLimited(page, response, route);
  if (/\/login(?:\/)?(?:[?#].*)?$/.test(page.url())) {
    await expectSignInPage(page);
    return;
  }

  if (await page.getByRole('heading', { name: 'Sign In' }).isVisible()) {
    return;
  }

  if (response && [401, 403].includes(response.status())) {
    return;
  }

  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
}

async function throwIfRateLimited(page: Page, response: Response | null, route: string): Promise<void> {
  if (
    response?.status() === 429 ||
    await page.getByRole('heading', { name: /you are being rate limited/i }).isVisible()
  ) {
    throw new Error(`Cannot verify ${route}: Cloudflare rate-limited the request (HTTP 429 / Error 1015).`);
  }
}

export async function expectFeatureHeading(
  page: Page,
  route: string | undefined,
  heading: string | RegExp,
  authCredentials?: AuthCredentials,
): Promise<boolean> {
  if (!route) {
    throw new Error(`No route was configured for feature heading ${String(heading)}`);
  }

  let response = await page.goto(route);
  if (!response) {
    throw new Error(`Expected ${route} navigation to return a document response`);
  }
  await throwIfRateLimited(page, response, route);

  if (
    authCredentials &&
    (/^\/login\/?$/.test(new URL(page.url()).pathname) ||
      await page.getByRole('heading', { name: 'Sign In' }).isVisible())
  ) {
    const loginPage = new LoginPage(page);
    await loginPage.login(authCredentials.email, authCredentials.password);
    response = await page.goto(route);
    if (!response) {
      throw new Error(`Expected ${route} navigation to return a document response after sign-in`);
    }
    await throwIfRateLimited(page, response, route);
  }

  expect(response.status(), `Unexpected response status for ${route}`).toBeLessThan(400);

  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Dashboard' })).toBeVisible();
  const headingLocator = page.getByRole('heading', { name: heading }).first();
  if (await headingLocator.isVisible()) {
    return true;
  }

  const routePath = new URL(route, page.url()).pathname;
  const navigationPaths = await page.getByRole('navigation').getByRole('link').evaluateAll((links) =>
    links.map((link) => new URL(link.getAttribute('href') || '', location.href).pathname),
  );
  if (!navigationPaths.includes(routePath)) {
    await expect(page.getByRole('heading', { name: /welcome back/i })).toBeVisible();
    expect(navigationPaths, `Role should not expose ${routePath}`).not.toContain(routePath);
    return false;
  }

  await expect(headingLocator).toBeVisible();
  return true;
}

export function getConfiguredApiEndpoint(name: string, frontendURL?: string): string | undefined {
  const endpoint = process.env[name] || defaultApiEndpoints[name];
  if (!endpoint) {
    return undefined;
  }

  const baseURL = process.env.API_BASE_URL || frontendURL || environment.apiBaseURL;
  return new URL(endpoint, baseURL).toString();
}

export async function getAuthenticatedApiResponse(page: Page, endpoint: string) {
  return page.context().request.get(endpoint);
}

export async function expectApiAccessMatchesNavigation(
  page: Page,
  featureRoute: string,
  response: APIResponse,
): Promise<void> {
  await gotoAuthenticatedDashboard(page);
  const featurePath = new URL(featureRoute, page.url()).pathname;
  const navigationPaths = await page.getByRole('navigation').getByRole('link').evaluateAll((links) =>
    links.map((link) => new URL(link.getAttribute('href') || '', location.href).pathname),
  );
  const expectedStatus = navigationPaths.includes(featurePath) ? 200 : 403;
  expect(response.status(), `Expected API access for ${featurePath} to match sidebar permissions`).toBe(expectedStatus);
}

export async function expectFeatureUnavailable(page: Page, label: string | RegExp): Promise<void> {
  await gotoAuthenticatedDashboard(page);
  const sidebar = page.getByRole('complementary').first();
  await expect(sidebar.getByRole('button', { name: 'Logout' })).toBeVisible();
  const navigation = sidebar.getByRole('navigation');
  await expect(navigation.getByRole('link', { name: label })).toHaveCount(0);
  await expect(navigation.getByRole('button', { name: label })).toHaveCount(0);
}

export function getProjectFrontendURL(projectName: string): string {
  return projectName.toLowerCase().includes('testhub')
    ? environment.testHubBaseURL
    : environment.partnerBaseURL;
}

async function gotoAuthenticatedDashboard(page: Page): Promise<void> {
  const response = await page.goto(featureRoutes.dashboard);
  if (!response) {
    throw new Error(`Expected ${featureRoutes.dashboard} navigation to return a document response`);
  }
  await throwIfRateLimited(page, response, featureRoutes.dashboard);
  expect(response.status(), `Unexpected response status for ${featureRoutes.dashboard}`).toBeLessThan(400);
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible({ timeout: 15_000 });
}
