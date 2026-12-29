"use client";

import Link from "next/link";
import type { Project } from "@/lib/projects";
import { altFor, DICT } from "@/lib/i18n/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localePath } from "@/lib/i18n/paths";
import { projectCopy } from "@/lib/i18n/project-copy";
import { PreviewVideo } from "@/components/PreviewVideo";
import { PhoneCarousel } from "@/components/home/PhoneCarousel";

/** Minimal project card: a bordered media frame + a title that tints to the
 *  accent on hover. Media, first match wins: `cardShots` (a phone), `cardImage`
 *  (a legible crop), the `preview` clip as a muted loop, the first ready shot.
 *  Motion is fully disabled under reduced-motion: the video renders paused on
 *  its poster and never autoplays. */
export function ProjectCard({ project }: { project: Project }) {
  const { locale } = useLocale();
  const { title, kicker } = projectCopy(project, locale);
  const preview = project.cardImage ? undefined : project.preview;
  const shot = project.cardImage ?? project.screenshots.find((s) => s.ready);
  const cardShots = project.cardShots?.map((s) => ({ ...s, alt: altFor(locale, s.src, s.alt) }));

  const mediaClass =
    "h-[92%] w-[92%] origin-top self-end rounded-t-md object-cover object-top";

  return (
    <Link href={localePath(locale, `/work/${project.slug}`)} className="group block">
      <div className="flex h-48 items-end justify-center overflow-hidden rounded-xl border border-card-border bg-card transition-colors duration-300 group-hover:border-accent/50">
        {cardShots?.length ? (
          <PhoneCarousel shots={cardShots} className="h-[90%] self-center" />
        ) : preview ? (
          <PreviewVideo preview={preview} className={mediaClass} />
        ) : shot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shot.src}
            alt={altFor(locale, shot.src, shot.alt)}
            loading="lazy"
            className={`${mediaClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]`}
          />
        ) : (
          <span dir="ltr" className="pb-6 font-mono text-xs text-faint">{title}</span>
        )}
      </div>
      <p className="mt-2 px-0.5 text-[15px] font-medium text-foreground transition-colors group-hover:text-accent">
        <bdi>{title}</bdi>
      </p>
      <p className="mt-0.5 px-0.5 text-sm text-text-mid text-balance">{kicker}</p>
      {(project.demoData || project.cardImage?.demoData) && <p className="mt-0.5 px-0.5 text-xs text-muted">{DICT[locale].caseStudy.demoData}</p>}
    </Link>
  );
}
