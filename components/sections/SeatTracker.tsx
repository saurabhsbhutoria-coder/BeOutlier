"use client";

import { useEffect, useState } from "react";

type Seats = { filled: number; total: number; left: number };

/** Whole days left until the deadline, counted in IST; 0 on the last day, negative once it has passed. */
function daysLeft(iso: string): number {
  const end = new Date(iso).getTime();
  const now = Date.now();
  if (now > end) return -1;
  return Math.floor((end - now) / 86_400_000);
}

/**
 * Seats filled (from the booking forms in the Sheet, via /api/seats) and the
 * booking deadline with a day countdown. Until the count loads, or if it
 * cannot load, only the deadline and the seat total show.
 */
export function SeatTracker({
  total,
  deadline,
  tone = "dark",
  className = "",
}: {
  total: number;
  deadline: { iso: string; label: string };
  tone?: "dark" | "light";
  className?: string;
}) {
  const [seats, setSeats] = useState<Seats | null>(null);
  const [days, setDays] = useState<number | null>(null);
  const dark = tone === "dark";

  useEffect(() => {
    setDays(daysLeft(deadline.iso));
    let alive = true;
    fetch("/api/seats")
      .then((r) => r.json())
      .then((d) => {
        if (alive && d && d.ok) setSeats({ filled: d.filled, total: d.total, left: d.left });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [deadline.iso]);

  const pct = seats ? Math.max(3, Math.round((seats.filled / seats.total) * 100)) : 0;
  const closed = days !== null && days < 0;
  const dayLine =
    days === null ? null : closed ? "Booking has closed" : days === 0 ? "Last day to book" : `${days} ${days === 1 ? "day" : "days"} to go`;

  return (
    <div
      className={`grid gap-5 rounded-[22px] p-5 sm:grid-cols-[1.4fr_1fr] sm:items-center sm:gap-8 sm:p-7 ${
        dark ? "border border-white/15 bg-white/[0.06] text-white" : "bg-ink text-white"
      } ${className}`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <p className="label text-mint">Seats</p>
          <p className="text-sm text-white/70" aria-live="polite">
            {seats ? `${seats.left} of ${seats.total} left` : "Booking is open"}
          </p>
        </div>
        <p className="display mt-2 text-4xl sm:text-5xl">
          {seats ? (
            <>
              {seats.filled} <span className="text-white/45">/ {seats.total}</span> <span className="text-2xl sm:text-3xl">filled</span>
            </>
          ) : (
            <>{total} seats</>
          )}
        </p>
        {seats ? (
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
            <div className="h-full rounded-full bg-mint transition-[width] duration-1000 ease-out" style={{ width: `${pct}%` }} />
          </div>
        ) : (
          <p className="mt-2 text-sm text-white/70">One robot per student. The full kit is yours to keep.</p>
        )}
      </div>
      <div className="border-t border-white/15 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
        <p className="label text-mint">Booking closes</p>
        <p className="display mt-2 text-4xl sm:text-5xl">{deadline.label}</p>
        {dayLine ? <p className="mt-2 text-sm text-white/70">{dayLine}</p> : null}
      </div>
    </div>
  );
}
