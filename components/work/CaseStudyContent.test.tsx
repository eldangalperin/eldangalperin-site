import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { getProject } from "@/lib/projects";
import { CaseStudyContent } from "./CaseStudyContent";

const page = (slug: string) =>
  renderToStaticMarkup(
    <LocaleProvider locale="he">
      <CaseStudyContent project={getProject(slug)!} nextProject={{ slug: "stayyoung", title: "StayYoung" }} />
    </LocaleProvider>,
  );

it("serves the phone version of every wide shot on a small screen", () => {
  const html = page("bookkeeping-agent");
  for (const name of ["overview", "documents", "packages"]) {
    expect(html).toContain(`<source media="(max-width: 639px)" srcSet="/work/bookkeeping-agent/${name}-phone.png"/>`);
  }
});

it("adds no phone source to a shot that has none", () => {
  expect(page("dani")).not.toContain("<source");
});

it("marks only the screenshot that shows invented data", () => {
  const html = page("stayyoung-platform");
  expect(html.match(/נתוני הדגמה/g)).toHaveLength(1);
  expect(html).toMatch(/recovery\.png"[^>]*><\/picture><p[^>]*>נתוני הדגמה/);
});

it("shows phone shots side by side under a wide hero", () => {
  const html = page("apartment-finder");
  expect(html).toMatch(/grid-cols-2"><div[^>]*>.*alert\.png/);
  expect(page("bookkeeping-agent")).toContain("grid-cols-1");
});
