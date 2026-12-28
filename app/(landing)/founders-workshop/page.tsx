import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { RegisterPopup } from "@/components/form/RegisterPopup";
import { StickyApplyBar } from "@/components/layout/StickyApplyBar";
import { StoryVideo } from "@/components/media/StoryVideo";
import { Faq } from "@/components/sections/Faq";
import { SectionHead } from "@/components/sections/FoundersJourney";
import { CloseBlock } from "@/components/sections/Landing";
import { MentorRail } from "@/components/sections/MentorRail";
import { WorkshopHero } from "@/components/sections/WorkshopHero";
import { TrackViewContent } from "@/components/tracking/TrackViewContent";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/bits";
import { numbers } from "@/content/about";
import { workshopFaqs } from "@/content/faq";
import { journey } from "@/content/foundersJourney";
import { foundersHero, foundersHeroAlt, foundersMedia as m } from "@/content/media";
import { peopleFor } from "@/content/people";
import { ctaLabel, eligibilityText, feeLine, feeText, getProgram } from "@/content/programs";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, webPage, workshopEventNode } from "@/lib/structuredData";
import { workshopOpen } from "@/lib/workshop";

const program = getProgram("workshop");
const fellowship = getProgram("founders");

export const metadata = pageMetadata("workshop");
/** Re rendered every hour, so registration closes by itself once the workshop starts. */
export const revalidate = 3600;

/** Examples of founder decisions, written by the build for BeOutlier to confirm (CLAUDE.md section 17). */
const questions = [
  { k: "Price", q: "What would you charge?", d: "Too high, nobody buys. Too low, you go broke.", c: "bg-mint text-ink" },
  { k: "Customer", q: "Who is it really for?", d: "Everyone is not an answer.", c: "bg-ink text-white" },
  { k: "Vendor", q: "Which supplier do you pick?", d: "The cheapest can cost you the most.", c: "bg-sand text-ink" },
  { k: "Crisis", q: "Sales just halved. Now what?", d: "Find the reason before you fix the wrong thing.", c: "bg-linen text-ink" },
];

/**
 * Founders Workshop at Chatrabhuj Narsee School, Kandivali (23 December 2026): the hackathon page's
 * structure with the Founders page's media. Built for Meta ads, so it stays short.
 */
