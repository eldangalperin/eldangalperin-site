"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { SITE_COPY } from "@/lib/i18n/content";
import { localePath } from "@/lib/i18n/paths";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LangToggle } from "@/components/LangToggle";

/** Minimal header: name + role on the start side, toggles on the end side.
 *  No nav bar, no command palette — the whole site chrome.
 *  The invisible joiner keeps "Full-Stack" on one line in large text. */
export function Header() {
  const { locale } = useLocale();
  const { name, role } = SITE_COPY[locale];

  return (
    <header className="mx-auto w-full max-w-[600px] px-4 pt-16 sm:pt-20">
      <div className="flex items-start justify-between">
        <div>
          <Link href={localePath(locale, "/")} className="hit text-lg text-foreground active:text-accent">{name}</Link>
          <p className="mt-0.5 text-base text-muted">{role.replace("-", "-\u2060")}</p>
        </div>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
