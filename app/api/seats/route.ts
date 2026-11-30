import { NextResponse } from "next/server";
import { getProgram } from "@/content/programs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Seats filled for the hackathon, from the booking forms in the Google Sheet
 * (Apps Script action "count"). Cached for a minute at the edge and in memory,
 * so a busy ad never hammers the Sheet. On any error the page simply hides the count.
 */
let memo: { at: number; filled: number } | null = null;
const TTL = 60_000;

async function countFromSheet(): Promise<number | null> {
  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();
  if (!url || !secret) return null;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, action: "count" }),
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const data = JSON.parse(await res.text());
    return data && data.ok === true && Number.isFinite(data.count) ? Number(data.count) : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const p = getProgram("hackathon");
  const total = p?.seats.total ?? null;
  if (!total) return NextResponse.json({ ok: false }, { status: 404 });

  let filled = memo && Date.now() - memo.at < TTL ? memo.filled : null;
  if (filled === null) {
    const n = await countFromSheet();
    if (n === null) {
      return NextResponse.json({ ok: false, total }, { headers: { "Cache-Control": "public, s-maxage=30" } });
    }
    filled = n;
    memo = { at: Date.now(), filled };
  }
  // Offline applications (content/programs.ts, seats.offline) are added to the forms in the Sheet.
  filled = Math.min(filled + (p?.seats.offline ?? 0), total);
  return NextResponse.json(
    { ok: true, filled, total, left: total - filled },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
