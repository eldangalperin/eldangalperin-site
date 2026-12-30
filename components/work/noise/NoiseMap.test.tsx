import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DICT, type Locale } from "@/lib/i18n/content";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { FLATS, LAYERS } from "@/lib/noise-map";
import { NoiseMap } from "./NoiseMap";

const draw = (locale: Locale) => renderToStaticMarkup(<LocaleProvider locale={locale}><NoiseMap /></LocaleProvider>);

describe("the noise map", () => {
  it.each(["en", "he"] as const)("has a named button for every apartment and every kind of noise (%s)", (locale) => {
    const html = draw(locale);
    for (const f of FLATS) expect(html).toContain(`aria-label="${f.name[locale]}, `);
    for (const l of LAYERS) expect(html).toContain(DICT[locale].noiseMap.layers[l]);
    expect(html.match(/<button/g)).toHaveLength(FLATS.length + LAYERS.length);
  });

  // Most visitors never press anything, so the still picture has to explain itself.
  it("opens on an apartment with two noises around it", () => {
    const html = draw("he");
    expect(html).toContain('aria-label="הסביון 36, רעש 2.4, נמוך" aria-pressed="true"');
    expect(html).toContain("בניין חדש, הזית 14");
    expect(html).toContain("דרך הכרם");
  });

  it("counts every kind of noise until one is switched off", () => {
    expect(draw("he").match(/aria-pressed="true"/g)).toHaveLength(1 + LAYERS.length);
  });

  it("has no text under 14px, none sized in pixels, and none inside the scaled drawing", () => {
    expect(draw("he")).not.toMatch(/text-xs|text-\[1\dpx\]|<text/);
  });

  // The map doesn't grow with the text, so at 200% rem-sized buttons would pile up.
  it("keeps the map's buttons the same size when the text is enlarged", () => {
    const pins = [...draw("he").matchAll(/<button[^>]*class="([^"]*absolute[^"]*)"[^>]*><span class="([^"]*)"/g)];
    expect(pins).toHaveLength(FLATS.length);
    for (const [, hit, face] of pins) {
      expect(hit).toContain("size-[44px]");
      expect(face).toContain("text-[length:min(0.875rem,5vw)]");
    }
  });

  it("tells a screen reader about the change", () => {
    expect(draw("he")).toContain('aria-live="polite"');
  });

  it("stays still under reduced motion", () => {
    for (const cls of draw("he").matchAll(/class="([^"]*\btransition[^"]*)"/g)) expect(cls[1]).toContain("motion-reduce:transition-none");
  });
});
