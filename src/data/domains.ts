export type Domain = {
  idx: string;
  name: string;
  description: string;
  aliases?: string[];
  subject: string;
};

export const domains: Domain[] = [
  {
    idx: "A / 01",
    name: "ocni-optika.cz",
    description:
      "Balíček tří domén pro optiku, e-shop s brýlemi nebo síť poboček. Včetně",
    aliases: ["ocni-optik.cz", "ocni-optiky.cz"],
    subject: "Zájem o domény oční-optika",
  },
  {
    idx: "A / 02",
    name: "zasoby.cz",
    description:
      "Pro logistiku, sklady, zásobování, e-commerce nebo krizové zásoby.",
    subject: "Zájem o doménu zásoby.cz",
  },
  {
    idx: "A / 03",
    name: "osoby.cz",
    description:
      "Pro HR, CRM, networking, profily nebo veřejné databáze.",
    subject: "Zájem o doménu osoby.cz",
  },
  {
    idx: "A / 04",
    name: "volnost.cz",
    description:
      "Pro cestování, lifestyle, flexibilní práci nebo finanční nezávislost.",
    subject: "Zájem o doménu volnost.cz",
  },
  {
    idx: "A / 05",
    name: "ornitolog.cz",
    description:
      "Pro komunitu, magazín, katalog nebo e-shop s vybavením do přírody.",
    subject: "Zájem o doménu ornitolog.cz",
  },
  {
    idx: "A / 06",
    name: "deepstack.cz",
    description: "Pro AI, vývoj, datové projekty nebo technologickou značku.",
    subject: "Zájem o doménu deepstack.cz",
  },
];
