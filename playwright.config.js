const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

const testMuUsername = process.env.TESTMU_USERNAME || process.env.LT_USERNAME;
const testMuAccessKey = process.env.TESTMU_ACCESS_KEY || process.env.LT_ACCESS_KEY;

function testMuEndpoint({ browserName, browserVersion, platformName, name }) {
  if (!testMuUsername || !testMuAccessKey) return undefined;

  const capabilities = {
    username: testMuUsername,
    accessKey: testMuAccessKey,
    browserName,
    browserVersion,
    platformName,
    build: process.env.TESTMU_BUILD || 'Playwright 101 Assignment',
    name,
    resolution: '1920x1080',
    network: true,
    video: true,
    screenshot: true,
    console: true,
    trace: true,
    playwrightVersion: require('@playwright/test/package.json').version,
  };

  return `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;
}

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 3 : undefined,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: 'https://www.testmuai.com/selenium-playground/',
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'local-chromium',
      use: { ...devices['Desktop Chrome'], browserName: 'chromium' },
    },
    {
      name: 'local-firefox',
      use: { ...devices['Desktop Firefox'], browserName: 'firefox' },
    },
    {
      name: 'testmu-windows-chromium',
      use: {
        browserName: 'chromium',
        connectOptions: { wsEndpoint: testMuEndpoint({ browserName: 'chrome', browserVersion: 'latest', platformName: 'Windows 10', name: 'Scenario suite - Windows 10 Chromium' }) },
      },
    },
    {
      name: 'testmu-macos-firefox',
      use: {
        browserName: 'firefox',
        connectOptions: { wsEndpoint: testMuEndpoint({ browserName: 'pw-firefox', browserVersion: 'latest', platformName: 'macOS Catalina', name: 'Scenario suite - macOS Catalina Firefox' }) },
      },
    },
  ],
});
