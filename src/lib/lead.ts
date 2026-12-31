/** Typy poptávky a jejich texty. Klíč `typ` používá adresa /poptavka?typ=… i závěr interaktivní ukázky. */
export const LEAD_TYPES = {
  web: {
    label: "Chci podobný web",
    subject: "Chci podobný web",
    hint: "Co má web dělat, pro koho je a jestli už nějaký máte.",
  },
  ai: {
    label: "Chci se to naučit s AI",
    subject: "Konzultace: chci se to naučit s AI",
    hint: "Na čem chcete pracovat a jaké máte s AI dosavadní zkušenosti.",
  },
  jine: {
    label: "Něco jiného",
    subject: "Poptávka z webu",
    hint: "Popište, co řešíte.",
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
