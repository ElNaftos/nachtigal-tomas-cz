import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Náhled custom směru — Tomáš Nachtigal" },
  description: "Lokální designový náhled modulárního směru portfolia.",
  robots: { index: false, follow: false },
};

const archive = [
  {
    number: "02",
    name: "MapaSaun.cz",
    type: "Datový adresář",
    year: "2025",
    image: "/projects/mapasaun.cz.webp",
    accent: "#b67646",
  },
  {
    number: "03",
    name: "Bladers.cz",
    type: "Databáze / komunita",
    year: "2024",
    image: "/projects/bladers.eu.webp",
    accent: "#8f7ae5",
  },
  {
    number: "04",
    name: "Spravedlnost.cz",
    type: "Civic tech",
    year: "2026",
    image: "/projects/spravedlnost.cz.webp",
    accent: "#527da3",
  },
];

const blocks = Array.from({ length: 15 }, (_, index) => index + 1);

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function CustomDirectionPreview() {
  return (
    <div className={styles.page}>
      <div className={styles.previewBar}>
        <span>Design lab / 01</span>
        <strong>Lokální náhled — nic není publikováno</strong>
        <Link href="/">Zpět na současný web</Link>
      </div>

      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="Tomáš Nachtigal — nahoru">
          <span className={styles.mark} aria-hidden="true">
            <i />
            <i />
          </span>
          <span>
            TOMÁŠ
            <br />
            NACHTI—GAL
          </span>
        </a>
        <nav aria-label="Navigace náhledu">
          <a href="#prace">Práce</a>
          <a href="#proces">Proces</a>
          <a href="#case-study">Case study</a>
        </nav>
        <a className={styles.headerContact} href="mailto:spoluprace@nachtigal-tomas.cz">
          Nový projekt <Arrow />
        </a>
      </header>

      <main id="top">
        <section className={styles.hero} aria-labelledby="preview-title">
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroIndex}>
            <span>01 / Úvod</span>
            <span>49.3089° N<br />14.1475° E</span>
          </div>

          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Digitální produkty / weby / e-shopy</p>
            <h1 id="preview-title">
              Rozebírám <em>problém.</em>
              <br />
              Skládám web, který funguje.
            </h1>
            <p className={styles.lead}>
              Od první otázky po živý produkt. Struktura, obsah a technologie
              poskládané kolem toho, co má web skutečně udělat.
            </p>
            <div className={styles.heroActions}>
              <a href="#prace">Vybraná práce ↓</a>
              <span>10 spuštěných projektů</span>
            </div>
          </div>

          <div className={styles.sculpture} aria-label="Modulární objekt představující stavbu webu">
            {blocks.map((block) => (
              <span key={block} className={styles[`block${block}`]} />
            ))}
            <div className={styles.annotationA}>obsah / 01</div>
            <div className={styles.annotationB}>struktura / 02</div>
            <div className={styles.annotationC}>provoz / 03</div>
          </div>

          <div className={styles.heroFoot}>
            <span>Scroll to assemble</span>
            <span>Tomáš Nachtigal © 2026</span>
          </div>
        </section>

        <section className={styles.process} id="proces" aria-labelledby="process-title">
          <div className={styles.sectionLabel}>02 / Metoda</div>
          <div className={styles.processIntro}>
            <h2 id="process-title">Jeden systém.<br />Tři vrstvy rozhodování.</h2>
            <p>
              Vizuální motiv není jen dekorace. Každý modul zastupuje část,
              kterou je potřeba pochopit a spojit s ostatními.
            </p>
          </div>
          <div className={styles.processRail}>
            <article>
              <span>01</span>
              <i aria-hidden="true" />
              <div>
                <h3>Rozebrat</h3>
                <p>Co má web změnit, komu pomáhá a kde dnes vzniká tření.</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <i aria-hidden="true" />
              <div>
                <h3>Poskládat</h3>
                <p>Obsah, cestu člověka a technologii do jedné čitelné struktury.</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <i aria-hidden="true" />
              <div>
                <h3>Spustit</h3>
                <p>První použitelnou verzi dostat ven, změřit a dál zlepšovat.</p>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.work} id="prace" aria-labelledby="work-title">
          <header className={styles.workHeader}>
            <div className={styles.sectionLabel}>03 / Vybraná práce</div>
            <h2 id="work-title">Ne galerie obrázků.<br />Důkazy práce.</h2>
            <p>Vlajkové projekty dostanou prostor. Zbytek funguje jako rychlý, čitelný archiv.</p>
          </header>

          <article className={styles.featuredProject}>
            <div className={styles.featuredMeta}>
              <span>01</span>
              <span>Pracovní portál</span>
              <span>2026</span>
            </div>
            <div className={styles.featuredImage}>
              <Image
                src="/projects/volnost.cz.webp"
                alt="Náhled pracovního portálu Volnost.cz"
                fill
                sizes="(max-width: 800px) 100vw, 68vw"
              />
            </div>
            <div className={styles.featuredCopy}>
              <div>
                <p>VOLNOST.CZ</p>
                <h3>Napiš, co umíš.<br />Práci najdeme za tebe.</h3>
              </div>
              <dl>
                <div><dt>Nabídek</dt><dd>82K+</dd></div>
                <div><dt>Zdrojů</dt><dd>8</dd></div>
                <div><dt>Pokrytí</dt><dd>Celá ČR</dd></div>
              </dl>
              <a href="#case-study">Prohlédnout případovou studii <Arrow /></a>
            </div>
          </article>

          <div className={styles.archive}>
            {archive.map((project) => (
              <article key={project.name} style={{ "--accent": project.accent } as React.CSSProperties}>
                <div className={styles.archiveNumber}>{project.number}</div>
                <div className={styles.archivePreview}>
                  <Image src={project.image} alt="" fill sizes="180px" />
                </div>
                <h3>{project.name}</h3>
                <p>{project.type}</p>
                <span>{project.year}</span>
                <i aria-hidden="true">↗</i>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.caseStudy} id="case-study" aria-labelledby="case-title">
          <header className={styles.caseHero}>
            <div className={styles.sectionLabel}>04 / Ukázka detailu</div>
            <p className={styles.caseType}>Case study / produkt / 2026</p>
            <h2 id="case-title">Volnost.cz</h2>
            <p className={styles.caseStatement}>Pracovní nabídky, které hledají za člověka.</p>
            <a href="https://www.volnost.cz" target="_blank" rel="noreferrer">Živý projekt <Arrow /></a>
          </header>

          <div className={styles.caseMedia}>
            <Image
              src="/projects/volnost.cz.webp"
              alt="Volnost.cz na monitoru"
              fill
              sizes="100vw"
            />
            <span>01 / Produktový pohled</span>
          </div>

          <div className={styles.caseFacts}>
            <div><span>Role</span><strong>Koncept / UX / produkt</strong></div>
            <div><span>Rozsah</span><strong>8 datových zdrojů</strong></div>
            <div><span>Výsledek</span><strong>82 000+ nabídek</strong></div>
            <div><span>Stav</span><strong>Live / Česká republika</strong></div>
          </div>

          <div className={styles.caseNarrative}>
            <article>
              <span>01 / Problém</span>
              <h3>Lidé často vědí, co umí. Neznají ale název pozice.</h3>
              <p>Klasické portály nutí člověka začít přesným dotazem. Volnost začíná zkušeností, představou a běžným jazykem.</p>
            </article>
            <article>
              <span>02 / Přístup</span>
              <h3>Jeden vstup, osm zdrojů a jasná osobní shoda.</h3>
              <p>Roztříštěná data se skládají do jednoho rozhraní, které vysvětluje výsledky místo toho, aby uživatele zahltilo.</p>
            </article>
            <article>
              <span>03 / Výsledek</span>
              <h3>Méně hledání. Více relevantních rozhodnutí.</h3>
              <p>Produkt propojuje agregaci, personalizaci a přehledné filtry bez registrace pro první hledání.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>Design direction 01</span>
        <p>Modulární ateliér × digitální editorial</p>
        <a href="#top">Nahoru ↑</a>
      </footer>
    </div>
  );
}
