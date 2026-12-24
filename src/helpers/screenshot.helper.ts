import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import type { Page } from '@playwright/test';

export async function saveScreenshot(
  page: Page,
  name: string,
  directory = 'reports/screenshots',
): Promise<string> {
  const safeName = path.basename(name).replace(/[<>:"/\\|?*]/g, '_');
  const filePath = path.resolve(directory, safeName.endsWith('.png') ? safeName : `${safeName}.png`);
  await mkdir(path.dirname(filePath), { recursive: true });
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}
