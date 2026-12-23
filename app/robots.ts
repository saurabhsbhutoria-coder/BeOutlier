import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/content/seo";

const DISALLOW = ["/api/", "/apply/thank-you", "/hackathon/complete", "/founders-workshop/complete"];

/**
 * Search engines and AI answer engines are welcome (17 December 2026): two enrolments came
 * from parents who found BeOutlier through ChatGPT. Each crawler is named so a stricter
 * default for "*" later can never shut them out by accident.
 */
const CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...CRAWLERS.map((ua) => ({ userAgent: ua, allow: "/", disallow: DISALLOW })),
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
