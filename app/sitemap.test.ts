import { expect, it } from "vitest";
import { publishedProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import sitemap from "./sitemap";

it("lists every page in both languages", () => {
  const urls = sitemap().map((r) => r.url);
  expect(urls).toHaveLength(2 * (1 + publishedProjects.length));
  expect(new Set(urls).size).toBe(urls.length);
  expect(urls).toContain(site.url);
  expect(urls).toContain(`${site.url}/he`);
  expect(urls).toContain(`${site.url}/he/work/stayyoung`);
});

it("links each page to its twin", () => {
  for (const r of sitemap()) {
    expect(r.alternates?.languages?.en).toBeTruthy();
    expect(r.alternates?.languages?.he).toContain(`${site.url}/he`);
  }
});
