import type { MetadataRoute } from "next";
import { programs } from "@/content/programs";
import { pages, type PageKey } from "@/content/seo";
import { absoluteUrl } from "@/lib/seo";

/**
 * Apex URLs only, with each page's real "last updated" date from content/seo.ts
 * (17 December 2026), so crawlers re fetch a page when its facts change, not on every deploy.
 * Landing pages are listed only while published.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const unpublished = new Set<string>(programs.filter((p) => !p.published).map((p) => p.route));
  return (Object.keys(pages) as PageKey[])
    .map((k) => pages[k])
    .filter((p) => p.inSitemap && !unpublished.has(p.path))
    .sort((a, b) => b.priority - a.priority)
    .map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: new Date(`${p.updated}T00:00:00+05:30`),
      changeFrequency: p.path === "/hackathon" ? "daily" : "weekly",
      priority: p.priority,
    }));
}
