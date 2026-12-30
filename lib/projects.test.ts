import { existsSync, readFileSync } from "node:fs";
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
    "spaceship",
    "חללית", // only ever ran against mock parts
    "אפליקציית בריאות",
    "running the business",
    "הלשכה וכתיבת התוכן מופעלות", // only some of Dani's tasks are on
    "The secretary and content-writing tasks are switched on",
    // Parts of StayYoung that others built, or work that was shared (2026-12).
    "Founding",
    "מייסד",
    "owned end to end",
    "Owned the full stack",
    "אחריות מלאה",
    "embedded meeting booking",
    "קביעת פגישות מובנית",
    "Meta Ads",
    "own knowledge base",
    "בסיס ידע",
  ])("no longer says %s", (claim) => {
    expect(all).not.toContain(claim);
  });

  // Eldan's choice (2026-12-30): a call leaves a summary; the site doesn't say how.
  it("does not say how calls are captured", () => {
    expect(all + JSON.stringify(HE_ALT)).not.toMatch(/\brecord(ed|ing|er)\b|transcri|whisper|הקלט|מוקלט|מקליט|תמלול|מתומלל/i);
  });

  it("uses real apostrophes and gershayim", () => {
    expect(all + JSON.stringify(HE_ALT)).not.toMatch(/[a-z]'[a-z]|[א-ת]\\"[א-ת]/i);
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
    expect(slugs("own")).toEqual(["dani", "brain", "bookkeeping-agent", "shopping-agent", "apartment-finder"]);
    expect(slugs("more")).toEqual([]);
  });

  it("lists the small tools in both languages, in the same order", () => {
    expect(MORE_ROWS.he.map((r) => r.name)).toEqual(["צינור פגישות", "mind"]);
    expect(MORE_ROWS.en.map((r) => r.name)).toEqual(["Meeting pipeline", "mind"]);
  });

  it("says what Eldan's part was in the client work", () => {
    const credit = (slug: string) => {
      const p = getProject(slug)!;
      return [p.showRole, p.role, HE_PROJECT[slug].role, p.year];
    };
    expect(credit("stayyoung")).toEqual([true, "Lead developer", "הובלת פיתוח", "2025–26"]);
    expect(credit("stayyoung-platform")).toEqual([true, "Lead developer", "הובלת פיתוח", "2026"]);
  });

  it("credits the funnel engine to the team", () => {
    const funnel = (lines: string[], word: RegExp) => lines.filter((l) => word.test(l));
    expect(funnel(getProject("stayyoung-platform")!.build, /funnel/i)).toEqual([expect.stringContaining("with the team")]);
    expect(funnel(HE_CASE["stayyoung-platform"].build, /משפכים/)).toEqual([expect.stringContaining("עם הצוות")]);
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
  const wide = ["bookkeeping-agent", "apartment-finder", "brain"].flatMap((slug) => getProject(slug)?.screenshots ?? []);
  it.each(wide.filter((s) => s.frame === "browser"))("$src has a phone version", (s) => {
    expect(s.phoneSrc).toBeDefined();
    expect(existsSync(`public${s.phoneSrc}`)).toBe(true);
  });

  it("describes an image in the page's language", () => {
    const src = "/work/stayyoung-platform/fleet.png";
    expect(altFor("he", src, "The agents screen")).toBe("מסך הסוכנים: תרשים של הסוכנים והתפקידים");
    expect(altFor("en", src, "The agents screen")).toBe("The agents screen");
  });
});

describe("image shape on a home card", () => {
  const size = (src: string) => {
    const b = readFileSync(`public${src}`);
    return b.readUInt32BE(16) / b.readUInt32BE(20);
  };

  // The frame is 1170 by 1992; another ratio crops the sides of the screen.
  it.each(publishedProjects.flatMap((p) => p.cardShots ?? []))("$src fits the frame", ({ src }) => {
    expect(size(src)).toBeCloseTo(1170 / 1992, 2);
  });

  // On a desktop the card is about 1.5 wide to 1 high; a wider image loses its sides.
  it.each(publishedProjects.flatMap((p) => p.cardImage ?? []))("$src keeps its sides", ({ src }) => {
    expect(size(src)).toBeLessThanOrEqual(1.51);
  });
});
