
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DatabaseBackupPage } from '../../src/pages/DatabaseBackupPage';

test.describe('Database Backup - API Tests', () => {

  test('DB_API_001 - Monitor database backup API responses', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    const responses: {
      url: string;
      method: string;
      status: number;
    }[] = [];

    authenticatedPage.on('response', response => {
      if (/backup/i.test(response.url())) {
        responses.push({
          url: response.url(),
          method: response.request().method(),
          status: response.status()
        });
      }
    });

    await backupPage.open();

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('Backup API responses:', responses);

    expect(responses.length).toBeGreaterThan(0);
  });

  test('DB_API_002 - Check backup API server errors', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    const serverErrors: string[] = [];

    authenticatedPage.on('response', response => {
      if (
        /backup/i.test(response.url()) &&
        response.status() >= 500
      ) {
        serverErrors.push(
          `${response.status()} - ${response.url()}`
        );
      }
    });

    await backupPage.open();

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('Server errors:', serverErrors);

    expect(serverErrors).toHaveLength(0);
  });

  test('DB_API_003 - Monitor failed API requests', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    const failedRequests: string[] = [];

    authenticatedPage.on('requestfailed', request => {
      if (/backup/i.test(request.url())) {
        failedRequests.push(
          `${request.method()} - ${request.url()} - ${
            request.failure()?.errorText
          }`
        );
      }
    });

    await backupPage.open();

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('Failed requests:', failedRequests);

    expect(failedRequests).toHaveLength(0);
  });

});
