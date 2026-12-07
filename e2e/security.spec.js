const { test, expect } = require("./fixtures");

// Headers are set by Netlify (netlify.toml): only meaningful against the deployed site.
test.skip(({ baseURL }) => !baseURL.startsWith("https://"), "security headers are only served in production");

test("production responses carry the security headers", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  const headers = response.headers();

  expect(headers["strict-transport-security"]).toContain("max-age=31536000");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["cross-origin-opener-policy"]).toBe("same-origin");

  const csp = headers["content-security-policy"];
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).toContain("object-src 'none'");
});

test("http is redirected to https", async ({ request, baseURL }) => {
  const response = await request.get(baseURL.replace("https://", "http://"), { maxRedirects: 0 });
  expect([301, 308]).toContain(response.status());
  expect(response.headers()["location"]).toMatch(/^https:\/\//);
});
