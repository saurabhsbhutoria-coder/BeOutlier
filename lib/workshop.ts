/** Founders Workshop: registration is open until the workshop starts (content/programs.ts, event). */
import { getProgram } from "@/content/programs";

export function workshopOpen(now: Date = new Date()): boolean {
  const p = getProgram("workshop");
  return Boolean(p?.event && p.status !== "sold_out" && now.getTime() < new Date(p.event.start).getTime());
}
