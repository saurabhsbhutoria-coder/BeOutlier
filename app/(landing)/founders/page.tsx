import { pageMetadata } from "@/lib/seo";
import { pages } from "@/content/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, courseDescriptions, courseNode, webPage } from "@/lib/structuredData";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { Faq } from "@/components/sections/Faq";
import { foundersFaqs } from "@/content/faq";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CloseBlock, FormSection, VideoHero } from "@/components/sections/Landing";
import { MentorRail } from "@/components/sections/MentorRail";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { Certificate } from "@/components/sections/Certificate";
import { CampusGrid } from "@/components/sections/Campuses";
import { DayRhythm, GetsGrid, JourneyMap, KeyFacts, SectionHead } from "@/components/sections/FoundersJourney";
import { InfoTable } from "@/components/ui/Lists";
import { Eyebrow, Section, Stack } from "@/components/ui/bits";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/media/Marquee";
import { StickyApplyBar } from "@/components/layout/StickyApplyBar";
import { TrackViewContent } from "@/components/tracking/TrackViewContent";
import { ctaLabel, eligibilityText, feeText, getProgram } from "@/content/programs";
import { peopleFor } from "@/content/people";
import { foundersHero, foundersHeroAlt, foundersMedia as m, storyVideo } from "@/content/media";
import { numbers } from "@/content/about";

const program = getProgram("founders");

export const metadata = pageMetadata("founders");

/** What every fellow gets (BeOutlier, 27 November 2026). */
const gets = [
  { icon: "capital", title: "Seed capital", text: "Your team starts with money to source and build. What you earn at the stall is yours." },
  { icon: "mentor", title: "A dedicated mentor", text: "One mentor works with your team through all ten days. 1 mentor for every 9 students." },
  { icon: "vendor", title: "Vendor access", text: "Wholesale markets and the vendors in them. You source and negotiate yourself." },
  { icon: "classes", title: "8 masterclasses", text: "Consulting, design thinking, AI research, pricing, branding, selling. Each used on your brand the same day." },
  { icon: "network", title: "The network", text: "Mentors, investors, alumni and every cohort that comes after you." },
  { icon: "exposure", title: "Exposure, early", text: "Pitching to investors and selling to strangers, years before college." },
];

/**
 * Rebuilt 5 December 2026 for hierarchy and flow, in the order a parent asks:
 * what is it, does it work, what happens each day, what does my child get,
 * who teaches, where, how to get in, the details, apply.
 * Every fact is from CLAUDE.md section 9 and content/programs.ts.
 */
