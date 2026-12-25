import type { Metadata } from "next";
import Link from "next/link";
import { SkydreamsGame } from "./SkydreamsGame";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Skydreams",
  description: "Malá odbočka od práce. Nekonečný závod v oblacích.",
  robots: { index: false, follow: false },
};

export default function BoredPage() {
  return (
    <main className={styles.page}>
      <SkydreamsGame />
      <Link className={styles.back} href="/" aria-label="Zpět na web">
        Zpět
      </Link>
      <p className={styles.help}>
        A / D nebo šipky · mezerník pro skok · R restart
      </p>
      <a
        className={styles.credit}
        href="https://js1024.fun/demos/2026/25/readme"
        target="_blank"
        rel="noreferrer"
      >
        Skydreams · Killed By A Pixel
      </a>
    </main>
  );
}
