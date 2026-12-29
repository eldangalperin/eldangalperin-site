import type { Metadata } from "next";
import { DocumentShell } from "@/components/DocumentShell";
import { DICT, DIR, type Locale } from "@/lib/i18n/content";
import { localePath } from "@/lib/i18n/paths";

export const metadata: Metadata = {
  title: `${DICT.en.notFound.title} · ${DICT.he.notFound.title}`,
};

/** One 404 for the whole site, in both languages: an unknown URL belongs to
 *  neither root layout. Plain <a>: a home page is a different document. */
export default function GlobalNotFound() {
  return (
    <DocumentShell locale="en">
      <main className="mx-auto flex min-h-screen max-w-[600px] flex-col items-center justify-center gap-12 px-4 text-center">
        <p className="text-sm text-muted">404</p>
        <Message locale="he" />
        <Message locale="en" />
      </main>
    </DocumentShell>
  );
}

function Message({ locale }: { locale: Locale }) {
  const t = DICT[locale].notFound;
  return (
    <section lang={locale} dir={DIR[locale]}>
      <h1 className="text-lg text-foreground">{t.title}</h1>
      <p className="mt-3 text-[15px] text-text-mid">{t.body}</p>
      <p className="mt-4 text-[15px]">
        <a href={localePath(locale, "/")} className="link-sweep">{t.back}</a>
      </p>
    </section>
  );
}
