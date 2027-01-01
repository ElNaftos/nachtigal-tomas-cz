/**
 * Sdílené typy pro nenápadnou SEO/GEO vrstvu (služby, projekty, znalosti).
 * Obsah se přebírá 1:1 ze zadání — bloky se jen vykreslují, nepřepisují.
 */

import type { LeadType } from "@/lib/lead";

export type FaqItem = { q: string; a: string };

export type RelatedLink = { label: string; href: string };

/** Obsahový blok detailní stránky. */
export type ContentBlock =
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "pre"; text: string }
  /** Očíslované kroky: postup nebo varianty. */
  | { kind: "steps"; items: { title: string; text: string }[] };

/** Společný tvar pro detail služby, případovou studii i znalostní článek. */
export type DetailPage = {
  slug: string;
  /** <title> */
  title: string;
  /** meta description */
  description: string;
  h1: string;
  /** Krátký label v breadcrumbu. */
  crumb: string;
  /** Úvodní (větší) odstavce nad hlavním tělem. */
  lead: string[];
  blocks: ContentBlock[];
  /** Skutečné projekty, na kterých je vidět to, o čem stránka mluví. */
  proof?: { slug: string; note: string }[];
  /** Které téma se předvybere v poptávkovém formuláři. */
  leadType?: LeadType;
  /** Text CTA bloku před odkazem na kontakt. */
  cta?: string;
  faq?: FaqItem[];
  /** „Související služby" / interní prolinkování. */
  related?: { heading: string; links: RelatedLink[] };
};

export type StudyMedia =
  | { kind: "image"; src: string; alt: string; note: string; phone?: boolean }
  | { kind: "loop"; src: string; poster: string; alt: string; note: string };

/**
 * Podrobná případová studie. Čísla musí být dohledatelná na veřejném webu projektu
 * (source) a platí k datu v `checked`.
 */
export type Study = {
  kind: string;
  hero: StudyMedia;
  checked: string;
  facts: { value: string; label: string }[];
  problem: string[];
  idea: string[];
  steps: { title: string; text: string }[];
  tech: string[];
  obstacles: { title: string; text: string }[];
  result: string[];
  /** Co projekt (zatím) neumí nebo netvrdí. */
  limits: string;
  gallery: StudyMedia[];
  /** Kde se dá podobný přístup použít a na co navázat. */
  offer: { title: string; text: string; leadType: LeadType };
};
