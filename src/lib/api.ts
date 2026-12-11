export type Lead = {
  fullName: string;
  email: string;
  /** E.164, e.g. +201001234567 */
  phone: string;
  /** Optional: doctor | dentistry | pharmacy | nursing | allied-health | others */
  specialty: string;
};

/**
 * Frontend-only stub. Replace the body with a real request
 * (e.g. `fetch(process.env.NEXT_PUBLIC_LEADS_ENDPOINT, { method: "POST", ... })`)
 * once a backend / CRM endpoint exists. Throw to surface the error state in the form.
 */
export async function submitLead(lead: Lead): Promise<void> {
  void lead;
  await new Promise((r) => setTimeout(r, 700));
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
