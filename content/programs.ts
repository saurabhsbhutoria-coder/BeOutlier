/**
 * Every program on the site lives here. Facts (fees, dates, seats, status)
 * render from this file everywhere, so one edit updates every page.
 *
 * HOW TO UPDATE (see SETUP.md, step 8):
 * - status: "open" | "closing_soon" | "waitlist" | "sold_out"
 * - seats.left: set a number to show "N of 30 seats left". Leave null to hide.
 *   Seat counts are typed by hand. Never compute or fake them.
 */

export type ProgramId = "hackathon" | "workshop" | "founders" | "engineers" | "designers";
export type House = "founders" | "engineers" | "designers";
export type Status = "open" | "closing_soon" | "waitlist" | "sold_out";
export type FormType = "apply" | "booking";

export type Eligibility =
  | { kind: "age"; min: number; max: number }
  | { kind: "grade"; min: number; max: number };

export type Fee =
  | { kind: "fixed"; amount: number }
  | { kind: "from"; amount: number }
  | { kind: "tbc" };

export interface Campus {
  id: string;
  city: "Mumbai" | "Pune";
  /** The school, e.g. "DSB International School" */
  name: string;
  /** Neighbourhood, e.g. "Lower Parel" */
  area: string;
  /** Google Maps link that opens this exact school (checked 27 November 2026) */
  maps: string;
  /** Photo of the school; until set, the card shows a drawn stand in */
  photo?: string;
  /** null renders a visible placeholder until announced */
  dates: string | null;
}

/** A Google Maps search link; a place id pins it when the name alone finds more than one place. */
function maps(query: string, placeId?: string): string {
  const q = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return placeId ? `${q}&query_place_id=${placeId}` : q;
}

export type Format = "Day scholar" | "Residential" | "Day event";

export interface Program {
  id: ProgramId;
  /** Day scholar or residential. A type, never part of the name. */
  format: Format;
  /** Written instead of format and placeLine in the details line, when the format differs by city */
  formatText?: string;
  house: House | null;
  houseName: string | null;
  /** Short name used on House cards ("Founders") */
  houseShort: string | null;
  title: string;
  /** Hero headline, word for word from CLAUDE.md */
  tagline: string;
  /** "What you do" line on cards */
  cardLine: string;
  duration: string;
  /** Place as written on the card ("FLAME University, Pune") */
  placeLine: string;
  /** Dates as written on the card, null when not on the card */
  datesLine: string | null;
  cities: string[];
  venue: string | null;
  /** Full street address of the venue, when BeOutlier has given it. Shown on the page and in the event structured data. */
  venueAddress?: { street: string; locality: string; city: string; postalCode: string; line: string };
  eligibility: Eligibility;
  fee: Fee;
  /** Set when the fee is for one city only; every mention then says so */
  feeCity?: string;
  seats: { total: number | null; left: number | null; offline?: number };
  /** Last day to apply or book, shown with a countdown. iso is the closing moment in IST. */
  deadline?: { iso: string; label: string };
  /** When a dated event runs, in IST. Drives the hackathon page's state (open, closed, past) and its JSON-LD. */
  event?: { start: string; end: string; label: string };
  selective: boolean;
  status: Status;
  /**
   * false: the landing page is offline (it redirects to the houses on Home)
   * and the house shows a Coming soon mark instead of its button.
   */
  published: boolean;
  formType: FormType;
  route: "/hackathon" | "/founders-workshop" | "/founders" | "/engineers" | "/designers";
  season: "summer-2027" | "december-2026" | "january-2027";
  campuses?: Campus[];
  /** Hero and share image, from /public/media */
  image?: { src: string; alt: string };
}

