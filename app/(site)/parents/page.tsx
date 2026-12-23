import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { Eyebrow, Section, Stack } from "@/components/ui/bits";
import { ParentsComparison } from "@/components/sections/ParentsComparison";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { parentFaqs } from "@/content/faq";
import { longDate, pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, webPage } from "@/lib/structuredData";

export const metadata = pageMetadata("parents");

/**
 * For Parents. 17 December 2026: the "to be written" boxes are gone; the page is the
 * comparison, a parents FAQ built from site facts, and the admission steps.
 * Parent testimonials come back here once real written quotes exist (content/testimonials.ts).
 */
export default function ParentsPage() {
  return (
    <PlaceholderPage
      eyebrow="For parents"
      title="For parents: fees, safety and supervision"
      intro="Everything you would ask us on a call. Fees. Safety. Supervision. What your child brings home."
    >
      <JsonLd data={[breadcrumbs("parents"), webPage("parents")]} />
      <Section tone="sand">
        <Eyebrow as="h2" label="The three houses compared" />
        <Stack as="p" lines={["Everything you'd ask", "us on a call."]} className="mt-4 text-5xl sm:text-7xl" />
        <p className="mt-5 mb-12 text-base text-ink-muted">Last updated {longDate(pages.parents.updated)}</p>
        <ParentsComparison />
      </Section>
      <Section tone="white" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow as="h2" label="Questions parents ask" />
            <Stack as="p" lines={["Asked,", "answered."]} className="mt-6 text-5xl sm:text-7xl" />
          </div>
          <Faq items={parentFaqs} />
        </div>
      </Section>
      <Section tone="linen">
        <Eyebrow as="h2" label="How admission works" />
        <div className="mt-10">
          <AdmissionSteps variant="full" />
        </div>
      </Section>
    </PlaceholderPage>
  );
}
