import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomepageProjectShowcase } from "@/components/homepage-proposal/HomepageProjectShowcase";
import { domains } from "@/data/domains";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Návrh homepage — Tomáš Nachtigal" },
  description:
    "Návrh nové portfolio homepage Tomáše Nachtigala s animovanými ukázkami projektů.",
  robots: { index: false, follow: false },
};

const selectedDomains = domains.filter(({ name }) =>
  ["zasoby.cz", "osoby.cz", "volnost.cz", "spravedlnost.cz"].includes(name),
);

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span className={styles.arrow} aria-hidden="true">
      {down ? "↓" : "→"}
    </span>
  );
}

export default function HomepageProposal() {
  return (
    <div id="top" className={styles.page}>
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/navrh-homepage">
            Tomáš Nachtigal
          </Link>
          <nav className={styles.nav} aria-label="Navigace návrhu homepage">
            <a href="#projekty">Projekty</a>
            <a href="#pristup">Přístup</a>
            <a href="#o-mne">O mně</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <Link className={styles.headerCta} href="/cv">
            Profesní profil <Arrow />
          </Link>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="home-proposal-title">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Portfolio / Digitální projekty</p>
              <h1 id="home-proposal-title">
                Z nápadu dělám <em>funkční</em> digitální projekt.
              </h1>
              <p className={styles.heroLead}>
                Stavím weby, e-shopy a datové nástroje, které řeší konkrétní
                problém a dávají smysl zákazníkovi i provozu.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#projekty">
                  Prohlédnout projekty <Arrow down />
                </a>
                <a className={styles.textLink} href="#kontakt">
                  Probrat nápad <Arrow />
                </a>
              </div>
            </div>

            <aside className={styles.heroModel} aria-label="Tři pohledy na každý projekt">
              <div className={styles.modelTop}>
                <p className={styles.eyebrow}>Jak přemýšlím</p>
                <span>01—03</span>
              </div>
              <ol>
                <li>
                  <span>01</span>
                  <div>
                    <strong>Zákazník</strong>
                    <p>Co potřebuje rychle pochopit a udělat?</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Proces</strong>
                    <p>Co musí fungovat i za obrazovkou?</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Technologie</strong>
                    <p>Co je nejkratší rozumná cesta k výsledku?</p>
                  </div>
                </li>
              </ol>
              <div className={styles.modelResult}>
                <span>Výsledek</span>
                <strong>Něco, co lze opravdu používat.</strong>
              </div>
            </aside>
          </div>

          <div className={styles.proofBar} aria-label="Zaměření portfolia">
            <div>
              <span>01</span>
              <strong>Vlastní produkty</strong>
              <p>Nápad, data, rozhraní i provoz.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Práce pro klienty</strong>
              <p>Weby a e-shopy s jasným účelem.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Od první verze dál</strong>
              <p>Rychle spustit, ověřit a zlepšovat.</p>
            </div>
          </div>
        </section>

        <section id="projekty" className={styles.projectsSection} aria-labelledby="proposal-projects-title">
          <div className={styles.sectionIntro}>
            <div>
              <p className={styles.eyebrow}>01 / Vybrané realizace</p>
              <h2 id="proposal-projects-title">Projekty, které nezůstaly u nápadu.</h2>
            </div>
            <p>
              Vlastní produkty i práce pro klienty. Každý začal jiným
              problémem, ale všechny dnes někdo skutečně používá.
            </p>
          </div>
          <HomepageProjectShowcase />
          <div className={styles.projectsFooter}>
            <p>Další e-shopy, nástroje a realizace jsou v kompletním přehledu.</p>
            <Link className={styles.lightButton} href="/projekty">
              Všechny projekty <Arrow />
            </Link>
          </div>
        </section>

        <section id="pristup" className={styles.approachSection} aria-labelledby="approach-title">
          <div className={styles.approachIntro}>
            <p className={styles.eyebrow}>02 / Přístup</p>
            <h2 id="approach-title">
              Nejdřív pochopit <em>problém.</em> Potom stavět.
            </h2>
            <p>
              Technologie je prostředek. Rozhodující je, co má výsledek změnit
              pro zákazníka, provoz a lidi, kteří s ním budou pracovat.
            </p>
          </div>
          <div className={styles.approachCards}>
            <article>
              <span>01</span>
              <h3>Srozumitelně</h3>
              <p>
                Složitou věc překládám do struktury a textu, kterému rozumí i
                člověk mimo obor.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Prakticky</h3>
              <p>
                Dívám se, co řešení udělá se správou obsahu, prodejem a
                každodenní prací.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Bez zbytečné okliky</h3>
              <p>
                První použitelná verze má rychle ukázat, co funguje a co je
                potřeba změnit.
              </p>
            </article>
          </div>
        </section>

        <section id="o-mne" className={styles.aboutSection} aria-labelledby="about-title">
          <div className={styles.aboutMedia}>
            <Image
              src="/tomas.webp"
              alt="Tomáš Nachtigal"
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <div>
              <span>Tomáš Nachtigal</span>
              <span>Písek / Česko</span>
            </div>
          </div>
          <article className={styles.aboutCopy}>
            <p className={styles.eyebrow}>03 / Kdo za tím je</p>
            <h2 id="about-title">
              Rozumím technice, zákazníkovi i tomu, co se děje mezi nimi.
            </h2>
            <p>
              Prošel jsem servisem elektroniky, přímým prodejem, vedením
              pobočky i vlastním podnikáním. Dnes tyhle zkušenosti spojuji při
              tvorbě digitálních projektů — od prvního nápadu po verzi, kterou
              lze opravdu používat.
            </p>
            <Link className={styles.aboutLink} href="/cv">
              Poznat mou pracovní cestu <Arrow />
            </Link>
          </article>
        </section>

        <section className={styles.domainsSection} aria-labelledby="domains-title">
          <div className={styles.domainsIntro}>
            <div>
              <p className={styles.eyebrow}>04 / Digitální aktiva</p>
              <h2 id="domains-title">Domény s potenciálem.</h2>
            </div>
            <p>
              Dobrá doména je začátek pozice, ne jen adresa. Vybrané české
              názvy nabízím projektům, kterým mohou dát jasný směr.
            </p>
          </div>
          <div className={styles.domainList}>
            {selectedDomains.map((domain) => (
              <a
                href={`mailto:spoluprace@nachtigal-tomas.cz?subject=${encodeURIComponent(domain.subject)}`}
                key={domain.name}
              >
                <span>{domain.idx}</span>
                <strong>{domain.name}</strong>
                <p>{domain.description}</p>
                <Arrow />
              </a>
            ))}
          </div>
        </section>

        <section id="kontakt" className={styles.contactSection} aria-labelledby="contact-title">
          <div className={styles.contactInner}>
            <div className={styles.contactTop}>
              <p className={styles.eyebrow}>05 / Kontakt</p>
              <span><i /> Otevřený novým projektům a spolupráci</span>
            </div>
            <h2 id="contact-title">Máte něco, co má začít fungovat?</h2>
            <div className={styles.contactBottom}>
              <p>
                Napište mi stručně, co řešíte. Ozvu se a společně zjistíme,
                jestli dává smysl pokračovat.
              </p>
              <div>
                <a href="mailto:spoluprace@nachtigal-tomas.cz">
                  spoluprace@nachtigal-tomas.cz <Arrow />
                </a>
                <a href="tel:+420721419183">+420 721 419 183</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 Tomáš Nachtigal</span>
        <span>Portfolio / Projekty / Digitální nástroje</span>
        <a href="#top">Nahoru ↑</a>
      </footer>
    </div>
  );
}
