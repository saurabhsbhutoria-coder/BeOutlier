import Image from "next/image";
import type { ReactNode } from "react";
import { StoryVideo } from "@/components/media/StoryVideo";
import { Reveal } from "@/components/ui/Reveal";
import { dailyRhythm, journey, type JourneyPhase } from "@/content/foundersJourney";

/* ------------------------------------------------------------------ key facts */

/** The six facts a parent looks for first, in one scannable band. */
export function KeyFacts({ items }: { items: { label: string; value: string; note?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-white/15 bg-white/15 sm:grid-cols-3 xl:grid-cols-6">
      {items.map((f) => (
        <div key={f.label} className="bg-ink px-5 py-5 sm:px-6">
          <dt className="label !text-[10px] text-mint">{f.label}</dt>
          <dd className="mt-2">
            <span className="display block text-[20px] leading-none whitespace-nowrap text-white sm:text-[24px] lg:text-[28px] xl:text-[24px] 2xl:text-[26px]">{f.value}</span>
            {f.note ? <span className="mt-1.5 block text-xs leading-snug text-white/60">{f.note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ section head */

/** Eyebrow, headline and an optional intro beside it: one consistent head for every section. */
export function SectionHead({
  index,
  label,
  title,
  intro,
  tone = "light",
}: {
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={`grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 ${title ? "mb-10 sm:mb-14" : "mb-8"}`}>
      <div>
        {/* The label is the section's H2 in plain words; the big line is styled text (17 December 2026). */}
        <div className={`label flex items-center gap-2.5 ${dark ? "text-mint" : "text-ink"}`}>
          <span className="dot" aria-hidden="true" />
          <h2>{label}</h2>
          <span className="opacity-50" aria-hidden="true">· {index}</span>
        </div>
        {title ? <p className="display mt-5 text-[2.6rem] leading-[0.95] sm:text-6xl">{title}</p> : null}
      </div>
      {intro ? (
        <p className={`max-w-xl text-lg leading-snug sm:text-xl ${dark ? "text-white/75" : "text-ink-muted"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ journey */

type PhaseMedia =
  | { kind: "photo"; src: string; alt: string }
  | { kind: "video"; mp4: string; poster: string; width: number; height: number; hasAudio: boolean; label: string; caption?: string };

/** A ruler of all the days, grouped by phase, so the whole programme reads at a glance. */
function JourneyRail() {
  return (
    <ol className="hidden grid-cols-[3fr_3fr_2fr_2fr] gap-3 lg:grid" aria-label="The 10 days at a glance">
      {journey.map((ph) => (
        <li key={ph.n}>
          <p className="label !text-[10px] text-ink/55">
            Phase {ph.n} · {ph.days}
          </p>
          <p className="mt-1 text-sm font-semibold">{ph.name}</p>
          <div className="relative mt-4 flex items-center justify-between">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink/15" aria-hidden="true" />
            {ph.steps.map((s) => {
              const finale = s.when === "The finale";
              return (
                <span
                  key={s.when}
                  title={`${s.when}: ${s.title}`}
                  className={`relative grid size-10 place-items-center rounded-full border-2 text-sm font-bold ${
                    s.tag ? "border-ink bg-ink text-mint" : "border-ink bg-white text-ink"
                  }`}
                >
                  {finale ? "★" : s.when.replace("Day ", "")}
                </span>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}

function MediaBlock({ media }: { media: PhaseMedia }) {
  if (media.kind === "video") {
    return (
      <figure className="mx-auto w-full max-w-[300px]">
        <div className="rounded-[22px] bg-ink p-2 shadow-[0_30px_70px_-35px_rgb(0_0_0/0.6)]">
          <StoryVideo
            src={media.mp4}
            poster={media.poster}
            width={media.width}
            height={media.height}
            hasAudio={media.hasAudio}
            label={media.label}
            className="rounded-2xl"
          />
        </div>
        {media.caption ? <figcaption className="mt-3 text-center text-sm text-ink-muted">{media.caption}</figcaption> : null}
      </figure>
    );
  }
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-ink lg:aspect-[4/5]">
      <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover" />
    </div>
  );
}

function PhaseCard({ phase, media, flip }: { phase: JourneyPhase; media: PhaseMedia; flip: boolean }) {
  return (
    <article
      className={`grid gap-8 rounded-[28px] bg-white p-5 sm:p-8 lg:gap-12 lg:p-10 ${flip ? "lg:grid-cols-[0.75fr_1.25fr]" : "lg:grid-cols-[1.25fr_0.75fr]"}`}
    >
      <div className={flip ? "lg:order-2" : ""}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold tracking-wide text-ink uppercase">Phase {phase.n}</span>
          <span className="label !text-[11px] text-ink/55">{phase.days}</span>
        </div>
        <h3 className="display mt-4 text-4xl leading-[0.95] sm:text-5xl">{phase.name}</h3>
        <p className="mt-3 max-w-lg text-lg leading-snug text-ink-muted">{phase.goal}</p>

        <ol className="mt-7 border-t border-ink/15">
          {phase.steps.map((s) => (
            <li key={s.when} className="grid grid-cols-[3.9rem_1fr] gap-3 border-b border-ink/15 py-5 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <span className="pt-0.5">
                <span className="label block !text-[11px] text-ink">{s.when}</span>
                {s.tag ? (
                  <span className="mt-2 inline-block rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold tracking-wide text-mint uppercase">
                    {s.tag}
                  </span>
                ) : null}
              </span>
              <span>
                <span className="block text-lg font-semibold leading-tight sm:text-xl">{s.title}</span>
                <span className="mt-1.5 block text-base leading-snug text-ink-muted">{s.does}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-linen p-4 sm:p-5">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-mint" aria-hidden="true">
            <svg viewBox="0 0 20 20" className="size-4">
              <path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="text-base leading-snug">
            <span className="label mr-2 !text-[10px] text-ink/60">By the end</span>
            <span className="font-semibold">{phase.output}</span>
          </p>
        </div>
      </div>
      <Reveal className={`self-center ${flip ? "lg:order-1" : ""}`}>
        <MediaBlock media={media} />
      </Reveal>
    </article>
  );
}

/** The 10 days as four phases, each with its days, what the team ends up with, and a photo or reel. */
export function JourneyMap({ media }: { media: PhaseMedia[] }) {
  return (
    <div>
      <JourneyRail />
      <div className="mt-0 space-y-4 lg:mt-12 lg:space-y-5">
        {journey.map((ph, i) => (
          <PhaseCard key={ph.n} phase={ph} media={media[i]} flip={i % 2 === 1} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ a day */

/** 11 am to 4 pm as one bar, segment widths in proportion to the hours. */
export function DayRhythm() {
  const total = dailyRhythm.reduce((n, b) => n + b.hours, 0);
  return (
    <div>
      <div className="hidden overflow-hidden rounded-2xl border border-ink sm:flex" aria-hidden="true">
        {dailyRhythm.map((b, i) => (
          <div
            key={b.block}
            style={{ flexGrow: b.hours, flexBasis: 0 }}
            className={`px-5 py-4 ${i === 1 ? "bg-linen" : i === 0 ? "bg-mint" : "bg-ink text-white"} ${i > 0 ? "border-l border-ink" : ""}`}
          >
            <p className={`label !text-[10px] ${i === 2 ? "text-mint" : "text-ink/60"}`}>{b.time}</p>
            <p className="display mt-1 text-2xl">{b.block}</p>
          </div>
        ))}
      </div>
      <ol className="mt-0 grid gap-3 sm:mt-4 sm:grid-cols-[2fr_1fr_2fr]">
        {dailyRhythm.map((b) => (
          <li key={b.block} className="rounded-2xl border border-ink/15 p-5 sm:border-0 sm:p-0 sm:pr-6">
            <p className="label !text-[10px] text-ink/60 sm:hidden">{b.time}</p>
            <p className="display mt-1 text-2xl sm:hidden">{b.block}</p>
            <p className="mt-1 text-base leading-snug text-ink-muted sm:mt-0">{b.text}</p>
          </li>
        ))}
      </ol>
      <p className="sr-only">
        Every day runs {total} hours: {dailyRhythm.map((b) => `${b.block} ${b.time}`).join(", ")}.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ what you get */

const icon: Record<string, ReactNode> = {
  capital: (
    <>
      <ellipse cx="12" cy="7" rx="6.5" ry="2.8" />
      <path d="M5.5 7v5c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8V7M5.5 12v5c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-5" />
    </>
  ),
  mentor: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5M15 11.5l2 2 3.5-4" />
    </>
  ),
  vendor: (
    <>
      <path d="M4 9.5 5.5 4.5h13L20 9.5M4 9.5h16M4 9.5c0 1.5 1.2 2.5 2.7 2.5S9.3 11 9.3 9.5c0 1.5 1.2 2.5 2.7 2.5s2.7-1 2.7-2.5c0 1.5 1.2 2.5 2.6 2.5S20 11 20 9.5" />
      <path d="M5.5 12v7.5h13V12M10 19.5v-4h4v4" />
    </>
  ),
  classes: (
    <>
      <path d="M3.5 6.5c2.8-1 5.6-1 8.5.8 2.9-1.8 5.7-1.8 8.5-.8v12c-2.8-1-5.6-1-8.5.8-2.9-1.8-5.7-1.8-8.5-.8z" />
      <path d="M12 7.3v12" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5.5" r="2.2" />
      <circle cx="5.5" cy="17.5" r="2.2" />
      <circle cx="18.5" cy="17.5" r="2.2" />
      <path d="M11 7.5 6.6 15.6M13 7.5l4.4 8.1M7.7 17.5h8.6" />
    </>
  ),
  exposure: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4c2.3 2.2 3.4 4.9 3.4 8s-1.1 5.8-3.4 8c-2.3-2.2-3.4-4.9-3.4-8S9.7 6.2 12 4z" />
    </>
  ),
};

export function GetsGrid({ items }: { items: { icon: keyof typeof icon | string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g) => (
        <li key={g.title} className="rounded-[22px] bg-linen p-6 sm:p-7">
          <span className="grid size-12 place-items-center rounded-full bg-ink text-mint" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {icon[g.icon]}
            </svg>
          </span>
          <p className="display mt-5 text-2xl sm:text-3xl">{g.title}</p>
          <p className="mt-2 text-base leading-snug text-ink-muted">{g.text}</p>
        </li>
      ))}
    </ul>
  );
}
