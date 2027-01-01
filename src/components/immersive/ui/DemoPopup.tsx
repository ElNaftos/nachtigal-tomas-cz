"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEMO_URL } from "@/lib/demo";
import { track } from "@/lib/track";
import styles from "./DemoPopup.module.css";

const SESSION_KEY = "tn-demo-popup-v1";
/** Za jak dlouho po příchodu se okno ukáže. */
const DELAY = 5_000;
/** O kolik dřív se začne stahovat video, aby bylo při otevření připravené. */
const PRELOAD = 2_000;
/** Po zavření cookie lišty nebo menu necháme návštěvníka nejdřív vydechnout. */
const AFTER_BLOCKER = 1_500;
const CLOSE_MS = 340;

/** Cookie lišta i mobilní menu mají přednost: dva dialogy přes sebe nepatří. */
const isBlocked = () =>
  document.hidden ||
  document.querySelector('.cookie-consent, [role="dialog"][aria-modal="true"]') !== null;

export function DemoPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const closeTimer = useRef(0);
  const [armed, setArmed] = useState(false);
  const [withVideo, setWithVideo] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      // Bez úložiště se okno ukáže jednou za načtení stránky.
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };

    const preload = window.setTimeout(() => {
      setWithVideo(!still && !connection?.saveData);
      setArmed(true);
    }, DELAY - PRELOAD);

    let clearSince = 0;
    let poll = 0;
    const tryOpen = () => {
      if (isBlocked()) {
        clearSince = performance.now() + AFTER_BLOCKER;
      } else if (performance.now() >= clearSince) {
        window.clearInterval(poll);
        try {
          window.sessionStorage.setItem(SESSION_KEY, "shown");
        } catch {}
        dialogRef.current?.showModal();
        // Na nadpis, ne na tlačítko: čtečka okno přečte a náhodný Enter nic neotevře.
        titleRef.current?.focus();
        setShown(true);
        track("demo_popup_view");
        return true;
      }
      return false;
    };
    const delay = window.setTimeout(() => {
      if (!tryOpen()) poll = window.setInterval(tryOpen, 250);
    }, DELAY);

    return () => {
      window.clearTimeout(preload);
      window.clearTimeout(delay);
      window.clearInterval(poll);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Pod otevřeným oknem se stránka neposouvá; šířka posuvníku se dorovná.
  useEffect(() => {
    if (!shown) return;
    const root = document.documentElement;
    const { overflow, paddingRight } = root.style;
    const bar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (bar > 0) root.style.paddingRight = `${bar}px`;
    videoRef.current?.play().catch(() => {});
    return () => {
      root.style.overflow = overflow;
      root.style.paddingRight = paddingRight;
    };
  }, [shown]);

  const close = useCallback((how?: string) => {
    if (how) track("demo_popup_close", { zpusob: how });
    setShown(false);
    window.clearTimeout(closeTimer.current);
    // dialog.close() vrátí fokus tam, kde byl před otevřením
    closeTimer.current = window.setTimeout(() => {
      videoRef.current?.pause();
      dialogRef.current?.close();
    }, CLOSE_MS);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-shown={shown}
      aria-labelledby="demo-popup-title"
      aria-describedby="demo-popup-text"
      onCancel={(event) => {
        event.preventDefault();
        close("esc");
      }}
      onClose={() => setShown(false)}
    >
      <div className={styles.veil} onClick={() => close("pozadi")} aria-hidden="true" />

      {armed ? (
        <div className={styles.panel}>
          <a
            className={styles.preview}
            href={DEMO_URL}
            target="_blank"
            rel="noopener"
            onClick={() => close()}
            tabIndex={-1}
            aria-hidden="true"
          >
            {withVideo ? (
              <video
                ref={videoRef}
                src="/demo/clovek.mp4"
                poster="/demo/clovek.webp"
                width={960}
                height={720}
                preload="auto"
                muted
                loop
                playsInline
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/demo/clovek.webp" width={960} height={720} alt="" />
            )}
          </a>

          <div className={styles.copy}>
            <p className={styles.eyebrow}>EXPERIMENT / AI × WEB DESIGN</p>
            <h2 id="demo-popup-title" ref={titleRef} tabIndex={-1}>Chtěl jsem si udělat jednoduchý web.</h2>
            <p className={styles.text} id="demo-popup-text">
              Pak jsem nechal umělou inteligenci trochu experimentovat.
              <br />
              Asi jsem to přehnal.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.primary}
                href={DEMO_URL}
                target="_blank"
                rel="noopener"
                onClick={() => close()}
              >
                Podívat se na výsledek <span aria-hidden="true">↗</span>
                <span className={styles.hidden}> (otevře se v novém panelu)</span>
              </a>
              <button type="button" className={styles.secondary} onClick={() => close("pokracovat")}>
                Pokračovat na tomto webu
              </button>
            </div>
          </div>

          <button type="button" className={styles.close} onClick={() => close("krizek")} aria-label="Zavřít okno">
            <span aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
