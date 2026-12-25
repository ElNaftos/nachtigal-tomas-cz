export type Project = {
  slug: string;
  number: string;
  name: string;
  url: string;
  href: string;
  eyebrow: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  tags: string[];
  wideImage?: boolean;
};

const projectOrder = [
  "hernicentro-cz",
  "mapasaun-cz",
  "hrs-sanitky-cz",
  "zaduchod-cz",
  "uvernareko-cz",
  "chytresazeni-cz",
  "rephone-cz",
  "racingblood-eu",
  "bladers-eu",
  "bladers-cz",
  "spravedlnost-cz",
  "volnost-cz",
  "osoby-cz",
  "archa",
  "safrankova-karolina-cz",
] as const;

const projectCatalog: Omit<Project, "number">[] = [
  {
    slug: "hrs-sanitky-cz",
    name: "HRS Sanitky",
    url: "hrs-sanitky.cz",
    href: "https://hrs-sanitky.cz",
    eyebrow: "Zdravotnická doprava · 2025",
    tagline: "Důvěryhodná prezentace zdravotnické dopravy.",
    description:
      "Moderní prezentační web pro zdravotnickou dopravní službu. Jasně komunikuje poskytované služby, usnadňuje kontakt a bez tření funguje na mobilních zařízeních.",
    image: "/projects/hrs-sanitky.jpg",
    accent: "#6fd29a",
    tags: ["Next.js", "Obsah", "UX", "Vercel"],
    wideImage: true,
  },
  {
    slug: "zaduchod-cz",
    name: "ZaDůchod.cz",
    url: "zaduchod.cz",
    href: "https://www.zaduchod.cz",
    eyebrow: "Finanční služby · 2026",
    tagline: "Nejdřív přesná čísla, pak správný plán.",
    description:
      "Web pro důchodové specialisty z Písku. Srozumitelně vysvětluje audit evidence z ČSSZ, ukazuje ho na reálném příkladu a kalkulačkami vede návštěvníka až ke schůzce.",
    image: "/projects/zaduchod.cz.jpg",
    accent: "#86b82e",
    tags: ["Next.js", "UX/UI", "Kalkulačky", "Obsah"],
    wideImage: true,
  },
  {
    slug: "uvernareko-cz",
    name: "ÚvěrnaReko.cz",
    url: "uvernareko.cz",
    href: "https://www.uvernareko.cz",
    eyebrow: "Financování bydlení · 2026",
    tagline: "Chytré financování bydlení a rekonstrukcí.",
    description:
      "Web pro úvěrového specialistu. Rozděluje nabídku pro jednotlivce, rodinné domy a SVJ, vysvětluje bezúročné dotační úvěry a kalkulačkou ukazuje, kdy se vyplatí.",
    image: "/projects/uvernareko.cz.jpg",
    accent: "#176b55",
    tags: ["Web na míru", "UX/UI", "Kalkulačka", "Obsah"],
    wideImage: true,
  },
  {
    slug: "hernicentro-cz",
    name: "HerniCentro.cz",
    url: "hernicentro.cz",
    href: "https://hernicentro.cz",
    eyebrow: "E-shop · 2026",
    tagline: "Gaming e-shop po vizuálním restartu.",
    description:
      "Vizuální a UX redesign existujícího e-shopu. Custom homepage, produktové bannery a přestavba kategorií se zaměřením na zákazníka i vyhledávače.",
    image: "/projects/hernicentro.cz.webp",
    accent: "#007aff",
    tags: ["Eshop-rychle", "UX/UI", "SEO"],
  },
  {
    slug: "racingblood-eu",
    name: "Racingblood.eu",
    url: "racingblood.eu",
    href: "https://racingblood.eu",
    eyebrow: "E-commerce · 2025",
    tagline: "Motosport streetwear od značky po expedici.",
    description:
      "Shoptet, produktový obsah, fotografie, SEO i spolupráce s motorsportovými partnery v jednom provozu.",
    image: "/projects/racingblood.eu.webp",
    accent: "#c41617",
    tags: ["Shoptet", "E-commerce", "Brand", "Provoz"],
  },
  {
    slug: "rephone-cz",
    name: "RePhone.cz",
    url: "rephone.cz",
    href: "https://rephone.cz",
    eyebrow: "B2B · 2026",
    tagline: "Druhý život iPhonů pro český trh.",
    description:
      "Landing page, rozsáhlý e-shop, SEO a řízení obchodního příběhu repasované elektroniky.",
    image: "/projects/rephone.cz.webp",
    accent: "#79a99a",
    tags: ["Business", "Shoptet", "SEO", "Import"],
  },
  {
    slug: "bladers-cz",
    name: "Bladers.cz",
    url: "bladers.cz",
    href: "https://bladers.cz",
    eyebrow: "Databáze · 2024",
    tagline: "Český hub pro sběratele karet.",
    description:
      "Katalog více než sta tisíc karet s cenami, filtry, osobní sbírkou a nástroji pro komunitu.",
    image: "/projects/bladers.eu.webp",
    accent: "#b8a7ff",
    tags: ["Next.js", "Supabase", "API", "Databáze"],
  },
  {
    slug: "mapasaun-cz",
    name: "MapaSaun.cz",
    url: "mapasaun.cz",
    href: "https://mapasaun.cz",
    eyebrow: "Adresář · 2025",
    tagline: "Všechny české sauny na jedné mapě.",
    description:
      "Datový adresář pro Česko a Slovensko s filtrováním, mapou, navigací a recenzemi.",
    image: "/projects/mapasaun.cz.webp",
    accent: "#ff9b63",
    tags: ["Mapbox", "Supabase", "Data", "UX"],
  },
  {
    slug: "chytresazeni-cz",
    name: "ChytreSazeni.cz",
    url: "chytresazeni.cz",
    href: "https://chytresazeni.cz",
    eyebrow: "Datový nástroj · 2025",
    tagline: "Složitá matematika převedená do nástroje, který lze skutečně používat.",
    description:
      "Webová aplikace pro tvorbu matematických rozpisů loterií. Kombinuje reálná data, kombinatoriku, tři hry, předplatné a srozumitelný postup pro člověka, který nechce studovat teorii.",
    image: "/projects/chytresazeni.cz.webp",
    accent: "#b84a36",
    tags: ["Produkt", "React", "Supabase", "Stripe"],
  },
  {
    slug: "bladers-eu",
    name: "Bladers.eu",
    url: "bladers.eu",
    href: "https://bladers.eu",
    eyebrow: "Komunita · 2025",
    tagline: "Sesterský projekt pro Beyblade komunitu.",
    description:
      "Obsahový projekt zaměřený na Beyblade, který zpřístupňuje komunitě přehledné informace a další nástroje.",
    image: "/projects/bladers.cz.webp",
    accent: "#8b1a1a",
    tags: ["Obsah", "Komunita", "UX", "Web"],
  },
  {
    slug: "spravedlnost-cz",
    name: "Spravedlnost.cz",
    url: "spravedlnost.cz",
    href: "https://www.spravedlnost.cz",
    eyebrow: "Civic tech · Pilot · 2026",
    tagline: "Měříme procesy, ne lidi.",
    description:
      "Nezávislý datový projekt mapující délku a průběh úředních a soudních procesů. Pracuje s anonymizovanými zkušenostmi a staví na přehledném veřejném pohledu na fungování institucí.",
    image: "/projects/spravedlnost.cz.webp",
    accent: "#1d3b59",
    tags: ["Civic tech", "Data", "Anonymní průzkumy", "Veřejná správa"],
  },
  {
    slug: "volnost-cz",
    name: "Volnost.cz",
    url: "volnost.cz",
    href: "https://www.volnost.cz",
    eyebrow: "Pracovní portál · 2026",
    tagline: "Napiš, co umíš. Práci najdeme za tebe.",
    description:
      "Personalizované hledání práce, které propojuje nabídky z českých portálů i registru Úřadu práce. Uživatel popíše své zkušenosti vlastními slovy a dostane výběr relevantních pozic bez nutnosti znát přesný název role.",
    image: "/projects/volnost.cz.webp",
    accent: "#b4e66e",
    tags: ["Pracovní portál", "AI matching", "Agregace dat", "UX"],
  },
  {
    slug: "osoby-cz",
    name: "Osoby.cz",
    url: "osoby.cz",
    href: "https://osoby.cz",
    eyebrow: "Genealogie · 2026",
    tagline: "Rodokmeny na zakázku z matrik a archivů.",
    description:
      "Vlastní služba, která vyrostla z pátrání po mé rodině. Hotový rodokmen si návštěvník předem vyzkouší na interaktivní ukázce s vějířem předků, mapou, časovou osou a rodinným albem.",
    image: "/projects/osoby.cz.jpg",
    accent: "#e4583a",
    tags: ["Vlastní služba", "Genealogie", "AI", "UX/UI"],
    wideImage: true,
  },
  {
    slug: "archa",
    name: "Archa",
    url: "elnaftos.github.io/archa",
    href: "https://elnaftos.github.io/archa/",
    eyebrow: "Open source · 2026",
    tagline: "Co dělat v nouzi. I bez internetu.",
    description:
      "Krizový portál pro výpadek proudu, sítě nebo horší situace. Uložíte si ho, dokud internet jede, a potom vás provede krok za krokem i bez něj.",
    image: "/projects/archa.jpg",
    accent: "#2f7a5f",
    tags: ["Open source", "PWA", "Offline", "Mapy"],
    wideImage: true,
  },
  {
    slug: "safrankova-karolina-cz",
    name: "Karolína Šafránková",
    url: "safrankova-karolina.cz",
    href: "https://www.safrankova-karolina.cz/",
    eyebrow: "Osobní portfolio · 2026",
    tagline: "Osobní portfolio pro herečku.",
    description:
      "Filmové a televizní role, divadlo, fotografie, dabing a profesní informace v jednom vizuálně výrazném castingovém portfoliu.",
    image: "/projects/safrankova-karolina.jpg",
    accent: "#70584c",
    tags: ["Portfolio", "Art direction", "UX/UI", "Responzivní web"],
    wideImage: true,
  },
];

export const projects: Project[] = projectOrder.map((slug, index) => {
  const project = projectCatalog.find((item) => item.slug === slug);
  if (!project) {
    throw new Error(`Projekt s identifikátorem "${slug}" chybí v katalogu.`);
  }

  return {
    ...project,
    number: String(index + 1).padStart(2, "0"),
  };
});

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
