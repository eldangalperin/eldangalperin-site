import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { caseStudyMetadata, pageMetadata } from "./seo";
import { site } from "./site";

describe("pageMetadata", () => {
  it("links a Hebrew page to itself and to its English twin", () => {
    const m = pageMetadata({ locale: "he", path: "/work/stayyoung" });
    expect(m.alternates).toEqual({
      canonical: `${site.url}/he/work/stayyoung`,
      languages: {
        en: `${site.url}/work/stayyoung`,
        he: `${site.url}/he/work/stayyoung`,
        "x-default": `${site.url}/work/stayyoung`,
      },
    });
  });

  it("shares each language with its own image", () => {
    const m = pageMetadata({ locale: "he", path: "/" });
    expect(m.openGraph).toMatchObject({
      locale: "he_IL",
      images: [{ url: "/og/he.png", width: 1200, height: 630 }],
    });
    expect(m.twitter).toMatchObject({ card: "summary_large_image", images: ["/og/he.png"] });
  });

  it("keeps the English home canonical on the bare domain", () => {
    expect(pageMetadata({ locale: "en", path: "/" }).alternates?.canonical).toBe(site.url);
  });

  // What WhatsApp shows when a Hebrew link is shared.
  it.each([
    ["home", pageMetadata({ locale: "he", path: "/" })],
    ["case study", caseStudyMetadata("he", "stayyoung")],
  ])("previews the Hebrew %s in Hebrew", (_name, meta) => {
    for (const text of [
      meta.title,
      meta.description,
      meta.openGraph?.title,
      meta.openGraph?.description,
      meta.twitter?.title,
      meta.twitter?.description,
    ]) {
      expect(String(text)).toMatch(/[א-ת]/);
    }
  });

  it("has nothing to say about an unknown project", () => {
    expect(caseStudyMetadata("he", "nope")).toEqual({});
  });
});

// The size that pageMetadata declares, read from the PNG header.
it.each(["en", "he"])("og/%s.png is 1200x630", (locale) => {
  const png = readFileSync(`public/og/${locale}.png`);
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});
