import { llmsFullTxt } from "@/lib/llms";

// Plain text for AI answer engines, built from the site's content files (17 December 2026).
// Re generated hourly so the hackathon's booking state stays current.
export const revalidate = 3600;

export function GET() {
  return new Response(llmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}