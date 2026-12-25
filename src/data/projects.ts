export type Project = {
  number: string;
  name: string;
  url: string;
  href: string;
  meta: string;
  tagline: string;
  description: string;
  stats: Array<{ value: string; label: string }>;
  tags: string[];
  image: string;
  accentColor: string;
  /** True = render menší (sister/varianta projektu) */
  compact?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Bladers.cz",
    url: "bladers.cz",
    href: "https://bladers.cz",
    meta: "2024 · TCG · Live",
    tagline: "Český hub pro sběratele karet.",
    description:
      "Kompletní katalog Pokémon TCG a Magic: The Gathering s denně aktualizovanými cenami v eurech. Rozšířené vyhledávání a filtry podle setů, rarit a dalších parametrů. Osobní sbírka s přehledem hodnoty, booster simulátor, kvízy. Postaveno tak, aby zvládlo desítky tisíc karet bez kompromisů ve výkonu.",
    stats: [
      { value: "114K+", label: "karet" },
      { value: "1.2K+", label: "setů" },
      { value: "56K+", label: "stránek" },
    ],
    tags: ["Next.js", "Supabase", "Cardmarket API", "Scryfall"],
    image: "/projects/bladers.eu.webp",
    accentColor: "#8b5cf6",
  },
  {
    number: "01b",
    name: "Bladers.eu",
    url: "bladers.eu",
    href: "https://bladers.eu",
    meta: "2025 · Sister · Live",
    tagline: "Verze pro Beyblade komunitu.",
    description:
      "Sesterský projekt Bladers.cz zaměřený výhradně na Beyblade.",
    stats: [],
    tags: ["Lovable", "HTML", "CSS"],
    image: "/projects/bladers.cz.webp",
    accentColor: "#8B1A1A",
    compact: true,
  },
  {
    number: "02",
    name: "HRS Sanitky",
    url: "hrs-sanitky.cz",
    href: "https://hrs-sanitky.cz",
    meta: "2025 · Healthcare · Live",
    tagline: "Dopravní zdravotnická služba.",
    description:
      "Moderní prezentační web pro zdravotnickou dopravní službu HRS Sanitky. Cílem bylo vytvořit důvěryhodnou a přehlednou online prezentaci, která jasně komunikuje poskytované služby, usnadňuje kontakt se zákazníky a zároveň působí profesionálně v prostředí zdravotnictví. Důraz byl kladen na čistý design, srozumitelnost informací a bezproblémové používání na mobilních zařízeních.",
    stats: [],
    tags: ["Next.js", "Tailwind", "Vercel", "Responzivní"],
    image: "/projects/hrs-sanitky.jpg",
    accentColor: "#3DA94E",
  },
  {
    number: "03",
    name: "ChytreSazeni.cz",
    url: "chytresazeni.cz",
    href: "https://chytresazeni.cz",
    meta: "2025 · Tool · Live",
    tagline: "Matematické rozpisy pro loterie.",
    description:
      "Nástroj pro hráče Sportky, EuroJackpotu a Extra Renty. Zadáš čísla, systém vygeneruje optimální rozpis — covering design, strukturální rozpisy, hypergraf analýza, predikce na základě kombinatoriky. Komplexní analytické nástroje postavené na reálných datech. Napojeno na www.novaverze.cz. Tři cenové tarify, Stripe platby.",
    stats: [
      { value: "3 roky", label: "dat" },
      { value: "3 hry", label: "loterie" },
      { value: "3 tarify", label: "předplatné" },
    ],
    tags: ["React", "Vite", "Supabase", "Stripe"],
    image: "/projects/chytresazeni.cz.webp",
    accentColor: "#6DB8A0",
  },
  {
    number: "04",
    name: "MapaSaun.cz",
    url: "mapasaun.cz",
    href: "https://mapasaun.cz",
    meta: "2025 · Directory · Live",
    tagline: "Všechny české sauny na jedné mapě.",
    description:
      "Adresář saun po celém Česku a nově i na Slovensku. Rozšířené filtry podle typu, teploty, ceny a kapacity. Mapa s rychlým náhledem, napojení na Google Maps navigaci a zobrazení recenzí. První verze — v plánu rozšíření na celou střední Evropu.",
    stats: [
      { value: "764", label: "saun" },
      { value: "14", label: "krajů" },
      { value: "2 země", label: "pokryto" },
    ],
    tags: ["Lovable", "Supabase", "Mapbox", "Cloudflare"],
    image: "/projects/mapasaun.cz.webp",
    accentColor: "#8A5B33",
  },
  {
    number: "05",
    name: "HerniCentro.cz",
    url: "hernicentro.cz",
    href: "https://hernicentro.cz",
    meta: "2026 · E-shop · Redesign",
    tagline: "Gaming e-shop po vizuálním restartu.",
    description:
      "Vizuální a UX redesign existujícího e-shopu na platformě Eshop-rychle. Custom homepage s herním hero blokem, produktové bannery, kompletní přestavba kategorií. Vylepšení UX/UI pro zákazníka ale i vyhledávače.",
    stats: [],
    tags: ["eshop-rychle.cz", "UX/UI", "SEO"],
    image: "/projects/hernicentro.cz.webp",
    accentColor: "#007AFF",
  },
  {
    number: "06",
    name: "Racingblood.eu",
    url: "racingblood.eu",
    href: "https://racingblood.eu",
    meta: "2025 · Brand · Live",
    tagline: "Motosport streetwear vyrobený v EU.",
    description:
      "Kompletní e-shop postavený od nuly na platformě Shoptet. Streetwear značka pro fanoušky motorsportu — mikiny a trička s vlastním grafickým designem, 100 % bavlna, šité v EU. Včetně SEO popisů, produktových fotek, právních náležitostí. Kolekce vznikly ve spolupráci se Scuderia Praha Racing, Suzuka 1000KM a v rámci FIM Superbike World Championship.",
    stats: [
      { value: "4", label: "spolupráce" },
      { value: "EU", label: "produkce" },
      { value: "100 %", label: "bavlna" },
    ],
    tags: ["Shoptet", "Photo Direction", "Social Media"],
    image: "/projects/racingblood.eu.webp",
    accentColor: "#C41617",
  },
  {
    number: "07",
    name: "RePhone.cz",
    url: "rephone.cz",
    href: "https://rephone.cz",
    meta: "2026 · B2B · Landing",
    tagline: "Druhý život iPhonů — pro firmy.",
    description:
      "Landing page a kompletní e-shop pro B2B Mobile s.r.o. — exkluzivní zastoupení repasovaných iPhonů z Holandska pro Českou republiku. Přes 10 000 produktů na Shoptet platformě. Důkladné kategorie, SEO popisy, meta descriptions a produktové obrázky. Napojení na analytické nástroje, CTA optimalizace, správa sociálních sítí a kompletní vedení firmy.",
    stats: [
      { value: "10K+", label: "produktů" },
      { value: "B2B", label: "segment" },
      { value: "NL", label: "import" },
    ],
    tags: ["Landing", "Shoptet", "E-shop"],
    image: "/projects/rephone.cz.webp",
    accentColor: "#377A52",
  },
  {
    number: "08",
    name: "Spravedlnost.cz",
    url: "spravedlnost.cz",
    href: "https://www.spravedlnost.cz",
    meta: "2026 · Civic tech · Pilot",
    tagline: "Měříme procesy, ne lidi.",
    description:
      "Nezávislý datový projekt mapující, kde se úřední procesy zadrhávají. Sbírá anonymní zkušenosti občanů i úředníků a převádí je do souhrnných dat, porovnání agend a veřejných přehledů. Cílem není hledat viníky, ale konkrétní příčiny zdržení a místa, která má smysl zlepšit.",
    stats: [
      { value: "2", label: "pohledy na systém" },
      { value: "0", label: "osobních údajů" },
      { value: "2026", label: "pilotní provoz" },
    ],
    tags: ["Civic tech", "Data", "Anonymní průzkumy", "Veřejná správa"],
    image: "/projects/spravedlnost.cz.webp",
    accentColor: "#1D3B59",
  },
  {
    number: "09",
    name: "Volnost.cz",
    url: "volnost.cz",
    href: "https://www.volnost.cz",
    meta: "2026 · Jobs · Live",
    tagline: "Napiš, co umíš. Práci najdeme za tebe.",
    description:
      "Personalizovaný pracovní portál, který prochází nabídky napříč českými portály i registrem Úřadu práce. Uživatel nemusí znát přesný název pozice — své zkušenosti a představu popíše vlastními slovy a dostane relevantní výběr z desítek tisíc nabídek. Součástí jsou detailní filtry, přímé kontakty i profil pro přesnější shodu.",
    stats: [
      { value: "82K+", label: "nabídek" },
      { value: "8", label: "zdrojů" },
      { value: "celá ČR", label: "pokrytí" },
    ],
    tags: ["Pracovní portál", "AI matching", "Agregace dat", "UX"],
    image: "/projects/volnost.cz.webp",
    accentColor: "#B4E66E",
  },
  {
    number: "10",
    name: "Osoby.cz",
    url: "osoby.cz",
    href: "https://osoby.cz",
    meta: "2026 · Genealogie · Live",
    tagline: "Rodokmeny na zakázku z matrik a archivů.",
    description:
      "Vlastní služba, která vyrostla z pátrání po mé rodině. Hotový rodokmen si návštěvník předem vyzkouší na interaktivní ukázce s vějířem předků, mapou, časovou osou a rodinným albem. Součástí je i Fotodetektiv, který s pomocí AI hledá stopy na starých fotografiích. Vše česky i anglicky.",
    stats: [
      { value: "156", label: "osob" },
      { value: "11", label: "generací" },
      { value: "1612", label: "první zápis" },
    ],
    tags: ["Vlastní služba", "Genealogie", "AI", "UX/UI"],
    image: "/projects/osoby.cz.jpg",
    accentColor: "#E4583A",
  },
  {
    number: "11",
    name: "Archa",
    url: "elnaftos.github.io/archa",
    href: "https://elnaftos.github.io/archa/",
    meta: "2026 · Open source · Live",
    tagline: "Co dělat v nouzi. I bez internetu.",
    description:
      "Krizový portál pro výpadek proudu, sítě nebo horší situace. Uloží se do telefonu či počítače, dokud internet jede, a potom funguje i bez něj. Uvnitř jsou krizové plány, frekvence rádia podle obce, mapa Česka bez signálu, návody na opravy a vybrané články z Wikipedie. Zdarma, bez přihlášení a s otevřeným kódem.",
    stats: [
      { value: "32", label: "plánů" },
      { value: "17", label: "návodů" },
      { value: "150 MB", label: "offline" },
    ],
    tags: ["Open source", "PWA", "Offline", "Mapy"],
    image: "/projects/archa.jpg",
    accentColor: "#2F7A5F",
  },
  {
    number: "12",
    name: "Karolína Šafránková",
    url: "safrankova-karolina.cz",
    href: "https://www.safrankova-karolina.cz/",
    meta: "2026 · Portfolio · Live",
    tagline: "Osobní portfolio pro herečku.",
    description:
      "Filmové a televizní role, divadlo, fotografie, dabing a profesní informace v jednom vizuálně výrazném castingovém portfoliu.",
    stats: [],
    tags: ["Portfolio", "Art direction", "UX/UI", "Responzivní web"],
    image: "/projects/safrankova-karolina.jpg",
    accentColor: "#70584C",
  },
  {
    number: "13",
    name: "ZaDůchod.cz",
    url: "zaduchod.cz",
    href: "https://www.zaduchod.cz",
    meta: "2026 · Finanční služby · Live",
    tagline: "Nejdřív přesná čísla, pak správný plán.",
    description:
      "Web pro důchodové specialisty z Písku. Srozumitelně vysvětluje audit evidence z ČSSZ, ukazuje ho na reálném příkladu a kalkulačkami vede návštěvníka až ke schůzce.",
    stats: [],
    tags: ["Next.js", "UX/UI", "Kalkulačky", "Obsah"],
    image: "/projects/zaduchod.cz.jpg",
    accentColor: "#86B82E",
  },
  {
    number: "14",
    name: "ÚvěrnaReko.cz",
    url: "uvernareko.cz",
    href: "https://www.uvernareko.cz",
    meta: "2026 · Financování bydlení · Live",
    tagline: "Chytré financování bydlení a rekonstrukcí.",
    description:
      "Web pro úvěrového specialistu. Rozděluje nabídku pro jednotlivce, rodinné domy a SVJ, vysvětluje bezúročné dotační úvěry a kalkulačkou ukazuje, kdy se vyplatí.",
    stats: [],
    tags: ["Web na míru", "UX/UI", "Kalkulačka", "Obsah"],
    image: "/projects/uvernareko.cz.jpg",
    accentColor: "#176B55",
  },
];
