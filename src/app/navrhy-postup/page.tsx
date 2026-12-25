import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import { LiveProcessDemo } from "./LiveProcessDemo";

export const metadata: Metadata = {
  title: "Návrhy přechodu do procesu",
  description: "Tři směry propojení hlavní 3D kompozice s procesem tvorby webu.",
  robots: { index: false, follow: false },
};

const steps = [
  ["Úvodní rozhovor", "Co má web změnit a co dnes nefunguje."],
  ["Audit a nabídka", "Konkrétní rozsah, termín a cena."],
  ["Strategie a struktura", "Obsah a cesta zákazníka dostanou řád."],
  ["Obsah", "Texty vzniknou podle jasného doporučení."],
  ["Tvorba", "Design, vývoj a technická nastavení."],
  ["Testování", "Kontrola před zveřejněním."],
  ["Spuštění a podpora", "Web jde ven a spolupráce nekončí."],
] as const;

export default function ProcessConceptsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <div className={styles.topline}>
          <span>Pracovní návrhy přechodu</span>
          <Link href="/#postup">Zpět na hlavní web</Link>
        </div>
        <h1>
          Jedna kompozice.
          <br />
          Tři možné <em>pohyby.</em>
        </h1>
        <p>
          První směr už běží na hlavním návrhu. Další dva ukazují, jak lze stejné
          kostky použít méně doslovně, ale pořád bez oddělené barevné sekce.
        </p>
        <nav className={styles.jumpNav} aria-label="Varianty přechodu">
          <a href="#vysouvani">Vysouvání kostek</a>
          <a href="#draha">Dráha jedné kostky</a>
          <a href="#strih">Režijní střih</a>
        </nav>
      </header>

      <ConceptHeader
        id="vysouvani"
        title="Vysouvání kostek"
        label="Tvoje varianta · hlavní návrh"
        description="Složená kompozice zůstane na místě. Pro každý krok se z ní vysune jiná skutečná 3D kostka a současně odkryje text. Po přečtení se vrátí a přenechá pohyb další."
      />
      <LiveProcessDemo variant="extract" steps={steps} />

      <ConceptHeader
        id="draha"
        title="Dráha jedné kostky"
        description="Místo sedmi různých kostek se z kompozice oddělí jediná cihlová. Při scrollu klesá po jemné lince a postupně aktivuje jednotlivé kroky. Je klidnější, čitelnější a méně mechanická."
      />
      <LiveProcessDemo variant="path" steps={steps} />

      <ConceptHeader
        id="strih"
        title="Režijní střih"
        description="Kompozice se nerozebírá pravidelně. Při každém kroku udělá krátký prostorový pohyb, vybraná kostka prolétne přes obraz a její hrana odhalí mohutný nadpis jako filmový střih. Nejvýraznější, ale také nejdramatičtější směr."
      />
      <LiveProcessDemo variant="cut" steps={steps} />

      <footer className={styles.footer}>
        <p>Hlavní web teď používá vysouvání sedmi kostek.</p>
        <Link href="/#postup">Otevřít hlavní návrh</Link>
      </footer>
    </main>
  );
}

function ConceptHeader({ id, title, label, description }: {
  id: string;
  title: string;
  label?: string;
  description: string;
}) {
  return (
    <header className={styles.conceptHeader} id={id}>
      <div>
        {label && <b>{label}</b>}
        <h2>{title}</h2>
      </div>
      <p>{description}</p>
    </header>
  );
}
