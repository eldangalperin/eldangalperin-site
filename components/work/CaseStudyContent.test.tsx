import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { CaseStudyRoute } from "./CaseStudyRoute";

const page = (slug: string) =>
  renderToStaticMarkup(
    <LocaleProvider locale="he">
      <CaseStudyRoute locale="he" slug={slug} />
    </LocaleProvider>,
  );

it("serves the phone version of every wide shot on a small screen", () => {
  const html = page("bookkeeping-agent");
  for (const name of ["overview", "documents", "packages"]) {
    expect(html).toContain(`<source media="(max-width: 639px)" srcSet="/work/bookkeeping-agent/${name}-phone.png"`);
  }
});

it.each(["bookkeeping-agent", "stayyoung", "stayyoung-platform", "apartment-finder", "brain"])("reserves space for all media on %s", (slug) => {
  const media = page(slug).match(/<(img|video|source media)[^>]*>/g)!;
  expect(media.length).toBeGreaterThan(0);
  for (const tag of media) expect(tag).toMatch(/ width="\d+" height="\d+"/);
});

it("adds no phone source to a shot that has none", () => {
  expect(page("dani")).not.toContain("<source");
});

it("marks only the screenshot that shows invented data", () => {
  const html = page("stayyoung-platform");
  expect(html.match(/נתוני הדגמה/g)).toHaveLength(1);
  expect(html).toMatch(/recovery\.png"[^>]*><\/picture><p[^>]*>נתוני הדגמה/);
});

it("opens the apartment finder with its map, and shows the tool's own screens below it", () => {
  const html = page("apartment-finder");
  const at = (text: string) => html.indexOf(text);
  expect(at("streets-light.svg")).toBeGreaterThan(-1);
  expect(at("streets-light.svg")).toBeLessThan(at("<h2"));
  for (const name of ["map", "alert", "summary"]) expect(at(`/work/apartment-finder/${name}.png`)).toBeGreaterThan(at("<h2"));
});

it("gives a wide shot the full row, and puts the phones below it side by side", () => {
  const html = page("apartment-finder");
  expect(html).toMatch(/grid-cols-2"><div class="[^"]*col-span-2[^"]*"><picture>.*?\/map\.png/);
  expect(html).toMatch(/<div class="(?![^"]*col-span)[^"]*"><picture><img src="\/work\/apartment-finder\/alert\.png/);
  expect(page("bookkeeping-agent")).toContain("grid-cols-1");
});

it("makes the project name larger than the section titles", () => {
  const html = page("dani");
  expect(html).toMatch(/<h1 class="[^"]*text-2xl/);
  expect(html).toMatch(/<h2 class="[^"]*text-lg/);
});

it("has no text under 14px, and none sized in pixels", () => {
  expect(page("stayyoung-platform")).not.toMatch(/text-xs|text-\[1\dpx\]/);
});

it("opens the brain with its drawing, and shows every screenshot below it", () => {
  const html = page("brain");
  const at = (text: string) => html.indexOf(text);
  expect(at("figure-back-light.svg")).toBeGreaterThan(-1);
  expect(at("figure-back-light.svg")).toBeLessThan(at("<h2"));
  for (const name of ["graph", "proposal", "note"]) expect(at(`/work/brain/${name}.png`)).toBeGreaterThan(at("<h2"));
});

it("says how the brain and mind differ", () => {
  expect(page("brain")).toContain("את אותו רעיון בניתי גם כתוסף ל-Claude Code, בשם mind.");
});

it("marks the invented notes, but not the map, which is real", () => {
  const html = page("brain");
  expect(html.match(/נתוני הדגמה/g)).toHaveLength(2);
  expect(html).not.toMatch(/graph\.png"[^>]*><\/picture><p/);
});

// The browser's own tap flash is off, so each link has to show the tap itself.
it("answers a tap on every link of the page", () => {
  const html = page("stayyoung");
  const links = [...html.matchAll(/<a [^>]*class="([^"]*)"[^>]*>(.*?)<\/a>/g)];
  expect(links.length).toBeGreaterThan(2);
  for (const [, cls, inner] of links) expect(cls + inner).toMatch(/(^|[\s"])(group-)?active:|inline-link/);
});

it("breaks a long title instead of pushing the page sideways", () => {
  expect(page("bookkeeping-agent")).toMatch(/<h1 class="[^"]*wrap-anywhere/);
});
