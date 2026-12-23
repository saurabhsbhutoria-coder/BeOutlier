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

const FIELDS = ["student_name", "age", "grade", "school", "parent_name", "parent_whatsapp", "parent_email"] as const;
type Field = (typeof FIELDS)[number];
type Values = Record<Field, string>;
const EMPTY: Values = { student_name: "", age: "", grade: "", school: "", parent_name: "", parent_whatsapp: "", parent_email: "" };
const f = microcopy.form;

const same = (a: Values, b: Values) => FIELDS.every((k) => a[k] === b[k]);

/**
 * Founders Workshop registration (23 December 2026): seven details, then the ₹99 payment, in one window.
 *
 * "Continue to payment" saves the details to the Sheet, so a family that pays and never comes back is not
 * lost. "I have paid" marks that row as paid, to verify. The payment confirms the registration.
 */
export function QuickRegister() {
  const router = useRouter();
  const program = getProgram("workshop")!;
  const { upi, completePath } = paymentFor("workshop");
  const amount = program.fee.kind === "fixed" ? program.fee.amount : 0;
  const fee = feeText(program.fee) ?? "";
  const schema = useMemo(() => quickSchema(program), [program]);

  const [step, setStep] = useState<"details" | "payment">("details");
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
            setStep("payment");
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

  const set = (k: Field) => (v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
    if (restored.current) remember(next, Boolean(sent.current && same(sent.current.values, next)));
  };

  const focusFirst = (errs: Record<string, string>) =>
    requestAnimationFrame(() => {
      const first = FIELDS.find((k) => errs[k]);
      if (first) formRef.current?.querySelector<HTMLElement>(`#reg-${first}`)?.focus();
    });

  const check = (): boolean => {
    const r = schema
      .pick({ student_name: true, age: true, grade: true, school: true, parent_name: true, parent_whatsapp: true, parent_email: true })
      .safeParse(values);
    if (r.success) return true;
    const errs = errorMap(r.error);
    setErrors(errs);
    focusFirst(errs);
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
          keepalive: true, // finishes even if the phone switches away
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
        if (res.status === 422 && data.fields) {
          setErrors(data.fields);
          focusFirst(data.fields);
        }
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
    // The reference travels as the payment note, so the team can match the payment
    window.location.href = upi.link.replace(/tn=[^&]*/, `tn=${encodeURIComponent(`Workshop ${leadId.current}`)}`);
  };

  const copy = async () => {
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
    if (status === "sending") return;
    if (step === "details") {
      if (!check()) return;
      setStatus("sending");
      setMessage("");
      const ok = await save();
      setStatus(ok ? "idle" : "error");
      if (ok) {
        setStep("payment");
        formRef.current?.closest("dialog")?.scrollTo({ top: 0 });
      }
      return;
    }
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

      <p className="label mb-4 !text-[11px] text-ink-muted" aria-live="polite">
        {step === "details" ? "1 of 2 · Your details" : "2 of 2 · Payment"}
      </p>

      {step === "details" ? (
      <div className="grid grid-cols-2 gap-x-3 gap-y-3.5 sm:gap-x-4">
        <div className="col-span-2">
          <TextField id="reg-student_name" label="Student's full name" value={values.student_name} onChange={set("student_name")} error={errors.student_name} autoComplete="off" maxLength={80} />
        </div>
        <SelectField id="reg-grade" label="Grade" value={values.grade} onChange={set("grade")} options={gradeOptions(program)} placeholder={f.placeholders.select} error={errors.grade} />
        <TextField id="reg-age" label="Age" value={values.age} onChange={(v) => set("age")(v.replace(/\D/g, "").slice(0, 2))} error={errors.age} inputMode="numeric" autoComplete="off" />
        <div className="col-span-2">
          <TextField id="reg-school" label="School" value={values.school} onChange={set("school")} error={errors.school} autoComplete="off" maxLength={120} />
        </div>
        <div className="col-span-2">
          <TextField id="reg-parent_name" label="Parent's full name" value={values.parent_name} onChange={set("parent_name")} error={errors.parent_name} autoComplete="name" maxLength={80} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <TextField id="reg-parent_whatsapp" label="Phone number (WhatsApp)" value={values.parent_whatsapp} onChange={set("parent_whatsapp")} error={errors.parent_whatsapp} type="tel" inputMode="tel" autoComplete="tel-national" prefix="+91" maxLength={14} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <TextField id="reg-parent_email" label="Email" value={values.parent_email} onChange={set("parent_email")} error={errors.parent_email} type="email" inputMode="email" autoComplete="email" maxLength={120} />
        </div>
      </div>
      ) : (
        <>
          <p className="text-lg leading-snug font-semibold">Pay {fee} to confirm the registration.</p>
          <p className="mt-1 text-sm text-ink-muted">
            {values.student_name.trim()}, {values.grade}.{" "}
            <button type="button" onClick={() => { setStep("details"); setStatus("idle"); }} className="underline underline-offset-2">
              Edit details
            </button>
          </p>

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
        </>
      )}

      <Button type="submit" variant="ink" size="lg" className="mt-4 w-full" disabled={sending} aria-busy={sending}>
        {step === "details" ? (sending ? "Saving" : "Continue to payment") : sending ? "Reserving your spot" : `I have paid ${fee}. Reserve my spot`}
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
        {step === "details" ? (
          <>
            For parents and guardians. By continuing, you agree to us saving these details and contacting you about the workshop.{" "}
            <Link href="/privacy" target="_blank" className="underline underline-offset-2">
              {f.privacyLink}
            </Link>
            .
          </>
        ) : (
          "The registration is confirmed once the payment reaches us. No refunds once a seat is confirmed."
        )}
      </p>
    </form>
  );
}
