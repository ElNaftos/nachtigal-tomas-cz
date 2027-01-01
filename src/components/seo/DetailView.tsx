import Image from "next/image";
import type { DetailPage } from "@/data/seo/types";
import { ContentBlocks } from "./ContentBlocks";
import { Faq } from "./Faq";
import { RelatedLinks } from "./RelatedLinks";
import { ContactCta } from "./ContactCta";
import { JsonLd } from "./JsonLd";
import { ProofList } from "./ProofList";

/**
 * Vykreslí detailní stránku (služba / případová studie / znalostní článek)
 * z jednotného datového tvaru DetailPage.
 */
export function DetailView({
  page,
  label,
  jsonLd,
  compactTitle = false,
  heroImage,
  externalCta,
}: {
  page: DetailPage;
  /** Mono label nad nadpisem, např. „Služby" nebo „Případová studie". */
  label: string;
  /** Doplňková strukturovaná data (Service / Article / CreativeWork). */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Menší desktopový titulek pro názvy případových studií. */
  compactTitle?: boolean;
  /** Responzivní náhled projektu zobrazený bez ořezu. */
  heroImage?: { src: string; alt: string };
  /** Viditelné CTA na živý web projektu. */
  externalCta?: { href: string; label: string; url: string };
}) {
  return (
    <article>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}

      <header>
        <p className="label mb-6">{label}</p>
        <h1
          className={`font-serif ${
            compactTitle
              ? "text-[clamp(38px,4.5vw,58px)]"
              : "text-[clamp(38px,6vw,72px)]"
          } leading-[1.04] tracking-[-0.025em] text-[var(--ink)] m-0`}
        >
          {page.h1}
        </h1>
        {heroImage ? (
          <figure className="mt-10 overflow-hidden border border-[var(--rule-soft)] bg-[var(--bg-elev)]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={800}
              height={666}
              loading="eager"
              sizes="(max-width: 768px) calc(100vw - 48px), 760px"
              className="block h-auto w-full"
            />
          </figure>
        ) : null}
        {externalCta ? (
          <a
            className="project-site-cta"
            href={externalCta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              <small>Živý projekt</small>
              {externalCta.label}
            </span>
            <span>
              {externalCta.url}
            </span>
          </a>
        ) : null}
        <div className="mt-9 space-y-5">
          {page.lead.map((p, i) => (
            <p
              key={i}
              className="font-sans text-[19px] leading-[1.6] font-light text-[var(--ink)]"
              style={{ textWrap: "pretty" } as React.CSSProperties}
            >
              {p}
            </p>
          ))}
        </div>
      </header>

      <div className="mt-10">
        <ContentBlocks blocks={page.blocks} />
      </div>

      {page.proof ? <ProofList items={page.proof} /> : null}

      <ContactCta text={page.cta} leadType={page.leadType} source={page.slug} />

      {page.faq && page.faq.length > 0 ? <Faq items={page.faq} /> : null}

      {page.related ? (
        <RelatedLinks heading={page.related.heading} links={page.related.links} />
      ) : null}
    </article>
  );
}
