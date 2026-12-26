
import 'dotenv/config';
import { defineConfig, type Project } from '@playwright/test';
import { browserProjects } from './config/browser.config';
import { environment } from './config/environment.config';
import { testConfig } from './config/test.config';

export default defineConfig({
  testDir: './tests',

  timeout: testConfig.defaultTimeoutMs,
  expect: {
    timeout: testConfig.expectTimeoutMs,
  },

  fullyParallel: false,

  // Prevent accidental test.only in CI/CD
  forbidOnly: Boolean(process.env.CI),

  // Retry failed tests in CI/CD
  retries: process.env.CI ? 1 : 0,

  // Keep execution controlled
  workers: process.env.CI ? 2 : 1,

  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'reports/html',
        open: 'never',
      },
    ],
  ],

  outputDir: 'test-results',

  use: {
    baseURL: environment.baseURL,

    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: browserProjects as Project[],
});
