/** Typy poptávky a jejich texty. Klíč `typ` používá adresa /poptavka?typ=… i závěr interaktivní ukázky. */
export const LEAD_TYPES = {
  web: {
    label: "Web nebo e-shop",
    subject: "Poptávka: web nebo e-shop",
    hint: "Co má web dělat, pro koho je a jestli už nějaký máte.",
  },
  nastroj: {
    label: "Aplikace nebo interní nástroj",
    subject: "Poptávka: aplikace nebo nástroj",
    hint: "Co dnes řešíte v tabulkách, na papíře nebo ručně a kdo s tím pracuje.",
  },
  automatizace: {
    label: "Automatizace práce",
    subject: "Poptávka: automatizace",
    hint: "Který úkol se pořád opakuje, jak často a v jakých programech.",
  },
  ai: {
    label: "Naučit se to s AI",
    subject: "Konzultace: chci se to naučit s AI",
    hint: "Na čem chcete pracovat a jaké máte s AI dosavadní zkušenosti.",
  },
  jine: {
    label: "Něco jiného, nebo ještě nevím",
    subject: "Poptávka z webu",
    hint: "Popište vlastními slovy, co řešíte. Přesné zadání nepotřebujete.",
  },
} as const;

export type LeadType = keyof typeof LEAD_TYPES;
export const LEAD_EMAIL = "spoluprace@nachtigal-tomas.cz";

export const isLeadType = (value: unknown): value is LeadType =>
  typeof value === "string" && Object.hasOwn(LEAD_TYPES, value);

export type Lead = {
  typ: LeadType;
  jmeno: string;
  email: string;
  zprava: string;
  zdroj: string;
  utm: Record<string, string>;
};
