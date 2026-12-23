import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { Eyebrow, Section } from "@/components/ui/bits";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMetadata("schools"),
  // Unlinked and not written yet: kept out of search until it is (17 December 2026).
  robots: { index: false, follow: true },
};

export default function SchoolsPage() {
  return (
    <PlaceholderPage
      eyebrow="For Schools"
      title="For Schools"
    >
      <Section tone="linen">
        <Eyebrow label="Admissions" />
        <p className="heavy mt-4 max-w-3xl text-2xl leading-tight sm:text-3xl">
          BeOutlier decides admission at every campus. Partner schools only collect fees.
        </p>
        <Eyebrow label="Previously hosted at" className="mt-16" />
        <p className="heavy mt-4 max-w-3xl text-xl leading-snug">
          DSB International School. The Green Acres Academy. The NEXT School. Goregaon Sports Club.
        </p>
        <p className="mt-10 font-semibold">
          <a href={site.email.href} className="underline underline-offset-4">
            {site.email.display}
          </a>
        </p>
      </Section>
    </PlaceholderPage>
  );
}
