import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { Header } from "./Header";

vi.mock("next/navigation", () => ({ usePathname: () => "/he" }));

// Broken after the hyphen, the hyphen jumps to the wrong side of the Hebrew line.
it("keeps Full-Stack on one line", () => {
  expect(renderToStaticMarkup(<LocaleProvider locale="he"><Header /></LocaleProvider>)).toContain("Full-\u2060Stack");
});
