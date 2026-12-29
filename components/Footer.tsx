"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { SITE_COPY } from "@/lib/i18n/content";
import { monthLabel } from "@/lib/i18n/format";

const BUILD_MONTH = process.env.BUILD_MONTH!;

export function Footer() {
  const { locale } = useLocale();
  const updated = `${locale === "he" ? "עודכן לאחרונה" : "Last updated"} · ${monthLabel(BUILD_MONTH, locale)}`;
  const name = SITE_COPY[locale].name;

  return (
    <footer className="mx-auto w-full max-w-[600px] px-4 pb-16">
      <div className="flex flex-col gap-1 border-t border-border pt-4 text-[13px] text-muted sm:flex-row sm:justify-between">
        <span>{updated}</span>
        <span className="sm:text-end">© {BUILD_MONTH.slice(0, 4)} {name}</span>
      </div>
    </footer>
  );
}
