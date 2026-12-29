/**
 * Copies every application to the sales CRM (sales.beoutlier.in) as it arrives.
 * The Google Sheet stays exactly as it is. If the CRM is down, the parent never notices
 * and the lead is still in the Sheet.
 */
export async function sendToCrm(payload: { action?: "payment"; lead: Record<string, string> }): Promise<void> {
  const url = process.env.CRM_URL?.trim().replace(/\/$/, "");
  const secret = process.env.CRM_SECRET?.trim();
  if (!url || !secret) return;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(`${url}/api/hook/website`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-crm-secret": secret },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      if (res.ok) return;
      console.warn("CRM_FORWARD_RETRY", payload.lead.lead_id, res.status);
    } catch (err) {
      console.warn("CRM_FORWARD_RETRY", payload.lead.lead_id, String(err));
    }
  }
  console.error("CRM_FORWARD_FAILED", payload.lead.lead_id);
}
