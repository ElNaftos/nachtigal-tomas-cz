import { createHash } from "node:crypto";
import { isLeadType, type Lead } from "@/lib/lead";
import { deliver, deliveryMode } from "@/lib/lead-delivery";

export const maxDuration = 15;

const WINDOW = 10 * 60 * 1_000;
const MAX_REQUESTS = 5;
const MIN_FILL_MS = 2_500;
const EMAIL = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/;
const rateLimits = new Map<string, { count: number; resetAt: number }>();

function limited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
  const id = createHash("sha256").update(ip).digest("hex").slice(0, 24);
  const now = Date.now();
  for (const [key, entry] of rateLimits) if (entry.resetAt <= now) rateLimits.delete(key);
  const entry = rateLimits.get(id) ?? { count: 0, resetAt: now + WINDOW };
  entry.count += 1;
  rateLimits.set(id, entry);
  return entry.count > MAX_REQUESTS;
}

const line = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";

const fail = (error: string, status: number, field?: string) =>
  Response.json({ ok: false, error, field }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || !URL.canParse(origin) || new URL(origin).host !== host) {
    return fail("Požadavek nebyl povolen.", 403);
  }

  const mode = deliveryMode();
  if (mode === "mailto") return fail("Odesílání z webu zatím není zapnuté.", 503);

  const raw = await request.text().catch(() => "");
  if (raw.length > 12_000) return fail("Zpráva je příliš dlouhá.", 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail("Neplatný požadavek.", 400);
  }

  // Roboti vyplní skryté pole nebo odešlou formulář hned. Odpověď nic neprozradí.
  if (body.firma_web || !(Number(body.trvani) >= MIN_FILL_MS)) {
    return Response.json({ ok: true, ignored: true });
  }

  const jmeno = line(body.jmeno, 80);
  const email = line(body.email, 160);
  const zprava = typeof body.zprava === "string" ? body.zprava.trim() : "";
  if (!isLeadType(body.typ)) return fail("Vyberte, o co máte zájem.", 400, "typ");
  if (jmeno.length < 2) return fail("Napište prosím své jméno.", 400, "jmeno");
  if (!EMAIL.test(email)) return fail("Zkontrolujte prosím e-mail, na tenhle bych neodpověděl.", 400, "email");
  if (zprava.length < 10) return fail("Napište prosím aspoň jednu větu.", 400, "zprava");
  if (zprava.length > 4_000) return fail("Zpráva je příliš dlouhá, vejde se 4 000 znaků.", 400, "zprava");

  if (limited(request)) return fail("Příliš mnoho pokusů. Zkuste to za chvíli, nebo mi napište e-mail.", 429);

  const utm = Object.fromEntries(
    Object.entries(body.utm && typeof body.utm === "object" ? body.utm : {})
      .filter(([key]) => /^utm_[a-z_]{1,20}$/.test(key))
      .slice(0, 8)
      .map(([key, value]) => [key, line(value, 100)]),
  );
  const lead: Lead = { typ: body.typ, jmeno, email, zprava, zdroj: line(body.zdroj, 40) || "web", utm };

  if (mode === "test") return Response.json({ ok: true, test: true });
  if (!(await deliver(lead))) return fail("Odeslání se nepovedlo.", 502);
  return Response.json({ ok: true });
}
