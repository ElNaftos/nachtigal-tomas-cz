"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import styles from "./mobile-menu.module.css";

export type MobileMenuItem = {
  label: string;
  href: string;
  meta?: string;
  download?: string;
  /** Otevře se v novém panelu a v menu je zvýrazněná. */
  external?: boolean;
};

export function MobileMenu({
  items,
  breakpoint = "phone",
}: {
  items: MobileMenuItem[];
  breakpoint?: "phone" | "tablet";
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );

    const frame = requestAnimationFrame(() => focusable()[0]?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const elements = focusable();
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => buttonRef.current?.focus());
  };

  return (
    <div
      className={`${styles.root} ${
        breakpoint === "tablet" ? styles.tablet : styles.phone
      }`}
    >
      <button
        ref={buttonRef}
        className={styles.trigger}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Zavřít navigaci" : "Otevřít navigaci"}
        onClick={() => setOpen((current) => !current)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      {open ? (
        <div className={styles.overlay}>
          <button
            className={styles.backdrop}
            type="button"
            aria-label="Zavřít navigaci"
            onClick={close}
          />
          <div
            ref={panelRef}
            id={menuId}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Hlavní navigace"
          >
            <div className={styles.panelTop}>
              <span>TN / Navigace</span>
              <button type="button" onClick={close}>
                Zavřít <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className={styles.links} role="navigation" aria-label="Mobilní navigace">
              {items.map((item) => {
                const content = (
                  <>
                    <span>{item.label}</span>
                    {item.meta ? <small>{item.meta}</small> : null}
                  </>
                );

                if (item.external) {
                  return (
                    <a
                      className={styles.featured}
                      href={item.href}
                      target="_blank"
                      rel="noopener"
                      onClick={close}
                      key={`${item.href}-${item.label}`}
                    >
                      {content}
                      <span aria-hidden="true">↗</span>
                    </a>
                  );
                }

                return item.download ? (
                  <a
                    href={item.href}
                    download={item.download}
                    onClick={close}
                    key={`${item.href}-${item.label}`}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    onClick={close}
                    key={`${item.href}-${item.label}`}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>

            <div className={styles.panelBottom}>
              <span>Tomáš Nachtigal</span>
              <a href="mailto:spoluprace@nachtigal-tomas.cz" onClick={close}>
                Napsat e-mail
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
