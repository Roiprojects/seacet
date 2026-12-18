import type { MetadataRoute } from "next";
import pagesData from "@/data/pages.json";
import type { PageContent } from "@/types";

const pages = pagesData as Record<string, PageContent>;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://seacet.edu.in";
  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const slug of Object.keys(pages)) {
    entries.push({
      url: `${baseUrl}/${encodeURI(slug)}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return entries;
}
