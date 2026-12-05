import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './automation/tests',
  workers: 1,
  fullyParallel: false,
  outputDir: process.env.HW04_ARTIFACTS_DIR || './test-results',
  reporter: process.env.HW04_REPORT_DIR
    ? [['list'], ['html', { outputFolder: process.env.HW04_REPORT_DIR, open: 'never' }]]
    : [['list']],
  use: process.env.HW04_REPORT_PROFILE === 'public'
    ? { trace: 'off', screenshot: 'only-on-failure', video: 'off' }
    : { trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