export default function FoundersPage() {
  if (!program) notFound();
  const p = program;
  const fee = feeText(p.fee) ?? "";
  const grades = eligibilityText(p.eligibility);
  const campuses = p.campuses ?? [];
  const mumbai = campuses.filter((c) => c.city === "Mumbai").length;
  const pune = campuses.filter((c) => c.city === "Pune").length;

  return (
    <>
      <TrackViewContent programId={p.id} title={p.title} />
      <JsonLd data={[courseNode(p, courseDescriptions.founders), breadcrumbs("founders"), webPage("founders")]} />

      <VideoHero
        program={p}
        heading="Founders Fellowship, an entrepreneurship program for teenagers"
        posterAlt={foundersHeroAlt}
        lines={["Your first startup.", "Before 18."]}
        mobile={foundersHero.mobile}
        desktop={foundersHero.desktop}
        facts={[
          `Founders Fellowship. 10 days for teenagers in ${grades.toLowerCase()}.`,
          `Mumbai and Pune. Summer 2027. Only 15 of every 100 get in.`,
        ]}
      />

      {/* Key facts: everything a parent scans for, before scrolling further */}
      <section className="on-dark bg-ink text-white">
        <div className="shell pt-6 pb-12 sm:pt-8 sm:pb-16">
          <KeyFacts
            items={[
              { label: "Duration", value: "10 days", note: "Summer 2027" },
              { label: "Who", value: grades, note: "Teams of students" },
              { label: "Where", value: `${campuses.length} campuses`, note: `${mumbai} in Mumbai, ${pune} in Pune` },
              { label: "Daily", value: "11 am to 4 pm", note: "Day scholar, home every evening" },
              { label: "Fee", value: fee, note: "Seed capital for every team" },
              { label: "Selection", value: "15 of 100", note: "Test and a call" },
            ]}
          />
          <div className="mt-10 sm:mt-14">
            <AtAGlance
              updated={pages.founders.updated}
              rows={[
                { label: "What", value: "A startup and entrepreneurship fellowship. Teams build a brand, pitch investors at Demo Day and sell at a live flea market." },
                { label: "Who", value: `Teenagers in ${grades.toLowerCase()}. Only 15 out of 100 applicants get in.` },
                { label: "When", value: "Summer 2027. Exact dates per campus announced soon." },
                { label: "Where", value: `${mumbai} campuses in Mumbai and ${pune} in Pune. Day scholar.` },
                { label: "Duration", value: "10 days, 11 am to 4 pm." },
                { label: "Fee", value: `${fee} at every campus.` },
                { label: "Included", value: "Seed capital for every team, a dedicated mentor, 8 masterclasses, a journal, an evaluation report and a numbered certificate." },
                { label: "How to apply", value: "Fill the application form on this page. Then an aptitude test, a screening call and a letter." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 01. Overview with proof */}
      <Section tone="white">
        <SectionHead
          index="01"
          label="The fellowship"
          title={
            <>
              A startup fellowship{" "}
              <br />
              for teenagers.
            </>
          }
          intro="Ten days, offline. Teams build a brand from a blank page, source it, price it, pitch it to investors and sell it to the public. Nothing here is a simulation."
        />
        <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col justify-between rounded-[28px] bg-mint p-7 sm:p-9">
            <p className="label text-ink/70">Last summer</p>
            <dl className="mt-6 grid gap-6">
              {numbers.slice(0, 3).map((n) => (
                <div key={n.label} className="flex items-baseline justify-between gap-6 border-b border-ink/20 pb-4 last:border-0 last:pb-0">
                  <dt className="text-lg leading-snug">{n.label}</dt>
                  <dd className="display text-5xl leading-none sm:text-6xl">{n.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-ink lg:aspect-auto lg:h-full">
              <Image src={m.flea[0].src} alt={m.flea[0].alt} fill sizes="(min-width: 1024px) 55vw, 92vw" className="object-cover" />
              <p className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-semibold text-ink">
                Last summer&apos;s flea market
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 02. The journey map: the centre of the page */}
      <section id="the-10-days" className="bg-linen text-ink">
        <div className="shell py-20 sm:py-28">
          <SectionHead
            index="02"
            label="The 10 days"
            title={
              <>
                From a blank page{" "}
                <br />
                to a brand people buy.
              </>
            }
            intro="Four phases, eight masterclasses, one market visit, Demo Day and the flea market. Every morning's masterclass becomes the afternoon's work on your own brand."
          />
          <JourneyMap
            media={[
              { kind: "photo", ...m.mentor },
              {
                kind: "video",
                ...m.marketReel,
                label: "Students negotiating with vendors in the wholesale market",
                caption: "Day 5, in the wholesale market. Tap for sound.",
              },
              {
                kind: "video",
                ...m.pitchReel,
                label: "Students building and pitching their brands",
                caption: "Building and pitching the brand. Tap for sound.",
              },
              {
                kind: "video",
                mp4: storyVideo.mp4,
                poster: storyVideo.poster,
                width: storyVideo.width,
                height: storyVideo.height,
                hasAudio: storyVideo.hasAudio,
                label: "Last summer's flea market",
                caption: "Last summer's flea market. Tap for sound.",
              },
            ]}
          />
        </div>
      </section>

      {/* 03. A day */}
      <Section tone="white">
        <SectionHead
          index="03"
          label="A day at the fellowship"
          title="Every day, 11 am to 4 pm."
          intro="A masterclass in the morning, lunch, then a workshop where students use what they just learned on their own brand. The same rhythm for all ten days."
        />
        <DayRhythm />
      </Section>

      {/* 04. What every fellow gets */}
      <Section tone="white" className="!pt-0">
        <SectionHead index="04" label="What every fellow gets" title="Six things, from day 1." />
        <GetsGrid items={gets} />
      </Section>

      {/* 05. The finale */}
      <Section tone="ink">
        <SectionHead
          index="05"
          label="The finale"
          tone="dark"
          title={
            <>
              One city. Every cohort.{" "}
              <br />
              One market.
            </>
          }
          intro="Every Mumbai campus sells at one grand flea market, and every Pune campus at another. Open to the public."
        />
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              {m.flea.slice(1, 4).map((ph, i) => (
                <div key={ph.src} className={`relative overflow-hidden rounded-[22px] bg-white/5 ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}>
                  <Image src={ph.src} alt={ph.alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 92vw" : "(min-width: 1024px) 25vw, 46vw"} className="object-cover" />
                </div>
              ))}
            </div>
          </Reveal>
          <div className="flex flex-col gap-3">
            <div className="rounded-[22px] bg-mint p-7 text-ink sm:p-8">
              <p className="label text-ink/65">Who comes to scout</p>
              <p className="display mt-3 text-3xl leading-[0.95] sm:text-4xl">Incubators and micro VCs.</p>
              <p className="mt-3 text-base leading-snug">
                They come to find the strongest teams and help them with access to capital, to take the brand further as a
                startup.
              </p>
            </div>
            <div className="flex flex-1 flex-col justify-end rounded-[22px] border border-white/15 p-7 sm:p-8">
              <p className="display text-3xl leading-[1] text-white sm:text-4xl">
                Some teams sell out. Some lose money. <span className="text-mint">Every team knows why.</span>
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 06. Mentors */}
      <Section tone="linen">
        <SectionHead
          index="06"
          label="Who you learn from"
          title={
            <>
              People who have{" "}
              <br />
              built things.
            </>
          }
          intro="1 mentor for every 9 students. Tap a mentor to see their profile."
        />
        <MentorRail people={peopleFor("founders", "mentor")} rows={1} label="Founders Fellowship mentors" />
      </Section>

      {/* 07. What you take home */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead index="07" label="What you take home" title="Proof of work. Not proof of attendance." />
            <ul className="-mt-4 border-t border-ink">
              {[
                "The brand you built, and what it earned.",
                "A documentation journal of everything you learned.",
                "A detailed evaluation report.",
                "A numbered BeOutlier certificate, signed and stamped.",
                "Access to Level 2, the 9 month accelerator.",
              ].map((t, i) => (
                <li key={t} className="flex items-baseline gap-5 border-b border-ink/15 py-4">
                  <span className="display w-8 shrink-0 text-2xl text-mint-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <Certificate event="in the Founders Fellowship, House of Founders, Summer 2027." className="lg:rotate-[-1.2deg]" />
        </div>
      </Section>

      {/* 08. Campuses */}
      <Section tone="white" id="campuses" className="!pt-0">
        <SectionHead
          index="08"
          label="Campuses for Summer 2027"
          title={
            <>
              {campuses.length} campuses.{" "}
              <br />
              Pick the one near you.
            </>
          }
          intro="The same fellowship and the same bar at every campus. Exact dates will be announced. Tap a campus to open it in Google Maps."
        />
        <CampusGrid campuses={campuses} />
      </Section>

      <div className="bg-white pb-6">
        <div className="shell">
          <p className="label flex items-center gap-2.5">
            <span className="dot" aria-hidden="true" />
            Previously hosted at
          </p>
        </div>
        <Marquee
          tone="mint"
          className="mt-4"
          text="DSB International School. The Green Acres Academy. The NEXT School. Goregaon Sports Club."
        />
      </div>

      {/* 09. How you get in */}
      <Section tone="linen">
        <SectionHead index="09" label="How you get in" />
        <AdmissionSteps variant="full" extraLine="Every campus, same bar." />
      </Section>

      {/* 10. For parents */}
      <Section tone="white">
        <SectionHead
          index="10"
          label="For parents"
          title="Every detail, in one place."
          intro="Anything else, WhatsApp us."
        />
        <InfoTable
          caption="Founders Fellowship details for parents"
          rows={[
            { label: "Who", value: `Teenagers in ${grades.toLowerCase()}.` },
            { label: "Format", value: "Day scholar. Your child goes home every evening." },
            { label: "Timings", value: "11 am to 4 pm, for 10 days." },
            { label: "Campuses", value: `${mumbai} in Mumbai, ${pune} in Pune. Pick the one closest to you.` },
            { label: "Dates", value: "Announced soon." },
            { label: "Lunch", value: "Bring a tiffin, or opt into our meal plan." },
            { label: "Supervision", value: "1 mentor for every 9 students." },
            { label: "Seed capital", value: "Given to every team. What the team earns is theirs." },
            { label: "Fee", value: `${fee}.` },
          ]}
        />
      </Section>

      <Section tone="linen" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow as="h2" label="Founders Fellowship FAQs" index="11" />
            <Stack as="p" lines={["What parents", "ask us."]} className="mt-6 text-5xl sm:text-7xl" />
          </div>
          <Faq items={foundersFaqs} />
        </div>
      </Section>

      <CloseBlock program={p} lines={["Average is", "crowded."]} />

      <FormSection program={p} />

      <StickyApplyBar label={ctaLabel(p)} />
    </>
  );
}
