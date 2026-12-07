// End-to-end tests that run against the deployed site (production by default).
// Override the target with BASE_URL, e.g. BASE_URL=http://localhost:9000 npm run test:e2e
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: process.env.BASE_URL || "https://andreadondoni.com",
    trace: "on-first-retry",
    // Never send analytics hits from automated runs.
    serviceWorkers: "block",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    // Page-level checks (SEO, headers) don't depend on the viewport: run them once.
    { name: "mobile", use: { ...devices["Pixel 7"] }, testIgnore: /(seo|security)\.spec\.js/ },
  ],
});
