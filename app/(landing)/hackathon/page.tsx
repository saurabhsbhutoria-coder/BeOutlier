import { pageMetadata } from "@/lib/seo";
import { pages } from "@/content/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, hackathonEventNode, webPage } from "@/lib/structuredData";
import { hackathonPhase } from "@/lib/hackathon";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { Faq } from "@/components/sections/Faq";
import { ApplicationForm } from "@/components/form/ApplicationForm";
import { hackathonFaqs } from "@/content/faq";
import { notFound } from "next/navigation";
import { CloseBlock, FormSection, Heading, VideoHero } from "@/components/sections/Landing";
import { IitBombayTag } from "@/components/sections/Cards";
import { MentorRail } from "@/components/sections/MentorRail";
import { Certificate } from "@/components/sections/Certificate";
import { KitFlow, KitGrid } from "@/components/sections/Kit";
import { SeatTracker } from "@/components/sections/SeatTracker";
import { TrackArt, type TrackArtName } from "@/components/sections/TrackArt";
import { ParentQuotes } from "@/components/sections/ParentQuotes";
import { DayPlan, InfoTable, NumberedList } from "@/components/ui/Lists";
import { Eyebrow, Section, Stack } from "@/components/ui/bits";
import { Reveal } from "@/components/ui/Reveal";
import { StickyApplyBar } from "@/components/layout/StickyApplyBar";
import { TrackViewContent } from "@/components/tracking/TrackViewContent";
import { ctaLabel, eligibilityText, feeText, getProgram, seatsText } from "@/content/programs";
import { peopleFor } from "@/content/people";
import { hackathonHero, hackathonHeroAlt } from "@/content/media";
import { kitComponentCount } from "@/content/hackathonKit";
import { hackathonTestimonials } from "@/content/testimonials";

const program = getProgram("hackathon");

export const metadata = pageMetadata("hackathon");

/** Re render every hour so the page moves from open to closed to past on its own (lib/hackathon.ts). */
export const revalidate = 3600;

/**
 * Prize pool, ₹20,000 across the top 3 projects. Since 15 December 2026 it is scholarship value, not cash:
 * scholarships to Level 2 of the hackathon, a 5 day residential program in Pune, Summer 2027.
 */
const prizes = [
  { place: "1st place", amount: "₹10,000" },
  { place: "2nd place", amount: "₹6,000" },
  { place: "3rd place", amount: "₹4,000" },
];

/** What every student leaves with, in BeOutlier's words (26 November 2026). */
const everyStudent = [
  {
    title: "A taste of the real thing.",
    text: "What it feels like to build something cool with AI and circuits, and watch it work.",
  },
  { title: "You keep what you build.", text: "Your robot and the full kit go home with you." },
  {
    title: "A room of geniuses.",
    text: "Two days beside sharp young builders and the engineers who mentor them.",
  },
  {
    title: "Global exposure.",
    text: "Problems engineers around the world are solving right now, and the tools they use to solve them.",
  },
  {
    title: "A strong pre collegiate profile.",
    text: "A working build and a certificate to point to, long before college applications.",
  },
  { title: "Close mentoring.", text: "1 mentor for every 9 students, through both days." },
];

/** The four tracks, each with its drawing (components/sections/TrackArt.tsx). */
const tracks: { art: TrackArtName; kicker: string; title: string; text: string }[] = [
  {
    art: "gesture",
    kicker: "Human machine interaction",
    title: "Gesture driven robocar",
    text: "Tilt your hand and the car follows. Lean forward to go, flatten your hand to stop.",
  },
  {
    art: "voice",
    kicker: "Speech AI",
    title: "Voice commanded robocar",
    text: "Say go, stop, left or right. The car hears you and obeys.",
  },
  {
    art: "learning",
    kicker: "Machine learning",
    title: "Custom gesture recognition",
    text: "Train an AI model on gestures you invent, a circle, a swipe, a shake, and turn each one into a move.",
  },
  {
    art: "assistive",
    kicker: "Assistive technology",
    title: "Hands free mobility",
    text: "A model wheelchair steered by small hand movements, for people who cannot grip a joystick.",
  },
];

/** What makes the certificate count. Matches the template in components/sections/Certificate.tsx. */
const certificateFacts = [
  "Signed by the program director and the lead mentor.",
  "Stamped by BeOutlier.",
  "Numbered, one per student.",
  "Names the robot you built.",
];

/**
 * Rewritten 26 November 2026: a serious build event, not a hobby day.
 * Solo builds since 26 November 2026: every student builds their own robot
 * and keeps the kit (content/hackathonKit.ts). Every fact is from CLAUDE.md
 * section 8 and programs.ts.
 */
