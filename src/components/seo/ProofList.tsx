import Link from "next/link";
import { caseCards } from "@/data/seo/cases";

/** Projekty, na kterých je služba vidět. Název se bere z karet, ať se nerozejde. */
export function ProofList({ items }: { items: { slug: string; note: string }[] }) {
  return (
    <section className="proof">
      <h2>Kde je to vidět</h2>
      <ul>
        {items.map((item) => (
          <li key={item.slug}>
            <Link href={`/projekty/${item.slug}`}>
              <strong>{caseCards.find((card) => card.slug === item.slug)?.name}</strong>
              <span>{item.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
