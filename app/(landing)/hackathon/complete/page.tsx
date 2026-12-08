import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, Stack } from "@/components/ui/bits";
import { ReferralTiers } from "@/components/sections/Referral";
import { getProgram } from "@/content/programs";
import { site, whatsappLink } from "@/content/site";
import { PaymentReference, ShareWithFriends } from "./PaymentReference";

export const metadata: Metadata = {
  title: "Application submitted",
  robots: { index: false, follow: false },
};

/**
 * After step 3 of the hackathon booking (the parent ticked "I have paid").
 * Simplified 8 December 2026: the message is the WhatsApp community, then the
 * referral rewards with a ready to forward WhatsApp message.
 */
export default function HackathonCompletePage() {
  const p = getProgram("hackathon");
  const when = p ? `${p.datesLine}, 10 am. ${p.venue}.` : "";

  return (
    <>
      <section className="bg-mint text-ink">
        <div className="shell py-16 sm:py-24">
          <Eyebrow label={p?.title ?? "Robotics Hackathon"} index="Application submitted" />
          <Stack as="h1" lines={["Thank you.", "You are in."]} className="mt-5 text-6xl sm:text-8xl lg:text-[9rem]" />
          <p className="mt-6 max-w-2xl text-xl leading-snug sm:text-2xl">
            Your application is submitted. The seat is confirmed as soon as we see the payment.
          </p>
          <PaymentReference />
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="shell py-16 sm:py-20">
          <div className="grid gap-8 rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/15 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
            <span className="grid size-20 place-items-center rounded-full bg-mint text-ink sm:size-24" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-10 sm:size-12">
                <path
                  fill="currentColor"
                  d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3 4.6c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.8 1 1.5 1.7 2 .5.4 1.1.7 1.6.9.2.1.4 0 .5-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .5-.1 1.1-.5 1.5-.5.5-1.3.8-2 .7-1.2-.2-2.4-.7-3.4-1.4a9 9 0 0 1-2.9-3.4c-.4-.8-.5-1.7-.2-2.5.2-.5.5-.9.9-1.1.1-.2.4-.2.5-.2Z"
                />
              </svg>
            </span>
            <div>
              <p className="label text-mint">From here onwards</p>
              <p className="display mt-3 text-4xl leading-[0.95] sm:text-6xl">We&apos;ll see you on WhatsApp.</p>
              <p className="mt-4 max-w-2xl text-lg leading-snug text-white/80">
                We will add the parent&apos;s WhatsApp number from the form to the BeOutlier Robotics Hackathon community.
                Every update reaches you there from now on: the schedule, what to bring, and reminders before the day.
              </p>
            </div>
          </div>

          <ol className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { t: "Payment checked.", d: "We match your payment and confirm the seat." },
              { t: "Added to the community.", d: "On the WhatsApp number you gave in the form." },
              { t: "See you there.", d: when },
            ].map((s, i) => (
              <li key={s.t} className="rounded-[22px] border border-white/15 p-6">
                <span className="display text-4xl text-mint">{i + 1}</span>
                <p className="display mt-3 text-2xl sm:text-3xl">{s.t}</p>
                <p className="mt-2 text-base leading-snug text-white/70">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white text-ink">
        <div className="shell py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <p className="label flex items-center gap-2.5">
                <span className="dot" aria-hidden="true" />
                Bring your friends
              </p>
              <h2 className="display mt-5 text-[2.6rem] leading-[0.95] sm:text-6xl">Earn up to ₹1,800 in cash.</h2>
              <p className="mt-4 max-w-md text-lg leading-snug text-ink-muted">
                Forward the message below. When friends book and pay, they add your name under &ldquo;Referred by&rdquo;.
              </p>
              <div className="mt-6">
                <ShareWithFriends />
              </div>
            </div>
            <ReferralTiers tone="light" />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-ink/15 pt-8">
            <ButtonLink href={whatsappLink("Hi BeOutlier. I just booked a seat at the Robotics Hackathon.")} variant="ink" target="_blank" rel="noopener">
              Questions? WhatsApp us
            </ButtonLink>
            <p className="text-sm text-ink-muted">
              {site.whatsapp.display} · {site.email.display}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
