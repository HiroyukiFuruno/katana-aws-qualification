import { defineConfig } from '@playwright/test';
import { appOrigin, authOrigin, testKey } from './test/auth/settings';

export default defineConfig({
  testDir: './test/auth',
  testMatch: 'facebook-disabled.pw.ts',
  outputDir: 'test-results/facebook-disabled/artifacts',
  workers: 1,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'test-results/facebook-disabled/results.json' }]],
  use: {
    baseURL: appOrigin,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'bun run dev --host 127.0.0.1',
    url: appOrigin,
    reuseExistingServer: false,
    env: {
      VITE_SUPABASE_URL: authOrigin,
      VITE_SUPABASE_PUBLISHABLE_KEY: testKey('anon'),
      VITE_AUTH_GITHUB_ENABLED: 'true',
      VITE_AUTH_GOOGLE_ENABLED: 'true',
      VITE_AUTH_MICROSOFT_ENABLED: 'true',
      VITE_AUTH_FACEBOOK_ENABLED: 'false',
    },
  },
});
