"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { workshopUpi as upi } from "@/content/site";

type Copied = "id" | "phone" | null;

/**
 * Copies text. Instagram's and Facebook's own browsers can refuse the modern clipboard, so there is a
 * second way. The helper field goes inside host, because everything outside an open dialog cannot be focused.
 */
async function copyText(text: string, host: HTMLElement | null): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.readOnly = true;
    el.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    (host ?? document.body).appendChild(el);
    el.select();
    el.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      /* ok stays false */
    }
    el.remove();
    return ok;
  }
}

/** Each app's own link, so the parent lands in the app they use. The last one lets the phone choose. */
const APPS = [
  { name: "Google Pay", base: "tez://upi/pay" },
  { name: "PhonePe", base: "phonepe://pay" },
  { name: "Paytm", base: "paytmmp://pay" },
  { name: "Other UPI app", base: "upi://pay" },
] as const;

/**
 * Ways to pay the Founders Workshop fee (rebuilt 2 January 2027, after parents could not pay).
 *
 * Two things outside our control can stop an app button: Instagram's and Facebook's browsers may not open
 * the app, and UPI apps may decline a link that pays a personal UPI ID. So every app button also copies the
 * phone number, and the next step is shown as soon as one is tapped. Paying the number or the UPI ID by hand
 * works in every UPI app.
 */
export function UpiPay({ fee, reference }: { fee: string; reference: string | null }) {
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [copied, setCopied] = useState<Copied>(null);
  const [tried, setTried] = useState(false);
  const [numberReady, setNumberReady] = useState(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The reference travels as the payment note, so the team can match the payment
  const query = upi.link.split("?")[1].replace(/tn=[^&]*/, `tn=${encodeURIComponent(reference ? `Workshop ${reference}` : "Founders Workshop")}`);

  const copy = async (what: "id" | "phone") => {
    const ok = await copyText(what === "id" ? upi.id : upi.phone.digits, box.current);
    if (!ok) {
      // Select it for a long press; do not claim it was copied
      const el = document.getElementById(`reg-upi-${what}`);
      if (el) window.getSelection()?.selectAllChildren(el);
      return;
    }
    setNumberReady(what === "phone");
    setCopied(what);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 2500);
  };

  const onApp = () => {
    setTried(true);
    void copyText(upi.phone.digits, box.current).then(setNumberReady);
  };

  const rows = [
    { what: "id", label: "UPI ID", text: upi.id },
    { what: "phone", label: "Phone number", text: upi.phone.display },
  ] as const;

  return (
    <div ref={box} className="mt-4 rounded-xl bg-linen p-3 sm:grid sm:grid-cols-[148px_1fr] sm:items-center sm:gap-5 sm:p-4">
      <div className="sm:hidden">
        <p className="font-semibold">Tap your app. {fee} is filled in.</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {APPS.map((a) => (
            <a
              key={a.name}
              href={`${a.base}?${query}`}
              onClick={onApp}
              className="grid min-h-12 place-items-center rounded-lg border border-ink bg-white px-2 text-center text-[15px] font-semibold active:bg-mint"
            >
              {a.name}
            </a>
          ))}
        </div>
        <div aria-live="polite">
          {tried ? (
            <p className="mt-2 rounded-lg bg-mint p-3 text-sm leading-snug">
              <strong>App did not open, or said no?</strong> Open it yourself, choose pay to a phone number, and{" "}
              {numberReady ? "paste. The number is already copied." : `enter ${upi.phone.display}.`} Pay {fee}.
            </p>
          ) : null}
        </div>
      </div>

      <div className="hidden sm:block">
        <Image src={upi.qr} alt={`UPI QR code to pay ${fee} to ${upi.id}`} width={752} height={752} sizes="148px" loading="eager" className="h-auto w-full rounded-lg bg-white p-1.5" />
      </div>

      <div className="mt-4 min-w-0 sm:mt-0">
        <p className="display hidden text-4xl leading-none sm:block">Pay {fee}</p>
        <p className="text-sm leading-snug font-semibold sm:mt-1.5 sm:font-normal sm:text-ink-muted">
          <span className="sm:hidden">Or copy one of these and pay {fee} in any UPI app.</span>
          <span className="hidden sm:inline">Scan with any UPI app, or pay to the UPI ID or phone number.</span>
        </p>
        {rows.map((r) => (
          <button
            key={r.what}
            type="button"
            onClick={() => copy(r.what)}
            aria-label={`Copy the ${r.what === "id" ? "UPI ID" : "phone number"} ${r.text}`}
            className={`mt-2 flex min-h-12 w-full items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-left transition-colors ${
              copied === r.what ? "border-mint-deep bg-mint" : "border-ink/30 bg-white hover:border-ink"
            }`}
          >
            <span className="min-w-0">
              <span className="block text-xs text-ink-muted">{r.label}</span>
              <span id={`reg-upi-${r.what}`} className="block text-[13px] leading-tight font-semibold break-all min-[360px]:text-[15px]">{r.text}</span>
            </span>
            <span className="shrink-0 text-sm font-semibold underline underline-offset-2">{copied === r.what ? "Copied" : "Copy"}</span>
          </button>
        ))}
        <p className="sr-only" aria-live="polite">
          {copied === "id" ? "UPI ID copied" : copied === "phone" ? "Phone number copied" : ""}
        </p>
      </div>

      <details className="mt-3 sm:hidden">
        <summary className="cursor-pointer py-1.5 text-sm underline underline-offset-2">Paying from another phone? Show the QR</summary>
        <Image src={upi.qr} alt={`UPI QR code to pay ${fee} to ${upi.id}`} width={752} height={752} sizes="200px" className="mx-auto mt-2 h-auto w-50 rounded-lg bg-white p-1.5" />
      </details>
    </div>
  );
}
