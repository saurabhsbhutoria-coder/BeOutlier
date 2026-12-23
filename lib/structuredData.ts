/**
 * schema.org structured data for the whole site, in one typed module (17 December 2026).
 * Every value comes from the same content files the pages render, so the JSON-LD
 * always matches what a visitor sees. Rendered server side by components/seo/JsonLd.tsx.
 * Checked after every build by scripts/validate-seo.mjs.
 *
 * Rules: no AggregateRating or Review until real reviews are on the page. Nothing here
 * may state a fact the page does not show.
 */
import { site } from "@/content/site";
import { legalEntity, pages, SITE_ORIGIN, type PageKey } from "@/content/seo";
import { foundingTeam } from "@/content/about";
import { feeText, getProgram, houses, type Program } from "@/content/programs";
import { peopleFor, type Person } from "@/content/people";
import type { Faq } from "@/content/faq";
import { hackathonEvent, hackathonPhase, type HackathonPhase } from "@/lib/hackathon";
import { foundersHero, hackathonHero } from "@/content/media";
import { workshopOpen } from "@/lib/workshop";

type JsonValue = string | number | boolean | null | JsonValue[] | { [k: string]: JsonValue | undefined };

/** A schema.org node: a type plus properties. */
export interface JsonLdNode {
  "@type": string | string[];
  "@id"?: string;
  [property: string]: JsonValue | undefined;
}

export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const url = (path: string) => (path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path}`);
const orgRef = { "@id": ORG_ID };

/** Square logo for Google's knowledge panel and rich results (public/brand/logo-square.png, 1024 px). */
export const LOGO_URL = `${SITE_ORIGIN}/brand/logo-square.png`;

/**
 * Profiles that are BeOutlier's own. Only Instagram is linked on the site today.
 * LinkedIn, Facebook and YouTube: add the URLs here once BeOutlier sends them.
 */
export const sameAs: string[] = [site.instagram.href];

const address = {
  "@type": "PostalAddress",
  streetAddress: legalEntity.streetAddress,
  addressLocality: `${legalEntity.locality}, ${legalEntity.city}`,
  addressRegion: legalEntity.region,
  postalCode: legalEntity.postalCode,
  addressCountry: legalEntity.country,
};

/** The organisation, sitewide (root layout). */
export function organization(): JsonLdNode {
  return {
    "@type": "EducationalOrganization",
    "@id": ORG_ID,
    name: "BeOutlier",
    alternateName: "Be Outlier",
    legalName: legalEntity.name,
    url: SITE_ORIGIN,
    description: pages.home.description,
    slogan: "A school beyond classrooms.",
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 1024, height: 1024 },
    image: LOGO_URL,
    email: site.email.display,
    telephone: site.whatsapp.display.replace(/\s/g, ""),
    address,
    areaServed: { "@type": "Country", name: "India" },
    founder: foundingTeam.map((f) => ({ "@type": "Person", name: f.name })),
    sameAs,
  };
}

/** The website, sitewide (root layout). */
export function website(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "BeOutlier",
    alternateName: "Be Outlier",
    url: SITE_ORIGIN,
    inLanguage: "en-IN",
    publisher: orgRef,
  };
}

/** Home > page. Every page except Home has one. */
export function breadcrumbs(key: PageKey, extra?: { name: string; path: string }): JsonLdNode {
  const trail = [
    { name: pages.home.crumb, path: "/" },
    { name: pages[key].crumb, path: pages[key].path },
    ...(extra ? [extra] : []),
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: url(t.path) })),
  };
}

/** FAQPage: must mirror an FAQ section visible on the same page (components/sections/Faq.tsx). */
export function faqPage(items: Faq[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

function personNode(p: Person, withIitb: boolean): JsonLdNode {
  return {
    "@type": "Person",
    name: p.name,
    description: p.line,
    ...(withIitb && p.iitb ? { affiliation: { "@type": "CollegeOrUniversity", name: "IIT Bombay" } } : {}),
    ...(p.source && p.source.includes("linkedin.com") ? { sameAs: [p.source] } : {}),
  };
}

/** Mentors on /faculty: name and the one line shown on their card. */
export function facultyPeople(list: Person[]): JsonLdNode[] {
  return list.map((p) => personNode(p, false));
}

function offer(price: number, pageUrl: string, extra: Record<string, JsonValue> = {}) {
  return { "@type": "Offer", price, priceCurrency: "INR", url: pageUrl, ...extra };
}

/**
 * The Robotics and AI Hackathon as an EducationEvent. The offer follows the booking
 * state from lib/hackathon.ts and is removed once the event has passed.
 */
export function hackathonEventNode(phase: HackathonPhase = hackathonPhase()): JsonLdNode | null {
  const p = getProgram("hackathon");
  if (!p || p.fee.kind !== "fixed") return null;
  const e = hackathonEvent;
  const pageUrl = url(p.route);
  return {
    "@type": "EducationEvent",
    "@id": `${pageUrl}#event`,
    name: "BeOutlier Robotics and AI Hackathon",
    description:
      "A two day robotics and AI hackathon for students in grades 6 to 10. Every student builds their own ESP32 glove controller and robocar, and keeps the full kit.",
    url: pageUrl,
    startDate: e.start,
    endDate: e.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    // Address from BeOutlier, 17 December 2026 (content/programs.ts, venueAddress).
    location: {
      "@type": "Place",
      name: "The Green Acres Academy, Chembur",
      address: {
        "@type": "PostalAddress",
        ...(p.venueAddress ? { streetAddress: p.venueAddress.street, postalCode: p.venueAddress.postalCode } : {}),
        addressLocality: "Chembur, Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    // A real photo from the hackathon hero (a stable URL; the generated share image URL changes with every build)
    image: [`${SITE_ORIGIN}${hackathonHero.desktop.poster}`],
    organizer: { "@type": "Organization", "@id": ORG_ID, name: "BeOutlier", url: SITE_ORIGIN },
    typicalAgeRange: "11-16",
    educationalLevel: "Grades 6 to 10",
    inLanguage: "en-IN",
    isAccessibleForFree: false,
    maximumAttendeeCapacity: p.seats.total ?? undefined,
    performer: peopleFor("hackathon", "mentor").map((m) => personNode(m, true)),
    ...(phase === "past"
      ? {}
      : {
          offers: offer(p.fee.amount, `${pageUrl}#apply`, {
            availability: phase === "open" ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
            validThrough: e.bookingCloses,
          }),
        }),
  };
}

