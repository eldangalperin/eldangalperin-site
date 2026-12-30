"use client";

import Link from "next/link";
import type { Project, Screenshot } from "@/lib/projects";
import { altFor, DICT } from "@/lib/i18n/content";
import { sizeAttrs } from "@/lib/media-size";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localePath } from "@/lib/i18n/paths";
import { projectCopy } from "@/lib/i18n/project-copy";
import { Arrow } from "@/components/Arrow";
import { PreviewVideo } from "@/components/PreviewVideo";
import { TerminalMotif } from "@/components/work/TerminalMotif";
import { StoreBadge, isStoreLink } from "@/components/work/StoreBadges";

export function CaseStudyContent({
  project,
  nextProject,
  figure,
}: {
  project: Project;
  nextProject: { slug: string; title: string };
  /** A drawing that opens the page; the screenshots then all go to the gallery. */
  figure?: React.ReactNode;
}) {
  const { locale } = useLocale();
  const t = DICT[locale].caseStudy;
  const { title, kicker, tagline, role, problem, build, impact } = projectCopy(project, locale);

  const shots = project.screenshots.filter((s) => s.ready);
  const isPhone = (shots[0]?.frame ?? "browser") === "phone";
  // The hero is the drawing or the animated preview when present; otherwise the first
  // screenshot; otherwise (no screenshots) the terminal motif. Whatever the
  // hero consumes is removed from the gallery so it never shows twice.
  const heroShot = !figure && !project.preview && shots.length > 0 ? shots[0] : null;
  const galleryShots = heroShot ? shots.slice(1) : shots;
  const heroFrameClass = isPhone ? "w-full max-w-[260px]" : "w-full";

  const storeLinks = (project.links ?? []).filter((l) => isStoreLink(l.href));
  const otherLinks = (project.links ?? []).filter((l) => !isStoreLink(l.href));

  const demoLabel = <p className="mt-2 text-center text-sm text-muted">{t.demoData}</p>;
  const demoNote = project.demoData ? demoLabel : null;

  // Two phones fill the row as a pair; more go three across. A wide shot among
  // phones takes a row of its own.
  const phones = galleryShots.filter((s) => s.frame === "phone").length;
  const mixed = !isPhone && phones > 0 && phones < galleryShots.length;
  const phoneGallery = isPhone || phones === galleryShots.length;
  const galleryCols = mixed || (phoneGallery && galleryShots.length === 2) ? "grid-cols-2" : phoneGallery ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1";
  const gallery =
    galleryShots.length > 0 ? (
      <div className={`mt-6 grid gap-3 ${galleryCols}`}>
        {galleryShots.map((s) => (
          <div key={s.src} className={`frame overflow-hidden p-1.5 ${mixed && s.frame !== "phone" ? "col-span-2" : ""}`}>
            <Shot shot={s} loading="lazy" />
            {s.demoData && demoLabel}
          </div>
        ))}
      </div>
    ) : null;

  return (
    <article className="mx-auto w-full max-w-[600px] px-4 pb-24">
      <div className="flex items-center justify-between pt-8">
        <Link href={localePath(locale, "/#work")} className="hit text-sm text-text-mid hover:text-accent active:text-accent">
          <Arrow>←</Arrow> {t.back}
        </Link>
      </div>

      <p className="mt-8 text-sm text-muted">
        {kicker} · <span dir="ltr">{project.year}</span>
      </p>
      <h1 className="wrap-anywhere mt-1 text-2xl font-medium text-foreground"><bdi>{title}</bdi></h1>
      {project.showRole && <p className="mt-0.5 text-sm text-muted">{role}</p>}
      <p className="mt-2 text-base text-text-mid text-balance">{tagline}</p>

      {/* Hero — drawing / animated preview / lead screenshot / terminal motif. */}
      {figure ?? (project.preview ? (
        <div className="mt-6 flex justify-center">
          <div className={`frame overflow-hidden p-1.5 ${heroFrameClass}`}>
            <PreviewVideo preview={project.preview} className="w-full rounded-md" />
          </div>
        </div>
      ) : heroShot ? (
        <div className="mt-6 flex justify-center">
          <div className={`frame overflow-hidden p-1.5 ${heroFrameClass}`}>
            <Shot shot={heroShot} />
          </div>
        </div>
      ) : project.terminal ? (
        <div className="mt-6">
          <TerminalMotif lines={project.terminal} label={`${title}: ${DICT[locale].aria.systemOverview}`} />
        </div>
      ) : null)}
      {demoNote}

      {(storeLinks.length > 0 || otherLinks.length > 0) && (
        <div className="mt-6 flex flex-wrap items-center gap-3" dir="ltr">
          {storeLinks.map((l) => (
            <StoreBadge key={l.href} href={l.href} />
          ))}
          {otherLinks.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-link text-sm">
              {l.label}
            </a>
          ))}
        </div>
      )}

      <Section title={t.problem}>
        <p className="text-base leading-relaxed text-text-mid">{problem}</p>
      </Section>
      <Section title={t.built}>
        <ul className="flex flex-col gap-2 text-base leading-relaxed text-text-mid">
          {build.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </Section>

      {/* Gallery sits with the "Built" narrative — the product shown right where
          the work is described, rather than dumped above all the text. */}
      {gallery}
      {gallery && demoNote}

      <Section title={project.group === "own" ? t.status : t.impact}>
        <ul className="flex flex-col gap-2 text-base leading-relaxed text-text-mid">
          {impact.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.stack}>
        <div className="flex flex-wrap gap-2" dir="ltr">
          {project.stack.map((s) => (
            <span key={s} className="rounded-full border border-border px-3 py-1 text-sm text-muted">
              {s}
            </span>
          ))}
        </div>
      </Section>

      <div className="mt-16 flex justify-end border-t border-border pt-4">
        <Link href={localePath(locale, `/work/${nextProject.slug}`)} className="hit group text-end">
          <span className="block text-sm text-muted">{t.nextProject}</span>
          <span className="text-base text-foreground group-hover:text-accent group-active:text-accent">
            <bdi>{nextProject.title}</bdi> <Arrow>→</Arrow>
          </span>
        </Link>
      </div>
    </article>
  );
}

/** A screenshot; phones get its narrow version, when there is one. */
function Shot({ shot, loading }: { shot: Screenshot; loading?: "lazy" }) {
  const { locale } = useLocale();
  return (
    <picture>
      {shot.phoneSrc && <source media="(max-width: 639px)" srcSet={shot.phoneSrc} {...sizeAttrs(shot.phoneSrc)} />}
      <img src={shot.src} {...sizeAttrs(shot.src)} alt={altFor(locale, shot.src, shot.alt)} className="w-full rounded-md object-cover" loading={loading} />
    </picture>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg text-foreground">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