export default function HackathonPage() {
  if (!program) notFound();
  const p = program;
  const fee = feeText(p.fee);
  const deadline = p.deadline ?? { iso: "2026-12-19T23:59:59+05:30", label: "19 December" };
  const total = p.seats.total ?? 30;
  const hasQuotes = hackathonTestimonials.length > 0;
  const n = (i: number) => String(i).padStart(2, "0");
  const phase = hackathonPhase();
  const open = phase === "open";
  const glance = [
    { label: "What", value: "A two day robotics and AI hackathon. Every student builds their own ESP32 glove controller and robocar." },
    { label: "Who", value: `${eligibilityText(p.eligibility)} (Class 6 to 10). No coding or electronics experience needed.` },
    { label: "When", value: `${p.datesLine} 2026, 10 am to 7 pm, both days.` },
    { label: "Where", value: p.venueAddress ? `The Green Acres Academy, ${p.venueAddress.line}.` : `${p.venue}, Mumbai.` },
    { label: "Duration", value: "Two days." },
    { label: "Fee", value: `${fee} per student, paid by UPI.` },
    { label: "Included", value: `The full kit, ${kitComponentCount} components, to keep. Lunch and evening snacks. A numbered certificate.` },
    {
      label: "How to book",
      value: open
        ? `Fill the booking form on this page. Booking closes ${deadline.label}, or when all ${total} seats are filled.`
        : phase === "closed"
          ? "Booking is closed."
          : "This edition has run. Join the waitlist for the next one.",
    },
  ];

  return (
    <>
      <TrackViewContent programId={p.id} title={p.title} />
      <JsonLd data={[hackathonEventNode(phase), breadcrumbs("hackathon"), webPage("hackathon")].filter((x) => x !== null)} />

      <VideoHero
        program={p}
        heading="Robotics and AI Hackathon for school students in Mumbai"
        posterAlt={hackathonHeroAlt}
        cta={open ? undefined : null}
        lines={["Build a robot", "that thinks."]}
        mobile={hackathonHero.mobile}
        desktop={hackathonHero.desktop}
        tag={<IitBombayTag />}
        facts={[
          `Robotics and AI Hackathon. ${p.datesLine}. ${p.venue}.`,
          `${eligibilityText(p.eligibility)}. Every student builds their own robot. No experience needed.`,
          open
            ? `${fee} per student. ${seatsText(p)} Booking closes ${deadline.label}.`
            : phase === "closed"
              ? `${fee} per student. Booking closed.`
              : "This edition has run. The next one opens soon.",
        ]}
      />

      {/* Seats and deadline straight under the hero (only while booking is open), then the facts at a glance */}
      <section className="on-dark bg-ink text-white">
        <div className="shell pt-6 pb-12 sm:pt-8 sm:pb-16">
          {open ? (
            <SeatTracker total={total} deadline={deadline} />
          ) : (
            <p className="display text-4xl sm:text-5xl">{phase === "closed" ? "Booking closed." : "This edition has run."}</p>
          )}
          <div className="mt-10 sm:mt-14">
            <AtAGlance rows={glance} updated={pages.hackathon.updated} />
          </div>
        </div>
      </section>

      {/* 01. The prize pool, first: parents look for this before anything else */}
      <section id="prizes" className="bg-mint text-ink">
        <div className="shell py-20 sm:py-28">
          <Heading label="Prizes: what is at stake" index="01" lines={[]} className="!mb-6" />
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <Stack
                lines={["₹20,000 in", "scholarships."]}
                className="text-[3.6rem] leading-[0.92] sm:text-8xl lg:text-[clamp(64px,5.6vw,100px)]"
              />
              <p className="mt-6 text-xl leading-snug sm:text-2xl">For the top 3 projects, towards Level 2.</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="About Level 2">
                {["5 days, residential", "Pune", "Summer 2027"].map((t) => (
                  <li key={t} className="rounded-full bg-white/55 px-3.5 py-1.5 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal>
              <ol className="grid gap-3 sm:grid-cols-3 sm:items-end">
                {prizes.map((prize, i) => (
                  <li
                    key={prize.place}
                    className={`flex flex-col justify-between rounded-[22px] p-6 sm:p-7 ${
                      i === 0
                        ? "bg-ink text-white sm:order-2 sm:min-h-[22rem]"
                        : i === 1
                          ? "bg-white text-ink sm:order-1 sm:min-h-[18rem]"
                          : "bg-white text-ink sm:order-3 sm:min-h-[15rem]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className={`label ${i === 0 ? "text-mint" : "text-ink/60"}`}>{prize.place}</p>
                      <span className={`display text-5xl leading-none sm:text-6xl ${i === 0 ? "text-mint" : "text-ink/15"}`}>
                        {i + 1}
                      </span>
                    </div>
                    <p className={`display mt-8 text-5xl sm:text-[clamp(40px,3.6vw,64px)] ${i === 0 ? "text-mint" : ""}`}>
                      {prize.amount}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-4 border-t border-ink/15 pt-8 sm:grid-cols-2 sm:gap-10">
            {[
              { k: "Best builders", t: "Internships with stalwarts in AI and engineering." },
              { k: "Win or not", t: `The full kit, ${kitComponentCount} components, and a numbered certificate.` },
            ].map((x) => (
              <li key={x.k} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-mint" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="size-3.5">
                    <path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-lg leading-snug">
                  <span className="font-semibold">{x.k}.</span> {x.t}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section tone="white">
        <Heading label="The challenge: four tracks" index="02" lines={["Four problem statements.", "You take one."]} />
        <p className="-mt-6 mb-12 max-w-2xl text-xl leading-snug text-ink-muted">
          Every student builds the same glove and robocar on ESP32 boards, then makes it solve one problem. Each track is
          a problem engineers are solving right now.
        </p>
        <Reveal>
          <ol className="grid gap-4 sm:grid-cols-2">
            {tracks.map((t, i) => (
              <li key={t.title} className="flex flex-col overflow-hidden rounded-[22px] bg-linen">
                <div className="m-2.5 mb-0 rounded-2xl bg-white px-4 py-5 sm:m-3 sm:mb-0">
                  <TrackArt name={t.art} label={t.title} className="mx-auto h-auto w-full max-w-[360px]" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="label flex items-center gap-3 text-mint-deep">
                    <span className="display text-2xl text-ink">{n(i + 1)}</span>
                    Track · {t.kicker}
                  </p>
                  <p className="display mt-4 text-3xl leading-[0.95] sm:text-4xl">{t.title}</p>
                  <p className="mt-3 text-base leading-snug text-ink-muted sm:text-lg">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section tone="linen">
        <Heading label="Starting from zero" index="03" lines={[]} className="!mb-6" />
        <p className="max-w-4xl text-2xl font-medium leading-snug sm:text-4xl">
          You walk in with curiosity. You walk out having built a working robot.
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
          No coding or electronics needed. Day 1 opens with training in ESP32 circuits and AI, and every student gets
          their own kit before the build begins.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink">Already know Arduino?</span> This goes a level up. The ESP32 has WiFi
          and Bluetooth built in, so your glove talks to your car without a single wire. It is a board most students do
          not get to use at school.
        </p>
      </Section>

      <Section tone="white" id="kit">
        <Heading label="Your kit" index="04" lines={["The full kit.", "Yours to keep."]} />
        <p className="-mt-6 mb-10 max-w-2xl text-xl leading-snug text-ink-muted">
          Every student gets a kit of their own. {kitComponentCount} components, from the boards to the batteries. You
          build with every one of them, and every one goes home with you.
        </p>
        <KitFlow />
        <KitGrid />
      </Section>

      <Section tone="linen">
        <Heading label="Hackathon schedule" index="05" lines={["Two days.", "10 am to 7 pm."]} />
        <DayPlan
          days={[
            {
              label: "Day 1.",
              text: "Training in ESP32 circuits and AI. You lock in your problem statement. The build begins.",
            },
            { label: "Day 2.", text: "Build, test, break, rebuild. Final demos before the judges." },
          ]}
        />
      </Section>

      <Section tone="linen" className="!pt-0">
        <Heading label="How builds are judged" index="06" lines={["Judged on what works.", "Not on what was planned."]} />
        <NumberedList
          items={[
            "It works, live, in front of the judges.",
            "It solves the problem you chose.",
            "You can explain every part of how it works.",
            "You built it here, yourself, in two days.",
          ]}
        />
      </Section>

      <Section tone="ink">
        <Heading label="What every student takes home" index="07" lines={["Prize or not,", "nobody leaves empty handed."]} tone="mint" />
        <ul className="grid gap-x-10 border-t border-white/25 sm:grid-cols-2 lg:grid-cols-3">
          {everyStudent.map((item, i) => (
            <li key={item.title} className="border-b border-white/15 py-6">
              <p className="label text-white/50">{String(i + 1).padStart(2, "0")}</p>
              <p className="display mt-3 text-2xl text-white sm:text-3xl">{item.title}</p>
              <p className="mt-2 text-base leading-snug text-white/70">{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-12 sm:mt-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div>
            <p className="label text-mint">The certificate</p>
            <Stack lines={["Signed.", "Stamped.", "Numbered."]} className="mt-6 text-5xl text-white sm:text-7xl" />
            <p className="mt-6 max-w-md text-xl leading-snug text-white/85">
              Every student gets a BeOutlier Certificate of Achievement. It names the robot you built, so it reads as proof
              of work, not proof of attendance.
            </p>
            <ul className="mt-8 border-t border-white/30">
              {certificateFacts.map((t, i) => (
                <li key={t} className="flex items-baseline gap-5 border-b border-white/15 py-3.5">
                  <span className="display w-8 shrink-0 text-2xl text-mint">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-medium text-white">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <Certificate
            number="BO HACK 2026 0001"
            event="at the BeOutlier Robotics and AI Hackathon, Mumbai, December 2026."
            className="lg:rotate-[-1.2deg]"
          />
        </div>
      </Section>

      <Section tone="linen">
        <Heading label="Who you build with" index="08" lines={["IIT Bombay alumni", "who build this for fun."]} />
        <MentorRail people={peopleFor("hackathon", "mentor")} rows={1} showIitb label="Hackathon mentors" />
      </Section>

      {hasQuotes ? (
        <Section tone="sand">
          <Heading label="What parents say" index="09" lines={["In their", "own words."]} />
          <ParentQuotes items={hackathonTestimonials} />
        </Section>
      ) : null}

      <Section tone="white">
        <Heading label="For parents" index={hasQuotes ? "10" : "09"} lines={[]} className="!mb-6" />
        <InfoTable
          caption="Hackathon details for parents"
          rows={[
            { label: "Venue", value: p.venueAddress ? `The Green Acres Academy, ${p.venueAddress.line}.` : `${p.venue}.` },
            { label: "Timings", value: "10 am to 7 pm, both days." },
            { label: "Format", value: "Every student builds their own robot." },
            { label: "Included", value: `The full kit, ${kitComponentCount} components. Your child keeps it.` },
            { label: "Certificate", value: "A numbered BeOutlier certificate, signed and stamped, for every student." },
            { label: "Meals", value: "Lunch and evening snacks, both days. Included in the fee." },
            { label: "Supervision", value: "1 mentor for every 9 students." },
            { label: "Safety", value: "The Green Acres Academy campus meets child care requirements. Medical help is on the ground on both days." },
            { label: "Fee", value: `${fee} per student. Paid by UPI as the last step of the booking form.` },
            { label: "Refunds", value: "No refunds once a seat is confirmed." },
            { label: "Photos and videos", value: "We record the build for our social media and website. Never used commercially without your consent." },
            { label: "Booking closes", value: `${deadline.label}, or when all ${total} seats are filled.` },
          ]}
        />
      </Section>

      <Section tone="linen" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow as="h2" label="Hackathon FAQs" index={hasQuotes ? "11" : "10"} />
            <Stack as="p" lines={["What parents", "ask us."]} className="mt-6 text-5xl sm:text-7xl" />
          </div>
          <Faq items={hackathonFaqs} />
        </div>
      </Section>

      {open ? (
        <>
          <CloseBlock program={p} lines={[`${seatsText(p)}`, "Booking closes", `${deadline.label}.`]}>
            <SeatTracker total={total} deadline={deadline} tone="light" />
          </CloseBlock>
          <FormSection program={p} />
          <StickyApplyBar label={ctaLabel(p)} />
        </>
      ) : phase === "closed" ? (
        <section className="bg-mint text-ink">
          <div className="shell py-28 sm:py-40">
            <Stack as="p" lines={["Booking", "closed."]} className="max-w-6xl text-[3.4rem] sm:text-8xl lg:text-[9rem]" />
            <p className="mt-8 max-w-xl text-xl leading-snug">
              All bookings for {p.datesLine} are in. Questions about your booking? WhatsApp us.
            </p>
          </div>
        </section>
      ) : (
        <section id="apply" className="scroll-mt-4 bg-sand text-ink">
          <div className="shell grid gap-10 py-20 sm:py-32 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div>
              <Eyebrow as="h2" label="Next edition" />
              <Stack as="p" lines={["Join the waitlist", "for the next edition."]} className="mt-6 text-5xl sm:text-7xl" />
              <p className="mt-6 text-lg leading-snug sm:text-xl">We will message you the day bookings open. Nothing to pay now.</p>
            </div>
            <ApplicationForm mode="waitlist" programId={p.id} />
          </div>
        </section>
      )}
    </>
  );
}
