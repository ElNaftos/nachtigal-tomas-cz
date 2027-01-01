import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import Link from "next/link";
import { CvScrollMotion } from "@/components/CvScrollMotion";
import { MobileMenu } from "@/components/MobileMenu";
import styles from "./cv.module.css";

const PDF_URL = "/CV.Nachtigal.Tomas.pdf";

export const metadata: Metadata = {
  title: { absolute: "Tomáš Nachtigal — profesní profil a CV" },
  description:
    "Profesní profil Tomáše Nachtigala. Zkušenosti z obchodu, vedení provozu, e-commerce a tvorby digitálních produktů. CV ke stažení.",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "Tomáš Nachtigal — profesní profil a CV",
    description: "Zkušenosti z obchodu, vedení provozu, e-commerce a tvorby digitálních produktů.",
    url: "/cv",
    type: "website",
    images: OG_IMAGES,
  },
};

const journey = [
  {
    number: "01",
    title: "Servis a přímý prodej",
    text: "Servis elektroniky a přímý prodej mě naučily vysvětlit technickou věc někomu, kdo jí nerozumí, a rovnou mu prodat řešení, ne jen produkt.",
  },
  {
    number: "02",
    title: "Vedení pobočky",
    text: "Vedení pobočky mi ukázalo, jak moc na sebe provoz, lidi a zákazník navazují – jedna špatně nastavená věc v procesu dokáže zpomalit všechno kolem.",
  },
  {
    number: "03",
    title: "Vlastní podnikání",
    text: "Vlastní podnikání na repasovanou elektroniku a spolupráce s Forza Refurbished mě naučily nejvíc: dobrý produkt a dobré partnerství ještě neznamenají životaschopný byznys. Marže na trhu nedávaly smysl, tak jsem to utlumil. Odnesl jsem si jedno: nejvíc mě baví řešit věci komplexně – rozebrat celý problém a najít cestu ven.",
  },
] as const;

const skills = [
  "Next.js",
  "Supabase",
  "Vercel",
  "GitHub",
  "Shoptet (pokročile)",
  "SEO/GEO (Google Digital Garage)",
  "AI nástroje: Claude Code, Codex…",
  "AI & Digital Skills Certification",
  "UX / informační architektura",
  "Přímý prodej",
  "Cenotvorba",
  "E-commerce",
  "Řízení provozu",
  "Mezinárodní obchod",
] as const;

