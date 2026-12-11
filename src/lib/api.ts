export type Lead = {
  fullName: string;
  email: string;
  /** E.164, e.g. +201001234567 */
  phone: string;
  /** Optional: doctor | dentistry | pharmacy | nursing | allied-health | others */
  specialty: string;
  /** Which program the form belongs to. Defaults to the CIC prep course. */
  program?: "cic" | "diploma-ic";
  /** Honeypot – must stay empty (bots fill it). */
  website?: string;
};

/** n8n "CIC Automation" intake webhook (stores the lead, then starts the WhatsApp + email follow-up). */
const LEADS_ENDPOINT =
  process.env.NEXT_PUBLIC_LEADS_ENDPOINT ?? "https://n8n.medicova.net/webhook/cic-lead-k7q2m9";

function trackingParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const out: Record<string, string> = { source: window.location.pathname };
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const v = q.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/** Sends the lead to the CIC Automation webhook. Throws so the form shows its error state. */
export async function submitLead(lead: Lead): Promise<void> {
  const res = await fetch(LEADS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ program: "cic", ...lead, ...trackingParams() }),
  });
  if (!res.ok) throw new Error(`Lead submit failed: ${res.status}`);
}

export type ContactMessage = {
  fullName: string;
  email: string;
  /** E.164 */
  phone: string;
  message: string;
};

/** Frontend-only stub – replace with a real endpoint (see `submitLead`). */
export async function submitContact(msg: ContactMessage): Promise<void> {
  void msg;
  await new Promise((r) => setTimeout(r, 700));
}
