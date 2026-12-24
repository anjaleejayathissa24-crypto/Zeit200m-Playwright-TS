import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import type { Download, Page } from '@playwright/test';

export async function saveDownload(
  download: Download,
  directory = 'test-results/downloads',
): Promise<string> {
  await mkdir(directory, { recursive: true });
  const suggestedName = path.basename(download.suggestedFilename());
  const filePath = path.join(directory, suggestedName);
  await download.saveAs(filePath);
  return filePath;
}

export async function downloadFrom(
  page: Page,
  trigger: () => Promise<unknown>,
  directory?: string,
): Promise<string> {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    trigger(),
  ]);
  return saveDownload(download, directory);
}
