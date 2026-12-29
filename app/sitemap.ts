import type { MetadataRoute } from "next";
import { publishedProjects } from "@/lib/projects";
import { pageLanguages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    ...publishedProjects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.8 })),
  ];
  return pages.flatMap(({ path, priority }) => {
    const languages = pageLanguages(path);
    return [languages.en, languages.he].map((url) => ({
      url,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