export const programs: Program[] = [
  {
    id: "hackathon",
    format: "Day event",
    house: null,
    houseName: null,
    houseShort: null,
    title: "Robotics Hackathon",
    tagline: "Two days to build a machine that thinks.",
    cardLine: "Two days to build a machine that thinks.",
    duration: "2 days",
    placeLine: "Mumbai",
    datesLine: "26 and 27 December",
    cities: ["Mumbai"],
    venue: "The Green Acres Academy, Chembur",
    // From BeOutlier, 17 December 2026.
    venueAddress: { street: "Sindhi Society", locality: "Chembur", city: "Mumbai", postalCode: "400071", line: "Sindhi Society, Chembur, Mumbai 400071" },
    // Grades 6 to 10 (BeOutlier, 14 December 2026; was ages 14 to 19)
    eligibility: { kind: "grade", min: 6, max: 10 },
    fee: { kind: "fixed", amount: 7999 },
    // Seats cut to 30 (BeOutlier, 3 December 2026; 14 applications rejected). 21 filled: 7 booking forms in the Sheet + 14 offline. 14 December 2026: 8 more rejected; 22 filled = 14 forms counted in the Sheet + 8 offline. 20 December 2026: 4 enrolments cancelled; 26 filled = 22 forms + 4 offline. Set to 0 by BeOutlier on GitHub by 23 December 2026 (24 filled, all forms in the Sheet).
    // offline: applications taken outside the website, added to the live form count. Update it when the offline number changes.
    seats: { total: 30, left: null, offline: 0 },
    // Booking deadline (BeOutlier, 30 November 2026)
    // Extended to 19 December (BeOutlier, 15 December 2026; was 15 December)
    deadline: { iso: "2026-12-24T23:59:59+05:30", label: "24 December" },
    // The event itself, 10 am to 7 pm both days. After the deadline the booking form hides; after the end the page shows the recap and a waitlist.
    event: { start: "2026-12-26T10:00:00+05:30", end: "2026-12-27T19:00:00+05:30", label: "26 and 27 December 2026" },
    selective: false,
    status: "open",
    published: true,
    formType: "booking",
    route: "/hackathon",
    season: "december-2026",
  },
  {
    // Founders Workshop (BeOutlier, 23 December 2026): one morning, the prequel to the Founders Fellowship.
    // Meta ads land on its page; it is not listed on Home or /programs. Seat total and closing date not given,
    // so none is shown: registration closes when the workshop starts (lib/workshop.ts).
    id: "workshop",
    format: "Day event",
    house: null,
    houseName: null,
    houseShort: null,
    title: "Founders Workshop",
    tagline: "Be the founder for a morning.",
    cardLine: "Solve real business cases with startup founders and IIM alumni.",
    duration: "1 day",
    placeLine: "Mumbai",
    datesLine: "Saturday 9 January",
    cities: ["Mumbai"],
    venue: "Chatrabhuj Narsee School, Kandivali",
    eligibility: { kind: "grade", min: 6, max: 10 },
    fee: { kind: "fixed", amount: 99 },
    seats: { total: null, left: null },
    event: { start: "2027-01-09T10:30:00+05:30", end: "2027-01-09T12:00:00+05:30", label: "Saturday 9 January 2027" },
    selective: false,
    status: "open",
    published: true,
    formType: "booking",
    route: "/founders-workshop",
    season: "january-2027",
  },
  {
    id: "founders",
    format: "Day scholar",
    formatText: "Day scholar in Mumbai, residential in Pune",
    house: "founders",
    houseName: "House of Founders",
    houseShort: "Founders",
    title: "Founders Fellowship",
    tagline: "Build a brand. Sell it live. Keep what you make.",
    cardLine: "Build a brand. Pitch investors. Sell it at a live flea market.",
    duration: "10 days",
    placeLine: "Mumbai and Pune",
    datesLine: null,
    cities: ["Mumbai", "Pune"],
    venue: null,
    eligibility: { kind: "grade", min: 6, max: 12 },
    // ₹30,000 since 28 December 2026 (was ₹40,000), Mumbai only. Pune costs more (stay and meals included); amount not decided yet.
    fee: { kind: "fixed", amount: 30000 },
    feeCity: "Mumbai",
    seats: { total: null, left: null },
    selective: true,
    status: "open",
    published: true,
    formType: "apply",
    route: "/founders",
    season: "summer-2027",
    // Summer 2027 campuses (BeOutlier, 28 December 2026: 4 in Mumbai, day scholar; Pune is residential). Students pick any one.
    // Dates to be announced. The fee is never shown per campus.
    // Nahar and Museum of Solutions photos: from their official websites, at BeOutlier's request (28 December 2026).
    campuses: [
      { id: "mumbai-chembur", city: "Mumbai", name: "The Green Acres Academy", area: "Chembur", maps: maps("The Green Acres Academy, Chembur", "ChIJqykV-6XI5zsRkRHImal9IDQ"), photo: "/media/campuses/green-acres-chembur-2.jpg", dates: null },
      { id: "mumbai-kandivali", city: "Mumbai", name: "Chatrabhuj Narsee School", area: "Kandivali", maps: maps("Chatrabhuj Narsee School Kandivali Mumbai"), photo: "/media/campuses/cns-kandivali.jpg", dates: null },
      { id: "mumbai-chandivali", city: "Mumbai", name: "Nahar International School", area: "Chandivali", maps: maps("Nahar International School Chandivali Mumbai"), photo: "/media/campuses/nahar-chandivali.jpg", dates: null },
      { id: "mumbai-muso", city: "Mumbai", name: "Museum of Solutions", area: "Lower Parel", maps: maps("Museum of Solutions MuSo Lower Parel Mumbai"), photo: "/media/campuses/muso-lower-parel.jpg", dates: null },
      { id: "pune-amanora", city: "Pune", name: "Chatrabhuj Narsee School", area: "Amanora", maps: maps("Chatrabhuj Narsee School Pune"), photo: "/media/campuses/cns-amanora.jpg", dates: null },
    ],
    image: {
      src: "/media/founders/flea-market-jars.jpg",
      alt: "A student showing the jars her team made to a visitor at the flea market",
    },
  },
  {
    id: "engineers",
    format: "Residential",
    house: "engineers",
    houseName: "House of Engineers",
    houseShort: "Engineers",
    title: "Robotics Fellowship",
    tagline: "Four days on a university campus. One robot you built yourself.",
    cardLine: "Build a working robot with IIT Bombay alumni. Take it home.",
    duration: "4 days",
    placeLine: "FLAME University, Pune",
    datesLine: "Last week of May",
    cities: ["Pune"],
    venue: "FLAME University, Pune",
    eligibility: { kind: "age", min: 14, max: 19 },
    fee: { kind: "fixed", amount: 40000 },
    seats: { total: null, left: null },
    selective: true,
    status: "open",
    published: false,
    formType: "apply",
    route: "/engineers",
    season: "summer-2027",
  },
  {
    id: "designers",
    format: "Residential",
    house: "designers",
    houseName: "House of Designers",
    houseShort: "Designers",
    title: "Design and Architecture Fellowship",
    tagline: "Four days in Goa. Learn architecture by building it.",
    cardLine: "Learn architecture by building it, with the Houses of Goa.",
    duration: "4 days",
    placeLine: "Goa",
    datesLine: "First week of June",
    cities: ["Goa"],
    venue: "International Centre Goa",
    eligibility: { kind: "age", min: 14, max: 19 },
    fee: { kind: "fixed", amount: 40000 },
    seats: { total: null, left: null },
    selective: true,
    status: "open",
    published: false,
    formType: "apply",
    route: "/designers",
    season: "summer-2027",
  },
];

