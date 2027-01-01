import Link from "next/link";
import type { LeadType } from "@/lib/lead";

const EMAIL = "spoluprace@nachtigal-tomas.cz";

/** Závěrečná výzva podstránek: nejkratší cesta do formuláře, vedle ní e-mail a telefon. */
export function ContactCta({
  title = "Řešíte něco podobného?",
  text,
  leadType,
  source,
}: {
  title?: string;
  text?: string;
  leadType?: LeadType;
  /** Odkud člověk přišel, pro přehled v poptávce. */
  source?: string;
}) {
  const query = new URLSearchParams({
    ...(leadType ? { typ: leadType } : {}),
    ...(source ? { z: source } : {}),
  }).toString();

  return (
    <section className="detail-cta">
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
      <div className="detail-cta__actions">
        <Link href={`/poptavka${query ? `?${query}` : ""}`}>Popsat, co řešíte</Link>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a href="tel:+420721419183">721 419 183</a>
      </div>
    </section>
  );
}
