import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { altFor, DICT, HE_ALT, HE_CASE, HE_PROJECT, MORE_ROWS } from "@/lib/i18n/content";
import { getProject, projects, publishedProjects, type Project } from "./projects";

describe("published copy", () => {
  const all = JSON.stringify([projects, HE_PROJECT, HE_CASE, DICT, MORE_ROWS]);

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
    "הלשכה וכתיבת התוכן מופעלות", // only some of Dani's tasks are on
    "The secretary and content-writing tasks are switched on",
  ])("no longer says %s", (claim) => {
    expect(all).not.toContain(claim);
  });

  it.each(publishedProjects)("$slug has full Hebrew copy", (p) => {
    expect(HE_PROJECT[p.slug]).toBeDefined();
    expect(HE_CASE[p.slug].build).toHaveLength(p.build.length);
    expect(HE_CASE[p.slug].impact).toHaveLength(p.impact.length);
  });
});

describe("home page groups", () => {
  const slugs = (g: Project["group"]) => publishedProjects.filter((p) => p.group === g).map((p) => p.slug);

  it("sorts every project into a group", () => {
    expect(slugs("client")).toEqual(["stayyoung", "stayyoung-platform"]);
    expect(slugs("own")).toEqual(["dani", "bookkeeping-agent"]);
    expect(slugs("more")).toEqual(["spaceship-simulator-jarvis"]);
  });

  it("lists the small tools in both languages, in the same order", () => {
    expect(MORE_ROWS.he.map((r) => r.name)).toEqual(["צינור פגישות", "mind", "סוכן קניות"]);
    expect(MORE_ROWS.en.map((r) => r.name)).toEqual(["Meeting pipeline", "mind", "Shopping agent"]);
  });

  // Role and years on the client work wait for Eldan's wording.
  it("shows the role only where it is settled", () => {
    expect(publishedProjects.filter((p) => p.showRole && p.group === "client")).toEqual([]);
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

describe("images", () => {
  const images = publishedProjects.flatMap((p) => [
    ...p.screenshots.filter((s) => s.ready).map((s) => s.src),
    ...(p.cardShots ?? []).map((s) => s.src),
    ...(p.cardImage ? [p.cardImage.src] : []),
    ...(p.preview ? [p.preview.poster] : []),
  ]);

  it.each([...new Set(images)])("%s exists and has a Hebrew alt", (src) => {
    expect(existsSync(`public${src}`)).toBe(true);
    expect(HE_ALT[src]).toMatch(/[א-ת]/);
  });

  // A wide window is unreadable at phone width.
  it.each(getProject("bookkeeping-agent")!.screenshots)("$src has a phone version", (s) => {
    expect(s.phoneSrc).toBeDefined();
    expect(existsSync(`public${s.phoneSrc}`)).toBe(true);
  });

  it("describes an image in the page's language", () => {
    const src = "/work/stayyoung-platform/fleet.png";
    expect(altFor("he", src, "The agents screen")).toBe("מסך הסוכנים: תרשים של הסוכנים והתפקידים");
    expect(altFor("en", src, "The agents screen")).toBe("The agents screen");
  });
});
