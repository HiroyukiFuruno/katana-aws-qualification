import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:4188';

export default defineConfig({
  outputDir: 'test-results/saa-calibration/artifacts',
  testDir: './test/questions',
  testMatch: 'saa-calibrated.pw.ts',
  workers: 1,
  webServer: {
    command: 'bun run dev --host 127.0.0.1 --port 4188 --strictPort',
    url: origin,
    reuseExistingServer: false,
  },
  use: { baseURL: origin, viewport: { width: 390, height: 844 } },
});
