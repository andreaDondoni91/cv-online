const { test, expect } = require("./fixtures");

const LOCALES = [
  {
    lang: "it",
    path: "/",
    sections: ["Chi sono", "Cronologia release", "Cosa uso", "Progetti", "Parliamone"],
  },
  {
    lang: "en",
    path: "/en",
    sections: ["About me", "Release history", "What I use", "Projects", "Let's talk"],
  },
];

for (const locale of LOCALES) {
  test.describe(`home (${locale.lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(locale.path);
    });

    test("renders the hero and every section", async ({ page }) => {
      await expect(page.locator("html")).toHaveAttribute("lang", locale.lang);
      await expect(page).toHaveTitle(/Andrea Dondoni — Frontend Developer/);
      await expect(page.getByRole("heading", { level: 1, name: "Andrea Dondoni" })).toBeVisible();

      for (const title of locale.sections) {
        await expect(page.getByRole("heading", { level: 2, name: title })).toBeAttached();
      }
    });

    test("highlights the current release first", async ({ page }) => {
      const first = page.locator(".changelog-item").first();
      await expect(first).toHaveClass(/current/);
      await expect(first).toContainText("v6.0.0");
    });

    test("lists every contact channel", async ({ page }) => {
      const contact = page.locator("#contact");
      await expect(contact.getByRole("link", { name: "andrea.dondoni91@gmail.com" })).toHaveAttribute(
        "href",
        "mailto:andrea.dondoni91@gmail.com"
      );
      await expect(contact.getByRole("link", { name: /linkedin\.com/ })).toHaveAttribute(
        "href",
        "https://linkedin.com/in/andrea-dondoni-4b717978"
      );
      await expect(contact.getByRole("link", { name: /github\.com/ })).toHaveAttribute(
        "href",
        "https://github.com/andreaDondoni91"
      );
    });
  });
}

test("every project links to a destination that is up", async ({ page, request }) => {
  await page.goto("/");
  const projects = page.locator("#projects article");
  await expect(projects).toHaveCount(3);

  const hrefs = await projects.getByRole("link").evaluateAll((els) => els.map((el) => el.href));
  expect(hrefs).toEqual(
    expect.arrayContaining([
      "https://switchback-trip.vercel.app/?demo",
      "https://events-silk-one.vercel.app/",
      "https://github.com/andreaDondoni91/cv-online",
    ])
  );
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBeLessThan(400);
  }
});

// The switcher is a React button: a click that lands before hydration does nothing, so retry until it navigates.
async function switchLanguage(page, name, url) {
  await expect(async () => {
    await page.getByRole("button", { name }).click();
    await expect(page).toHaveURL(url, { timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
}

test("language switcher moves between Italian and English", async ({ page }) => {
  await page.goto("/");

  await switchLanguage(page, "English", /\/en\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 2, name: "About me" })).toBeAttached();

  await switchLanguage(page, "Italiano", /andreadondoni\.com\/?$|:\d+\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "it");
  await expect(page.getByRole("heading", { level: 2, name: "Chi sono" })).toBeAttached();
});

test("privacy policy is reachable from the footer and links back home", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Privacy & Cookie" }).click();
  await expect(page).toHaveURL(/\/privacy\/?$/);
  await expect(page.getByRole("heading", { level: 1, name: "Privacy & Cookie Policy" })).toBeVisible();

  await page.getByRole("link", { name: "← Torna alla home" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Andrea Dondoni" })).toBeVisible();
});
