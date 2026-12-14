import { defineConfig } from '@playwright/test';

const target = process.env.TEST_BASE_URL || 'http://localhost:3000';
export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  timeout: 35000,
  workers: 3,
  reporter: [['list'], ['json', { outputFile: 'test-results/e2e.json' }]],
  use: { baseURL: target, trace: 'retain-on-failure' },
  projects: (['chromium', 'firefox', 'webkit'] as const).flatMap((browserName) => [
    { name: browserName + '-desktop', use: { browserName, viewport: { width: 1440, height: 900 } } },
    { name: browserName + '-mobile', use: { browserName, viewport: { width: 390, height: 844 }, hasTouch: true } },
  ]),
  webServer: { command: 'npm run start', url: target, timeout: 35000, reuseExistingServer: true },
});
