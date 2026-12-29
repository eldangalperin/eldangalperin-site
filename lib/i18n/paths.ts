import type { Locale } from "@/lib/i18n/content";

/** An internal path ("/", "/#work", "/work/x") as it is in `locale`: English
 *  lives at the root, Hebrew under /he. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" || path.startsWith("/#") ? `/he${path.slice(1)}` : `/he${path}`;
}

/** The current page's address in the other language. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const bare =
    pathname === "/he" ? "/" : pathname.startsWith("/he/") ? pathname.slice(3) : pathname;
  return localePath(to, bare);
}
