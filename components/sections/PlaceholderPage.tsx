import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, Section } from "@/components/ui/bits";
import { site } from "@/content/site";

/**
 * A simple page frame: a plain words H1, an optional intro, the page's sections, then the apply button.
 * 17 December 2026: it no longer renders "to be written" boxes. Bracketed placeholder text was live and
 * indexed by Google; scripts/placeholder-check.mjs now fails the build if any comes back.
 */
export function PlaceholderPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  /** The page H1, in plain words */
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <section className="bg-mint text-ink">
        <div className="shell py-14 sm:py-20">
          <Eyebrow label={eyebrow} />
          <h1 className="display mt-4 max-w-5xl text-5xl leading-[0.95] sm:text-7xl">{title}</h1>
          {intro ? <p className="mt-6 max-w-2xl text-xl leading-snug sm:text-2xl">{intro}</p> : null}
        </div>
      </section>
      {children}
      <Section tone="sand">
        <ButtonLink href="/apply" variant="ink" size="lg">
          {site.primaryCta}
        </ButtonLink>
      </Section>
    </>
  );
}
