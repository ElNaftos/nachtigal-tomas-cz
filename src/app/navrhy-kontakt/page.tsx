import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Tři návrhy kontaktní sekce",
  description: "Pracovní návrhy nové kontaktní sekce pro web Tomáše Nachtigala.",
  robots: { index: false, follow: false },
};

const EMAIL = "spoluprace@nachtigal-tomas.cz";
const PHONE_LABEL = "+420 721 419 183";

export default function ContactConceptsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <div className={styles.topline}>
          <span>Pracovní návrhy · kontakt</span>
          <Link href="/#kontakt">Zpět na hlavní web</Link>
        </div>
        <div className={styles.introCopy}>
          <p>03 odlišné směry</p>
          <h1>
            Méně tlačítek.
            <br />
            Více <em>kontaktu.</em>
          </h1>
          <p>
            Všechny varianty zachovávají text „Ozvěte se.“ a stejné kontaktní
            údaje. Liší se hierarchií, náladou a způsobem, jakým člověka vedou
            k prvnímu kroku.
          </p>
        </div>
        <nav className={styles.jumpNav} aria-label="Varianty kontaktní sekce">
          <a href="#editorial">01 Editorial</a>
          <a href="#rozhovor">02 Rozhovor</a>
          <a href="#signal">03 Signál</a>
        </nav>
      </header>

      <section className={`${styles.concept} ${styles.editorial}`} id="editorial">
        <ConceptLabel number="01" name="Editorial" note="Nejčistší a nejklidnější" />
        <div className={styles.editorialContent}>
          <div>
            <h2>Ozvěte se.</h2>
            <p>Napište mi, co řešíte, a probereme možnosti.</p>
          </div>
          <div className={styles.editorialLinks}>
            <a href={`mailto:${EMAIL}`}>
              <span>Napsat e-mail</span>
              <strong>{EMAIL}</strong>
              <i aria-hidden>↗</i>
            </a>
            <a href="tel:+420721419183">
              <span>Zavolat</span>
              <strong>{PHONE_LABEL}</strong>
              <i aria-hidden>↗</i>
            </a>
          </div>
        </div>
      </section>

      <section className={`${styles.concept} ${styles.conversation}`} id="rozhovor">
        <ConceptLabel number="02" name="Rozhovor" note="Osobnější a výraznější" />
        <div className={styles.conversationContent}>
          <div className={styles.conversationTitle}>
            <span>Máte něco v hlavě?</span>
            <h2>
              Ozvěte
              <br />
              se.
            </h2>
          </div>
          <div className={styles.conversationAnswer}>
            <p>Napište mi, co řešíte, a probereme možnosti.</p>
            <a href={`mailto:${EMAIL}`}>
              Začít e-mailem <span aria-hidden>→</span>
            </a>
            <dl>
              <div>
                <dt>E-mail</dt>
                <dd>{EMAIL}</dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>{PHONE_LABEL}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={`${styles.concept} ${styles.signal}`} id="signal">
        <ConceptLabel number="03" name="Signál" note="Nejodvážnější a nejkratší" />
        <div className={styles.signalContent}>
          <p>Napište mi, co řešíte, a probereme možnosti.</p>
          <h2>Ozvěte se.</h2>
          <a className={styles.signalEmail} href={`mailto:${EMAIL}`}>
            {EMAIL}
            <span aria-hidden>↗</span>
          </a>
          <div className={styles.signalBottom}>
            <span>Raději telefon?</span>
            <a href="tel:+420721419183">{PHONE_LABEL}</a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Vyberte směr, který vám sedí nejvíc. Detaily pak doladíme na hlavním webu.</p>
        <Link href="/#kontakt">Zpět na hlavní web</Link>
      </footer>
    </main>
  );
}

function ConceptLabel({ number, name, note }: { number: string; name: string; note: string }) {
  return (
    <header className={styles.conceptLabel}>
      <span>{number}</span>
      <strong>{name}</strong>
      <p>{note}</p>
    </header>
  );
}
