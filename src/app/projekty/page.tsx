import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import { PageShell } from "@/components/seo/PageShell";
import { IndexHeader } from "@/components/seo/IndexHeader";
import { CardList } from "@/components/seo/CardList";
import { ContactCta } from "@/components/seo/ContactCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { projectsIndex, caseCards } from "@/data/seo/cases";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: projectsIndex.title },
  description: projectsIndex.description,
  alternates: { canonical: "/projekty" },
  openGraph: {
    title: projectsIndex.title,
    description: projectsIndex.description,
    url: `${SITE_URL}/projekty`,
    type: "website",
    images: OG_IMAGES,
  },
};

const itemListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Projekty",
  itemListElement: caseCards.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    url: `${SITE_URL}/projekty/${c.slug}`,
  })),
};

export default function ProjektyPage() {
  return (
    <PageShell
      width="wide"
      crumbs={[
        { label: "Domů", href: "/" },
        { label: "Projekty", href: "/projekty" },
      ]}
    >
      <JsonLd data={itemListLd} />
      <IndexHeader h1={projectsIndex.h1} lead={projectsIndex.lead} />
      <CardList
        cards={caseCards.map((c) => ({
          href: `/projekty/${c.slug}`,
          name: c.name,
          text: c.text,
          cta: "Detail projektu",
        }))}
      />
      <ContactCta title="Další může být váš." text="Napište, co má projekt vyřešit a kdo ho bude používat." source="projekty" />
    </PageShell>
  );
}
