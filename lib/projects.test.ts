import { describe, expect, it } from "vitest";
import { DICT, HE_CASE, HE_PROJECT } from "@/lib/i18n/content";
import { getProject, projects, publishedProjects } from "./projects";

describe("published copy", () => {
  const all = JSON.stringify([projects, HE_PROJECT, HE_CASE, DICT]);

  // Claims that are no longer true or could not be verified (2026-12).
  it.each([
    "5,000",
    "11 sales funnels",
    "11 משפכי",
    "hundreds of member",
    "מאות שאלות",
    "whatsapp-assistant",
    "אפליקציית בריאות",
    "running the business",
  ])("no longer says %s", (claim) => {
    expect(all).not.toContain(claim);
  });

  it.each(publishedProjects)("$slug has full Hebrew copy", (p) => {
    expect(HE_PROJECT[p.slug]).toBeDefined();
    expect(HE_CASE[p.slug].build).toHaveLength(p.build.length);
    expect(HE_CASE[p.slug].impact).toHaveLength(p.impact.length);
  });
});

describe("getProject", () => {
  it("finds a published project", () => {
    expect(getProject("stayyoung")?.title).toBe("StayYoung");
  });

  it("hides an unpublished project from its direct URL", () => {
    const hidden = { ...projects[0], slug: "hidden", published: false };
    expect(getProject("hidden", [hidden])).toBeUndefined();
  });
});
