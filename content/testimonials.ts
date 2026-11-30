/**
 * Written parent testimonials for the Robotics Hackathon page.
 *
 * Only real words from real parents, with their permission to use their name
 * and their child's name (CLAUDE.md section 2: every claim must be true).
 * Never write, edit into, or invent a quote. While this list is empty the
 * section does not show at all.
 *
 * Example of the shape (not a real quote):
 *   { quote: "...", parent: "First name and surname", child: "Child's first name", detail: "Grade 9, Chembur" }
 */
export interface Testimonial {
  /** The parent's own words, lightly trimmed for length only */
  quote: string;
  /** How the parent agreed to be named, e.g. "Priya S." */
  parent: string;
  /** The child's first name, with the parent's permission */
  child: string;
  /** Optional context, e.g. "Grade 9, Chembur" */
  detail?: string;
}

export const hackathonTestimonials: Testimonial[] = [];
