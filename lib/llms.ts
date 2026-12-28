/**
 * llms.txt and llms-full.txt (17 December 2026): plain text summaries of BeOutlier for AI answer
 * engines. Built from the same content files as the pages, so they never drift from the site.
 * Served at /llms.txt and /llms-full.txt (app/llms.txt, app/llms-full.txt).
 */
import { site } from "@/content/site";
import { legalEntity, pages, SITE_ORIGIN } from "@/content/seo";
import { detailsLine, feeText, eligibilityText, getProgram, houses, type Program } from "@/content/programs";
import { foundingTeam } from "@/content/about";
import { peopleFor } from "@/content/people";
import { foundersFaqs, hackathonFaqs, parentFaqs, workshopFaqs, type Faq } from "@/content/faq";
import { courseDescriptions } from "@/lib/structuredData";
import { hackathonEvent, hackathonPhase } from "@/lib/hackathon";
import { workshopOpen } from "@/lib/workshop";

const url = (path: string) => (path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path}`);

function programLine(p: Program): string {
  const where = p.published ? url(p.route) : `${url("/programs")} (its own page is coming soon)`;
  return `- ${p.title}: ${courseDescriptions[p.id] ?? p.cardLine} ${detailsLine(p)}. ${where}`;
}

function hackathonBlock(): string[] {
  const h = getProgram("hackathon");
  if (!h) return [];
  const phase = hackathonPhase();
  const booking =
    phase === "open"
      ? `Booking closes ${hackathonEvent.bookingClosesLabel} 2026, or when all ${h.seats.total} seats are filled.`
      : phase === "closed"
        ? "Booking is closed."
        : "This edition has run. A waitlist for the next edition is on the page.";
  return [
    `- Robotics and AI Hackathon: ${h.datesLine} 2026, 10 am to 7 pm both days, at ${h.venue}, Mumbai. ${eligibilityText(h.eligibility)}. Every student builds their own ESP32 glove controller and robocar and keeps the full kit. No experience needed. ${feeText(h.fee)} per student, paid by UPI. Lunch and evening snacks included. 1 mentor for every 9 students, mentors from the IIT Bombay MTech program. Top 3 projects win ₹20,000 in scholarships towards Level 2, a 5 day residential program in Pune, Summer 2027. ${booking} ${url("/hackathon")}`,
  ];
}

function workshopBlock(): string[] {
  const w = getProgram("workshop");
  if (!w || !workshopOpen()) return [];
  return [
    `- Founders Workshop: ${w.event?.label}, 10:30 am to 12 pm, at ${w.venue}, Mumbai. ${eligibilityText(w.eligibility)}. Students solve real business scenarios and case studies as founders, with startup founders and IIM alumni as mentors. Parents can come along. ${feeText(w.fee)} per student, paid by UPI. The prequel to the Founders Fellowship. ${url(w.route)}`,
  ];
}

const contact = [
  "## Contact",
  "",
  `- WhatsApp and phone: ${site.whatsapp.display}`,
  `- Email: ${site.email.display}`,
  `- Instagram: ${site.instagram.href}`,
  `- Legal entity: ${legalEntity.line}`,
];

export function llmsTxt(): string {
  return [
    "# BeOutlier",
    "",
    `> ${pages.home.description}`,
    "",
    "BeOutlier is an experiential school for teenagers in India, based in Mumbai. It does not replace school. Students learn by building real things in front of real people: brands sold at a live flea market, robots they build themselves, architecture built by hand. Summer 2027 programs run in Mumbai, Pune and Goa. Admission to the Summer 2027 fellowships is selective: an application, an aptitude test, a screening call, then a letter. Only 15 out of 100 applicants get in.",
    "",
    "## Programs",
    "",
    ...hackathonBlock(),
    ...workshopBlock(),
    ...houses().map(programLine),
    "",
    "## Key pages",
    "",
    `- [Home](${url("/")}): what BeOutlier is, last summer's results, the three houses`,
    `- [Programs](${url("/programs")}): every Summer 2027 program at a glance`,
    `- [Robotics and AI Hackathon](${url("/hackathon")}): December 2026, Mumbai`,
    `- [Founders Fellowship](${url("/founders")}): entrepreneurship program for teenagers, Mumbai and Pune`,
    `- [For parents](${url("/parents")}): fees, safety, supervision, FAQs`,
    `- [About](${url("/about")}): vision, how it started, founding team`,
    `- [Faculty and mentors](${url("/faculty")})`,
    `- [Apply for Summer 2027](${url("/apply")})`,
    `- [Full details for AI tools](${url("/llms-full.txt")})`,
    "",
    ...contact,
    "",
  ].join("\n");
}

const faqBlock = (title: string, items: Faq[]) => [`### ${title}`, "", ...items.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""])];

export function llmsFullTxt(): string {
  const mentors = peopleFor("hackathon", "mentor").map((m) => `- ${m.name}: ${m.line}`);
  const founders = peopleFor("founders", "mentor").map((m) => `- ${m.name}: ${m.line}`);
  const campuses = (getProgram("founders")?.campuses ?? []).map((c) => `- ${c.name}, ${c.area}, ${c.city} (${c.city === "Pune" ? "residential" : "day scholar"})`);
  return [
    llmsTxt().trimEnd(),
    "",
    "## Founding team",
    "",
    ...foundingTeam.map((f) => `- ${f.name}: ${f.role}`),
    "",
    "## Founders Fellowship campuses, Summer 2027",
    "",
    ...campuses,
    "",
    "## Hackathon mentors",
    "",
    ...mentors,
    "",
    "## Founders Fellowship mentors",
    "",
    ...founders,
    "",
    "## Frequently asked questions",
    "",
    ...faqBlock("Robotics and AI Hackathon", hackathonFaqs),
    ...(workshopOpen() ? faqBlock("Founders Workshop", workshopFaqs) : []),
    ...faqBlock("Founders Fellowship", foundersFaqs),
    ...faqBlock("For parents", parentFaqs),
    `Last updated ${pages.home.updated}.`,
    "",
  ].join("\n");
}
