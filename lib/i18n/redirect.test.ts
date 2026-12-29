import { getRedirectUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import nextConfig from "@/next.config";
import { site } from "@/lib/site";
import { langChoiceCookie } from "./paths";

type Request = { "accept-language"?: string; "sec-fetch-site"?: string; cookies?: Record<string, string> };

/** Where a request lands, or null when it is served as is. */
async function landing(path: string, { cookies, ...headers }: Request) {
  const res = await unstable_getResponseFromNextConfig({ url: site.url + path, nextConfig, headers, cookies });
  const to = getRedirectUrl(res);
  return to && { status: res.status, path: new URL(to).pathname };
}

const HE = { status: 307, path: "/he" };
const HE_BROWSER = "he-IL,he;q=0.9,en;q=0.8";

describe("home page language redirect", () => {
  it.each([
    ["Hebrew first", { "accept-language": HE_BROWSER }, HE],
    ["bare he", { "accept-language": "he" }, HE],
    ["old code iw", { "accept-language": "iw-IL" }, HE],
    ["English first", { "accept-language": "en-US,en;q=0.9,he;q=0.8" }, null],
    ["a language that only starts with he", { "accept-language": "hei,en;q=0.5" }, null],
    ["no language header", {}, null],
    ["chose English", { "accept-language": HE_BROWSER, cookies: { lang_choice: "en" } }, null],
    ["chose Hebrew", { "accept-language": "en-US", cookies: { lang_choice: "he" } }, HE],
    ["Hebrew on the old site", { cookies: { locale: "he" } }, HE],
    ["Hebrew on the old site, then English", { cookies: { locale: "he", lang_choice: "en" } }, null],
    ["old site's default en says nothing", { "accept-language": HE_BROWSER, cookies: { locale: "en" } }, HE],
    ["typed the address", { "accept-language": HE_BROWSER, "sec-fetch-site": "none" }, HE],
    ["came from another site", { "accept-language": HE_BROWSER, "sec-fetch-site": "cross-site" }, HE],
    // A link inside the site keeps the language of the page it is on.
    ["inside the site, Hebrew browser", { "accept-language": HE_BROWSER, "sec-fetch-site": "same-origin" }, null],
    ["inside the site, chose Hebrew", { "sec-fetch-site": "same-origin", cookies: { lang_choice: "he" } }, null],
    ["inside the site, Hebrew on the old site", { "sec-fetch-site": "same-origin", cookies: { locale: "he" } }, null],
  ] as [string, Request, typeof HE | null][])("%s", async (_, headers, want) => {
    expect(await landing("/", headers)).toEqual(want);
  });

  it.each(["/he", "/work/stayyoung", "/he/work/stayyoung", "/sitemap.xml"])("never moves %s", async (path) => {
    expect(await landing(path, { "accept-language": HE_BROWSER, cookies: { lang_choice: "he" } })).toBeNull();
  });
});

it("remembers the language picked with the toggle for a year", () => {
  expect(langChoiceCookie("en")).toBe("lang_choice=en; path=/; max-age=31536000; samesite=lax");
});
