import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:5192';
export default defineConfig({
  testDir: './tests/browser',
  use: { baseURL },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5192 --strictPort',
    url: baseURL,
  },
});
