export type Domain = {
  idx: string;
  name: string;
  description: string;
  subject: string;
  /** Co na doméně právě běží. Vyplněno = na prodej s projektem i bez něj. */
  project?: string;
};

export const domains: Domain[] = [
  {
    idx: "A / 01",
    name: "ocni-optika.cz",
    description:
      "Bundle 3 domén pro síť optik nebo e-shop s brýlemi. Včetně variant ocni-optik.cz a ocni-optiky.cz.",
    subject: "Zájem o domény oční-optika",
  },
  {
    idx: "A / 02",
    name: "zasoby.cz",
    description:
      "Slovníková doména. Logistika, sklady, e-commerce, prepper komunita.",
    subject: "Zájem o doménu zásoby.cz",
    project: "interní obchodní nástroj",
  },
  {
    idx: "A / 03",
    name: "osoby.cz",
    description:
      "Jedinečné slovo. HR platforma, CRM, public records, networking.",
    subject: "Zájem o doménu osoby.cz",
    project: "rodokmeny na zakázku",
  },
  {
    idx: "A / 04",
    name: "volnost.cz",
    description:
      "Konceptuální. Cestování, lifestyle, finanční nezávislost, nábor.",
    subject: "Zájem o doménu volnost.cz",
    project: "hledání práce podle CV",
  },
  {
    idx: "A / 05",
    name: "spravedlnost.cz",
    description:
      "Silná hodnotová doména. Právní služby, žurnalistika, advokacie.",
    subject: "Zájem o doménu spravedlnost.cz",
    project: "data o fungování úřadů",
  },
  {
    idx: "A / 06",
    name: "ornitolog.cz",
    description:
      "Niche, ale silná. Komunita pozorovatelů ptáků, e-shop s vybavením, blog.",
    subject: "Zájem o doménu ornitolog.cz",
  },
  {
    idx: "A / 07",
    name: "deepstack.cz",
    description: "Tech / dev brand. Poker, AI infrastruktura, full-stack agentura.",
    subject: "Zájem o doménu deepstack.cz",
  },
];
