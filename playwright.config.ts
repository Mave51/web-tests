import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

const reportPortalConfig = {
  apiKey: process.env.REPORTPORTAL_API_KEY?.trim(),
  endpoint: process.env.REPORTPORTAL_ENDPOINT ?? 'https://demo.reportportal.io/api/v2',
  project: process.env.REPORTPORTAL_PROJECT ?? 'mave51_personal',
  launch: process.env.REPORTPORTAL_LAUNCH ?? 'Playwright tests',
  attributes: [
    {
      key: 'environment',
      value: process.env.CI ? 'ci' : 'local',
    },
  ],
  description: 'Playwright test run',
};

const shouldUseReportPortal =
  !!reportPortalConfig.apiKey &&
  !!reportPortalConfig.endpoint &&
  !!reportPortalConfig.project;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: shouldUseReportPortal
    ? [
        ['html'],
        ['@reportportal/agent-js-playwright', reportPortalConfig],
      ]
    : [['html']],
  use: {
    baseURL: 'https://automationexercise.com/',
    headless: !!process.env.CI,
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
