import { PlaceholderPage } from "@/components/sections/PlaceholderPage";
import { Eyebrow, Section, Stack } from "@/components/ui/bits";
import { FacesGrid } from "@/components/sections/FacesGrid";
import { MentorRail } from "@/components/sections/MentorRail";
import { JsonLd } from "@/components/seo/JsonLd";
import { people } from "@/content/people";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, facultyPeople, webPage } from "@/lib/structuredData";

export const metadata = pageMetadata("faculty");

/**
 * Faculty and mentors. 17 December 2026: the "to be written" boxes and the empty partners
 * grid are gone. Partners come back once the Houses of Goa team's faces are in content/people.ts.
 */
export default function FacultyPage() {
  const mentors = people.filter((p) => p.role === "mentor" || p.role === "faculty");
  return (
    <PlaceholderPage
      eyebrow="Faculty"
      title="Faculty and mentors"
      intro="Not teachers. People who have done it: founders, engineers and brand builders who teach at BeOutlier."
    >
      <JsonLd data={[breadcrumbs("faculty"), webPage("faculty"), ...facultyPeople(mentors)]} />
      <Section tone="linen">
        <Eyebrow as="h2" label="Mentors" />
        <Stack as="p" lines={["Not teachers.", "People who have done it."]} className="mt-4 mb-10 text-5xl sm:text-7xl" />
        {mentors.length ? <MentorRail people={mentors} /> : <FacesGrid people={mentors} />}
      </Section>
    </PlaceholderPage>
  );
}
