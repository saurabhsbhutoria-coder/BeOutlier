import { LegalPage } from "@/components/sections/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { longDate, pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structuredData";

export const metadata = pageMetadata("terms");

/**
 * DRAFT. To be reviewed by a lawyer before launch.
 * 17 December 2026: refunds, conduct, photos and videos, and health and safety come from
 * BeOutlier (the conduct rules were drafted by the build at BeOutlier's request). Liability was
 * drafted by the build at BeOutlier's request; courts in Mumbai per BeOutlier. Never ship
 * bracketed text: the build fails on it.
 */
export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated={longDate(pages.terms.updated)}>
      <JsonLd data={breadcrumbs("terms")} />
      <section>
        <h2>Applying</h2>
        <p>
          Applying to a Summer 2027 program does not guarantee a seat. Admission has four steps: the application, an
          aptitude test, a screening call and a letter. BeOutlier decides admission at every campus. Partner schools
          only collect fees. We offer seats to at most 15 of every 100 applicants.
        </p>
        <p>The Robotics Hackathon and the Founders Workshop are open to all. There is no test and no call.</p>
      </section>

      <section>
        <h2>Fees and payment</h2>
        <ul>
          <li>Hackathon seats are paid by UPI as the last step of the booking form. Founders Workshop seats are paid by UPI when you register. A seat is confirmed once the payment reaches us.</li>
          <li>Summer 2027 fees are paid after a selection letter, as set out in that letter.</li>
        </ul>
      </section>

      <section>
        <h2>Refunds</h2>
        <p>Fees are not refundable once a seat is confirmed.</p>
      </section>

      <section>
        <h2>Conduct</h2>
        <p>Every program runs on respect: for other students, mentors, staff, the venue and its equipment.</p>
        <ul>
          <li>Students follow the instructions of mentors, wardens and venue staff, and stay within the program area during program hours.</li>
          <li>No bullying, harassment, violence, or damage to other people&apos;s work or property.</li>
          <li>No alcohol, tobacco, vapes or drugs.</li>
          <li>Phones are for the work, not a distraction from it.</li>
        </ul>
        <p>
          If a student&apos;s conduct puts others at risk or stops the program from running, we will call the parent and
          may ask the student to leave. The fee is not refunded in that case.
        </p>
      </section>

      <section>
        <h2>Photos and videos</h2>
        <p>
          We record students&apos; activity and what they build, and post it on our social media and this website. We do
          not use a student&apos;s photos or videos for commercial purposes without the parent&apos;s consent.
        </p>
      </section>

      <section>
        <h2>Health and safety</h2>
        <p>
          The Robotics Hackathon runs on The Green Acres Academy campus, which meets child care requirements. Medical help
          is available on the ground on both days. Tell us about any allergy or medical condition before the event.
        </p>
      </section>

      <section>
        <h2>Liability</h2>
        <ul>
          <li>We take reasonable care to keep students safe and supervised during program hours.</li>
          <li>Parents are responsible for the student&apos;s travel to and from the venue, unless a program says otherwise.</li>
          <li>Students look after their own phones, money and valuables. We are not responsible if they are lost or damaged.</li>
          <li>If a student deliberately damages the venue, its equipment or another student&apos;s work, we may ask the parent to pay for the repair.</li>
          <li>Our total liability for any program is limited to the fee paid for it. Nothing in these terms limits a liability that the law does not allow us to limit.</li>
        </ul>
      </section>

      <section>
        <h2>Governing law and courts</h2>
        <p>
          These terms are governed by the laws of India. Any dispute is subject to the exclusive jurisdiction of the
          courts in Mumbai, including the Bombay High Court.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          <a href={site.email.href} className="underline underline-offset-2">
            {site.email.display}
          </a>{" "}
          or WhatsApp{" "}
          <a href={site.whatsapp.href} className="underline underline-offset-2">
            {site.whatsapp.display}
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
