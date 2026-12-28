/**
 * The Founders Fellowship, day by day (rebuilt 5 December 2026).
 * The masterclass order is CLAUDE.md section 9 ("The 10 days"), word for word.
 * Each morning masterclass is applied to the team's own brand in the
 * afternoon workshop; the workshop lines describe that application.
 */

export interface JourneyDay {
  /** "Day 1" or "The finale" */
  when: string;
  /** Masterclass title, as in CLAUDE.md */
  title: string;
  /** What the team does with it, the same day */
  does: string;
  /** Optional marker, e.g. "Field visit" or "Live" */
  tag?: string;
}

export interface JourneyPhase {
  n: number;
  name: string;
  days: string;
  goal: string;
  /** What the team has at the end of the phase */
  output: string;
  steps: JourneyDay[];
}

export const journey: JourneyPhase[] = [
  {
    n: 1,
    name: "Find the problem",
    days: "Days 1 to 3",
    goal: "Every brand starts with a problem worth solving, not a product.",
    output: "A problem worth solving, and an idea for it.",
    steps: [
      {
        when: "Day 1",
        title: "Problem solving like a consultant",
        does: "Orientation and ice breakers. Collect your BO kit, journal and goodie bag, meet your team and your mentor, then dive into unconventional problem solving through activities.",
      },
      {
        when: "Day 2",
        title: "Design thinking",
        does: "Stand in your customer's shoes and sketch the first ideas.",
      },
      {
        when: "Day 3",
        title: "Market research with AI tools",
        does: "Size up the market and the competition, with AI tools doing the digging.",
      },
    ],
  },
  {
    n: 2,
    name: "Make the numbers work",
    days: "Days 4 to 6",
    goal: "Know exactly what it costs before you sell a single piece.",
    output: "A product, its costs, a price and the suppliers to make it.",
    steps: [
      {
        when: "Day 4",
        title: "Pricing and unit economics",
        does: "Cost every part of the product and set a price that leaves a profit.",
      },
      {
        when: "Day 5",
        title: "Market visit: sourcing and vendor negotiation",
        does: "Into the wholesale market on your seed capital. Find suppliers, compare prices, negotiate.",
        tag: "Field visit",
      },
      {
        when: "Day 6",
        title: "Customer personas",
        does: "Decide exactly who you are selling to, and why they will buy.",
      },
    ],
  },
  {
    n: 3,
    name: "Build the brand",
    days: "Days 7 and 8",
    goal: "Turn a product into something people remember and want.",
    output: "A name, packaging and a pitch, ready for investors.",
    steps: [
      {
        when: "Day 7",
        title: "Branding",
        does: "Name, logo, packaging and the story behind it.",
      },
      {
        when: "Day 8",
        title: "How to sell",
        does: "Rehearse the pitch and plan the stall: who you stop, what you say, how you close.",
      },
    ],
  },
  {
    n: 4,
    name: "Go live",
    days: "Day 9 and the finale",
    goal: "Face investors first, then the public.",
    output: "Sales, honest feedback, and a shot at being scouted.",
    steps: [
      {
        when: "Day 9",
        title: "Demo Day: pitch to investors",
        does: "Every team pitches its brand to investors and answers their questions.",
        tag: "Live",
      },
      {
        when: "The finale",
        title: "Live flea market, open to the public",
        does: "Every cohort in the city sells at one grand market. Incubators and micro VCs come to scout.",
        tag: "Live",
      },
    ],
  },
];

/** The daily rhythm (CLAUDE.md section 9, "Every day"). */
export const dailyRhythm = [
  { time: "11 am to 1 pm", block: "Masterclass", text: "One idea, taught through real cases.", hours: 2 },
  { time: "1 pm to 2 pm", block: "Lunch", text: "In Mumbai, bring your tiffin or opt into our meal plan.", hours: 1 },
  { time: "2 pm to 4 pm", block: "Workshop", text: "Apply it to your own brand, that same day.", hours: 2 },
];
