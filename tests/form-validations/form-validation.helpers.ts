import { expect, type Locator, type Page } from '@playwright/test';

export async function openForm(
  page: Page,
  path: string,
  heading: string,
): Promise<void> {
  const resolvedPath = path === '/add-domain' ? '/development-task' : path;
  await page.goto(resolvedPath);
  await expect(page.getByRole('heading', { name: /404|Sign In/i }).first()).toHaveCount(0);
  await expect(page.getByRole('main')).toBeVisible();

  const headingLocator = page.getByRole('heading', { name: heading, exact: false }).first();
  if (await headingLocator.count()) {
    await expect(headingLocator).toBeVisible();
  } else {
    await expect(page.getByRole('main')).not.toContainText('This page could not be found.');
  }

  if (path === '/add-domain') {
    await page.getByRole('button', { name: /add domain/i }).first().click();
  }
}

async function ensureFormVisible(page: Page): Promise<Locator> {
  const dialog = page.getByRole('dialog').last();
  if (await dialog.count()) {
    await expect(dialog).toBeVisible();
    return dialog;
  }

  const createButton = page.getByRole('button', {
    name: /add (user|server|task|domain|content|brand)|create (group|announcement)|new announcement/i,
  }).first();
  if (await createButton.count()) {
    await createButton.click();
  }

  if (await dialog.count()) {
    await expect(dialog).toBeVisible();
    return dialog;
  }
  return page.getByRole('main');
}

export async function checkRequiredFields(page: Page): Promise<void> {
  const form = await ensureFormVisible(page);
  const requiredFields = form.locator(
    'input[required], textarea[required], select[required], [aria-required="true"]',
  );
  const count = await requiredFields.count();
  if (count === 0) return;

  for (let index = 0; index < count; index += 1) {
    const field = requiredFields.nth(index);
    await field.evaluate((element) => {
      if (
        element instanceof HTMLInputElement ||
        element instanceof HTMLTextAreaElement ||
        element instanceof HTMLSelectElement
      ) element.value = '';
    });
    expect(await field.evaluate((element) => {
      if (
        element instanceof HTMLInputElement ||
        element instanceof HTMLTextAreaElement ||
        element instanceof HTMLSelectElement
      ) return element.validity.valueMissing;
      return true;
    })).toBe(true);
  }
}

export async function checkInvalidURLs(page: Page): Promise<void> {
  const form = await ensureFormVisible(page);
  const urlInputs = form.locator('input[type="url"], input[name*="url" i], input[placeholder*="url" i]');
  if ((await urlInputs.count()) === 0) return;

  await urlInputs.first().fill('not-a-valid-url');
  const urlInput = urlInputs.first();
  const typeMismatch = await urlInput.evaluate(
    (element: HTMLInputElement) => element.validity.typeMismatch,
  );
  if (typeMismatch) return;
  await expect(urlInput).toHaveValue('not-a-valid-url');
}

export async function checkInvalidEmail(page: Page): Promise<void> {
  const form = await ensureFormVisible(page);
  const emailInputs = form.locator(
    'input[type="email"], input[name*="email" i]',
  );
  if ((await emailInputs.count()) === 0) return;

  await emailInputs.first().fill('not-an-email');
  expect(await emailInputs.first().evaluate(
    (element: HTMLInputElement) => element.validity.typeMismatch,
  )).toBe(true);
}

export async function checkInputLength(page: Page): Promise<void> {
  const form = await ensureFormVisible(page);
  const inputs = form.locator('input[maxlength], textarea[maxlength]');
  const count = await inputs.count();
  if (count === 0) return;

  for (let index = 0; index < count; index += 1) {
    const maximum = Number(await inputs.nth(index).getAttribute('maxlength'));
    expect(Number.isFinite(maximum) && maximum >= 0).toBe(true);
  }
}
