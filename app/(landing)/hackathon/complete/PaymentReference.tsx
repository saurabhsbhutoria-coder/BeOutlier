"use client";

import { useEffect, useState } from "react";

/** The booking reference and UPI reference just submitted, if this browser has them. */
export function PaymentReference() {
  const [ref, setRef] = useState<{ leadId: string; utr: string } | null>(null);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("bo_last_payment");
      if (raw) {
        const d = JSON.parse(raw);
        if (d.leadId) setRef({ leadId: d.leadId, utr: d.utr ?? "" });
      }
    } catch {
      /* ignore */
    }
  }, []);
  if (!ref) return null;
  return (
    <dl className="mt-10 grid max-w-xl gap-3 sm:grid-cols-2">
      <div className="rounded-2xl bg-white/60 px-5 py-4">
        <dt className="label text-ink/60">Booking reference</dt>
        <dd className="mt-1 font-mono text-lg font-semibold">{ref.leadId}</dd>
      </div>
      {ref.utr ? (
        <div className="rounded-2xl bg-white/60 px-5 py-4">
          <dt className="label text-ink/60">UPI reference</dt>
          <dd className="mt-1 font-mono text-lg font-semibold">{ref.utr}</dd>
        </div>
      ) : null}
    </dl>
  );
}
