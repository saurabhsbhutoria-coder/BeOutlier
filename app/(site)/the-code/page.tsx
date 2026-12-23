import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { Section } from "@/components/ui/bits";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";

export const metadata: Metadata = {
  ...pageMetadata("theCode"),
  // Unlinked and not written yet: kept out of search until it is (17 December 2026).
  robots: { index: false, follow: true },
};

export default function TheCodePage() {
  return (
    <PlaceholderPage
      eyebrow="The Code"
      title="The Code"
    >
      <Section tone="linen">
        <AdmissionSteps variant="full" />
      </Section>
    </PlaceholderPage>
  );
}
