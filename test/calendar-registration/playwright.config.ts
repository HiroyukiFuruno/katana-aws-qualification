import { resolve } from 'node:path';
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: '.',
  testMatch: '*.pw.ts',
  workers: 1,
  retries: 0,
  reporter: [
    ['list'],
    [
      'json',
      {
        outputFile: resolve(
          import.meta.dirname,
          '../../test-results/calendar-registration/results.json',
        ),
      },
    ],
  ],
  outputDir: '../../test-results/calendar-registration/artifacts',
  webServer: {
    command:
      'cd ../.. && bunx vite --config test/calendar-registration/vite.config.ts --host 127.0.0.1 --port 4199 --strictPort',
    url: 'http://127.0.0.1:4199',
    reuseExistingServer: false,
  },
  use: { baseURL: 'http://127.0.0.1:4199' },
});
