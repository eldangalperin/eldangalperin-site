import { HE_CASE, HE_PROJECT, type Locale } from "@/lib/i18n/content";
import type { Project } from "@/lib/projects";

/** A project's text in one language. A test keeps the Hebrew complete for every
 *  published project; the English is only a fallback. */
export function projectCopy(p: Project, locale: Locale) {
  const he = locale === "he" ? { ...HE_PROJECT[p.slug], ...HE_CASE[p.slug] } : {};
  const { title, kicker, tagline, role, problem, build, impact } = { ...p, ...he };
  return { title, kicker, tagline, role, problem, build, impact };
}

/** What the home card says under the name. */
export function cardLine(p: Project, locale: Locale) {
  const own = locale === "he" ? HE_PROJECT[p.slug]?.cardLine : p.cardLine;
  return own ?? projectCopy(p, locale).tagline;
}
