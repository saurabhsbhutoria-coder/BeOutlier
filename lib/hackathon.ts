/**
 * The hackathon's lifecycle, from one config object (content/programs.ts, the hackathon entry):
 *   open    booking form, seat counter and countdown
 *   closed  after the booking deadline: no form, no counter, "Booking closed"
 *   past    after the event ends: a recap and a waitlist form for the next edition
 * The hackathon and Home pages re render every hour (revalidate), so the state flips on its own.
 */
import { getProgram } from "@/content/programs";

export type HackathonPhase = "open" | "closed" | "past";

const p = getProgram("hackathon");

export const hackathonEvent = {
  start: p?.event?.start ?? "2026-12-26T10:00:00+05:30",
  end: p?.event?.end ?? "2026-12-27T19:00:00+05:30",
  label: p?.event?.label ?? "26 and 27 December 2026",
  bookingCloses: p?.deadline?.iso ?? "2026-12-19T23:59:59+05:30",
  bookingClosesLabel: p?.deadline?.label ?? "19 December",
} as const;

export function hackathonPhase(now: Date = new Date()): HackathonPhase {
  const t = now.getTime();
  if (t > new Date(hackathonEvent.end).getTime()) return "past";
  if (t > new Date(hackathonEvent.bookingCloses).getTime()) return "closed";
  return "open";
}
