"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./LeadPopup.module.css";

const SESSION_KEY = "tn-lead-popup-v1";

const choices = [
  {
    href: "#kontakt",
    title: "Mám web, který potřebuje změnu",
    text: "Ať zase dává smysl a funguje.",
  },
  {
    href: "#kontakt",
    title: "Chci postavit něco nového",
    text: "Od nápadu k funkčnímu projektu.",
  },
  {
    href: "#projekty",
    title: "Nejdřív se chci podívat na projekty",
    text: "Tady jsou důkazy.",
  },
];

export function LeadPopup() {
  const [open, setOpen] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
    } catch {}

    let timer = 0;

    const reveal = () => {
      if (triggered.current) return;
      triggered.current = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkScroll);
      setOpen(true);

      try {
        window.sessionStorage.setItem(SESSION_KEY, "shown");
      } catch {}
    };

    const checkScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.3) reveal();
    };

    timer = window.setTimeout(reveal, 10_000);
    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <aside
      className={styles.popup}
      data-open={open}
      aria-hidden={!open}
      aria-label="Rychlý rozcestník"
      role="dialog"
    >
      <span className={styles.cube} aria-hidden="true" />
      <button
        type="button"
        className={styles.close}
        onClick={() => setOpen(false)}
        tabIndex={open ? 0 : -1}
        aria-label="Zavřít rozcestník"
      >
        <span aria-hidden="true">×</span>
      </button>

      <div className={styles.intro}>
        <h2>Pojďme rovnou k věci.</h2>
        <p>Vyberte, co právě řešíte. Ukážu vám rovnou to podstatné.</p>
      </div>

      <nav className={styles.choices} aria-label="Vyberte typ projektu">
        {choices.map((choice) => (
          <a
            href={choice.href}
            key={choice.href}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            <span>
              <strong>{choice.title}</strong>
              <small>{choice.text}</small>
            </span>
            <i aria-hidden="true">→</i>
          </a>
        ))}
      </nav>
    </aside>
  );
}
