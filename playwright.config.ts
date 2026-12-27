import { defineConfig, devices } from '@playwright/test';

export const SECRET = 'only-for-the-automated-tests-0000000';
export const MAINTAINER = '1';

/** The built site, exactly as it runs in production, once open and once closed to the public. */
const server = (port: number, open: boolean) => ({
  command: 'node tests/server.mjs',
  url: `http://localhost:${port}/saude`,
  env: {
    PORT: String(port),
    SITE_URL: `http://localhost:${port}`,
    SITE_OPEN: String(open),
    SESSION_SECRET: SECRET,
    MAINTAINER_GITHUB_ID: MAINTAINER,
    LOGIN_CLIENT_ID: 'test-client',
    DATABASE_URL: process.env.TEST_DATABASE_URL ?? 'memory://',
  },
});

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  webServer: [server(4401, true), server(4402, false)],
  use: { baseURL: 'http://localhost:4401' },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'computer', use: { ...devices['Desktop Chrome'] } },
  ],
});
