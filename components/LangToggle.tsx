"use client";

import { usePathname } from "next/navigation";
import { DICT, OTHER } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { langChoiceCookie, switchLocalePath } from "@/lib/i18n/paths";

/** Link to this page in the other language. A plain <a>: the other language is
 *  a different document (its own <html lang dir>). The label carries `lang`,
 *  not the link, whose aria-label is in the page's own language. */
export function LangToggle() {
  const { locale } = useLocale();
  const other = OTHER[locale];
  return (
    <a
      href={switchLocalePath(usePathname(), other)}
      hrefLang={other}
      onClick={() => {
        document.cookie = langChoiceCookie(other);
      }}
      aria-label={DICT[locale].aria.switchLang}
      className="relative inline-flex h-7 min-w-11 items-center justify-center rounded-md px-2 font-mono text-sm text-muted transition-colors after:absolute after:inset-x-0 after:-inset-y-2 hover:text-foreground active:scale-95"
    >
      <span lang={other}>{DICT[locale].toggleLabel}</span>
    </a>
  );
}
