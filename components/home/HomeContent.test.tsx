import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { TerminalMotif } from "@/components/work/TerminalMotif";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { HomeContent } from "./HomeContent";

// Hidden until a script runs means a blank page on a slow phone, and one that
// stays blank if the script never undoes it.
it("serves the home page visible, before any script runs", () => {
  const html = renderToStaticMarkup(<LocaleProvider locale="he"><HomeContent /></LocaleProvider>);
  expect(html).toContain("אלדן");
  expect(html).not.toContain("opacity:0");
});

it("serves the terminal lines visible, before any script runs", () => {
  const html = renderToStaticMarkup(<TerminalMotif lines={["$ run"]} label="demo" />);
  expect(html).toContain("$ run");
  expect(html).not.toContain("opacity:0");
});

it("has no text under 14px, and none sized in pixels", () => {
  const html = renderToStaticMarkup(<LocaleProvider locale="he"><HomeContent /></LocaleProvider>);
  expect(html).not.toMatch(/text-xs|text-\[1\dpx\]/);
});
