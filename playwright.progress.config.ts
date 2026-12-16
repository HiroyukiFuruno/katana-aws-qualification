import { defineConfig } from '@playwright/test';
import { appOrigin, fixtureKey, gatewayOrigin } from './test/progress/settings';

const artifacts = process.env.KAQ_PROGRESS_ARTIFACTS ?? 'test-results/progress/artifacts';
const webServerCommand =
  process.env.KAQ_PROGRESS_FIXTURE === 'archived-index-missing' ||
  process.env.KAQ_PROGRESS_FIXTURE === 'archived-record-corrupt'
    ? 'bunx vite --config test/progress/vite.archived-index-missing.config.ts'
    : `bun run dev --host 127.0.0.1 --port ${process.env.KAQ_PROGRESS_APP_PORT ?? '5273'}`;

export default defineConfig({
  outputDir: 'test-results/progress/artifacts',
  reporter: [['list'], ['json', { outputFile: `${artifacts}/results.json` }]],
  retries: 0,
  testDir: './test/progress',
  testMatch: '**/*.pw.ts',
  testIgnore:
    process.env.KAQ_PROGRESS_RUN === 'normal'
      ? [
          '**/fundamentals-archived-index-missing.pw.ts',
          '**/fundamentals-member-archived-index-missing.pw.ts',
          '**/fundamentals-archived-record-corrupt.pw.ts',
          '**/fundamentals-retired-progress.pw.ts',
        ]
      : [],
  timeout: 30_000,
  workers: 1,
  use: {
    baseURL: appOrigin,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: webServerCommand,
    env: {
      VITE_SUPABASE_PUBLISHABLE_KEY: fixtureKey('anon'),
      VITE_SUPABASE_URL: gatewayOrigin,
      VITE_FUNDAMENTALS_CURRENT_CANDIDATE:
        process.env.VITE_FUNDAMENTALS_CURRENT_CANDIDATE ?? 'false',
    },
    reuseExistingServer: false,
    url: appOrigin,
  },
});
