/**
 * Home page FAQs (added 23 November 2026). Every answer is built from facts
 * already in CLAUDE.md and content/programs.ts, so it stays true when a
 * program changes. Keep answers short: the fact, then stop.
 */
import { site } from "./site";
import { eligibilityText, feeLine, feeText, getProgram, type Program } from "./programs";
import { levels } from "./about";

const f = getProgram("founders") as Program;
const e = getProgram("engineers") as Program;
const d = getProgram("designers") as Program;
const h = getProgram("hackathon") as Program;

/** "Last week of May" to "last week of May": only the first letter. */
const lowerFirst = (s: string | null) => (s ? s[0].toLowerCase() + s.slice(1) : "dates announced soon");

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: "Who can apply?",
    a: `The ${f.title} is for ${eligibilityText(f.eligibility).toLowerCase()}. The ${e.title} and the ${d.title} are for ${eligibilityText(e.eligibility).toLowerCase()}. Students come from all over India.`,
  },
  {
    q: "How much does it cost?",
    a: `The ${f.title} is ${feeLine(f)}. In Pune it is residential, with stay and meals included, and that fee will be announced soon. The ${e.title} and the ${d.title} are ${feeText(e.fee)} each, stay and meals included.`,
  },
  {
    q: "Is this a summer camp?",
    a: "No. Not a camp, not a course. Every student builds something real and shows it to real people: a brand sold at a live flea market, a working robot, or something designed and built by hand.",
  },
  {
    q: "Does my child need any experience?",
    a: "No experience needed. Bring the curiosity. We bring the rest.",
  },
  {
    q: "How does selection work?",
    a: "Apply online in 5 minutes. Then an aptitude test, with nothing to memorise, and a screening call. Every applicant gets a letter, selected or not. About 15 of every 100 applicants are offered a seat.",
  },
  {
    q: "Where and when?",
    a: `${f.houseName}: four campuses in Mumbai, going home every evening, and one in Pune, residential. Dates announced soon. ${e.houseName}: ${e.venue}, ${lowerFirst(e.datesLine)}, residential. ${d.houseName}: ${d.venue}, ${lowerFirst(d.datesLine)}, residential.`,
  },
  {
    q: "Is it safe for my child to stay away from home?",
    a: "Robotics and Design students stay 3 to a room, with wardens on duty, a doctor and medical team, a security team and CCTV. Every house has 1 mentor for every 9 students. On day 1 you drop your child off and stay for the orientation.",
  },
  {
    q: "What does my child take home?",
    a: "A documentation journal, a detailed evaluation report, a BeOutlier certificate and access to Level 2. Founders keep their brand and what they earn. Robotics students keep the robot they built.",
  },
  {
    q: "What comes after Summer 2027?",
    a: levels.map((l) => `${l.level}: ${l.text}`).join(" "),
  },
  {
    q: "What is the Robotics Hackathon?",
    a: `Two days, ${h.datesLine}, at ${h.venue}. ${eligibilityText(h.eligibility)}. Every student builds their own robot and keeps the full kit. No experience needed. ${feeText(h.fee)}, paid by UPI at booking. Open to all, no test.`,
  },
  {
    q: "How do I talk to someone?",
    a: `WhatsApp us on ${site.whatsapp.display} or write to ${site.email.display}.`,
  },
];

/**
 * Hackathon, Founders and For Parents FAQs (17 December 2026), written the way a parent
 * would ask ChatGPT or Google, answered only with facts already on those pages.
 * Each list renders as a visible FAQ section and as FAQPage structured data on the same page.
 * Refunds, safety and photos answered from BeOutlier's own words (17 December 2026).
 */
const kitCount = 16;

export const hackathonFaqs: Faq[] = [
  {
    q: "Is the hackathon suitable if my child has never coded?",
    a: "Yes. No coding or electronics experience is needed. Day 1 opens with training in ESP32 circuits and AI, and every student gets their own kit before the build begins.",
  },
  {
    q: "What age or class is it for?",
    a: `Students in ${eligibilityText(h.eligibility).toLowerCase()} (Class 6 to 10). Every student builds their own robot. It is not a team event.`,
  },
  {
    q: "When and where is it?",
    a: `${h.datesLine} 2026, 10 am to 7 pm on both days, at The Green Acres Academy, ${h.venueAddress?.line ?? "Chembur, Mumbai"}. It runs during the Christmas holidays.`,
  },
  {
    q: "What does my child take home?",
    a: `The robot they build and the full kit of ${kitCount} components, including two ESP32 boards. Every student also gets a numbered BeOutlier certificate, signed and stamped, that names the robot they built.`,
  },
  {
    q: "Who are the mentors?",
    a: "Five mentors from the IIT Bombay MTech program: Anish Mayanache, Gagan G, Giridhara Datta, Prabhakar J and Woodrow Gonsalves. There is 1 mentor for every 9 students.",
  },
  {
    q: "Is food included?",
    a: "Yes. Lunch and evening snacks on both days are included in the fee.",
  },
  {
    q: "Is it safe, and is medical help available?",
    a: "The Green Acres Academy campus meets child care requirements, and medical help is on the ground on both days. There is 1 mentor for every 9 students.",
  },
  {
    q: "How much does it cost and how do I pay?",
    a: `${feeText(h.fee)} per student. You pay by UPI as the last step of the booking form, by scanning the QR code or using the UPI ID. The seat is confirmed once the payment reaches us.`,
  },
  {
    q: "What if we need to cancel?",
    a: "There are no refunds once a seat is confirmed.",
  },
  {
    q: "Will my child be photographed?",
    a: "Yes. We record the build and what students make, and post it on our social media and website. We never use a student's photos or videos for commercial purposes without your consent.",
  },
];

