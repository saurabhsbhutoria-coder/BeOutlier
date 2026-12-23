import { LegalPage } from "@/components/sections/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { legalEntity, longDate, pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structuredData";

export const metadata = pageMetadata("privacy");

/**
 * DRAFT written from the site's real data flows. To be reviewed by a lawyer
 * before launch, against the Digital Personal Data Protection Act, 2023 and its Rules.
 * 17 December 2026: retention (3 months), response time (5 working days) and the
 * grievance contact (Grievance team, team@beoutlier.in) come from BeOutlier. The
 * cookies section was drafted by the build from the site's real trackers, at
 * BeOutlier's request.
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated={longDate(pages.privacy.updated)}>
      <JsonLd data={breadcrumbs("privacy")} />
      <section>
        <h2>Who we are</h2>
        <p>
          BeOutlier is run by {legalEntity.name}, {legalEntity.streetAddress}, {legalEntity.locality},{" "}
          {legalEntity.city} {legalEntity.postalCode}, {legalEntity.region}, India. We run experiential programs for
          teenagers in India. This policy explains what we collect through beoutlier.in, why, and what you can ask us
          to do with it.
        </p>
      </section>

      <section>
        <h2>Children and parental consent</h2>
        <p>
          Our applicants are under 18. We only accept an application or booking when a parent or guardian fills in
          their own details and ticks the consent box. The Founders Workshop form has no box: it says what a parent or
          guardian agrees to when they copy the UPI ID, pay or reserve there. That consent covers us contacting the parent about that
          application, booking or registration. A parent can withdraw it at any time by writing to {site.email.display}.
        </p>
        <p>
          We do not use a student&apos;s data for advertising, and we never send student names, schools or ages to
          advertising platforms.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <ul>
          <li>About the student: name, age, grade, school, board, city, preferred campus, and the names of friends they are coming with (Hackathon, optional). For the Founders Workshop, only the name and grade.</li>
          <li>About the parent: name, phone number and email. For the Founders Workshop, only the WhatsApp number.</li>
          <li>About the visit: the page the form was sent from, the referring website, and campaign tags in the link (UTM tags and Meta click ID).</li>
          <li>
            Payment for the Hackathon and the Founders Workshop: the fee is paid by UPI, straight to our UPI ID. We do not see or store card or
            bank details. If a parent chooses to attach a screenshot of the payment, it is emailed to our team so we
            can match the payment to the booking.
          </li>
        </ul>
      </section>

      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To process the application or booking, run the aptitude test and screening call, and send the selection letter.</li>
          <li>To contact the parent by email, phone and WhatsApp about that application.</li>
          <li>To understand which campaigns bring applications, using the visit details above.</li>
        </ul>
      </section>

      <section>
        <h2>Who processes it for us</h2>
        <ul>
          <li>Vercel hosts the website.</li>
          <li>Google stores applications in Google Sheets and sends our emails. Google Analytics measures site visits.</li>
          <li>Meta measures our ads. When a form is sent, we share the parent&apos;s email and phone number with Meta in hashed (scrambled) form, so Meta can match the visit to an ad. Student data is never shared.</li>
          <li>Hackathon and Founders Workshop payments are made by UPI through the parent&apos;s own UPI app.</li>
        </ul>
        <p>We do not sell personal data.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep application and booking data for 3 months after the program it was collected for ends, then delete
          it. Records the law requires us to keep longer, such as payment records for our accounts, are kept only as
          long as the law requires.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <ul>
          <li>Google Analytics sets cookies to count visits and see which pages are read.</li>
          <li>The Meta Pixel sets cookies to measure our ads on Facebook and Instagram.</li>
          <li>The browser&apos;s own storage keeps your form progress and campaign tags until the form is sent, and remembers small choices such as the Student or Parent view.</li>
        </ul>
        <p>
          We do not use cookies to show ads on this site. You can block or delete cookies in your browser settings; the
          site and its forms still work without them. You can also opt out of Google Analytics with Google&apos;s
          browser add on, and change your ad settings in your Meta account.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          A parent can ask us to show, correct or delete the data we hold about them or their child, or withdraw
          consent. Write to{" "}
          <a href={site.email.href} className="underline underline-offset-2">
            {site.email.display}
          </a>
          . We reply within 5 working days.
        </p>
      </section>

      <section>
        <h2>Grievances</h2>
        <p>
          Our Grievance team handles complaints about how we use personal data. Write to{" "}
          <a href={site.email.href} className="underline underline-offset-2">
            {site.email.display}
          </a>{" "}
          with &quot;Grievance&quot; in the subject. We reply within 5 working days. If you are not satisfied with our
          answer, you can complain to the Data Protection Board of India.
        </p>
      </section>
    </LegalPage>
  );
}
