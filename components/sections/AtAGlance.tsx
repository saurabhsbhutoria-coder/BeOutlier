/**
 * "At a glance": the program's facts as plain rows (17 December 2026), so a parent,
 * Google or an AI answer engine can read the whole program in five seconds.
 * Same pattern as InfoTable. Plain text only; every value comes from content files.
 */
import { longDate } from "@/content/seo";

export interface GlanceRow {
  label: string;
  value: string;
}

export function AtAGlance({
  rows,
  updated,
  tone = "dark",
  title = "At a glance",
}: {
  rows: GlanceRow[];
  /** ISO date, e.g. "2026-12-17": shown as "Last updated 17 December 2026" */
  updated?: string;
  tone?: "dark" | "light";
  title?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={dark ? "text-white" : "text-ink"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className={`label flex items-center gap-2.5 ${dark ? "text-mint" : "text-ink"}`}>
          <span className="dot" aria-hidden="true" />
          {title}
        </h2>
        {updated ? (
          <p className={`text-sm ${dark ? "text-white/55" : "text-ink-muted"}`}>
            Last updated <time dateTime={updated}>{longDate(updated)}</time>
          </p>
        ) : null}
      </div>
      <dl className={`mt-4 grid border-t sm:grid-cols-2 sm:gap-x-10 ${dark ? "border-white/30" : "border-ink"}`}>
        {rows.map((r) => (
          <div
            key={r.label}
            className={`grid grid-cols-[7.5rem_1fr] gap-4 border-b py-3 sm:grid-cols-[8.5rem_1fr] ${dark ? "border-white/15" : "border-ink/20"}`}
          >
            <dt className={`label pt-0.5 ${dark ? "text-white/60" : "text-ink/70"}`}>{r.label}</dt>
            <dd className="text-[15px] leading-snug font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