export const foundersFaqs: Faq[] = [
  {
    q: "Who is the Founders Fellowship for?",
    a: `Teenagers in ${eligibilityText(f.eligibility).toLowerCase()}. It is a 10 day entrepreneurship program held at campuses in Mumbai and Pune.`,
  },
  {
    q: "What does my child actually do?",
    a: "Their team builds a brand from a blank page. Mornings are masterclasses, afternoons are workshops on their own brand. They visit a wholesale market, pitch to investors at Demo Day and sell to the public at a live flea market.",
  },
  {
    q: "What are the timings?",
    a: "In Mumbai, 11 am to 4 pm for 10 days, and students go home every evening. Pune is residential, with sports and activities.",
  },
  {
    q: "What happens on Day 1?",
    a: "Orientation and ice breaking activities. Every student gets the BO kit, a journal and a goodie bag, then the fellowship starts with unconventional problem solving, taught through activities.",
  },
  {
    q: "Which campuses can my child choose?",
    a: "Mumbai: The Green Acres Academy, Chembur. Chatrabhuj Narsee School, Kandivali. Nahar International School, Chandivali. Museum of Solutions, Lower Parel. Pune: Chatrabhuj Narsee School, Amanora, which is residential.",
  },
  {
    q: "When are the dates?",
    a: "Summer 2027. Exact dates for each campus will be announced soon.",
  },
  {
    q: "How does selection work?",
    a: "Four steps: the application, an aptitude test, a screening call, then a letter, selected or not. Only 15 out of 100 will make it to the fellowship. Every campus has the same bar.",
  },
  {
    q: "Is lunch included?",
    a: "In Mumbai, students bring a tiffin or opt into our meal plan. In Pune, stay and meals are included.",
  },
  {
    q: "What does my child take home?",
    a: "The brand they built and what it earned, a documentation journal, a detailed evaluation report, a numbered BeOutlier certificate and access to Level 2, the 9 month accelerator.",
  },
];

export const parentFaqs: Faq[] = [
  {
    q: "What is BeOutlier?",
    a: "An experiential school for teenagers in India, based in Mumbai. Students learn by building real things in front of real people. It does not replace school. It adds what school leaves out.",
  },
  {
    q: "How much do the programs cost?",
    a: `The ${f.title} costs ${feeLine(f)}. In Pune it is residential, with stay and meals included, and that fee will be announced soon. The ${e.title} and the ${d.title} cost ${feeText(e.fee)} each, stay and meals included. The Robotics Hackathon in December 2026 costs ${feeText(h.fee)}.`,
  },
  {
    q: "How are students supervised?",
    a: "There is 1 mentor for every 9 students on every program. On the Robotics and the Design and Architecture fellowships, wardens are on duty, with a doctor and medical team, a security team and CCTV surveillance.",
  },
  {
    q: "Does my child travel or stay away from home?",
    a: "The Founders Fellowship is day scholar in Mumbai, so students go home every evening, and residential in Pune. The Robotics and the Design and Architecture fellowships are residential: you drop your child at the campus and stay for the Day 1 orientation.",
  },
  {
    q: "What does my child bring home?",
    a: "The project they built, a documentation journal, a detailed evaluation report, a BeOutlier certificate and access to the Level 2 Accelerator program.",
  },
  {
    q: "How does admission work?",
    a: "Apply, take an aptitude test, have a screening call, then receive a letter, selected or not. Only 15 out of 100 will make it to the fellowship. The Robotics Hackathon is open to all, with no test.",
  },
  {
    q: "Are fees refundable?",
    a: "No. Fees are not refundable once a seat is confirmed.",
  },
  {
    q: "How do I reach the team?",
    a: `WhatsApp ${site.whatsapp.display} or email ${site.email.display}.`,
  },
];

/** /founders-workshop (23 December 2026). Only facts from BeOutlier. */
export const workshopFaqs: Faq[] = [
  {
    q: "What happens at the Founders Workshop?",
    a: "Students take on real business scenarios and case studies as the founder and make the decisions. Startup founders and IIM alumni are there as mentors.",
  },
  {
    q: "Who is it for?",
    a: "Students in grades 6 to 10. It is open to all. There is no test.",
  },
  {
    q: "Can parents come too?",
    a: "Yes. Parents can come along with their child.",
  },
  {
    q: "When and where is it?",
    a: "Saturday 9 January 2027, 10:30 am to 12 pm, at Chatrabhuj Narsee School, Kandivali, Mumbai.",
  },
  {
    q: "What does it cost, and how do I pay?",
    a: "₹99 per student. Tap Reserve my spot, fill in the details, then pay by UPI. The payment confirms the registration. There are no refunds once a seat is confirmed.",
  },
  {
    q: "How is it linked to the Founders Fellowship?",
    a: `The workshop is the prequel. The Founders Fellowship is the full program in Summer 2027: ${f.duration}, ${eligibilityText(f.eligibility).toLowerCase()}, ${feeLine(f)}. Admission to the fellowship is separate, with its own application, test and call.`,
  },
];
