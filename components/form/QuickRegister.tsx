"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { feeText, getProgram } from "@/content/programs";
import { microcopy } from "@/content/microcopy";
import { paymentFor, site, whatsappLink } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { metaCookies, readAttribution } from "@/lib/attribution";
import { generateLeadId } from "@/lib/leadId";
import { errorMap, gradeOptions, quickSchema } from "@/lib/schema";
import { trackLead, trackPurchase } from "@/lib/track";
import { SelectField, TextField } from "./fields";

/** What this browser has typed and saved so far, so a trip to the UPI app never loses it. */
export const QUICK_DRAFT_KEY = "bo_quick_workshop";

type Values = { student_name: string; grade: string; parent_whatsapp: string };
const EMPTY: Values = { student_name: "", grade: "", parent_whatsapp: "" };
const f = microcopy.form;

const same = (a: Values, b: Values) =>
  a.student_name === b.student_name && a.grade === b.grade && a.parent_whatsapp === b.parent_whatsapp;

/**
 * Founders Workshop registration (23 December 2026): one screen, three fields, the ₹99 QR, one button.
 *
 * The details reach the Sheet as soon as the parent taps the UPI app button (or copies the UPI ID with
 * the fields filled), so a family that pays and never comes back is not lost. The last button saves them
 * if that has not happened yet, then marks the row as paid, to verify.
 */