export default function FoundersWorkshopPage() {
  if (!program || !fellowship) notFound();
  const p = program;
  const f = fellowship;
  const fee = feeText(p.fee) ?? "";
  const grades = eligibilityText(p.eligibility);
  const open = workshopOpen();
  const campus = f.campuses?.find((c) => c.id === "mumbai-kandivali");

  return (
    <>
      <TrackViewContent programId={p.id} title={p.title} />
      <JsonLd data={[workshopEventNode(), breadcrumbs("workshop"), webPage("workshop")].filter((x) => x !== null)} />

      <WorkshopHero
        heading="Founders Workshop for students in Mumbai"
        posterAlt={foundersHeroAlt}
        lines={["Be the founder.", "For one morning."]}
        intro="Solve real business cases with startup founders and IIM alumni."
        mobile={foundersHero.mobile}
        desktop={foundersHero.desktop}
        cta={open ? { label: ctaLabel(p), href: "#reserve" } : { label: "See the Founders Fellowship", href: "/founders" }}
        facts={[
          { label: "When", value: "Sat 9 January", note: "10:30 am to 12 pm" },
          { label: "Where", value: "Kandivali", note: "Chatrabhuj Narsee School" },
          { label: "Who", value: grades, note: "Parents can come along" },
          { label: "Fee", value: fee, note: open ? "Per student" : "Registration is closed" },
        ]}
      />

      {/* 01. The workshop */}
      <Section tone="white" className="!py-16 sm:!py-28">
        <SectionHead
          index="01"
          label="The workshop"
          title={
            <>
              Real business problems.{" "}
              <br />
              You make the call.
            </>
          }
          intro="Each case ends in a decision. These are the kind founders face."
        />
        <Reveal>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {questions.map((x) => (
              <li key={x.k} className={`flex min-h-56 flex-col justify-between rounded-[22px] p-5 sm:min-h-72 sm:p-7 ${x.c}`}>
                <p className="label !text-[10px] opacity-70">{x.k}</p>
                <div>
                  <p className="display text-[1.65rem] leading-none sm:text-4xl">{x.q}</p>
                  <p className="mt-3 text-sm leading-snug opacity-80 sm:text-base">{x.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* 02. Mentors */}
      <Section tone="linen" className="!py-16 sm:!py-28">
        <SectionHead
          index="02"
          label="Your mentors"
          title={
            <>
              Startup founders.{" "}
              <br />
              IIM alumni.
            </>
          }
          intro="Not teachers. People who have done it. Tap a mentor to see their profile."
        />
        <MentorRail people={peopleFor("workshop", "mentor")} rows={1} label="Founders Workshop mentors" />
      </Section>

      {/* 03. The fellowship this leads into */}
      <Section tone="ink" className="!py-16 sm:!py-28">
        <SectionHead
          index="03"
          label="The prequel to the Founders Fellowship"
          tone="dark"
          title={
            <>
              One morning now.{" "}
              <br />
              Ten days next summer.
            </>
          }
          intro="In the workshop, you solve the case. In the fellowship, you build the brand and sell it to the public."
        />
        <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-16">
          <figure className="mx-auto w-full max-w-[280px] lg:max-w-none">
            <StoryVideo
              src={m.marketReel.mp4}
              poster={m.marketReel.poster}
              width={m.marketReel.width}
              height={m.marketReel.height}
              hasAudio={m.marketReel.hasAudio}
              label="Fellowship students negotiating with vendors in the wholesale market"
              className="rounded-[22px]"
            />
            <figcaption className="mt-3 text-center text-sm text-white/60">Fellows in the wholesale market. Tap for sound.</figcaption>
          </figure>
          <div>
            <ol className="border-t border-white/20">
              {journey.map((ph) => (
                <li key={ph.n} className="grid gap-1 border-b border-white/15 py-4 sm:grid-cols-[1fr_1.1fr] sm:items-baseline sm:gap-6">
                  <span className="display text-3xl">
                    <span className="mr-3 text-mint">{ph.n}</span>
                    {ph.name}
                  </span>
                  <span className="text-base leading-snug text-white/70">{ph.output}</span>
                </li>
              ))}
            </ol>
            <p className="label mt-8 text-mint">Last summer</p>
            <dl className="mt-3 grid grid-cols-3 gap-4">
              {numbers.slice(0, 3).map((n) => (
                <div key={n.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug text-white/65">{n.label}</dt>
                  <dd className="display text-4xl sm:text-5xl">{n.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-base leading-snug text-white/75">
              Summer 2027. {f.duration}. {eligibilityText(f.eligibility)}. {feeLine(f)}. Kandivali is one of {f.campuses?.length} campuses.
              Admission is separate.
            </p>
            <div className="mt-6">
              <ButtonLink href="/founders" variant="ghost">
                See the fellowship
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 04. For parents: the school and the answers, in one place */}
      <Section tone="white" id="faq" className="!py-16 sm:!py-28">
        <SectionHead index="04" label="For parents" title="Come along." />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
          {campus?.photo ? (
            <a
              href={campus.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/3] overflow-hidden rounded-[22px] bg-ink lg:sticky lg:top-10"
            >
              <Image
                src={campus.photo}
                alt="Chatrabhuj Narsee School, Kandivali, seen from above"
                fill
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">Open in Google Maps</span>
            </a>
          ) : null}
          <Faq items={workshopFaqs} />
        </div>
      </Section>

      {open ? (
        <>
          <CloseBlock program={p} href="#reserve" lines={["One morning.", "Your call."]} />
          <RegisterPopup heading="Reserve your spot." line="Saturday 9 January, 10:30 am. Chatrabhuj Narsee School, Kandivali." />
          <StickyApplyBar label={ctaLabel(p)} target="reserve" />
        </>
      ) : null}
    </>
  );
}
