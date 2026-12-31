import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGES } from "@/lib/og";
import { isLeadType } from "@/lib/lead";
import { deliveryMode } from "@/lib/lead-delivery";
import legal from "../legal.module.css";
import { LeadForm } from "./LeadForm";
import styles from "./poptavka.module.css";

const title = "Poptávka";
const description = "Napište Tomáši Nachtigalovi, co řešíte: nový web, nebo jak si vlastní nápad postavit s pomocí AI.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/poptavka" },
  openGraph: { title: `${title} — Tomáš Nachtigal`, description, url: "/poptavka", type: "website", images: OG_IMAGES },
};

export default async function PoptavkaPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { typ, z } = await searchParams;

  return (
    <main className={`${legal.page} ${styles.page}`}>
      <nav className={legal.topbar} aria-label="Navigace">
        <Link href="/">Zpět na web</Link>
        <Link href="/#projekty">Projekty</Link>
      </nav>

      <div className={styles.layout}>
        <header className={styles.intro}>
          <h1>Napište mi, co řešíte.</h1>
          <p>
            Nebo rovnou: <a href="mailto:spoluprace@nachtigal-tomas.cz">spoluprace@nachtigal-tomas.cz</a>
            <br />
            <a href="tel:+420721419183">+420 721 419 183</a>
          </p>
        </header>

        <LeadForm
          initialType={isLeadType(typ) ? typ : "web"}
          source={z === "demo" ? "demo" : "web"}
          mode={deliveryMode()}
        />
      </div>
    </main>
  );
}
