const { test, expect } = require("./fixtures");

// First visit: no stored choice.
test.use({ consent: null });

const banner = (page) => page.getByRole("region", { name: "Cookie consent" });

test("no analytics is loaded before consent", async ({ page, analyticsRequests }) => {
  await page.goto("/");
  await expect(banner(page)).toBeVisible();
  expect(analyticsRequests).toEqual([]);
});

test("declining hides the banner, loads nothing and is remembered", async ({ page, analyticsRequests }) => {
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Rifiuta" }).click();
  await expect(banner(page)).toBeHidden();

  await page.reload();
  await expect(banner(page)).toBeHidden();
  expect(analyticsRequests).toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem("cookie-consent"))).toBe("denied");
});

test("accepting loads Google Tag Manager and is remembered", async ({ page, analyticsRequests }) => {
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Accetta" }).click();
  await expect(banner(page)).toBeHidden();
  // Requests are blocked by the fixture: we only check that GTM was asked for.
  await expect.poll(() => analyticsRequests.some((url) => url.includes("googletagmanager.com/gtm.js"))).toBe(true);

  await page.reload();
  await expect(banner(page)).toBeHidden();
});

test("the footer lets visitors change their choice later", async ({ page }) => {
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Rifiuta" }).click();
  await expect(banner(page)).toBeHidden();

  await page.getByRole("button", { name: "Gestisci cookie" }).click();
  await expect(banner(page)).toBeVisible();
});
