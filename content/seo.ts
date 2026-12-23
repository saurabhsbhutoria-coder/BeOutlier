/**
 * Search and AI answer engine settings (17 December 2026).
 * One place for page titles, descriptions, breadcrumb names and "last updated" dates,
 * so the pages, the sitemap, llms.txt and the structured data never drift.
 *
 * Titles: 60 characters or fewer as they render (with " · BeOutlier" when the template applies).
 * Descriptions: 150 to 160 characters. scripts/validate-seo.mjs checks both on the built site.
 */

/** The one host. Every canonical, sitemap entry, OG URL and JSON-LD id uses it. */
export const SITE_ORIGIN = "https://beoutlier.in";

/** Legal entity behind BeOutlier (from BeOutlier, 17 December 2026). Shown in the privacy policy and the Organization JSON-LD. */
export const legalEntity = {
  name: "NT Educare LLP",
  streetAddress: "27, 1st Floor, Patel Shopping Centre, Opposite Malad Subway",
  locality: "Malad West",
  city: "Mumbai",
  region: "Maharashtra",
  postalCode: "400064",
  country: "IN",
  /** One line, as printed in the footer */
  line: "NT Educare LLP, 27, 1st Floor, Patel Shopping Centre, Opposite Malad Subway, Malad West, Mumbai 400064",
} as const;

export type PageKey =
  | "home"
  | "hackathon"
  | "workshop"
  | "founders"
  | "programs"
  | "apply"
  | "about"
  | "faculty"
  | "parents"
  | "privacy"
  | "terms"
  | "schools"
  | "theCode";

export interface PageSeo {
  path: string;
  /** Without the " · BeOutlier" suffix, unless absolute is true */
  title: string;
  absolute?: boolean;
  description: string;
  /** Breadcrumb name */
  crumb: string;
  /** When the page's facts last changed, ISO date. Drives the sitemap, "Last updated" and dateModified. */
  updated: string;
  /** Sitemap priority */
  priority: number;
  /** Listed in the sitemap */
  inSitemap: boolean;
}

export const pages: Record<PageKey, PageSeo> = {
  home: {
    path: "/",
    title: "BeOutlier: Experiential Learning for Teenagers in India",
    absolute: true,
    description:
      "An experiential school for teenagers in India. Summer 2027 fellowships in entrepreneurship, robotics and design. Not a summer camp. Students build real things.",
    crumb: "Home",
    updated: "2026-12-17",
    priority: 1,
    inSitemap: true,
  },
  hackathon: {
    path: "/hackathon",
    title: "Robotics and AI Hackathon for Students, Mumbai, Dec 2026",
    absolute: true,
    description:
      "Two day robotics and AI workshop for Class 6 to 10 at Green Acres Academy, Chembur, 26 and 27 Dec. Every student builds an ESP32 robot and keeps the full kit.",
    crumb: "Robotics and AI Hackathon",
    updated: "2026-12-17",
    priority: 0.9,
    inSitemap: true,
  },
  workshop: {
    path: "/founders-workshop",
    title: "Founders Workshop for Students, Mumbai, 9 January 2027",
    absolute: true,
    description:
      "A ₹99 founders workshop for Class 6 to 10 at Chatrabhuj Narsee School, Kandivali, on 9 January. Solve real business cases with startup founders and IIM alumni.",
    crumb: "Founders Workshop",
    updated: "2026-12-23",
    priority: 0.9,
    inSitemap: true,
  },
  founders: {
    path: "/founders",
    title: "Founders Fellowship: Entrepreneurship Program for Teens",
    absolute: true,
    description:
      "A 10 day startup fellowship for Class 6 to 12 in Mumbai and Pune. Masterclasses, a wholesale market visit, Demo Day before investors and a live flea market.",
    crumb: "Founders Fellowship",
    updated: "2026-12-17",
    priority: 0.9,
    inSitemap: true,
  },
  programs: {
    path: "/programs",
    title: "Summer 2027 Programs for Teens: Startup, Robotics, Design",
    absolute: true,
    description:
      "Three Summer 2027 fellowships for teenagers in India: entrepreneurship, robotics, and design and architecture. ₹40,000 each. Plus a robotics hackathon, Mumbai.",
    crumb: "Programs",
    updated: "2026-12-17",
    priority: 0.9,
    inSitemap: true,
  },
  apply: {
    path: "/apply",
    title: "Apply for BeOutlier Summer 2027",
    absolute: true,
    description:
      "Apply for the Founders, Robotics or Design and Architecture Fellowship, Summer 2027. Programs for teenagers in India. The application takes five minutes.",
    crumb: "Apply",
    updated: "2026-12-17",
    priority: 0.8,
    inSitemap: true,
  },
  about: {
    path: "/about",
    title: "About BeOutlier, an Experiential School for Teenagers",
    absolute: true,
    description:
      "BeOutlier is an experiential school for teenagers in India, based in Mumbai. Our vision, how it started last summer, the founding team and the mentors.",
    crumb: "About",
    updated: "2026-12-17",
    priority: 0.7,
    inSitemap: true,
  },
  faculty: {
    path: "/faculty",
    title: "Faculty and Mentors",
    description:
      "Founders, engineers and brand builders who teach teenagers at BeOutlier, including IIT Bombay alumni and MTech students. Not teachers. People who have done it.",
    crumb: "Faculty and mentors",
    updated: "2026-12-17",
    priority: 0.6,
    inSitemap: true,
  },
  parents: {
    path: "/parents",
    title: "For Parents: Fees, Safety and Supervision",
    description:
      "Everything parents ask before enrolling: fees, safety, supervision, travel, what students build and take home, and how to reach the BeOutlier team in Mumbai.",
    crumb: "For parents",
    updated: "2026-12-17",
    priority: 0.7,
    inSitemap: true,
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How BeOutlier, run by NT Educare LLP in Mumbai, collects, uses and protects data about students and parents who apply to or book its programs for teenagers.",
    crumb: "Privacy policy",
    updated: "2026-12-17",
    priority: 0.2,
    inSitemap: true,
  },
  terms: {
    path: "/terms",
    title: "Terms",
    description:
      "The terms for applying to and attending BeOutlier programs for teenagers: admissions, fees and payment by UPI, conduct at the program, and how to contact us.",
    crumb: "Terms",
    updated: "2026-12-17",
    priority: 0.2,
    inSitemap: true,
  },
  schools: {
    path: "/schools",
    title: "For Schools",
    description:
      "BeOutlier does not compete with schools. It adds the layer schools leave out: learning by doing, in front of real people. How schools host BeOutlier programs.",
    crumb: "For schools",
    updated: "2026-12-17",
    priority: 0.3,
    inSitemap: false,
  },
  theCode: {
    path: "/the-code",
    title: "The Code",
    description:
      "How BeOutlier selects students for its Summer 2027 fellowships. Every campus, same bar. Apply, an aptitude test, a screening call, then a letter, selected or not.",
    crumb: "The Code",
    updated: "2026-12-17",
    priority: 0.3,
    inSitemap: false,
  },
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "17 December 2026" from "2026-12-17" */
export function longDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
