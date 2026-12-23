"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { trackPurchase } from "@/lib/track";
import { paymentFor } from "@/content/site";

/** Shrink a photo on the phone before sending: longest side 1400 px, JPEG. Keeps uploads small on mobile data. */
async function compress(file: File): Promise<{ type: string; data: string; name: string }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new window.Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    const scale = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    return { type: "image/jpeg", data: dataUrl.split(",")[1] ?? "", name: "payment-screenshot.jpg" };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Step 3 of a paid booking (Hackathon, Founders Workshop), kept simple for parents (8 December 2026):
 * scan the QR or copy the UPI ID, pay, tick "I have paid", optionally attach
 * the payment screenshot, submit. The booking is already in the Sheet from
 * step 2; this marks it as paid (to verify) and emails any screenshot to the team.
 */
export function PaymentStep({
  leadId,
  programId,
  title,
  amount,
  amountLabel,
  studentName = "",
  idPrefix = "",
}: {
  leadId: string;
  programId: string;
  title: string;
  amount: number;
  amountLabel: string;
  studentName?: string;
  idPrefix?: string;
}) {
  const router = useRouter();
  const { upi, completePath } = paymentFor(programId);
  const fileRef = useRef<HTMLInputElement>(null);
  const [paid, setPaid] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shot, setShot] = useState<{ type: string; data: string; name: string; preview: string } | null>(null);
  const [shotError, setShotError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(upi.id);
    } catch {
      // Older browsers: select the text so a long press copies it
      const el = document.getElementById(`${idPrefix}upi-id`);
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(r);
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setShotError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setShotError("Please choose a photo or screenshot.");
      return;
    }
    try {
      const c = await compress(file);
      setShot({ ...c, preview: `data:${c.type};base64,${c.data}` });
    } catch {
      setShotError("That image could not be read. Try another screenshot, or skip this step.");
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!paid || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_id: leadId,
          paid: true,
          screenshot: shot ? { type: shot.type, data: shot.data, name: shot.name } : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        trackPurchase(programId, title, amount, leadId);
        try {
          sessionStorage.removeItem(`bo_pending_payment_${programId}`);
          sessionStorage.setItem("bo_last_payment", JSON.stringify({ leadId, student: studentName }));
        } catch {
          /* ignore */
        }
        router.push(completePath);
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6">
      <p className="text-lg font-semibold leading-snug">Pay {amountLabel} by UPI to confirm the seat.</p>
      <p className="mt-1 text-sm text-ink-muted">Your details are saved. The booking is confirmed once the payment is made.</p>

      {/* 1. Pay */}
      <div className="mt-5 rounded-2xl border border-ink/15 bg-linen p-4 sm:p-5">
        <p className="label !text-[11px] text-ink/60">Step 1 · Pay</p>
        <div className="mt-3 grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center">
          <div className="mx-auto w-full max-w-[200px] rounded-xl bg-white p-3 sm:max-w-none">
            <Image
              src={upi.qr}
              alt={`UPI QR code to pay ${amountLabel} to ${upi.id}`}
              width={752}
              height={752}
              className="h-auto w-full"
            />
            <p className="mt-2 text-center text-xs text-ink-muted">Scan with any UPI app</p>
          </div>
          <div>
            <p className="display text-4xl">{amountLabel}</p>
            <p className="mt-3 text-sm text-ink-muted">Can&apos;t scan? Copy the UPI ID and pay it in any UPI app.</p>
            <button
              type="button"
              onClick={copy}
              aria-label={`Copy the UPI ID ${upi.id}`}
              className={`mt-2 flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors ${
                copied ? "border-mint-deep bg-mint" : "border-ink bg-white hover:bg-mint/40"
              }`}
            >
              <span id={`${idPrefix}upi-id`} className="font-mono text-[15px] font-semibold break-all sm:text-base">
                {upi.id}
              </span>
              <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-sm font-semibold text-mint">
                {copied ? (
                  <>
                    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                      <path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="7" y="7" width="9" height="10" rx="2" />
                      <path d="M4 13V5a2 2 0 0 1 2-2h7" strokeLinecap="round" />
                    </svg>
                    Copy
                  </>
                )}
              </span>
            </button>
            <p className="sr-only" aria-live="polite">
              {copied ? "UPI ID copied" : ""}
            </p>
            <a
              href={upi.link}
              className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-sm font-semibold text-mint sm:hidden"
            >
              Open a UPI app to pay
            </a>
          </div>
        </div>
      </div>

      {/* 2. Screenshot, optional */}
      <div className="mt-3 rounded-2xl border border-ink/15 p-4 sm:p-5">
        <p className="label !text-[11px] text-ink/60">
          Step 2 · Payment screenshot <span className="text-ink/45">(optional)</span>
        </p>
        <p className="mt-2 text-sm text-ink-muted">It helps us confirm your seat faster.</p>
        <input ref={fileRef} id={`${idPrefix}payment-shot`} type="file" accept="image/*" className="sr-only" onChange={onFile} />
        {shot ? (
          <div className="mt-3 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.preview} alt="Your payment screenshot" className="h-20 w-auto rounded-lg border border-ink/15 object-cover" />
            <div className="flex flex-col gap-1 text-sm">
              <span className="font-semibold">Screenshot attached</span>
              <button
                type="button"
                onClick={() => {
                  setShot(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="w-fit underline underline-offset-2"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor={`${idPrefix}payment-shot`}
            className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-ink/40 px-4 text-sm font-semibold hover:border-ink"
          >
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M10 13V4M6 8l4-4 4 4M4 16h12" />
            </svg>
            Attach screenshot
          </label>
        )}
        {shotError ? <p className="mt-2 text-sm font-semibold text-[#b3261e]">{shotError}</p> : null}
      </div>

      {/* 3. Confirm */}
      <label
        htmlFor={`${idPrefix}paid`}
        className={`mt-3 flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 sm:p-5 ${paid ? "border-ink bg-mint/40" : "border-ink/20"}`}
      >
        <input
          id={`${idPrefix}paid`}
          type="checkbox"
          checked={paid}
          onChange={(e) => setPaid(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-[#25282A]"
        />
        <span>
          <span className="block font-semibold">I have paid {amountLabel}.</span>
          <span className="mt-0.5 block text-sm text-ink-muted">The booking is confirmed only once the payment reaches us.</span>
        </span>
      </label>

      <Button
        type="submit"
        variant="ink"
        size="lg"
        className="mt-4 w-full"
        disabled={!paid || status === "sending"}
        aria-busy={status === "sending"}
      >
        {status === "sending" ? "Sending" : "Submit my booking"}
      </Button>
      {!paid ? <p className="mt-2 text-center text-xs text-ink-muted">Tick the box above once you have paid.</p> : null}
      {status === "failed" ? (
        <p className="mt-3 text-sm font-semibold text-[#b3261e]" role="alert">
          That did not go through. Try again, or WhatsApp us your payment screenshot with booking {leadId}.
        </p>
      ) : null}
      <p className="mt-3 text-xs text-ink-muted">Booking reference: {leadId}</p>
    </form>
  );
}
