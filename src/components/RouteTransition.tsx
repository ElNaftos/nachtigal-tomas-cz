import type { ReactNode } from "react";
import styles from "./route-transition.module.css";

export function RouteTransition({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      {children}
      <div
        id="tn-route-transition"
        className={styles.transition}
        data-direction="toCv"
        data-phase="idle"
        role="status"
        aria-live="polite"
        aria-busy="false"
        aria-hidden="true"
        hidden
      >
        <div className={styles.panels} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className={styles.interface}>
          <div className={styles.topline}>
            <span data-transition-from>Portfolio</span>
            <span>TN / 2026</span>
            <span data-transition-to>CV</span>
          </div>

          <div className={styles.route}>
            <span data-transition-from>Portfolio</span>
            <strong data-transition-to>CV</strong>
          </div>

          <div className={styles.status}>
            <p data-transition-message>Přesměrování na stránku se životopisem..</p>
          </div>

          <div className={styles.progress} aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}
