import React from "react";
import { render } from "@testing-library/react";
import { Head } from "./index";

const pageContext = {
  i18n: {
    language: "it",
    languages: ["it", "en"],
    defaultLanguage: "it",
    originalPath: "/",
  },
};

const data = {
  site: {
    siteMetadata: {
      author: "Andrea Dondoni",
      siteUrl: "https://andreadondoni.com",
    },
  },
};

describe("IndexPage Head", () => {
  // Gatsby's Head API lifts <html lang> onto the real <html> element; rendered in isolation it lands
  // inside a <div>, so silence React's DOM-nesting warning for that element only.
  let consoleError;
  beforeAll(() => {
    const original = console.error;
    consoleError = jest.spyOn(console, "error").mockImplementation((message, ...args) => {
      if (typeof message === "string" && message.includes("validateDOMNesting") && args.includes("<html>")) return;
      original(message, ...args);
    });
  });
  afterAll(() => consoleError.mockRestore());

  it("declares the page language on <html>, so it stays correct after a client-side language switch", () => {
    const { container, rerender } = render(<Head pageContext={pageContext} data={data} />);
    expect(container.querySelector("html")).toHaveAttribute("lang", "it");

    rerender(<Head pageContext={{ ...pageContext, i18n: { ...pageContext.i18n, language: "en" } }} data={data} />);
    expect(container.querySelector("html")).toHaveAttribute("lang", "en");
  });

  it("renders canonical, Open Graph and JSON-LD tags for the current language", () => {
    const { container } = render(<Head pageContext={pageContext} data={data} />);

    expect(container.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://andreadondoni.com/"
    );
    expect(container.querySelector('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Andrea Dondoni — Frontend Developer"
    );

    const jsonLd = JSON.parse(container.querySelector('script[type="application/ld+json"]').textContent);
    expect(jsonLd["@type"]).toBe("Person");
    expect(jsonLd.sameAs).toContain("https://linkedin.com/in/andrea-dondoni-4b717978");
    expect(jsonLd.sameAs).toContain("https://github.com/andreaDondoni91");
  });

  it("renders hreflang alternates for every supported language plus x-default", () => {
    const { container } = render(<Head pageContext={pageContext} data={data} />);

    expect(container.querySelector('link[hreflang="it"]')).toHaveAttribute(
      "href",
      "https://andreadondoni.com/"
    );
    expect(container.querySelector('link[hreflang="en"]')).toHaveAttribute(
      "href",
      "https://andreadondoni.com/en/"
    );
    expect(container.querySelector('link[hreflang="x-default"]')).toHaveAttribute(
      "href",
      "https://andreadondoni.com/"
    );
  });

  it("renders the English title when rendered for the /en/ page context", () => {
    const { container } = render(
      <Head pageContext={{ ...pageContext, i18n: { ...pageContext.i18n, language: "en" } }} data={data} />
    );

    expect(container.querySelector("title").textContent).toBe("Andrea Dondoni — Frontend Developer");
    expect(container.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      "Frontend developer with over 10 years of experience. I build interfaces that outlive the framework they were born in."
    );
  });
});
