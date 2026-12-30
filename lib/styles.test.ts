import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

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
