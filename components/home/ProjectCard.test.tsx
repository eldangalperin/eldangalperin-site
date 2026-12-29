import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/content";
import { getProject } from "@/lib/projects";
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
