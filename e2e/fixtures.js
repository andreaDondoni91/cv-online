const base = require("@playwright/test");

const ANALYTICS = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com/;

/**
 * Shared fixtures:
 * - analytics requests are always blocked (never pollute real stats) and recorded in `analyticsRequests`;
 * - `consent` pre-seeds the stored cookie choice ("denied" by default, so the banner doesn't cover the page).
 *   Set it to null with test.use({ consent: null }) to simulate a first visit.
 */
const test = base.test.extend({
  consent: ["denied", { option: true }],

  analyticsRequests: async ({ page }, use) => {
    const requests = [];
    await page.route(ANALYTICS, (route) => {
      requests.push(route.request().url());
      return route.abort();
    });
    await use(requests);
  },

  page: async ({ page, consent }, use) => {
    await page.route(ANALYTICS, (route) => route.abort());
    if (consent) {
      await page.addInitScript((value) => {
        try {
          window.localStorage.setItem("cookie-consent", value);
        } catch {
          // storage unavailable: the banner will simply show
        }
      }, consent);
    }
    await use(page);
  },
});

module.exports = { test, expect: base.expect };
