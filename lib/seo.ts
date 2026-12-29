import type { Metadata } from "next";
import { OTHER, SITE_COPY, type Locale } from "@/lib/i18n/content";
import { localePath } from "@/lib/i18n/paths";
import { projectCopy } from "@/lib/i18n/project-copy";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", he: "he_IL" };

/** The absolute URL of an internal path in `locale`. */
export function pageUrl(locale: Locale, path: string): string {
  const local = localePath(locale, path);
  return local === "/" ? site.url : site.url + local;
}

/** Both languages of a page, for hreflang and the sitemap. */
export function pageLanguages(path: string): Record<Locale, string> {
  return { en: pageUrl("en", path), he: pageUrl("he", path) };
}

/** Everything a page puts in <head>. `path` is the internal, language-free path;
 *  without a `title` it is the home page. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description?: string;
}): Metadata {
  const copy = SITE_COPY[locale];
  const shareTitle = title ?? `${copy.name} — ${copy.role}`;
  const text = description ?? copy.description;
  const url = pageUrl(locale, path);
  const languages = pageLanguages(path);
  const image = `/og/${locale}.png`;

  return {
    metadataBase: new URL(site.url),
    title: title ? `${title} — ${copy.name}` : shareTitle,
    description: text,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    keywords: [
      "Eldan Galperin",
      "אלדן גלפרין",
      "full-stack engineer",
      "AI engineer",
      "Next.js",
      "TypeScript",
      "LLM products",
      "freelance",
    ],
    alternates: { canonical: url, languages: { ...languages, "x-default": languages.en } },
    openGraph: {
      type: "website",
      url,
      title: shareTitle,
      description: text,
      siteName: copy.name,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[OTHER[locale]],
      images: [{ url: image, width: 1200, height: 630, alt: `${copy.name} — ${copy.role}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: text,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export function caseStudyMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(slug);
  if (!project) return {};
  const { title, kicker, tagline } = projectCopy(project, locale);
  return pageMetadata({
    locale,
    path: `/work/${slug}`,
    title: `${title} — ${kicker}`,
    description: tagline,
  });
}
