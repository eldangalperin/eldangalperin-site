import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/content";
import { getProject, publishedProjects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

const card = (slug: string, locale: Locale) =>
  renderToStaticMarkup(
    <LocaleProvider locale={locale}>
      <ProjectCard project={getProject(slug)!} />
    </LocaleProvider>,
  );

// The invented sums on the card must not read as Eldan's real income.
describe("demo data on a card", () => {
  it.each(["dani", "bookkeeping-agent", "shopping-agent", "apartment-finder", "stayyoung-platform"])("%s says so in both languages", (slug) => {
    expect(card(slug, "he")).toContain("נתוני הדגמה");
    expect(card(slug, "en")).toContain("Demo data");
  });

  it("is not claimed for a real product", () => {
    expect(card("stayyoung", "he")).not.toContain("נתוני הדגמה");
  });
});

// The files are far larger than a card, so they go through the image optimizer at the drawn width.
it.each(publishedProjects)("$slug sends its pictures at card size, with their space kept", (p) => {
  const images = card(p.slug, "he").match(/<img[^>]*>/g)!;
  expect(images.length).toBeGreaterThan(0);
  for (const img of images) {
    expect(img).toContain("/_next/image?");
    expect(img).toMatch(/ sizes="[^"]+"/);
    expect(img).toMatch(/ width="\d+" height="\d+"/);
  }
});

// The browser's own tap flash is off, so the card has to show the tap itself.
it("answers a tap", () => {
  expect(card("dani", "he")).toMatch(/<p class="[^"]*group-active:text-accent/);
});
