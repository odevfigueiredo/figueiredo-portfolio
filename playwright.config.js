import { defineConfig } from '@playwright/test';

const baseURL = process.env.TEST_URL || 'http://127.0.0.1:4391/figueiredo-portfolio/';
export default defineConfig({
  testDir: './tests',
  retries: 0,
  workers: 2,
  outputDir: 'output/test-results',
  reporter: 'list',
  projects: ['chromium', 'firefox', 'webkit'].map(browserName => ({
    name: browserName,
    use: {
      browserName,
      launchOptions: browserName === 'chromium' ? { args: ['--enable-unsafe-swiftshader'] } : {},
    },
  })),
  use: {
    baseURL,
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 6500,
  },
  webServer: process.env.TEST_URL ? undefined : {
    command: 'node node_modules/vite/bin/vite.js preview --base /figueiredo-portfolio/ --host 127.0.0.1 --port 4391 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
});
