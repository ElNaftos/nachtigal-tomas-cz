import type { Metadata } from "next";
import Link from "next/link";
import { PopupConcepts } from "./PopupConcepts";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Tři návrhy popupu z animační kostky",
  description: "Interaktivní pracovní návrhy rozcestníku vyrůstajícího z animační kostky.",
  robots: { index: false, follow: false },
};

export default function PopupConceptsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <div className={styles.topline}>
          <span>Pracovní návrhy · vstupní popup</span>
          <Link href="/">Zpět na hlavní web</Link>
        </div>
        <div className={styles.introGrid}>
          <p>03 pohyby z jedné kostky</p>
          <h1>
            Ne popup nad webem.
            <br />
            <em>Součást animace.</em>
          </h1>
          <p>
            Každá varianta začíná stejnou cihlovou kostkou z hlavní scény.
            Klikněte na ni a porovnejte, jak může rozcestník vzniknout přímo
            z animace.
          </p>
        </div>
        <nav className={styles.jumpNav} aria-label="Varianty popupu">
          <a href="#morph">01 Roztažení</a>
          <a href="#hinge">02 Vyklopení</a>
          <a href="#scatter">03 Rozpad</a>
        </nav>
      </header>

      <PopupConcepts />

      <footer className={styles.footer}>
        <p>Vyberte princip pohybu. Barvy, rozměry a okamžik zobrazení pak doladíme v hlavní scéně.</p>
        <Link href="/">Zpět na hlavní web</Link>
      </footer>
    </main>
  );
}
