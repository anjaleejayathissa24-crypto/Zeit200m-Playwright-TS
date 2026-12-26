
import { devices } from '@playwright/test';
import { environment } from './environment.config';

export const browserProjects = [
  // Partner - Chromium
  {
    name: 'partner-chromium',
    use: {
      ...devices['Desktop Chrome'],
      browserName: 'chromium',
      baseURL: environment.partnerBaseURL,
    },
  },

  // TestHub - Chromium
  {
    name: 'testhub-chromium',
    testIgnore: [
      '**/announcements/**/*.spec.ts',
      '**/database-backups/**/*.spec.ts',
      '**/money-site-checker/*.spec.ts',
      '**/brand-management/*.spec.ts',
      '**/lp-servers/*.spec.ts',
      '**/content-pool/*.spec.ts',
      '**/development-task/*.spec.ts',
      '**/user-management/*.spec.ts',
      '**/ui/user-management-ui.spec.ts',
      '**/form-validations/development-task-validation.spec.ts',
      '**/activity-logs/**/*.spec.ts',
      '**/session-management/**/*.spec.ts',
      '**/ui/manual-wayback-ui.spec.ts',
      '**/ui/money-site-checker-ui.spec.ts',
      '**/user-shifts/*.spec.ts',
      '**/manual-wayback/manual-wayback-negative.spec.ts',
      '**/manual-wayback/manual-wayback-positive.spec.ts',
      '**/manual-wayback/manual-wayback-results.spec.ts',
      '**/manual-wayback/manual-wayback-ui.spec.ts',
      '**/manual-wayback/manual-wayback-validation.spec.ts',
      '**/screenshot-taker/screenshot-taker-capture.spec.ts',
      '**/screenshot-taker/screenshot-taker-history.spec.ts',
      '**/screenshot-taker/screenshot-taker-management.spec.ts',
      '**/screenshot-taker/screenshot-taker-negative.spec.ts',
      '**/screenshot-taker/screenshot-taker-positive.spec.ts',
      '**/screenshot-taker/screenshot-taker-scheduling.spec.ts',
      '**/screenshot-taker/screenshot-taker-search-filter.spec.ts',
      '**/screenshot-taker/screenshot-taker-ui.spec.ts',
    ],
    use: {
      ...devices['Desktop Chrome'],
      browserName: 'chromium',
      baseURL: environment.testHubBaseURL,
    },
  },

  // Partner - Firefox
  {
    name: 'partner-firefox',
    grep: /@cross-browser/,
    use: {
      ...devices['Desktop Firefox'],
      browserName: 'firefox',
      baseURL: environment.partnerBaseURL,
    },
  },

  // Partner - WebKit
  {
    name: 'partner-webkit',
    grep: /@cross-browser/,
    use: {
      ...devices['Desktop Safari'],
      browserName: 'webkit',
      baseURL: environment.partnerBaseURL,
    },
  },
];
