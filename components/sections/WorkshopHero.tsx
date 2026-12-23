import { HeroVideo, type VideoSrc } from "@/components/media/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Stack } from "@/components/ui/bits";

/**
 * Founders Workshop hero (rebuilt 23 December 2026). One reading order and no fact said twice:
 * what it is, the headline, one line of why, the button, then the four facts in a quiet strip.
 */
export function WorkshopHero({
  heading,
  lines,
  intro,
  facts,
  cta,
  mobile,
  desktop,
  posterAlt,
}: {
  /** The page's H1, in plain words, set small above the display line */
  heading: string;
  lines: string[];
  intro: string;
  facts: { label: string; value: string; note: string }[];
  cta: { label: string; href: string };
  mobile: VideoSrc;
  desktop: VideoSrc;
  posterAlt: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink text-white">
      <HeroVideo mobile={mobile} desktop={desktop} alt={posterAlt} />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/45 to-ink lg:bg-[linear-gradient(to_top,rgb(37_40_42)_0%,rgb(37_40_42/0.55)_32%,transparent_60%),linear-gradient(to_right,rgb(37_40_42/0.85),rgb(37_40_42/0.35)_60%,transparent)]"
      />
      <div className="shell relative flex min-h-[calc(100svh-4rem)] flex-col pt-10 pb-6 sm:pt-14 sm:pb-10">
        <div className="mt-auto">
          <h1 className="label text-white">{heading}</h1>
          <Stack
            as="p"
            lines={lines}
            className="mt-4 text-[clamp(3.1rem,16.5vw,4.4rem)] leading-[0.96] sm:mt-5 sm:text-8xl lg:text-[clamp(88px,8vw,132px)]"
          />
          <p className="mt-5 max-w-md text-lg leading-snug text-white/90 sm:mt-6 sm:max-w-xl sm:text-2xl">{intro}</p>
          <ButtonLink href={cta.href} variant="mint" size="lg" className="mt-7 w-full sm:mt-8 sm:w-auto">
            {cta.label}
          </ButtonLink>
        </div>
        <dl className="mt-9 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-white/25 pt-5 sm:mt-14 sm:pt-7 lg:grid-cols-4 lg:gap-x-10">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="display block text-[1.6rem] leading-none sm:text-4xl">{f.value}</span>
                <span className="mt-1.5 block text-sm leading-snug text-white/70 sm:mt-2 sm:text-base">{f.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
