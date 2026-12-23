"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

function useLastBooking() {
  const [b, setB] = useState<{ leadId: string; student: string } | null>(null);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("bo_last_payment");
      if (raw) {
        const d = JSON.parse(raw);
        if (d.leadId) setB({ leadId: d.leadId, student: String(d.student ?? "").trim() });
      }
    } catch {
      /* ignore */
    }
  }, []);
  return b;
}

/** The booking reference just submitted, if this browser has it. */
export function PaymentReference({ label = "Booking reference" }: { label?: string }) {
  const b = useLastBooking();
  if (!b) return null;
  return (
    <div className="mt-10 inline-flex flex-col rounded-2xl bg-white/60 px-5 py-4">
      <span className="label text-ink/60">{label}</span>
      <span className="mt-1 font-mono text-lg font-semibold">{b.leadId}</span>
    </div>
  );
}

/** A WhatsApp message the family can forward to friends, with the student's name for the referral. */
export function ShareWithFriends() {
  const b = useLastBooking();
  const first = b?.student ? b.student.split(" ")[0] : "";
  const page = `${site.url}/hackathon`;
  const text = first
    ? `${first} just booked a seat at the BeOutlier Robotics and AI Hackathon, 26 and 27 December in Chembur. Every student builds their own robot and keeps the full kit. Book here: ${page} and add "${b?.student}" under "Referred by".`
    : `Join me at the BeOutlier Robotics and AI Hackathon, 26 and 27 December in Chembur. Every student builds their own robot and keeps the full kit. Book here: ${page}`;
  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-ink px-5 font-semibold text-mint transition-transform hover:-translate-y-0.5"
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3 4.6c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.8 1 1.5 1.7 2 .5.4 1.1.7 1.6.9.2.1.4 0 .5-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .5-.1 1.1-.5 1.5-.5.5-1.3.8-2 .7-1.2-.2-2.4-.7-3.4-1.4a9 9 0 0 1-2.9-3.4c-.4-.8-.5-1.7-.2-2.5.2-.5.5-.9.9-1.1.1-.2.4-.2.5-.2Z"
        />
      </svg>
      Share with friends on WhatsApp
    </a>
  );
}
