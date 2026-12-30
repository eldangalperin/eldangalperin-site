import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FLATS, LAYERS, MAP, SOURCES, levelOf, scoreOf, type Layer } from "./noise-map";

const flat = (he: string) => FLATS.find((f) => f.name.he === he)!;
const without = (...off: Layer[]) => LAYERS.filter((l) => !off.includes(l));

describe("the noise score", () => {
  // The numbers the apartment tool itself gives these apartments.
  it.each([
    ["הנרקיס 12", 0, "quiet"],
    ["הסביון 36", 2.4, "low"],
    ["הרקפת 7", 2.7, "medium"],
    ["דרך השקמים 18", 3.9, "medium"],
  ])("gives %s what the tool gives it", (he, score, level) => {
    expect(scoreOf(flat(he), LAYERS)).toBe(score);
    expect(levelOf(score)).toBe(level);
  });

  it("drops a source that is switched off", () => {
    expect(scoreOf(flat("הסביון 36"), without("building"))).toBe(1);
    expect(scoreOf(flat("הסביון 36"), without("building", "roads"))).toBe(0);
  });

  // The tool rounds first and compares after, so 0.95 reads "1, low".
  it("changes level exactly at 1, 2.5 and 4.5", () => {
    expect([0.9, 1, 2.4, 2.5, 4.4, 4.5].map(levelOf)).toEqual(["quiet", "low", "low", "medium", "medium", "high"]);
  });
});

describe("the invented neighbourhood", () => {
  it("lets every source type change the score of some apartment", () => {
    for (const layer of LAYERS) {
      expect(FLATS.some((f) => scoreOf(f, without(layer)) < scoreOf(f, LAYERS)), layer).toBe(true);
    }
  });

  it("names every apartment once in each language", () => {
    for (const locale of ["he", "en"] as const) expect(new Set(FLATS.map((f) => f.name[locale])).size).toBe(FLATS.length);
  });

  it("points every noise at a source on the map", () => {
    for (const f of FLATS) for (const n of f.noise) expect(SOURCES.map((s) => s.id)).toContain(n.source);
  });

  // 320px wide, less the page's sides and the frame.
  it("keeps the 44px buttons apart and inside the map on the narrowest phone", () => {
    const px = 274 / MAP.width;
    for (const [i, a] of FLATS.entries()) {
      for (const axis of [0, 1]) {
        expect(a.at[axis] * px, a.name.en).toBeGreaterThanOrEqual(22);
        expect(([MAP.width, MAP.height][axis] - a.at[axis]) * px, a.name.en).toBeGreaterThanOrEqual(22);
      }
      for (const b of FLATS.slice(i + 1)) {
        expect(Math.max(Math.abs(a.at[0] - b.at[0]), Math.abs(a.at[1] - b.at[1])) * px, `${a.name.en} / ${b.name.en}`).toBeGreaterThanOrEqual(44);
      }
    }
  });

  it.each(["light", "dark"])("has its streets drawn at the map's size (%s)", (theme) => {
    const file = `public/work/apartment-finder/streets-${theme}.svg`;
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, "utf8")).toContain(`viewBox="0 0 ${MAP.width} ${MAP.height}"`);
  });
});
