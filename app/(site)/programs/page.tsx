import { Eyebrow, Section, Stack } from "@/components/ui/bits";
import { DropCard } from "@/components/sections/Cards";
import { HousePanels } from "@/components/sections/HousePanels";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { JsonLd } from "@/components/seo/JsonLd";
import { detailsLine, getProgram, houses } from "@/content/programs";
import { houseImages } from "@/content/media";
import { pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, programsItemList, webPage } from "@/lib/structuredData";

export const metadata = pageMetadata("programs");

/** What each house is about, in the words parents search with (17 December 2026). */
const subject: Record<string, string> = {
  founders: "Entrepreneurship and startups",
  engineers: "Robotics and AI",
  designers: "Design and architecture",
};

export default function ProgramsPage() {
  const hackathon = getProgram("hackathon");
  const summer = houses();
  const panels = summer.map((p) => ({ program: p, image: houseImages[p.house as keyof typeof houseImages] }));
  const rows = [
    ...summer.map((p) => ({ label: p.title, value: `${subject[p.id] ?? p.cardLine}. ${detailsLine(p)}.` })),
    ...(hackathon
      ? [{ label: "Robotics Hackathon", value: `Robotics and AI. ${detailsLine(hackathon)} per student. ${hackathon.venue}, Mumbai.` }]
      : []),
  ];
  return (
    <>
      <JsonLd data={[programsItemList(), breadcrumbs("programs"), webPage("programs")]} />
      <section className="bg-mint text-ink">
        <div className="shell py-16 sm:py-24">
          <Eyebrow as="h1" label="Summer 2027 programs for teenagers in India" />
          <Stack
            as="p"
            lines={["Summer 2027.", "Three houses.", "Pick one."]}
            className="mt-8 text-[3.4rem] sm:text-8xl lg:text-[clamp(110px,10vw,170px)]"
          />
        </div>
      </section>
      <Section tone="white">
        <HousePanels panels={panels} />
        <div className="mt-16">
          <AtAGlance tone="light" rows={rows} updated={pages.programs.updated} />
        </div>
      </Section>
      {hackathon ? (
        <Section tone="ink">
          <DropCard program={hackathon} eyebrow={`Drop · ${hackathon.datesLine}`} />
        </Section>
      ) : null}
    </>
  );
}
