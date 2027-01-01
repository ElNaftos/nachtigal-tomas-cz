import "server-only";
import { createHmac } from "node:crypto";
import { LEAD_EMAIL, LEAD_TYPES, type Lead } from "./lead";

/**
 * Kam poptávka odejde. Nic z toho není povinné:
 *   RESEND_API_KEY      e-mail přes Resend (tarif zdarma), příjemce LEAD_TO, odesílatel LEAD_FROM
 *   LEAD_WEBHOOK_URL    vlastní adresa, příprava pro Ústřednu; podpis v x-tn-signature podle LEAD_WEBHOOK_SECRET
 *   LEAD_DRY_RUN=1      zkušební režim: všechno se ověří, nic se neodešle
 * Bez nastavení stránka připraví zprávu do poštovního programu návštěvníka.
 */
export type DeliveryMode = "send" | "test" | "mailto";

export function deliveryMode(): DeliveryMode {
  if (process.env.LEAD_DRY_RUN === "1") return "test";
  return process.env.RESEND_API_KEY || process.env.LEAD_WEBHOOK_URL ? "send" : "mailto";
}

/** Do logu jde stav a důvod odmítnutí, nikdy obsah poptávky ani celé adresy. */
const accepted = (service: string) => async (response: Response) => {
  if (!response.ok) {
    const reason = (await response.text().catch(() => ""))
      .slice(0, 400)
      .replace(/([^\s@"(<]{1,2})[^\s@"(<]*@/g, "$1***@");
    console.error(`Doručení poptávky: ${service} vrátil ${response.status} ${reason}`);
  }
  return response.ok;
};

export async function deliver(lead: Lead): Promise<boolean> {
  const jobs: Promise<boolean>[] = [];
  const signal = AbortSignal.timeout(8_000);

  if (process.env.RESEND_API_KEY) {
    const utm = Object.entries(lead.utm).map(([key, value]) => `${key}: ${value}`);
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        signal,
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM || "Poptávka z webu <onboarding@resend.dev>",
          to: [process.env.LEAD_TO || LEAD_EMAIL],
          reply_to: lead.email,
          subject: `${LEAD_TYPES[lead.typ].subject} (${lead.jmeno})`,
          text: [
            lead.zprava,
            "",
            "---",
            `Jméno: ${lead.jmeno}`,
            `E-mail: ${lead.email}`,
            `Zdroj: ${lead.zdroj}`,
            ...utm,
          ].join("\n"),
        }),
      }).then(accepted("Resend")),
    );
  }

  if (process.env.LEAD_WEBHOOK_URL) {
    const body = JSON.stringify({ event: "poptavka", at: new Date().toISOString(), ...lead });
    const signature = createHmac("sha256", process.env.LEAD_WEBHOOK_SECRET || "")
      .update(body)
      .digest("hex");
    jobs.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        signal,
        headers: { "Content-Type": "application/json", "x-tn-signature": signature },
        body,
      }).then(accepted("Webhook")),
    );
  }

  // Stačí, když poptávka dorazí aspoň jednou cestou.
  const results = await Promise.allSettled(jobs);
  results.forEach((result) => {
    if (result.status === "rejected") console.error("Doručení poptávky selhalo:", result.reason?.name);
  });
  return results.some((result) => result.status === "fulfilled" && result.value);
}
