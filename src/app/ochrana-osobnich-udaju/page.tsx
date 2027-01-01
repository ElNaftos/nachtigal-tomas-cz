import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import Link from "next/link";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů",
  description: "Informace o zpracování osobních údajů na webu Tomáše Nachtigala.",
  alternates: { canonical: "/ochrana-osobnich-udaju" },
  openGraph: {
    title: "Ochrana osobních údajů — Tomáš Nachtigal",
    description: "Informace o zpracování osobních údajů na webu Tomáše Nachtigala.",
    url: "/ochrana-osobnich-udaju",
    type: "website",
    images: OG_IMAGES,
  },
};

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.topbar} aria-label="Navigace právních informací">
        <Link href="/">Zpět na web</Link>
        <Link href="/cookies">Cookies</Link>
      </nav>

      <header className={styles.hero}>
        <h1>Ochrana osobních údajů</h1>
      </header>

      <div className={styles.content}>
        <aside className={styles.meta}>
          <p>Platné od 1. ledna 2027</p>
          <p>
            Tomáš Nachtigal<br />
            IČO 17739675<br />
            <a href="https://www.mesec.cz/rejstrik-firem/adresni-misto-praha-552-18000-22395644">
              Děčínská 552/1<br />
              Střížkov, 180 00 Praha 8
            </a>
          </p>
          <p>
            <a href="mailto:spoluprace@nachtigal-tomas.cz">
              spoluprace@nachtigal-tomas.cz
            </a>
          </p>
        </aside>

        <article className={styles.article}>
          <section>
            <h2>Kdo údaje zpracovává</h2>
            <p>
              Správcem osobních údajů je Tomáš Nachtigal, IČO 17739675, se
              sídlem Děčínská 552/1, Střížkov, 180 00 Praha 8. Správce
              nejmenoval pověřence pro ochranu osobních údajů.
            </p>
          </section>

          <section>
            <h2>Jaké údaje a proč</h2>
            <h3>Komunikace a poptávky</h3>
            <p>
              Když napíšete e-mail, zavoláte nebo vyplníte poptávkový formulář, zpracovávám údaje, které mi
              sami sdělíte, zejména jméno, kontaktní údaje a obsah komunikace.
              K poptávce z formuláře se uloží i to, z jaké kampaně jste přišli,
              pokud to bylo v adrese odkazu.
              Důvodem je vyřízení poptávky, jednání o spolupráci a případné
              plnění smlouvy. Právním základem jsou kroky před uzavřením
              smlouvy, plnění smlouvy a oprávněný zájem na evidenci komunikace.
            </p>
            <h3>Provoz a zabezpečení webu</h3>
            <p>
              Hosting může v technických protokolech krátkodobě zpracovat IP
              adresu, datum a čas požadavku, adresu navštívené stránky a údaje o
              prohlížeči. Účelem je bezpečný a spolehlivý provoz webu. Právním
              základem je oprávněný zájem; záznamy se mažou podle provozních a
              bezpečnostních lhůt poskytovatele hostingu, případně později,
              pokud jsou nutné k řešení bezpečnostního incidentu.
            </p>
            <h3>Dobrovolná analytika</h3>
            <p>
              Po vašem souhlasu se spustí Google Analytics 4 na tomto webu
              i v interaktivní ukázce, na kterou odkazuje. Zpracovává údaje o používání webu, identifikátor prohlížeče, informace o zařízení
              a prohlížeči a přibližnou polohu. Účelem je souhrnné měření
              návštěvnosti a zlepšování webu. Právním základem je váš souhlas,
              který můžete kdykoli odvolat v nastavení cookies.
            </p>
          </section>

          <section>
            <h2>Doba uchování</h2>
            <ul>
              <li>běžnou poptávkovou komunikaci zpravidla nejdéle 3 roky od jejího ukončení,</li>
              <li>kopie zprávy z formuláře u služby Resend 30 dní,</li>
              <li>smluvní a účetní podklady po dobu stanovenou právními předpisy,</li>
              <li>analytická data na úrovni uživatele a události nejdéle 14 měsíců,</li>
              <li>analytické cookies podle jejich vlastní doby platnosti uvedené v zásadách cookies.</li>
            </ul>
          </section>

          <section>
            <h2>Komu mohou být údaje zpřístupněny</h2>
            <p>
              Údaje mohou podle potřeby zpracovávat poskytovatel hostingu
              Vercel, poskytovatel e-mailu, služba Resend (USA), která mi
              doručuje zprávy z poptávkového formuláře, a po udělení souhlasu společnost
              Google Ireland Limited jako poskytovatel Google Analytics.
              Někteří dodavatelé mohou zapojovat subdodavatele mimo EU/EHP;
              předání se opírá o odpovídající právní mechanismy, zejména
              standardní smluvní doložky nebo rozhodnutí o odpovídající ochraně.
            </p>
          </section>

          <section>
            <h2>Vaše práva</h2>
            <p>
              Máte právo požadovat přístup k údajům, jejich opravu nebo výmaz,
              omezení zpracování, vznést námitku, získat přenositelné údaje a
              kdykoli odvolat souhlas, aniž by tím byla dotčena zákonnost
              předchozího zpracování. Požadavek pošlete na výše uvedený e-mail.
              Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů,
              Pplk. Sochora 27, 170 00 Praha 7, <a href="https://uoou.gov.cz/">uoou.gov.cz</a>.
            </p>
            <p>
              Nedochází k automatizovanému rozhodování ani profilování, které
              by pro vás mělo právní nebo obdobně významné účinky.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
