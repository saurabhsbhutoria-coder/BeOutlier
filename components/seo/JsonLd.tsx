import type { JsonLdNode } from "@/lib/structuredData";

/**
 * Renders schema.org JSON-LD on the server, inside the page HTML, so crawlers
 * that do not run JavaScript still read it. "<" is escaped so text can never close the tag.
 */
export function JsonLd({ data }: { data: JsonLdNode | JsonLdNode[] | null | undefined }) {
  if (!data) return null;
  const doc = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(doc).replace(/</g, "\\u003c") }} />
  );
}
