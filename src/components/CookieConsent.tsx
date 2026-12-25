"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

type Consent = "accepted" | "rejected";

const STORAGE_KEY = "tn-cookie-consent-v1";

function removeAnalyticsCookies(gaId: string) {
  (window as Window & Record<string, unknown>)[`ga-disable-${gaId}`] = true;

  const hostParts = window.location.hostname.split(".");
  const domains = ["", window.location.hostname];
  if (hostParts.length > 1) domains.push(`.${hostParts.slice(-2).join(".")}`);

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !/^_ga(?:_|$)|^_gid$|^_gat/.test(name)) return;

    domains.forEach((domain) => {
      const domainPart = domain ? `;domain=${domain}` : "";
      document.cookie = `${name}=;Max-Age=0;path=/${domainPart};SameSite=Lax`;
    });
  });
}

export function CookieConsent({ gaId }: { gaId?: string }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<Consent | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "accepted" || stored === "rejected") {
        setConsent(stored);
      }
    } catch {
      // Když úložiště není dostupné, nabídneme volbu znovu.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!gaId || consent !== "accepted") return;
    (window as Window & Record<string, unknown>)[`ga-disable-${gaId}`] = false;
  }, [consent, gaId]);

  useEffect(() => {
    const openSettings = () => {
      if (gaId) {
        (window as Window & Record<string, unknown>)[`ga-disable-${gaId}`] = true;
      }
      setConsent(null);
    };
    window.addEventListener("tn-open-cookie-settings", openSettings);
    return () => window.removeEventListener("tn-open-cookie-settings", openSettings);
  }, [gaId]);

  if (!gaId) return null;

  const save = (nextConsent: Consent) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextConsent);
    } catch {
      // Souhlas platí alespoň pro aktuální návštěvu.
    }

    if (nextConsent === "rejected") removeAnalyticsCookies(gaId);
    setConsent(nextConsent);
  };

  const showPanel = ready && consent === null;

  return (
    <>
      {consent === "accepted" ? <GoogleAnalytics gaId={gaId} /> : null}

      {showPanel ? (
        <section
          className="cookie-consent"
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-description"
          role="dialog"
          aria-modal="true"
        >
          <div className="cookie-consent__mark" aria-hidden="true">
            TN
          </div>
          <div className="cookie-consent__copy">
            <p className="cookie-consent__eyebrow">Nastavení soukromí</p>
            <h2 id="cookie-consent-title">Vy rozhodujete, co se uloží.</h2>
            <p id="cookie-consent-description">
              Nezbytné cookies si pamatují vaši volbu. Analytické cookies se
              načtou jen s vaším souhlasem a pomáhají mi zjistit, co na webu
              funguje a co můžu zlepšit.
            </p>
          </div>
          <div className="cookie-consent__actions">
            <button type="button" onClick={() => save("accepted")}>
              Povolit analytiku
            </button>
            <button type="button" onClick={() => save("rejected")}>
              Pouze nezbytné
            </button>
          </div>
        </section>
      ) : null}

    </>
  );
}
