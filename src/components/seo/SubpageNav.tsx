import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { DEMO_LABEL, DEMO_URL } from "@/lib/demo";

/**
 * Decentní horní lišta pro podstránky SEO/GEO vrstvy.
 * Hlavní menu zůstává jednoduché — jen návrat domů a tři kotvy z homepage.
 */
export function SubpageNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule-soft)] bg-[color-mix(in_srgb,var(--bg)_94%,transparent)] backdrop-blur-md">
      <nav className="max-w-[1280px] mx-auto px-[clamp(24px,5vw,96px)] min-h-20 py-3 flex items-center justify-between gap-5">
        <Link
          href="/"
          className="flex items-center gap-3 font-sans text-[12px] font-bold leading-none uppercase text-[var(--ink)]"
        >
          <span className="grid size-10 place-items-center rounded-full bg-[var(--cream)] text-white">
            TN
          </span>
          <span className="max-sm:hidden">
            Tomáš
            <br />
            Nachtigal
          </span>
        </Link>
        <div className="flex items-center gap-x-[clamp(12px,2vw,28px)] gap-y-2 font-mono text-[11px] tracking-[0.05em] uppercase text-[var(--ink-dim)] max-md:hidden">
          <Link href="/#projekty" className="hover:text-[var(--cream)] transition-colors max-sm:hidden">
            Projekty
          </Link>
          <Link href="/sluzby" className="hover:text-[var(--cream)] transition-colors">
            Služby
          </Link>
          <Link href="/znalosti" className="hover:text-[var(--cream)] transition-colors max-md:hidden">
            Znalosti
          </Link>
          <Link href="/cv" className="hover:text-[var(--cream)] transition-colors">
            CV
          </Link>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener"
            className="whitespace-nowrap hover:text-[var(--cream)] transition-colors max-lg:hidden"
          >
            {DEMO_LABEL} <span aria-hidden="true">↗</span>
          </a>
          <Link
            href="/poptavka"
            className="whitespace-nowrap bg-[var(--cream)] px-4 py-2.5 text-white transition-colors hover:bg-[var(--ink)]"
          >
            Napsat poptávku
          </Link>
        </div>
        <MobileMenu
          items={[
            { label: "Úvod", href: "/" },
            { label: "Projekty", href: "/#projekty" },
            { label: "Služby", href: "/sluzby" },
            { label: "Znalosti", href: "/znalosti" },
            { label: "Profesní CV", href: "/cv" },
            { label: "Poptávka", href: "/poptavka" },
            { label: DEMO_LABEL, href: DEMO_URL, external: true },
          ]}
        />
      </nav>
    </header>
  );
}
