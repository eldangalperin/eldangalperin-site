import { notFound } from "next/navigation";
import { CaseStudyContent } from "@/components/work/CaseStudyContent";
import type { Locale } from "@/lib/i18n/content";
import { projectCopy } from "@/lib/i18n/project-copy";
import { getProject, publishedProjects } from "@/lib/projects";

/** The case-study page, shared by /work/[slug] and /he/work/[slug]. */
export function CaseStudyRoute({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  const idx = publishedProjects.indexOf(project);
  const next = publishedProjects[(idx + 1) % publishedProjects.length];

  return (
    <CaseStudyContent
      project={project}
      nextProject={{ slug: next.slug, title: projectCopy(next, locale).title }}
    />
  );
}
