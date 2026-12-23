/**
 * UI text that CLAUDE.md does not supply.
 * STATUS: DRAFT. Every line here is written by the build to the voice rules
 * (no dashes, no exclamation marks, no banned words) and waits for BeOutlier's review.
 */
import { site } from "./site";

export const microcopy = {
  form: {
    stepStudent: "The student",
    stepParent: "The parent",
    stepPayment: "Payment",
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    pickHouse: "Pick your house",
    pickHouseHint: "You can apply to one house per form.",
    next: "Next",
    back: "Back",
    sending: "Sending",
    consent:
      "I am the parent or guardian and I agree to BeOutlier contacting me about this application.",
    privacyLink: "Read how we use your data",
    friendsHint: "Everyone builds their own robot. We will try to seat friends together.",
    referredHint: "If a friend told you about the hackathon, add their name.",
    phoneHint: "We send updates on WhatsApp.",
    labels: {
      student_name: "Student name",
      age: "Age",
      grade: "Grade",
      school: "School",
      board: "Board",
      city: "City",
      preferred_campus: "Preferred campus",
      friends: "Coming with friends? Add their names.",
      referred_by: "Referred by a friend? Their name.",
      parent_name: "Parent name",
      parent_whatsapp: "Phone number",
      parent_email: "Email",
    },
    placeholders: {
      select: "Pick one",
    },
    errors: {
      student_name: "Enter the student's full name.",
      age: "Enter the student's age in years, as a number.",
      grade: "Pick the student's grade.",
      school: "Enter the school name.",
      board: "Pick the school board.",
      city: "Enter your city.",
      preferred_campus: "Pick a campus.",
      parent_name: "Enter the parent's name.",
      parent_whatsapp: "Enter a 10 digit Indian mobile number.",
      parent_email: "Enter a valid email address.",
      consent: "Tick the box to continue.",
      house: "Pick a house.",
    },
    failed: `Something broke on our side. WhatsApp us on ${site.whatsapp.display} and we'll take your application there.`,
    rateLimited: `Too many tries from this connection. Wait a few minutes, or WhatsApp us on ${site.whatsapp.display}.`,
    soldOut: "Every seat is taken.",
  },
  thankYou: {
    apply: {
      title: "Application in.",
      body: "We read every one. The aptitude test link reaches the parent's email and WhatsApp next.",
      steps: ["Apply. Done.", "Aptitude test. Link on its way.", "Screening call.", "A letter. Selected or not."],
    },
    booking: {
      title: "Details in. One step left.",
      bodyPay: "Your seat is held once the payment goes through.",
      bodyNoPay: "We will call the parent to confirm the booking and share the payment link.",
      payCta: (amount: string) => `Pay ${amount} and lock the seat`,
      reference: "Booking reference",
    },
    houseOfEngineersEyebrow: "After the hackathon",
    back: "Back to the site",
  },
  footer: {
    joke: "Average is crowded. The footer is not.",
    rights: "BeOutlier",
  },
  notFound: {
    title: "This page did not make it in.",
    body: "Most pages here are selective. This one does not exist.",
    cta: "Go home",
  },
  toggle: {
    label: "I am a",
    student: "Student",
    parent: "Parent",
  },
  placeholders: {
    // Plain words, never bracketed: the build fails on bracketed placeholders (17 December 2026).
  faces: "Faces added soon",
    video: "Video added soon",
    dates: "Dates announced soon",
    fee: "Fee announced soon",
    moreCampuses: "More campuses soon",
    testimonials: "Testimonials added soon",
  },
} as const;