/** Home page order: latest drop pinned first, then the three houses. */
export const dropOrder: ProgramId[] = ["hackathon", "founders", "engineers", "designers"];

export const programIds = programs.map((p) => p.id) as [ProgramId, ...ProgramId[]];

export function getProgram(id: string | null | undefined): Program | undefined {
  return programs.find((p) => p.id === id);
}

export function houses(): Program[] {
  return programs.filter((p) => p.house !== null);
}

/** ₹40,000 style, Indian digit grouping. */
export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

/** "₹40,000", "From ₹X" for a range, or null when not announced. */
export function feeText(fee: Fee): string | null {
  if (fee.kind === "fixed") return formatINR(fee.amount);
  if (fee.kind === "from") return `From ${formatINR(fee.amount)}`;
  return null;
}

/** The fee with its city when it only covers one: "₹30,000 in Mumbai". Use this in running text. */
export function feeLine(p: Program): string {
  const fee = feeText(p.fee) ?? "";
  return p.feeCity ? `${fee} in ${p.feeCity}` : fee;
}

/** "Ages 14 to 19" or "Grades 6 to 12" */
export function eligibilityText(e: Eligibility): string {
  return e.kind === "age" ? `Ages ${e.min} to ${e.max}` : `Grades ${e.min} to ${e.max}`;
}

/** The card details line, matching CLAUDE.md: "4 days. FLAME University, Pune. Last week of May. Ages 14 to 19. ₹40,000" */
export function detailsLine(p: Program): string {
  const format = p.format === "Day event" ? null : p.format;
  const place = p.formatText ? [p.formatText] : [format, p.placeLine];
  const parts = [p.duration, ...place, p.datesLine, eligibilityText(p.eligibility), feeLine(p)];
  return parts.filter(Boolean).join(". ");
}

/** "30 seats." or "12 of 30 seats left." */
export function seatsText(p: Program): string | null {
  const { total, left } = p.seats;
  if (total == null) return null;
  if (left != null) return `${left} of ${total} seats left.`;
  return `${total} seats.`;
}

/** Button label driven by form type and status. */
export function ctaLabel(p: Program): string {
  if (p.status === "sold_out") return "Sold out";
  if (p.status === "waitlist") return "Join the waitlist";
  if (p.id === "workshop") return "Reserve my spot";
  return p.formType === "booking" ? "Book a seat" : "Apply for Summer 2027";
}

export const statusBadge: Record<Status, string | null> = {
  open: null,
  closing_soon: "Closing soon",
  waitlist: "Waitlist",
  sold_out: "Sold out",
};

/** Options for the preferred campus select (Founders). */
export function campusOptions(p: Program): string[] {
  if (!p.campuses) return [];
  return [...p.campuses.map((c) => `${c.city}, ${c.name}, ${c.area}`), "Not sure yet"];
}
