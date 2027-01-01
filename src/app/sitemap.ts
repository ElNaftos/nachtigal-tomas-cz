import type { MetadataRoute } from "next";
import { serviceCards } from "@/data/seo/services";
import { caseCards } from "@/data/seo/cases";
import { knowledgeCards } from "@/data/seo/knowledge";
import { SITE_URL } from "@/lib/site";

/**
 * Datum poslední skutečné změny obsahu. Měňte ho ručně, když se text opravdu změní:
 * datum, které se posune při každém nasazení, vyhledávače přestanou brát vážně.
 */
const UPDATED = {
  uvod: "2027-01-02",
  cv: "2026-12-25",
  sluzby: "2027-01-02",
  projekty: "2027-01-02",
  znalosti: "2026-06-28",
  poptavka: "2027-01-02",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string) => ({ url: `${SITE_URL}${path}`, lastModified });

  return [
    page("/", UPDATED.uvod),
    page("/poptavka", UPDATED.poptavka),
    page("/sluzby", UPDATED.sluzby),
    ...serviceCards.map((s) => page(`/sluzby/${s.slug}`, UPDATED.sluzby)),
    page("/projekty", UPDATED.projekty),
    ...caseCards.map((c) => page(`/projekty/${c.slug}`, UPDATED.projekty)),
    page("/znalosti", UPDATED.znalosti),
    ...knowledgeCards.map((k) => page(`/znalosti/${k.slug}`, UPDATED.znalosti)),
    page("/cv", UPDATED.cv),
  ];
}
