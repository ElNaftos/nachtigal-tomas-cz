import Link from "next/link";
import styles from "./subpage.module.css";

type Section = "projekty" | "cv";

export function SubpageHeader({ active }: { active: Section }) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="Tomáš Nachtigal — domů">
        <strong>Tomáš.Nachtigal</strong>
        <span className={styles.eyebrow}>Portfolio / 2026</span>
      </Link>
      <nav className={styles.nav} aria-label="Hlavní navigace">
        <Link aria-current={active === "projekty" ? "page" : undefined} href="/projekty">
          Projekty
        </Link>
        <Link aria-current={active === "cv" ? "page" : undefined} href="/cv">
          CV
        </Link>
        <Link href="/#o-mne">O mně</Link>
        <a href="mailto:spoluprace@nachtigal-tomas.cz">
          Kontakt
        </a>
      </nav>
    </header>
  );
}

export function SubpageFooter({ label }: { label: string }) {
  return (
    <footer className={styles.footer}>
      <span className={styles.eyebrow}>© 2026 Tomáš Nachtigal</span>
      <span className={styles.eyebrow}>{label}</span>
      <a className={styles.eyebrow} href="#top">
        Nahoru
      </a>
    </footer>
  );
}

export function Arrow() {
  return null;
}
