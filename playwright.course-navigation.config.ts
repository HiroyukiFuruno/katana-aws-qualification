import { defineConfig } from '@playwright/test';

export default defineConfig({
  outputDir: 'test-results/course-navigation/artifacts',
  reporter: [['list'], ['json', { outputFile: 'test-results/course-navigation/results.json' }]],
  testDir: './test',
  testMatch: ['course-navigation.pw.ts', 'course-answer-dedup.pw.ts'],
  workers: 1,
  retries: 0,
  webServer: {
    command: 'bunx vite --config test/course-navigation-vite.config.ts',
    url: 'http://127.0.0.1:4179/test/course-navigation-harness.html',
    reuseExistingServer: false,
  },
  use: { baseURL: 'http://127.0.0.1:4179' },
});
