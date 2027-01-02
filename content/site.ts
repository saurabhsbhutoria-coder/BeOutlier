/**
 * Contact details. Every visible number, email and handle is rendered
 * from the same object as its link, so the text and the link never drift.
 */
export const site = {
  name: "BeOutlier",
  /** One host only, the apex (17 December 2026). A www value in the environment is normalised away. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://beoutlier.in").replace(/\/$/, "").replace("://www.", "://"),
  tagline: "Think.Learn.Create",
  description: "Experiential learning for India's outlier teenagers.",
  primaryCta: "Apply for Summer 2027",
  whatsapp: {
    display: "+91 88286 90027",
    digits: "918828690027",
    href: "https://wa.me/918828690027",
    tel: "tel:+918828690027",
  },
  email: {
    display: "team@beoutlier.in",
    href: "mailto:team@beoutlier.in",
  },
  instagram: {
    display: "@beoutlier.in",
    href: "https://www.instagram.com/beoutlier.in/",
  },
} as const;

export function whatsappLink(text?: string): string {
  return text ? `${site.whatsapp.href}?text=${encodeURIComponent(text)}` : site.whatsapp.href;
}

/** Menu: sections of the Home page, plus About Us (changed 23 November 2026). */
export const mainNav = [
  { href: "/#houses", label: "Programs" },
  { href: "/#mentors", label: "Mentors" },
  { href: "/#stories", label: "Stories" },
  { href: "/#parents", label: "For Parents" },
  { href: "/#faq", label: "FAQs" },
  { href: "/about", label: "About Us" },
] as const;

/** Footer "Explore" column: every key section of the Home page. */
export const footerNav = [
  { href: "/#houses", label: "The three houses" },
  { href: "/#mentors", label: "Mentors" },
  { href: "/#stories", label: "Hear it from the Outliers" },
  { href: "/#testimonials", label: "Parent testimonials" },
  { href: "/#take-home", label: "What you take home" },
  { href: "/#admissions", label: "How you get in" },
  { href: "/#parents", label: "For Parents" },
  { href: "/#faq", label: "FAQs" },
] as const;

/**
 * IIT Bombay tag on the Robotics Hackathon block.
 * NOTE: CLAUDE.md section 2 allows the IIT Bombay logo only on this tag.
 * Requested by BeOutlier on 22 November 2026; set
 * showLogo to false to fall back to the text tag only.
 */
/**
 * Logos on the certificate (Home section 07), requested 23 November 2026.
 * Both carry the State Emblem of India, which only authorised bodies may use
 * (State Emblem of India (Prohibition of Improper Use) Act, 2005). Keep show
 * false until BeOutlier has written permission from AIM and from MCA.
 */
export const certificateLogos = {
  show: false,
  items: [
    { src: "/brand/partners/aim-niti-aayog.webp", alt: "Atal Innovation Mission, NITI Aayog", width: 424, height: 160 },
    { src: "/brand/partners/mca.webp", alt: "Ministry of Corporate Affairs, Government of India", width: 116, height: 160 },
  ],
} as const;

export const iitBombayTag = {
  showLogo: true,
  logo: "/brand/partners/iit-bombay.png",
  text: "Mentored by folks from IIT Bombay",
} as const;

/**
 * UPI payment for the Robotics Hackathon (step 3 of the booking form), added
 * 1 December 2026 from BeOutlier's Google Pay QR. link is the exact UPI link
 * the QR holds (checked by decoding it), used for the "Open a UPI app" button on phones.
 */
export const hackathonUpi = {
  id: "dubeyishan402-1@okicici",
  qr: "/media/hackathon/upi-qr.png",
  link: "upi://pay?pa=dubeyishan402-1@okicici&pn=Ishan&am=7999.00&cu=INR&aid=uGICAgICL5PWyHg",
} as const;

/** The same UPI ID for the Founders Workshop, with ₹99 filled in (23 December 2026). The QR holds exactly this link (checked by decoding it). */
export const workshopUpi = {
  id: "dubeyishan402-1@okicici",
  qr: "/media/workshop/upi-qr-99.png",
  link: "upi://pay?pa=dubeyishan402-1@okicici&pn=Ishan&am=99.00&cu=INR&tn=Founders%20Workshop",
  /** Shown under the UPI ID: parents can also pay to this number in any UPI app (BeOutlier, 2 January 2027) */
  phone: { display: "91675 77547", digits: "9167577547" },
} as const;

/** Step 3 of each paid booking form: what to pay to, and where to go afterwards. */
export function paymentFor(programId: string) {
  return programId === "workshop"
    ? { upi: workshopUpi, completePath: "/founders-workshop/complete" }
    : { upi: hackathonUpi, completePath: "/hackathon/complete" };
}

/**
 * Hackathon referral rewards (BeOutlier, 8 December 2026). A student earns the
 * reward when friends book and pay and enter the student's name in the
 * "Referred by" field of the booking form.
 */
export const hackathonReferral = {
  tiers: [
    { friends: 1, reward: 500 },
    { friends: 2, reward: 1100 },
    { friends: 3, reward: 1800 },
  ],
} as const;