export function QuickRegister() {
  const router = useRouter();
  const program = getProgram("workshop")!;
  const { upi, completePath } = paymentFor("workshop");
  const amount = program.fee.kind === "fixed" ? program.fee.amount : 0;
  const fee = feeText(program.fee) ?? "";
  const schema = useMemo(() => quickSchema(program), [program]);

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const leadId = useRef<string | null>(null);
  /** The details last sent under leadId, and the request that sent them */
  const sent = useRef<{ values: Values; done: Promise<boolean> } | null>(null);
  const tracked = useRef(false);
  const restored = useRef(false);

  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem(QUICK_DRAFT_KEY) ?? "null");
      if (d?.values) {
        setValues({ ...EMPTY, ...d.values });
        if (d.leadId) {
          leadId.current = d.leadId;
          if (d.saved) {
            sent.current = { values: { ...EMPTY, ...d.values }, done: Promise.resolve(true) };
            tracked.current = true;
          }
        }
      }
    } catch {
      /* ignore */
    }
    restored.current = true;
  }, []);

  const remember = (v: Values, saved: boolean) => {
    try {
      sessionStorage.setItem(QUICK_DRAFT_KEY, JSON.stringify({ values: v, leadId: leadId.current, saved }));
    } catch {
      /* ignore */
    }
  };

  const set = (k: keyof Values) => (v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
    if (restored.current) remember(next, Boolean(sent.current && same(sent.current.values, next)));
  };

  const check = (show: boolean): boolean => {
    const r = schema.pick({ student_name: true, grade: true, parent_whatsapp: true }).safeParse(values);
    if (r.success) return true;
    if (show) {
      const errs = errorMap(r.error);
      setErrors(errs);
      requestAnimationFrame(() => {
        const first = (["student_name", "grade", "parent_whatsapp"] as const).find((k) => errs[k]);
        if (first) formRef.current?.querySelector<HTMLElement>(`#reg-${first}`)?.focus();
      });
    }
    return false;
  };

  /** Save the details once. Changed details after a save go in under a new reference, so nothing typed is lost. */
  const save = (): Promise<boolean> => {
    if (sent.current && same(sent.current.values, values)) return sent.current.done;
    if (sent.current || !leadId.current) leadId.current = generateLeadId();
    const id = leadId.current;
    const v = { ...values };
    const attr = readAttribution();
    const cookies = metaCookies();
    remember(v, false);

    const done = (async () => {
      try {
        const res = await fetch("/api/apply", {
          method: "POST",
          keepalive: true, // finishes even when the phone switches to the UPI app
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...v,
            consent: true,
            program_id: "workshop",
            lead_id: id,
            page_url: window.location.href.slice(0, 1000),
            referrer: attr.referrer,
            utm_source: attr.utm_source,
            utm_medium: attr.utm_medium,
            utm_campaign: attr.utm_campaign,
            utm_content: attr.utm_content,
            utm_term: attr.utm_term,
            fbclid: attr.fbclid,
            fbp: cookies.fbp,
            fbc: cookies.fbc,
            company: honeypot,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          if (!tracked.current) {
            tracked.current = true;
            trackLead(program.id, program.title, id);
          }
          if (leadId.current === id) remember(v, true);
          return true;
        }
        if (res.status === 422 && data.fields) setErrors(data.fields);
        setMessage(res.status === 429 ? f.rateLimited : "");
      } catch {
        setMessage("");
      }
      // Failed: the next tap sends it again under the same reference
      if (leadId.current === id) sent.current = null;
      return false;
    })();
    sent.current = { values: v, done };
    return done;
  };

  const openUpi = () => {
    if (!check(true)) return;
    void save();
    // The reference travels as the payment note, so the team can match the payment
    window.location.href = upi.link.replace(/tn=[^&]*/, `tn=${encodeURIComponent(`Workshop ${leadId.current}`)}`);
  };

  const copy = async () => {
    if (check(false)) void save();
    try {
      await navigator.clipboard.writeText(upi.id);
    } catch {
      const el = document.getElementById("reg-upi-id");
      if (el) window.getSelection()?.selectAllChildren(el);
      return; // selected for a long press; do not claim it was copied
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !check(true)) return;
    setStatus("sending");
    setMessage("");
    if (await save()) {
      const id = leadId.current as string;
      try {
        const res = await fetch("/api/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lead_id: id, paid: true }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          trackPurchase(program.id, program.title, amount, id);
          try {
            sessionStorage.removeItem(QUICK_DRAFT_KEY);
            sessionStorage.setItem("bo_last_lead", JSON.stringify({ leadId: id, programId: program.id }));
            sessionStorage.setItem("bo_last_payment", JSON.stringify({ leadId: id, student: values.student_name }));
          } catch {
            /* ignore */
          }
          router.push(completePath);
          return;
        }
      } catch {
        /* shown below */
      }
    }
    setStatus("error");
  };

  const sending = status === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-2xl bg-white p-4 text-ink sm:p-6">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="reg-company">Company</label>
        <input id="reg-company" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_150px]">
        <TextField id="reg-student_name" label="Student name" value={values.student_name} onChange={set("student_name")} error={errors.student_name} autoComplete="off" maxLength={80} />
        <SelectField id="reg-grade" label="Grade" value={values.grade} onChange={set("grade")} options={gradeOptions(program)} placeholder={f.placeholders.select} error={errors.grade} />
        <div className="sm:col-span-2">
          <TextField id="reg-parent_whatsapp" label="Parent's WhatsApp number" value={values.parent_whatsapp} onChange={set("parent_whatsapp")} error={errors.parent_whatsapp} type="tel" inputMode="tel" autoComplete="tel-national" prefix="+91" maxLength={14} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[112px_1fr] items-center gap-4 rounded-xl bg-linen p-3 sm:grid-cols-[148px_1fr] sm:gap-5 sm:p-4">
        <Image src={upi.qr} alt={`UPI QR code to pay ${fee} to ${upi.id}`} width={752} height={752} sizes="148px" loading="eager" className="h-auto w-full rounded-lg bg-white p-1.5" />
        <div className="min-w-0">
          <p className="display text-3xl leading-none sm:text-4xl">Pay {fee}</p>
          <p className="mt-1.5 text-sm leading-snug text-ink-muted">Scan with any UPI app, or copy the UPI ID.</p>
          <button
            type="button"
            onClick={copy}
            aria-label={`Copy the UPI ID ${upi.id}`}
            className={`mt-2.5 flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors ${
              copied ? "border-mint-deep bg-mint" : "border-ink/30 bg-white hover:border-ink"
            }`}
          >
            <span id="reg-upi-id" className="min-w-0 font-mono text-xs font-semibold break-all sm:text-sm">{upi.id}</span>
            <span className="shrink-0 text-sm font-semibold underline underline-offset-2">{copied ? "Copied" : "Copy"}</span>
          </button>
          <p className="sr-only" aria-live="polite">{copied ? "UPI ID copied" : ""}</p>
        </div>
        <Button type="button" variant="ghost" onClick={openUpi} className="col-span-2 w-full sm:hidden">
          Pay {fee} in a UPI app
        </Button>
      </div>

      <Button type="submit" variant="ink" size="lg" className="mt-4 w-full" disabled={sending} aria-busy={sending}>
        {sending ? "Reserving your spot" : `I have paid ${fee}. Reserve my spot`}
      </Button>

      {status === "error" ? (
        <p className="mt-3 text-sm font-semibold text-[#b3261e]" role="alert">
          {message || "That did not go through. Tap the button again."}{" "}
          <a
            href={whatsappLink(`Hi BeOutlier. I am registering ${values.student_name || "my child"} for the Founders Workshop and the form did not go through.`)}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2"
          >
            Or WhatsApp us on {site.whatsapp.display}
          </a>
          .
        </p>
      ) : null}

      <p className="mt-3 text-xs leading-snug text-ink-muted">
        For parents and guardians. When you copy the UPI ID, pay or reserve here, you agree to us saving these details and contacting you about the
        workshop.{" "}
        <Link href="/privacy" target="_blank" className="underline underline-offset-2">
          {f.privacyLink}
        </Link>
        . No refunds once a seat is confirmed.
      </p>
    </form>
  );
}
