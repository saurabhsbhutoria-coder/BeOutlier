import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { RegisterPopup } from "@/components/form/RegisterPopup";
import { StickyApplyBar } from "@/components/layout/StickyApplyBar";
import { StoryVideo } from "@/components/media/StoryVideo";
import { Faq } from "@/components/sections/Faq";
import { KeyFacts, SectionHead } from "@/components/sections/FoundersJourney";
import { CloseBlock, VideoHero } from "@/components/sections/Landing";
import { MentorRail } from "@/components/sections/MentorRail";
import { TrackViewContent } from "@/components/tracking/TrackViewContent";
import { ButtonLink } from "@/components/ui/Button";
import { InfoTable } from "@/components/ui/Lists";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/bits";
import { numbers } from "@/content/about";
import { workshopFaqs } from "@/content/faq";
import { journey } from "@/content/foundersJourney";
import { foundersHero, foundersHeroAlt, foundersMedia as m } from "@/content/media";
import { peopleFor } from "@/content/people";
import { ctaLabel, eligibilityText, feeText, getProgram } from "@/content/programs";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, webPage, workshopEventNode } from "@/lib/structuredData";
import { workshopOpen } from "@/lib/workshop";

const program = getProgram("workshop");
const fellowship = getProgram("founders");

export const metadata = pageMetadata("workshop");
/** Re rendered every hour, so registration closes by itself once the workshop starts. */
export const revalidate = 3600;

const steps = [
  { t: "Get the case.", d: "A real business scenario, with a decision waiting." },
  { t: "Be the founder.", d: "Weigh it up. Make the call." },
  { t: "Work it through.", d: "With startup founders and IIM alumni in the room." },
];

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

      <VideoHero
        program={p}
        heading="Founders Workshop for students in Mumbai"
        posterAlt={foundersHeroAlt}
        lines={["Be the founder.", "For one morning."]}
        mobile={foundersHero.mobile}
        desktop={foundersHero.desktop}
        cta={open ? { label: ctaLabel(p), href: "#reserve" } : { label: "See the Founders Fellowship", href: "/founders" }}
        tag={
          <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink sm:text-base">
            <span className="dot" aria-hidden="true" />
            With startup founders and IIM alumni
          </span>
        }
        facts={[
          "Solve real business cases. You make the decisions.",
          "Saturday 9 January, 10:30 am to 12 pm. Chatrabhuj Narsee School, Kandivali.",
          open ? `${grades}. ${fee} per student. Parents can come along.` : "Registration is closed.",
        ]}
      />

      <section className="on-dark bg-ink text-white">
        <div className="shell pt-6 pb-12 sm:pt-8 sm:pb-16">
          <KeyFacts
            items={[
              { label: "When", value: "9 January", note: "Saturday" },
              { label: "Time", value: "10:30 to 12", note: "In the morning" },
              { label: "Where", value: "Kandivali", note: "Chatrabhuj Narsee School" },
              { label: "Who", value: grades, note: "Parents can come along" },
              { label: "Mentors", value: "IIM alumni", note: "And startup founders" },
              { label: "Fee", value: fee, note: "Per student" },
            ]}
          />
        </div>
      </section>

      {/* 01. The workshop */}
      <Section tone="white" className="!py-20 sm:!py-28">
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
          intro="No lecture on what a startup is. Students take on real business scenarios and case studies as the founder."
        />
        <ol className="grid gap-x-10 border-t border-ink sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4 border-b border-ink/15 py-5 sm:border-b-0 sm:py-7">
              <span className="display text-3xl text-mint-deep">{i + 1}</span>
              <span>
                <span className="display block text-3xl">{s.t}</span>
                <span className="mt-1.5 block text-base leading-snug text-ink-muted">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <h3 className="label mt-10 sm:mt-14">The kind of calls founders make</h3>
        <Reveal>
          <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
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
      <Section tone="linen" className="!py-20 sm:!py-28">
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
      <Section tone="ink" className="!py-20 sm:!py-28">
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
              Summer 2027. {f.duration}. {eligibilityText(f.eligibility)}. {feeText(f.fee)}. Kandivali is one of {f.campuses?.length} campuses.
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

      {/* 04. For parents */}
      <Section tone="white" className="!py-20 sm:!py-28">
        <SectionHead index="04" label="For parents" title="Come along." intro="Parents can come with their child. Everything else you need is here." />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {campus?.photo ? (
            <a
              href={campus.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-ink lg:aspect-auto lg:min-h-full"
            >
              <Image
                src={campus.photo}
                alt="Chatrabhuj Narsee School, Kandivali, seen from above"
                fill
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">Open in Google Maps</span>
            </a>
          ) : null}
          <InfoTable
            caption="Founders Workshop details for parents"
            rows={[
              { label: "Venue", value: "Chatrabhuj Narsee School, Kandivali, Mumbai." },
              { label: "When", value: "Saturday 9 January 2027, 10:30 am to 12 pm." },
              { label: "Who", value: `Students in ${grades.toLowerCase()}. Open to all, no test.` },
              { label: "Fee", value: `${fee} per student, paid by UPI when you register. No refunds once a seat is confirmed.` },
            ]}
          />
        </div>
      </Section>

      <Section tone="linen" id="faq" className="!py-20 sm:!py-28">
        <SectionHead index="05" label="Founders Workshop FAQs" title="What parents ask us." />
        <Faq items={workshopFaqs} />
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
