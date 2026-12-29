import { DocumentShell } from "@/components/DocumentShell";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/content";

/** The site frame in one language. Each language has its own root layout, so
 *  the server sends the right <html lang dir> with no cookie involved. */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <DocumentShell locale={locale}>
      <LocaleProvider locale={locale}>
        <Header />
        <main>{children}</main>
        <Footer />
      </LocaleProvider>
    </DocumentShell>
  );
}
