
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - API Testing', () => {

  test('ANN_API_001 - Monitor announcement API requests', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    const responses: {
      url: string;
      status: number;
      method: string;
    }[] = [];

    authenticatedPage.on('response', response => {
      if (/announcement/i.test(response.url())) {
        responses.push({
          url: response.url(),
          status: response.status(),
          method: response.request().method()
        });
      }
    });

    await announcements.open();

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('Announcement API responses:', responses);

    expect(responses.length).toBeGreaterThan(0);
  });

  test('ANN_API_002 - Check for server errors', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    const serverErrors: string[] = [];

    authenticatedPage.on('response', response => {
      if (
        /announcement/i.test(response.url()) &&
        response.status() >= 500
      ) {
        serverErrors.push(
          `${response.status()} - ${response.url()}`
        );
      }
    });

    await announcements.open();

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('Server errors:', serverErrors);

    expect(serverErrors).toHaveLength(0);
  });

});
