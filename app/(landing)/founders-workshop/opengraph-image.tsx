import { ogCard, ogSize } from "@/lib/og";

export const alt = "Founders Workshop. Be the founder for one morning.";
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return ogCard({ eyebrow: "FOUNDERS WORKSHOP · SATURDAY 9 JANUARY · KANDIVALI", lines: ["BE THE FOUNDER.", "FOR ONE MORNING."], dark: true });
}
