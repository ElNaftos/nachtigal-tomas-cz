/**
 * Měření. Události se odesílají až po souhlasu s analytikou, do té doby čekají jen v paměti stránky.
 * Cíle: Google Analytics 4 a volitelně vlastní adresa (NEXT_PUBLIC_EVENTS_URL, příprava pro Ústřednu).
 * Přehled událostí: docs/MERENI.md. Posledních 200 je pro kontrolu ve `window.__tnEvents`.
 */
type Params = Record<string, string | number>;
export type TnEvent = { event: string; params: Params; at: string; site: "web" };
type TnWindow = Window & { dataLayer?: unknown[]; __tnEvents?: TnEvent[] };

const EVENTS_URL = process.env.NEXT_PUBLIC_EVENTS_URL;
const UTM_KEY = "tn-utm";
export const CONSENT_KEY = "tn-cookie-consent-v1";
const SHARED_DOMAIN = "nachtigal-tomas.cz";

type Consent = "accepted" | "rejected";
let consent: Consent | null = null;
let ready = false;
const queue: TnEvent[] = [];

/** Volbu sdílí web s ukázkou na subdoméně, aby se návštěvníka neptal dvakrát. */
export function shareConsent(value: Consent) {
  const { hostname, protocol } = window.location;
  const shared = hostname === SHARED_DOMAIN || hostname.endsWith(`.${SHARED_DOMAIN}`);
  document.cookie = [
    `tn-consent=${value}`,
    `Max-Age=${180 * 86_400}`,
    "Path=/",
    "SameSite=Lax",
    ...(shared ? [`Domain=.${SHARED_DOMAIN}`] : []),
    ...(protocol === "https:" ? ["Secure"] : []),
  ].join("; ");
}

export function readSharedConsent(): Consent | null {
  const match = document.cookie.match(/(?:^|; )tn-consent=(accepted|rejected)/);
  return (match?.[1] as Consent | undefined) ?? null;
}

function gtag(..._args: unknown[]) {
  // gtag.js čte z dataLayer objekt `arguments`, ne pole
  // eslint-disable-next-line prefer-rest-params
  (window as TnWindow).dataLayer?.push(arguments);
}

function send(entry: TnEvent) {
  gtag("event", entry.event, entry.params);
  if (EVENTS_URL) {
    navigator.sendBeacon?.(
      EVENTS_URL,
      new Blob([JSON.stringify({ ...entry, utm: Object.fromEntries(readUtm()) })], { type: "text/plain" }),
    );
  }
}

/** Událost odeslaná před `config` by se v GA ztratila, proto se čeká, až bude v pořadí. */
function flushWhenReady(attempt = 0) {
  if (consent !== "accepted") return;
  const layer = (window as TnWindow).dataLayer;
  const configured = layer?.some((item) => (item as ArrayLike<unknown>)?.[0] === "config");
  if (configured) {
    ready = true;
    queue.splice(0).forEach(send);
  } else if (attempt < 60) {
    window.setTimeout(() => flushWhenReady(attempt + 1), 250);
  }
}

export function setTrackingConsent(value: Consent | null) {
  consent = value;
  if (value === "accepted") {
    try {
      const utm = readUtm();
      if (utm.length) window.sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
    } catch {}
    flushWhenReady();
    return;
  }
  ready = false;
  if (value === "rejected") {
    queue.length = 0;
    try {
      window.sessionStorage.removeItem(UTM_KEY);
    } catch {}
  }
}

export function track(event: string, params: Params = {}) {
  const w = window as TnWindow;
  const entry: TnEvent = { event, params, at: new Date().toISOString(), site: "web" };
  const log = (w.__tnEvents ??= []);
  log.push(entry);
  if (log.length > 200) log.shift();
  if (ready) send(entry);
  else if (consent !== "rejected" && queue.length < 100) queue.push(entry);
}

let landing: [string, string][] | null = null;

/** UTM z adresy, se kterou návštěvník přišel. Mezi stránkami se pamatují jen se souhlasem. */
export function readUtm(): [string, string][] {
  const here = [...new URLSearchParams(window.location.search)]
    .filter(([key]) => /^utm_[a-z_]{1,20}$/.test(key))
    .map(([key, value]) => [key, value.slice(0, 100)] as [string, string]);
  if (here.length) landing = here;
  if (!landing && consent === "accepted") {
    try {
      landing = JSON.parse(window.sessionStorage.getItem(UTM_KEY) || "null");
    } catch {}
  }
  return landing ?? [];
}

/** Doplní UTM a místo kliknutí do odkazu na ukázku. */
export function decorate(anchor: HTMLAnchorElement, source: string) {
  const url = new URL(anchor.href);
  readUtm().forEach(([key, value]) => url.searchParams.set(key, value));
  url.searchParams.set("z", source);
  anchor.href = url.href;
}
