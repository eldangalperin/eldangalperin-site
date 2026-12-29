import type { Metadata } from "next";
import { CaseStudyRoute } from "@/components/work/CaseStudyRoute";
import { publishedProjects } from "@/lib/projects";
import { caseStudyMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return caseStudyMetadata("he", (await params).slug);
}

export default async function CaseStudy({ params }: Props) {
  return <CaseStudyRoute locale="he" slug={(await params).slug} />;
}