export default function CvPage() {
  return (
    <div id="top" className={styles.page}>
      <CvScrollMotion />
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/">
            Tomáš Nachtigal
          </Link>
          <nav className={styles.nav} aria-label="Navigace profesního profilu">
            <a href="#cesta">Pracovní cesta</a>
            <a href="#hodnota">Hodnota</a>
            <a href="#hledam">Co hledám</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <div className={styles.headerActions}>
            <MobileMenu
              breakpoint="tablet"
              items={[
                { label: "Pracovní cesta", href: "#cesta" },
                { label: "Hodnota", href: "#hodnota" },
                { label: "Co hledám", href: "#hledam" },
                { label: "Kontakt", href: "#kontakt" },
                { label: "Portfolio", href: "/" },
                {
                  label: "Stáhnout CV",
                  href: PDF_URL,
                  meta: "PDF",
                  download: "CV-Tomas-Nachtigal.pdf",
                },
              ]}
            />
            <a className={`${styles.button} ${styles.buttonSmall}`} href={PDF_URL} download="CV-Tomas-Nachtigal.pdf">
              Stáhnout CV
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="cv-title">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Profesní profil / CV</p>
              <h1 id="cv-title">Tomáš <em className={styles.headingAccent}>Nachtigal</em></h1>
              <h2>Rád se zapřu do práce, která má <em className={styles.headingAccent}>smysl</em> a je vidět, že k něčemu byla.</h2>
              <p className={styles.heroText}>
                Prošel jsem servisem elektroniky, přímým prodejem, vedením pobočky i vlastním podnikáním. Poslední roky stavím weby, e-shopy a databázové nástroje – ne proto, že bych se považoval za programátora, ale protože je to nejrychlejší způsob, jak nápad proměnit v něco reálného.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.button} href={PDF_URL} download="CV-Tomas-Nachtigal.pdf">
                  CV ke stažení
                </a>
                <Link className={styles.textLink} href="/#projekty">
                  Podívat se na projekty
                </Link>
              </div>
            </div>

            <figure className={styles.videoCard}>
              <div className={styles.videoMeta}>
                <span>Krátké představení</span>
                <span>00:56</span>
              </div>
              <div className={styles.videoFrame}>
                <video
                  autoPlay
                  muted
                  controls
                  playsInline
                  preload="metadata"
                  poster="/cv-media/tomas-intro-poster.jpg"
                  aria-label="Krátké představení Tomáše Nachtigala"
                >
                  <source src="/cv-media/tomas-intro.mp4" type="video/mp4" />
                  Váš prohlížeč nepodporuje přehrávání videa.
                </video>
              </div>
              <figcaption>
                <span>Video se spustí bez zvuku.</span>
                <span>Zvuk zapnete v přehrávači.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="cesta" className={`${styles.section} ${styles.journeySection}`} aria-labelledby="journey-title">
          <div className={styles.container}>
            <header className={styles.sectionHeading} data-cv-reveal="up">
              <h2 id="journey-title">Pracovní cesta</h2>
            </header>

            <div className={styles.journeyTimeline} data-cv-reveal="timeline">
              {journey.map((item, index) => (
                <article
                  className={styles.journeyCard}
                  data-cv-reveal={
                    index === 0 ? "card-left" : index === 1 ? "card-right" : "card-rise"
                  }
                  data-cv-delay={item.number}
                  key={item.number}
                >
                  <div className={styles.journeyLabel}>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <aside className={styles.downloadBand} data-cv-reveal="slide-right">
              <div>
                <p className={styles.eyebrow}>PDF / Celý životopis</p>
                <h3>Zajímají vás detaily? Přečtěte si moje CV</h3>
              </div>
              <a className={styles.downloadLink} href={PDF_URL} download="CV-Tomas-Nachtigal.pdf">
                CV KE STAŽENÍ
              </a>
            </aside>
          </div>
        </section>

        <section id="hodnota" className={`${styles.section} ${styles.valueSection}`} aria-labelledby="value-title">
          <div className={`${styles.container} ${styles.splitSection}`}>
            <header className={styles.sideHeading} data-cv-reveal="left">
              <h2 id="value-title">V čem přináším <em className={styles.headingAccent}>hodnotu</em></h2>
              <Link className={styles.projectButton} href="/#projekty">
                <span className={styles.projectButtonCopy}>Podívat se na projekty</span>
              </Link>
            </header>
            <div className={styles.valueCards}>
              <article className={styles.valuePerspective} data-cv-reveal="tilt-left" data-cv-delay="01">
                <span>Široký pohled</span>
                <p>Nejsem specialista na jednu věc. Umím zároveň myslet na zákazníka, proces i technologii a poskládat z toho řešení, které dává smysl v praxi.</p>
              </article>
              <article className={styles.valueSpeed} data-cv-reveal="tilt-right" data-cv-delay="02">
                <span>Od nápadu k první verzi</span>
                <p>Cesta od nápadu k první funkční verzi mi netrvá měsíce, ať jde o převod složité matematiky do použitelné aplikace, e-shop nebo datový nástroj.</p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.environmentSection}`} aria-labelledby="environment-title">
          <div className={styles.container}>
            <header className={styles.sectionHeading} data-cv-reveal="up">
              <h2 id="environment-title">Prostředí, kde podávám nejlepší <em className={styles.headingAccent}>výkon</em></h2>
            </header>
            <div className={styles.environmentGrid}>
              <article
                className={`${styles.environmentCard} ${styles.environmentGood}`}
                data-cv-reveal="stack-left"
              >
                <div className={styles.environmentTitle}>
                  <span>✓</span>
                  <h3>Daří se mi tam, kde:</h3>
                </div>
                <p>
                  je jasný cíl,<br />
                  mám prostor hledat vlastní cestu<br />
                  a za prací vidím skutečný výsledek.
                </p>
              </article>
              <article
                className={`${styles.environmentCard} ${styles.environmentBad}`}
                data-cv-reveal="stack-right"
                data-cv-delay="01"
              >
                <div className={styles.environmentTitle}>
                  <span>−</span>
                  <h3>Energii ztrácím tam, kde:</h3>
                </div>
                <p>
                  převládá mikromanagement,<br />
                  každý krok čeká na schválení<br />
                  a není prostor věci zlepšovat.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="hledam" className={`${styles.section} ${styles.searchSection}`} aria-labelledby="search-title">
          <div className={`${styles.container} ${styles.searchInner}`}>
            <header data-cv-reveal="left">
              <h2 id="search-title">Co <em className={styles.headingAccent}>hledám</em></h2>
            </header>
            <div className={styles.searchCopy} data-cv-reveal="slide-up">
              <p><em>Smysl pro mě dávají role na pomezí projektového řízení, produktu, e-commerce, business developmentu a provozu – spíš v menší nebo středně velké firmě, kde můžu převzít širší odpovědnost.</em></p>
              <p><em>Nejsem seniorní vývojář ani zkušený korporátní manažer. Umím se ale rychle zorientovat v problému a najít cestu, která funguje.</em></p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.skillsSection}`} aria-labelledby="skills-title">
          <div className={`${styles.container} ${styles.skillsInner}`}>
            <header data-cv-reveal="left">
              <h2 id="skills-title">Dovednosti a <em className={styles.headingAccent}>nástroje</em></h2>
            </header>
            <div className={styles.skillsContent} data-cv-reveal="scale-in">
              <p className={styles.skillsLead}>
                Technologie, obchodní zkušenosti a provozní dovednosti, které při práci nejčastěji propojuji.
              </p>
              <div className={styles.skillTags} aria-label="Dovednosti a používané nástroje">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="kontakt" className={`${styles.section} ${styles.contactSection}`} aria-labelledby="contact-title">
          <div className={`${styles.container} ${styles.contactInner}`}>
            <div data-cv-reveal="left">
              <h2 id="contact-title">Kontakt</h2>
            </div>
            <div className={styles.contactCopy} data-cv-reveal="slide-left">
              <p>Napište mi, ať se potkáme a zjistíme, jestli dává smysl spolupracovat.</p>
              <div className={styles.contactLinks}>
                <a href="mailto:spoluprace@nachtigal-tomas.cz">spoluprace@nachtigal-tomas.cz</a>
                <a href="tel:+420721419183">+420 721 419 183</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <span>© 2026 Tomáš Nachtigal</span>
          <span>Profesní profil / CV</span>
          <a href="#top">Nahoru</a>
        </div>
      </footer>
    </div>
  );
}
