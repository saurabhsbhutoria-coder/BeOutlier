"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "./fields";
import { trackPurchase } from "@/lib/track";
import { hackathonUpi } from "@/content/site";

/**
 * Step 3 of the hackathon booking: pay by UPI, then give the 12 digit UPI
 * reference so BeOutlier can match the payment. The booking itself is already
 * in the Sheet (saved at step 2); this only adds the reference to that row.
 * The booking is complete when the reference is in.
 */
export function PaymentStep({
  leadId,
  programId,
  title,
  amount,
  amountLabel,
  idPrefix = "",
}: {
  leadId: string;
  programId: string;
  title: string;
  amount: number;
  amountLabel: string;
  idPrefix?: string;
}) {
  const router = useRouter();
  const [utr, setUtr] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hackathonUpi.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the ID is on screen to copy by hand */
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ref = utr.replace(/\s+/g, "");
    if (!/^\d{12}$/.test(ref)) {
      setError("Enter the 12 digit UPI reference number from your payment app.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead_id: leadId, utr: ref }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        trackPurchase(programId, title, amount, leadId);
        try {
          sessionStorage.removeItem(`bo_pending_payment_${programId}`);
          sessionStorage.setItem("bo_last_payment", JSON.stringify({ leadId, utr: ref }));
        } catch {
          /* ignore */
        }
        router.push(`/hackathon/complete`);
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6">
      <p className="text-lg font-semibold leading-snug">Pay {amountLabel} by UPI to complete the booking.</p>
      <p className="mt-1 text-sm text-ink-muted">Your details are saved. The seat is booked once the payment is made.</p>

      <div className="mt-5 grid gap-5 rounded-2xl border border-ink/15 bg-linen p-4 sm:grid-cols-[200px_1fr] sm:items-center sm:p-5">
        <div className="mx-auto w-full max-w-[220px] rounded-xl bg-white p-3 sm:max-w-none">
          <Image
            src={hackathonUpi.qr}
            alt={`UPI QR code to pay ${amountLabel} to ${hackathonUpi.id}`}
            width={752}
            height={752}
            className="h-auto w-full"
          />
        </div>
        <div>
          <p className="label text-ink/60">Scan with any UPI app</p>
          <p className="display mt-2 text-4xl">{amountLabel}</p>
          <p className="label mt-4 text-ink/60">Or pay to the UPI ID</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <code className="rounded-lg bg-white px-3 py-2 text-[15px] font-semibold break-all">{hackathonUpi.id}</code>
            <button
              type="button"
              onClick={copy}
              className="rounded-lg border border-ink/25 px-3 py-2 text-sm font-semibold transition-colors hover:border-ink"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <a
            href={hackathonUpi.link}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-sm font-semibold text-mint sm:hidden"
          >
            Open a UPI app to pay
          </a>
          <p className="mt-3 text-xs leading-snug text-ink-muted sm:hidden">
            On this phone? Tap the button, or save the QR and open it from your UPI app&apos;s scanner.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <TextField
          id={`${idPrefix}utr`}
          label="UPI reference number"
          value={utr}
          onChange={(v) => {
            setUtr(v.replace(/[^\d\s]/g, ""));
            if (error) setError("");
          }}
          error={error}
          hint="After paying, your UPI app shows a 12 digit number called UPI Ref No, UTR or transaction ID."
          inputMode="numeric"
          autoComplete="off"
          maxLength={16}
          placeholder="12 digits"
        />
        <Button type="submit" variant="ink" size="lg" className="w-full" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending" : "I have paid. Complete my booking"}
        </Button>
        {status === "failed" ? (
          <p className="text-sm font-semibold text-[#b3261e]" role="alert">
            That did not go through. Try again, or WhatsApp us the reference number with booking {leadId}.
          </p>
        ) : null}
        <p className="text-xs text-ink-muted">Booking reference: {leadId}</p>
      </div>
    </form>
  );
}
