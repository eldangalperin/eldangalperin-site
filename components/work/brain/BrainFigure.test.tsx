import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DICT, type Locale } from "@/lib/i18n/content";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { HITS, MOTION } from "./art";
import { MOVING } from "./moving";
import { BrainFigure, SOURCES, timeline } from "./BrainFigure";

const draw = (locale: Locale) => renderToStaticMarkup(<LocaleProvider locale={locale}><BrainFigure moving={MOVING} /></LocaleProvider>);

describe("the brain drawing", () => {
  it.each(["en", "he"] as const)("has a labelled button for every source it draws (%s)", (locale) => {
    const html = draw(locale);
    expect([...SOURCES].sort()).toEqual(Object.keys(HITS).sort());
    for (const id of SOURCES) expect(html).toContain(`>${DICT[locale].brainFigure.sources[id].label}</button>`);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(SOURCES.length);
    expect(html).toContain(DICT[locale].brainFigure.hint);
  });

  // The row runs left to right, but "Claude ו-Codex" must not.
  it("keeps Hebrew labels right to left", () => {
    expect(draw("he").match(/<button dir="rtl"/g)).toHaveLength(SOURCES.length);
  });

  it("answers a press on a source button", () => {
    for (const cls of ["active:scale-[0.96]", "motion-reduce:transition-none", "select-none"]) expect(draw("he")).toContain(cls);
  });

  it("describes the picture, and loads files that exist", () => {
    const html = draw("he");
    expect(html).toContain(`role="img" aria-label="${DICT.he.brainFigure.alt}"`);
    const files = [...html.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
    expect(files).toHaveLength(4);
    for (const f of files) expect(existsSync(`public${f}`)).toBe(true);
  });

  it("has no text under 14px, and none sized in pixels", () => {
    expect(draw("he")).not.toMatch(/text-xs|text-\[1\dpx\]/);
  });
});

describe("a card's way in", () => {
  it.each(SOURCES.filter((id) => id !== "repos"))("%s stops under the stamp", (id) => {
    const t = timeline(id);
    expect(t.card.map((k) => k.at)).toContainEqual(MOTION.rest);
    expect(t.stamp).not.toBeNull();
    expect(t.drawer).toBe("a");
  });

  it("lets the code repos in without the stamp", () => {
    const t = timeline("repos");
    expect(t.stamp).toBeNull();
    expect(t.drawer).toBe("b");
  });

  it.each(SOURCES)("%s takes no step longer than 300ms", (id) => {
    const times = timeline(id).card.map((k) => k.ms);
    times.slice(1).forEach((ms, i) => expect(ms - times[i]).toBeLessThanOrEqual(300));
    expect(times.at(-1)).toBeLessThanOrEqual(1000);
  });
});
