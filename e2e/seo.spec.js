const { test, expect } = require("./fixtures");

const SITE = "https://andreadondoni.com";

test("home exposes complete SEO and social metadata", async ({ page, request }) => {
  await page.goto("/");
  const head = page.locator("head");

  await expect(head.locator('meta[name="description"]')).toHaveAttribute("content", /Frontend developer/);
  await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE}/`);
  await expect(head.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", `${SITE}/en/`);
  await expect(head.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", `${SITE}/`);

  const ogImage = await head.locator('meta[property="og:image"]').getAttribute("content");
  const image = await request.get(new URL(ogImage).pathname);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");

  const jsonLd = JSON.parse(await head.locator('script[type="application/ld+json"]').textContent());
  expect(jsonLd["@type"]).toBe("Person");
  expect(jsonLd.sameAs).toEqual(expect.arrayContaining(["https://github.com/andreaDondoni91"]));
});

test("robots.txt and sitemap are published", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap: https://andreadondoni.com/sitemap-index.xml");

  const sitemap = await request.get("/sitemap-index.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("<sitemapindex");
});
