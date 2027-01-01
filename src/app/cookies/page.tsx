import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Zásady používání cookies",
  description: "Informace o cookies a analytice na webu Tomáše Nachtigala.",
  alternates: { canonical: "/cookies" },
  openGraph: {
    title: "Zásady používání cookies — Tomáš Nachtigal",
    description: "Informace o cookies a analytice na webu Tomáše Nachtigala.",
    url: "/cookies",
    type: "website",
    images: OG_IMAGES,
  },
};

export default function CookiesPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.topbar} aria-label="Navigace právních informací">
        <Link href="/">Zpět na web</Link>
        <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link>
      </nav>

      <header className={styles.hero}>
        <h1>Cookies a měření návštěvnosti</h1>
      </header>

      <div className={styles.content}>
        <aside className={styles.meta}>
          <p>Platné od 31. prosince 2026</p>
          <p>Analytika se spouští pouze po souhlasu.</p>
          <p>
            Tomáš Nachtigal<br />
            IČO 17739675<br />
            <a href="https://www.mesec.cz/rejstrik-firem/adresni-misto-praha-552-18000-22395644">
              Děčínská 552/1<br />
              Střížkov, 180 00 Praha 8
            </a>
          </p>
        </aside>

        <article className={styles.article}>
          <section>
            <h2>Jak web používá úložiště</h2>
            <p>
              Web používá technické úložiště nezbytné pro zapamatování vašeho
              rozhodnutí a plynulé fungování rozhraní. Analytické cookies se
              uloží pouze tehdy, když zvolíte „Povolit analytiku“. Odmítnutí
              nemá vliv na dostupnost webu.
            </p>
          </section>

          <section>
            <h2>Používané položky</h2>
            <table className={styles.cookieTable}>
              <thead>
                <tr>
                  <th>Název</th>
                  <th>Účel</th>
                  <th>Poskytovatel</th>
                  <th>Doba</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>tn-cookie-consent-v1</td>
                  <td>Zapamatování volby souhlasu v localStorage.</td>
                  <td>Tento web</td>
                  <td>Do smazání dat webu nebo změny verze souhlasu</td>
                </tr>
                <tr>
                  <td>tn-consent</td>
                  <td>Sdílení volby souhlasu mezi tímto webem a interaktivní ukázkou.</td>
                  <td>Tento web</td>
                  <td>180 dní</td>
                </tr>
                <tr>
                  <td>tn-demo-popup-v1</td>
                  <td>Aby se pozvánka na interaktivní ukázku nezobrazila dvakrát, v sessionStorage.</td>
                  <td>Tento web</td>
                  <td>Do zavření panelu</td>
                </tr>
                <tr>
                  <td>tn-utm</td>
                  <td>Z jaké kampaně jste přišli, v sessionStorage. Ukládá se jen se souhlasem.</td>
                  <td>Tento web</td>
                  <td>Do zavření panelu</td>
                </tr>
                <tr>
                  <td>tn-route-transition</td>
                  <td>Dokončení přechodu mezi portfoliem a CV v sessionStorage.</td>
                  <td>Tento web</td>
                  <td>Aktuální relace, nejvýše několik sekund po přechodu</td>
                </tr>
                <tr>
                  <td>_ga</td>
                  <td>Rozlišení návštěvníků pro Google Analytics 4.</td>
                  <td>Google Analytics</td>
                  <td>Až 2 roky</td>
                </tr>
                <tr>
                  <td>_ga_&lt;ID&gt;</td>
                  <td>Uchování stavu relace pro Google Analytics 4.</td>
                  <td>Google Analytics</td>
                  <td>Až 2 roky</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h2>Změna nebo odvolání souhlasu</h2>
            <p>
              Souhlas můžete kdykoli změnit. Po odmítnutí se analytický skript
              nenačte a web se pokusí existující analytické cookies odstranit.
              Cookies můžete odstranit také přímo v nastavení prohlížeče.
            </p>
            <div className={styles.settingsButton}>
              <CookieSettingsButton />
            </div>
          </section>

          <section>
            <h2>Další informace</h2>
            <p>
              Podrobnosti o správci, příjemcích, době uchování a vašich právech
              najdete v dokumentu <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link>.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
