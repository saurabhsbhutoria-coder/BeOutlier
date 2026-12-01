import { NextResponse, type NextRequest } from "next/server";
import { allow } from "@/lib/rateLimit";
import { istTimestamp } from "@/lib/format";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/**
 * Step 3 of the hackathon booking: the parent says they paid by UPI and gives
 * the 12 digit UPI reference. It is written to that booking's row in the Sheet
 * (notes) and the team is emailed to match it against the payment. The status
 * stays as it is until the team marks the row Paid.
 */
export async function POST(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (!allow(ip)) return json(429, { ok: false, error: "rate_limited" });

  let body: { lead_id?: unknown; utr?: unknown };
  try {
    const text = await req.text();
    if (text.length > 1000) return json(413, { ok: false, error: "too_large" });
    body = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }

  const leadId = String(body.lead_id ?? "");
  const utr = String(body.utr ?? "").replace(/\s+/g, "");
  if (!/^BO-\d{6}-[A-Z2-7]{6}$/.test(leadId)) return json(400, { ok: false, error: "bad_lead_id" });
  if (!/^\d{12}$/.test(utr)) return json(422, { ok: false, error: "bad_utr" });

  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();
  if (!url || !secret) {
    console.error("PAYMENT_NOT_FORWARDED missing APPS_SCRIPT_URL or APPS_SCRIPT_SECRET", leadId, utr);
    return json(502, { ok: false, error: "not_configured" });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, action: "payment", lead_id: leadId, utr, submitted_at_ist: istTimestamp() }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const data = JSON.parse(await res.text());
    if (data && data.ok === true) return json(200, { ok: true });
    console.error("PAYMENT_FORWARD_FAILED", leadId, utr, data?.error);
    return json(502, { ok: false, error: String(data?.error ?? "failed") });
  } catch (err) {
    console.error("PAYMENT_FORWARD_ERROR", leadId, utr, String(err));
    return json(502, { ok: false, error: "failed" });
  }
}
