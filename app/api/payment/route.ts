import { NextResponse, after, type NextRequest } from "next/server";
import { allow } from "@/lib/rateLimit";
import { istTimestamp } from "@/lib/format";
import { sendToCrm } from "@/lib/crm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** A screenshot is shrunk on the phone first; this is a generous ceiling for the base64 text. */
const MAX_SHOT = 3_000_000;
const SHOT_TYPES = ["image/jpeg", "image/png", "image/webp"];

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/**
 * Step 3 of the hackathon booking (simplified 8 December 2026): the parent
 * ticks "I have paid" and may attach the payment screenshot. The booking's row
 * in the Sheet is marked "paid, to verify" and the team is emailed, with the
 * screenshot attached when there is one. The status stays as it is until the
 * team checks the UPI app and marks the row Paid.
 */
export async function POST(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (!allow(ip)) return json(429, { ok: false, error: "rate_limited" });

  let body: { lead_id?: unknown; paid?: unknown; screenshot?: { type?: unknown; data?: unknown; name?: unknown } };
  try {
    const text = await req.text();
    if (text.length > MAX_SHOT + 2000) return json(413, { ok: false, error: "too_large" });
    body = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }

  const leadId = String(body.lead_id ?? "");
  if (!/^BO-\d{6}-[A-Z2-7]{6}$/.test(leadId)) return json(400, { ok: false, error: "bad_lead_id" });
  if (body.paid !== true) return json(422, { ok: false, error: "not_marked_paid" });

  let screenshot: { type: string; data: string; name: string } | undefined;
  if (body.screenshot) {
    const type = String(body.screenshot.type ?? "");
    const data = String(body.screenshot.data ?? "");
    if (!SHOT_TYPES.includes(type) || !/^[A-Za-z0-9+/=]+$/.test(data) || data.length > MAX_SHOT) {
      return json(422, { ok: false, error: "bad_screenshot" });
    }
    screenshot = { type, data, name: `payment-${leadId}.jpg` };
  }

  after(() => sendToCrm({ action: "payment", lead: { lead_id: leadId } }));

  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();
  if (!url || !secret) {
    console.error("PAYMENT_NOT_FORWARDED missing APPS_SCRIPT_URL or APPS_SCRIPT_SECRET", leadId);
    return json(502, { ok: false, error: "not_configured" });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, action: "payment", lead_id: leadId, paid: true, screenshot, submitted_at_ist: istTimestamp() }),
      redirect: "follow",
      signal: AbortSignal.timeout(25000),
      cache: "no-store",
    });
    const data = JSON.parse(await res.text());
    if (data && data.ok === true) return json(200, { ok: true });
    console.error("PAYMENT_FORWARD_FAILED", leadId, data?.error);
    return json(502, { ok: false, error: String(data?.error ?? "failed") });
  } catch (err) {
    console.error("PAYMENT_FORWARD_ERROR", leadId, String(err));
    return json(502, { ok: false, error: "failed" });
  }
}
