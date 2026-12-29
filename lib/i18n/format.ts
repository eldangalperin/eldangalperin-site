import type { Locale } from "@/lib/i18n/content";

/** "2026-12" → "דצמבר 2026" / "December 2026". */
export function monthLabel(yyyyMm: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "he" ? "he-IL" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${yyyyMm}-01T00:00:00Z`));
}
