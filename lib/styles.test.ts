import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { THEME_COLOR } from "@/lib/theme";

const css = readFileSync("app/globals.css", "utf8");
const block = (selector: string) => css.slice(css.indexOf(`${selector} {`)).split("}")[0];

// The outline follows the control's own corners; a radius here turned round buttons square.
it("does not change a control's shape on keyboard focus", () => {
  expect(block(":focus-visible")).toContain("outline: 2px solid");
  expect(block(":focus-visible")).not.toContain("border-radius");
});

it("never lets the browser fake a bold or italic", () => {
  expect(block("body")).toContain("font-synthesis: none");
});

// Outside a layer it beats every border-* utility, so picked and hovered borders stayed gray.
it("lets utilities set a border color", () => {
  expect(css).toMatch(/@layer base \{\s*\* \{ border-color: var\(--border\); \}\s*\}/);
});

it("answers a tap on a link inside a sentence", () => {
  expect(css).toMatch(/\.inline-link:active \{/);
});

it("gives the browser's bar the same color as the page", () => {
  const paper = [...css.matchAll(/--background: (#[0-9a-f]{6})/g)].map((m) => m[1]);
  expect([...new Set(paper)]).toEqual([THEME_COLOR.light, THEME_COLOR.dark]);
});
