import type { Metadata } from "next";
import { pages, SITE_ORIGIN, type PageKey } from "@/content/seo";

/** Pages with their own opengraph-image file; every other page shares the site image. */
const OWN_IMAGE: PageKey[] = ["hackathon", "workshop", "founders"];
const SITE_IMAGE = { url: `${SITE_ORIGIN}/opengraph-image`, width: 1200, height: 630, alt: "BeOutlier. A school beyond classrooms." };

/** Absolute URL on the one host. */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Metadata for a page from content/seo.ts: title, description, a self referencing
 * absolute canonical, and matching Open Graph and Twitter tags. Share images come
 * from the opengraph-image files, which Next.js adds on top.
 */
export function pageMetadata(key: PageKey, extra: Metadata = {}): Metadata {
  const p = pages[key];
  const url = absoluteUrl(p.path);
  const fullTitle = p.absolute ? p.title : `${p.title} · BeOutlier`;
  return {
    title: p.absolute ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "BeOutlier",
      locale: "en_IN",
      url,
      title: fullTitle,
      description: p.description,
      ...(OWN_IMAGE.includes(key) ? {} : { images: [SITE_IMAGE] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: p.description,
      ...(OWN_IMAGE.includes(key) ? {} : { images: [SITE_IMAGE.url] }),
    },
    ...extra,
  };
}
