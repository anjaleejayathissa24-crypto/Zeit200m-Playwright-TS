import type { APIResponse } from '@playwright/test';

export function getApiUrl(path: string): string {
  const baseURL =
    process.env.API_BASE_URL ||
    process.env.PARTNER_BASE_URL ||
    process.env.BASE_URL ||
    'https://partnertest.200m.website';

  return new URL(path, baseURL).toString();
}

export function getApiHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  const token = process.env.API_TOKEN || process.env.PARTNER_API_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function validateJsonResponse(
  response: APIResponse,
): Promise<unknown> {
  if (!response.headers()['content-type']?.includes('application/json')) {
    throw new Error(`Expected a JSON response, got ${response.headers()['content-type']}`);
  }

  return response.json();
}
