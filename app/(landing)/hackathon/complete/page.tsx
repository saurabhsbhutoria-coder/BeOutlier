import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, Stack } from "@/components/ui/bits";
import { getProgram } from "@/content/programs";
import { site, whatsappLink } from "@/content/site";
import { PaymentReference } from "./PaymentReference";

export const metadata: Metadata = {
  title: "Application complete",
  robots: { index: false, follow: false },
};

/**
 * After step 3 of the hackathon booking (UPI reference given). Added
 * 1 December 2026: the next step is the WhatsApp community.
 */
export default function HackathonCompletePage() {
  const p = getProgram("hackathon");
  const when = p ? `${p.datesLine}, 10 am. ${p.venue}.` : "";

  return (
    <>
      <section className="bg-mint text-ink">
        <div className="shell py-16 sm:py-24">
          <Eyebrow label={p?.title ?? "Robotics Hackathon"} index="Booking" />
          <Stack as="h1" lines={["Application", "complete."]} className="mt-5 text-6xl sm:text-8xl lg:text-[9rem]" />
          <p className="mt-6 max-w-xl text-xl leading-snug sm:text-2xl">
            Thank you. We have your payment reference and will match it to the payment.
          </p>
          <PaymentReference />
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="shell py-16 sm:py-20">
          <div className="grid gap-8 rounded-[22px] border border-white/15 bg-white/[0.06] p-6 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
            <span className="grid size-20 place-items-center rounded-full bg-mint text-ink sm:size-24" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-10 sm:size-12">
                <path
                  fill="currentColor"
                  d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3 4.6c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.8 1 1.5 1.7 2 .5.4 1.1.7 1.6.9.2.1.4 0 .5-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .5-.1 1.1-.5 1.5-.5.5-1.3.8-2 .7-1.2-.2-2.4-.7-3.4-1.4a9 9 0 0 1-2.9-3.4c-.4-.8-.5-1.7-.2-2.5.2-.5.5-.9.9-1.1.1-.2.4-.2.5-.2Z"
                />
              </svg>
            </span>
            <div>
              <p className="label text-mint">What happens next</p>
              <p className="display mt-3 text-4xl leading-[0.95] sm:text-6xl">You will be added to our WhatsApp community.</p>
              <p className="mt-4 max-w-2xl text-lg leading-snug text-white/80">
                Once the payment is verified, we add the parent&apos;s WhatsApp number from the form to the BeOutlier Robotics
                Hackathon community. Every update reaches you there: the schedule, what to bring, and reminders before the
                day.
              </p>
            </div>
          </div>

          <ol className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { t: "Payment verified.", d: "We match your UPI reference to the payment." },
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

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href={whatsappLink("Hi BeOutlier. I just booked a seat at the Robotics Hackathon.")} variant="mint" size="lg" target="_blank" rel="noopener">
              WhatsApp us
            </ButtonLink>
            <p className="text-sm text-white/70">
              Questions before then? {site.whatsapp.display} or {site.email.display}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
