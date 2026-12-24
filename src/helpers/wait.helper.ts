import type { Page, Response } from '@playwright/test';

export function waitForPageReady(page: Page): Promise<void> {
  return page.waitForLoadState('domcontentloaded');
}

export function waitForUrl(page: Page, url: string | RegExp): Promise<void> {
  return page.waitForURL(url);
}

export function waitForResponse(
  page: Page,
  urlOrPredicate: string | RegExp | ((response: Response) => boolean),
): Promise<Response> {
  return page.waitForResponse(urlOrPredicate);
}