/** The Founders Workshop as an EducationEvent. The offer goes once registration closes. */
export function workshopEventNode(): JsonLdNode | null {
  const p = getProgram("workshop");
  if (!p || !p.event || p.fee.kind !== "fixed") return null;
  const pageUrl = url(p.route);
  return {
    "@type": "EducationEvent",
    "@id": `${pageUrl}#event`,
    name: "BeOutlier Founders Workshop",
    description:
      "A one morning workshop for students in grades 6 to 10. Students solve real business scenarios and case studies as founders, with startup founders and IIM alumni as mentors.",
    url: pageUrl,
    startDate: p.event.start,
    endDate: p.event.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Chatrabhuj Narsee School, Kandivali",
      address: { "@type": "PostalAddress", addressLocality: "Kandivali, Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
    },
    image: [`${SITE_ORIGIN}${foundersHero.desktop.poster}`],
    organizer: { "@type": "Organization", "@id": ORG_ID, name: "BeOutlier", url: SITE_ORIGIN },
    educationalLevel: "Grades 6 to 10",
    inLanguage: "en-IN",
    isAccessibleForFree: false,
    performer: peopleFor("workshop", "mentor").map((m) => personNode(m, false)),
    ...(workshopOpen()
      ? { offers: offer(p.fee.amount, `${pageUrl}#reserve`, { availability: "https://schema.org/InStock", validThrough: p.event.start }) }
      : {}),
  };
}

/**
 * A Summer 2027 program as a Course. No CourseInstance: dates are not on the
 * site yet for the Founders Fellowship, and the residential pages are offline.
 */
export function courseNode(p: Program, description: string): JsonLdNode {
  const pageUrl = p.published ? url(p.route) : url("/programs");
  return {
    "@type": "Course",
    "@id": `${url(p.published ? p.route : "/programs")}#${p.id}`,
    name: p.title,
    description,
    url: pageUrl,
    provider: orgRef,
    inLanguage: "en-IN",
    educationalLevel: p.eligibility.kind === "grade" ? `Grades ${p.eligibility.min} to ${p.eligibility.max}` : `Ages ${p.eligibility.min} to ${p.eligibility.max}`,
    timeRequired: `P${parseInt(p.duration, 10)}D`,
    ...(p.fee.kind === "fixed"
      ? { offers: offer(p.fee.amount, pageUrl, { category: "Fees", description: `${feeText(p.fee)} per student` }) }
      : {}),
  };
}

/** One line per house, the same words the /programs page shows. */
export const courseDescriptions: Record<string, string> = {
  founders:
    "A 10 day entrepreneurship program for teenagers in grades 6 to 12 in Mumbai and Pune. Teams build a brand, pitch investors at Demo Day and sell at a live flea market.",
  engineers:
    "A 4 day residential robotics program at FLAME University, Pune, for ages 14 to 19. Students build a working robot with IIT Bombay alumni and take it home.",
  designers:
    "A 4 day residential design and architecture program in Goa for ages 14 to 19, with the Houses of Goa. Students learn architecture by building it.",
};

/** /programs: the three houses as an ItemList of Courses. */
export function programsItemList(): JsonLdNode {
  return {
    "@type": "ItemList",
    name: "BeOutlier Summer 2027 programs",
    itemListElement: houses().map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: courseNode(p, courseDescriptions[p.id] ?? p.cardLine) as unknown as JsonValue,
    })),
  };
}

/** dateModified for a page, as a WebPage node. */
export function webPage(key: PageKey): JsonLdNode {
  const p = pages[key];
  return {
    "@type": "WebPage",
    "@id": `${url(p.path)}#webpage`,
    url: url(p.path),
    name: p.absolute ? p.title : `${p.title} · BeOutlier`,
    description: p.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: orgRef,
    dateModified: p.updated,
    inLanguage: "en-IN",
  };
}
