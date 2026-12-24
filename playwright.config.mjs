import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:5192';
const built = process.env.VG_TEST_BUILT === '1';
export default defineConfig({
  testDir: './tests/browser',
  testIgnore: built ? [] : ['**/release.spec.mjs'],
  use: { baseURL },
  webServer: {
    command: 'npm run ' + (built ? 'preview' : 'dev') + ' -- --host 127.0.0.1 --port 5192 --strictPort',
    url: baseURL,
  },
});
