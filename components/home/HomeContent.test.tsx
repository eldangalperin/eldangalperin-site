import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { emailAddress } from "@/lib/site";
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

// Two bare rows, one of them a near twin of the brain, said nothing to a visitor.
it("goes from the project cards straight to the invitation", () => {
  const html = renderToStaticMarkup(<LocaleProvider locale="he"><HomeContent /></LocaleProvider>);
  expect([...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1])).toEqual(["work", "own", "contact"]);
});

it("ends with an invitation to talk, in both languages", () => {
  for (const [locale, title, lead] of [["he", "רוצים לדבר על פרויקט?", "כתבו לי "], ["en", "Want to talk about a project?", "Email me"]] as const) {
    const html = renderToStaticMarkup(<LocaleProvider locale={locale}><HomeContent /></LocaleProvider>);
    const contact = html.slice(html.indexOf('id="contact"'));
    expect(contact).toMatch(new RegExp(`<h2[^>]*>${title.replace("?", "\\?")}</h2>`));
    expect(contact).toContain(lead);
    expect(contact).toContain("linkedin.com");
  }
});

// Spam robots read the page's HTML, so the address waits for a click.
it("keeps the email address out of the page until it is asked for", () => {
  const html = renderToStaticMarkup(<LocaleProvider locale="he"><HomeContent /></LocaleProvider>);
  expect(html).not.toContain(emailAddress);
  expect(html).not.toContain("mailto:");
});
