import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { ThemeToggle } from "./ThemeToggle";

// The server doesn't know the theme. CSS picks the icon, so dark mode never flashes the wrong one.
it("sends both icons and lets the theme choose", () => {
  const html = renderToStaticMarkup(<LocaleProvider locale="he"><ThemeToggle /></LocaleProvider>);
  expect(html).toMatch(/<svg[^>]*class="[^"]*dark:hidden/);
  expect(html).toMatch(/<svg[^>]*class="[^"]*hidden[^"]*dark:block/);
});
