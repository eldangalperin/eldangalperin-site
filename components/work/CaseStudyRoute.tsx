import { notFound } from "next/navigation";
import { BrainFigure } from "@/components/work/brain/BrainFigure";
import { MOVING } from "@/components/work/brain/moving";
import { NoiseMap } from "@/components/work/noise/NoiseMap";
import { CaseStudyContent } from "@/components/work/CaseStudyContent";
import type { Locale } from "@/lib/i18n/content";
import { projectCopy } from "@/lib/i18n/project-copy";
import { getProject, publishedProjects } from "@/lib/projects";

/** Projects that open with a drawing. Kept on the server, so only their pages carry it. */
const FIGURES: Record<string, React.ReactNode> = {
  "apartment-finder": <NoiseMap />,
  brain: <BrainFigure moving={MOVING} />,
};

/** The case-study page, shared by /work/[slug] and /he/work/[slug]. */
export function CaseStudyRoute({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  const idx = publishedProjects.indexOf(project);
  const next = publishedProjects[(idx + 1) % publishedProjects.length];

  return (
    <CaseStudyContent
      project={project}
      figure={FIGURES[slug]}
      nextProject={{ slug: next.slug, title: projectCopy(next, locale).title }}
    />
  );
}
