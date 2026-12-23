import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, Stack } from "@/components/ui/bits";
import { whatsappLink } from "@/content/site";
import { PaymentReference } from "../../hackathon/complete/PaymentReference";

export const metadata: Metadata = {
  title: "Registration submitted",
  robots: { index: false, follow: false },
};

/** After step 3 of the workshop registration (the parent ticked "I have paid"). */
export default function WorkshopCompletePage() {
  return (
    <>
      <section className="bg-mint text-ink">
        <div className="shell py-16 sm:py-24">
          <Eyebrow label="Founders Workshop" index="Registration submitted" />
          <Stack as="h1" lines={["Thank you.", "See you Saturday."]} className="mt-5 text-6xl sm:text-8xl lg:text-[9rem]" />
          <p className="mt-6 max-w-2xl text-xl leading-snug sm:text-2xl">
            Your registration is in. The seat is confirmed as soon as we see the payment.
          </p>
          <PaymentReference />
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="shell py-16 sm:py-20">
          <p className="label text-mint">From here onwards</p>
          <p className="display mt-3 text-4xl leading-[0.95] sm:text-6xl">We&apos;ll see you on WhatsApp.</p>
          <p className="mt-4 max-w-2xl text-lg leading-snug text-white/80">
            We will add the parent&apos;s WhatsApp number from the form to the BeOutlier Founders Workshop community. Every update
            reaches you there.
          </p>
          <ol className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { t: "Payment checked.", d: "We match your payment and confirm the seat." },
              { t: "Added to the community.", d: "On the WhatsApp number you gave in the form." },
              { t: "9 January, 10:30 am.", d: "Chatrabhuj Narsee School, Kandivali. Parents can come along." },
            ].map((s, i) => (
              <li key={s.t} className="rounded-[22px] border border-white/15 p-6">
                <span className="display text-4xl text-mint">{i + 1}</span>
                <p className="display mt-3 text-2xl sm:text-3xl">{s.t}</p>
                <p className="mt-2 text-base leading-snug text-white/70">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/founders" variant="mint">
              See the Founders Fellowship
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi BeOutlier. I just registered for the Founders Workshop.")}
              variant="ghost"
              target="_blank"
              rel="noopener"
            >
              Questions? WhatsApp us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
