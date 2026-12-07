const fs = require("fs");
const { test, expect } = require("./fixtures");

const CASES = [
  { lang: "it", path: "/", button: "Scarica CV ↓", filename: "CV-Andrea-Dondoni-IT.pdf" },
  { lang: "en", path: "/en", button: "Download CV ↓", filename: "CV-Andrea-Dondoni-EN.pdf" },
];

for (const { lang, path, button, filename } of CASES) {
  test(`CV download works from the hero (${lang})`, async ({ page }) => {
    await page.goto(path);

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.locator("header").getByRole("link", { name: button }).click(),
    ]);

    expect(download.suggestedFilename()).toBe(filename);
    const file = await download.path();
    expect(fs.readFileSync(file).subarray(0, 5).toString()).toBe("%PDF-");
  });

  test(`every CV link points at a real PDF (${lang})`, async ({ page, request }) => {
    await page.goto(path);
    const links = page.getByRole("link", { name: button });
    await expect(links).toHaveCount(2); // hero + contact section

    for (const href of await links.evaluateAll((els) => els.map((el) => el.getAttribute("href")))) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
      expect(response.headers()["content-type"], href).toContain("application/pdf");
    }
  });
}
