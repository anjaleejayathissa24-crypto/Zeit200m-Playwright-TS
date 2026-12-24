import type { APIResponse, Page } from '@playwright/test';
import { environment } from '../config/environment.config';

const defaultApiEndpoints: Record<string, string> = {
  AUTH_API_ENDPOINT: '/api/auth/me',
  DASHBOARD_API_ENDPOINT: '/api/dashboard/overview',
  TASKS_API_ENDPOINT: '/api/developer-tasks',
  REPORTED_TASKS_API_ENDPOINT: '/api/reporting-tasks',
  REPORTING_TASKS_API_ENDPOINT: '/api/reporting-tasks',
  USERS_API_ENDPOINT: '/api/users',
  PROJECTS_API_ENDPOINT: '/api/brands',
  NOTIFICATIONS_API_ENDPOINT: '/api/notifications',
};

export function getProjectFrontendURL(projectName: string): string {
  return projectName.toLowerCase().includes('testhub')
    ? environment.testHubBaseURL
    : environment.partnerBaseURL;
}

export function getConfiguredApiEndpoint(
  name: string,
  frontendURL?: string,
): string | undefined {
  const endpoint = process.env[name] || defaultApiEndpoints[name];
  if (!endpoint) return undefined;

  const baseURL =
    process.env.API_BASE_URL ||
    frontendURL ||
    environment.apiBaseURL;

  return new URL(endpoint, baseURL).toString();
}

export async function getAuthenticatedApiResponse(
  page: Page,
  endpoint: string,
): Promise<APIResponse> {
  return page.context().request.get(endpoint);
}

export async function expectSuccessfulApiResponse(
  response: APIResponse,
  description: string,
): Promise<void> {
  if (!response.ok()) {
    throw new Error(
      `${description}: expected successful HTTP response, got ${response.status()} from ${response.url()}`,
    );
  }
}
