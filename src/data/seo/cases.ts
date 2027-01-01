import type { DetailPage } from "./types";

/** Karta projektu na rozcestníku /projekty. */
export type CaseCard = {
  slug: string;
  name: string;
  text: string;
};

export const caseCards: CaseCard[] = [
  {
    slug: "volnost-cz",
    name: "Volnost.cz",
    text: "Pracovní portál, který řadí nabídky podle toho, co člověk umí, a u každé firmy ukáže prověrku z veřejných rejstříků.",
  },
  {
    slug: "mapasaun-cz",
    name: "MapaSaun.cz",
    text: "Mapa a katalog 732 saun v Česku a na Slovensku. Filtry, žebříčky a stránka pro každé místo.",
  },
  {
    slug: "osoby-cz",
    name: "Osoby.cz",
    text: "Rodokmeny z matrik a archivů, které se dají procházet jako web. Ukázku si vyzkouší každý předem.",
  },
  {
    slug: "spravedlnost-cz",
    name: "Spravedlnost.cz",
    text: "Datové médium, které měří jedinou věc: jestli politik odpověděl na otázku. Metodika i data jsou veřejné.",
  },
  {
    slug: "archa",
    name: "Archa",
    text: "Krizový portál s otevřeným kódem. Uloží se do telefonu a provede člověka krok za krokem i bez internetu.",
  },
  {
    slug: "interaktivni-ukazka",
    name: "Interaktivní ukázka",
    text: "Experiment: portfolio jako průlet prostorem přímo v prohlížeči. Běží i na telefonu a uvnitř Instagramu.",
  },
  {
    slug: "bladers-cz",
    name: "Bladers.cz",
    text: "Katalog přes 114 000 sběratelských karet s cenami, filtry, vlastní sbírkou a nástroji pro komunitu.",
  },
  {
    slug: "hrs-sanitky-cz",
    name: "HRS Sanitky",
    text: "Prezentační web pro zdravotnickou dopravu. Klidný tón, srozumitelné služby a kontakt hned po ruce.",
  },
  {
    slug: "zaduchod-cz",
    name: "ZaDůchod.cz",
    text: "Web důchodových specialistů, který vysvětluje audit evidence z ČSSZ na příkladu a kalkulačkami vede ke schůzce.",
  },
  {
    slug: "uvernareko-cz",
    name: "ÚvěrnaReko.cz",
    text: "Web úvěrového specialisty, který přehledně vysvětluje financování bydlení, rekonstrukcí a dotační úvěry.",
  },
  {
    slug: "hernicentro-cz",
    name: "HerniCentro.cz",
    text: "Redesign existujícího herního e-shopu: úvodní stránka, jednotný styl a přestavěné kategorie.",
  },
  {
    slug: "safrankova-karolina-cz",
    name: "Karolína Šafránková",
    text: "Portfolio herečky, které propojuje role, divadlo, fotografie, dabing a profesní údaje pro casting.",
  },
  {
    slug: "chytresazeni-cz",
    name: "ChytreSazeni.cz",
    text: "Složitá kombinatorika převedená do nástroje, který se dá používat bez studování teorie.",
  },
  {
    slug: "rephone-cz",
    name: "RePhone.cz",
    text: "Landing page a rozsáhlý e-shop s repasovanými telefony. Připravuje se nová verze.",
  },
  {
    slug: "racingblood-eu",
    name: "Racingblood.eu",
    text: "Motosportové oblečení na Shoptetu s vlastními úpravami šablony. E-shop už neběží, práce na něm zůstává ukázkou.",
  },
  {
    slug: "bladers-eu",
    name: "Bladers.eu",
    text: "Sesterský obsahový projekt pro Beyblade komunitu: slovník, průvodce a blog.",
  },
];

export const projectsIndex = {
  slug: "projekty",
  title: "Projekty: weby, aplikace a nástroje | Tomáš Nachtigal",
  description:
    "Vlastní produkty i weby pro firmy. U každého projektu najdete, jaký problém řešil, jak vznikal, co bylo těžké a co z toho je.",
  h1: "Projekty",
  lead: [
    "Část jsou vlastní produkty, které sám vymýšlím, stavím a provozuji. Část jsou weby pro firmy a lidi.",
    "U těch větších najdete celý příběh: problém, nápad, postup, překážky a výsledek. Většinu si můžete rovnou otevřít a vyzkoušet.",
  ],
} as const;

export const cases: DetailPage[] = [
  {
    slug: "interaktivni-ukazka",
    title: "Interaktivní ukázka: portfolio jako průlet prostorem | Případová studie",
    description:
      "Jak vzniklo 3D portfolio, které běží přímo v prohlížeči, na telefonu i uvnitř Instagramu. Postup, překážky a co z toho jde použít.",
    h1: "Interaktivní ukázka: portfolio, kterým se dá proletět",
    crumb: "Interaktivní ukázka",
    lead: [
      "Experiment na vlastním portfoliu. Projekty nejsou obrázky vedle sebe, ale místa v jednom prostoru, kterým projedete posouváním.",
    ],
    // Obsah studie je v studies.ts
    blocks: [],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "Prototyp a první verze", href: "/sluzby/prototyp-mvp" },
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
      ],
    },
  },
  {
    slug: "bladers-cz",
    title: "Bladers.cz | Obsahový web pro Beyblade a sběratele",
    description:
      "Případová studie projektu Bladers.cz. Obsahový a komunitní web pro Beyblade, TCG, sběratele, databázi, encyklopedii a organickou návštěvnost.",
    h1: "Bladers.cz – databázová a komunitní platforma pro sběratele",
    crumb: "Bladers.cz",
    lead: [
      "Bladers.cz je rozsáhlý obsahový, databázový a komunitní projekt zaměřený na Pokémon TCG, Magic: The Gathering, Beyblade a sběratelský svět.",
      "V květnu 2026 se projekt stal vítězem měsíce v kategorii Funkčnost & nápad v soutěži Webtrh Awards. Ocenění získal za propojení rozsáhlé databáze, uživatelských funkcí a praktických nástrojů pro sběratele.",
      "Základem webu je katalog více než 114 000 karet. Projekt pracuje s velkým množstvím detailních stránek, aktuálními cenami, historickým vývojem a vysokou organickou návštěvností z vyhledávání.",
      "Součástí platformy jsou uživatelské účty, možnost vytvářet vlastní sbírku, sledovat její hodnotu, exportovat data, procházet cenové grafy nebo hrát jednoduché hry přímo na webu.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "návrh brandové identity a vizuálního směru",
          "katalog více než 114 000 karet",
          "databázovou architekturu a práci s rozsáhlými daty",
          "napojení na externí API a tvorbu vlastního API",
          "pravidelnou aktualizaci karet, cen a dalších údajů",
          "registraci a správu uživatelských účtů",
          "vytváření vlastních sbírek a export dat",
          "cenové grafy a historický vývoj hodnoty",
          "interaktivní hry a komunitní funkce",
          "SEO, interní prolinkování a organickou návštěvnost",
          "technické výzvy spojené s výkonem a rozšiřitelností webu",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Bladers.cz ukazuje schopnost postavit velký digitální produkt, ve kterém se propojuje obsah, databáze, API, uživatelské funkce, aktuální data a organická návštěvnost.",
      },
      {
        kind: "p",
        text: "Ocenění Webtrh Awards za funkčnost a nápad zároveň potvrzuje, že nejde jen o technicky rozsáhlý web, ale o smysluplně navrženou platformu s praktickou hodnotou pro uživatele.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
        { label: "Tvorba e-shopů", href: "/sluzby/tvorba-eshopu" },
      ],
    },
  },
  {
    slug: "zaduchod-cz",
    title: "ZaDůchod.cz | Web pro důchodové specialisty",
    description:
      "Případová studie ZaDůchod.cz. Web pro důchodové specialisty z Písku, který srozumitelně vysvětluje audit z ČSSZ, pojištění a investice a vede k objednání schůzky.",
    h1: "ZaDůchod.cz – složité téma důchodů řečené lidsky",
    crumb: "ZaDůchod.cz",
    lead: [
      "ZaDůchod.cz je web pro tým specialistů z Písku, který klientům kontroluje důchodovou evidenci z ČSSZ a podle výsledku nastavuje životní pojištění a investice.",
      "Důchody jsou téma, kterému většina lidí nerozumí a odkládá ho. Web proto staví na jednoduchém pořadí: nejdřív audit, potom výpočet, nakonec plán.",
      "Místo obecných slibů ukazuje konkrétní případ před auditem a po něm. Návštěvník hned vidí, k čemu taková kontrola je.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "strukturu webu od prvního dojmu až po poptávku",
          "texty, které odborné téma vysvětlují běžnou řečí",
          "případovou studii s porovnáním před auditem a po něm",
          "kalkulačku pojistné částky a investiční kalkulačku",
          "představení týmu a recenze klientů z Googlu",
          "poptávkový formulář a rychlý kontakt",
          "responzivní podobu pro mobilní zařízení",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "ZaDůchod.cz ukazuje, jak převést složitou finanční službu do webu, ve kterém se člověk neztratí a ví, co má udělat jako další krok.",
      },
      {
        kind: "p",
        text: "Projekt spojuje obsah, důvěryhodnost a praktické nástroje, které návštěvníkovi pomůžou pochopit vlastní situaci ještě před schůzkou.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "uvernareko-cz",
    title: "ÚvěrnaReko.cz | Web pro financování bydlení a rekonstrukcí",
    description:
      "Případová studie ÚvěrnaReko.cz. Web pro specialistu na financování bydlení a rekonstrukcí s kalkulačkou bezúročného úvěru a jasnou cestou k poptávce.",
    h1: "ÚvěrnaReko.cz – financování, ve kterém se dá vyznat",
    crumb: "ÚvěrnaReko.cz",
    lead: [
      "ÚvěrnaReko.cz je web specialisty na financování bydlení, rekonstrukcí a energeticky úsporných renovací.",
      "Nabídka míří na tři různé skupiny: jednotlivce, majitele rodinných domů a bytová družstva se SVJ. Každá na webu rychle najde svou cestu.",
      "Důležitou částí je vysvětlení bezúročných úvěrů z programu Nová zelená úsporám. Podmínky jsou složité, web je proto rozkládá do krátkých a srozumitelných celků.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "rozdělení služeb podle toho, kdo financování řeší",
          "srozumitelné vysvětlení bezúročných dotačních úvěrů",
          "kalkulačku, která porovná vlastní peníze, úvěr, spoření a investici",
          "postup spolupráce v pěti krocích",
          "odpovědi na nejčastější dotazy",
          "poptávkový formulář a rychlý kontakt",
          "responzivní podobu pro mobilní zařízení",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "ÚvěrnaReko.cz ukazuje, jak dát složité nabídce řád. Návštěvník nemusí znát názvy produktů, stačí, že ví, co chce financovat.",
      },
      {
        kind: "p",
        text: "Projekt propojuje přehlednou strukturu, vysvětlující obsah a interaktivní výpočet, který pomáhá udělat si vlastní názor.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "hernicentro-cz",
    title: "HerniCentro.cz | E-shop a sběratelský sortiment",
    description:
      "Případová studie projektu HerniCentro.cz. E-shopový projekt zaměřený na herní a sběratelský sortiment, důvěru, obsah a nákupní cestu.",
    h1: "HerniCentro.cz – kompletní redesign herního e-shopu",
    crumb: "HerniCentro.cz",
    lead: [
      "HerniCentro.cz je e-shop zaměřený na herní a sběratelský sortiment. Projekt zahrnoval kompletní redesign, nové brandové barvy, sjednocení vizuálního stylu a přestavbu struktury kategorií.",
      "Cílem nebylo jen změnit vzhled, ale vytvořit důvěryhodnější a přehlednější e-shop, ve kterém zákazník rychle najde správný sortiment, lépe se zorientuje a snadněji dokončí nákup.",
      "Součástí úprav bylo také vylepšení technického a obsahového SEO, příprava webu pro GEO a vyhledávání prostřednictvím AI nástrojů, nastavení měření přes GA4 a práce s daty pro další optimalizaci návštěvnosti, chování zákazníků a tržeb.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "kompletní redesign e-shopu",
          "nové brandové barvy a vizuální styl",
          "vytvoření a úpravu kategorií",
          "přehlednější orientaci v sortimentu",
          "zvýšení důvěryhodnosti",
          "SEO a obsahovou strukturu",
          "GEO pro AI vyhledávání",
          "měření a vyhodnocování dat přes GA4",
          "lepší vedení zákazníka k nákupu",
          "propojení s obsahovým projektem Bladers.cz",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "HerniCentro.cz ukazuje, že redesign e-shopu není jen úprava grafiky. Dobře navržený obchod musí spojovat značku, strukturu, důvěryhodnost, SEO/GEO, měření dat a obchodní cíle.",
      },
      {
        kind: "p",
        text: "Výsledkem je profesionálnější e-shop s jasnější značkou a připraveným základem pro růst organické návštěvnosti i tržeb.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba e-shopů", href: "/sluzby/tvorba-eshopu" },
        { label: "Úpravy Shoptetu", href: "/sluzby/shoptet-upravy" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
      ],
    },
  },
  {
    slug: "mapasaun-cz",
    title: "MapaSaun.cz: mapa a katalog saun | Případová studie",
    description:
      "Jak vznikl katalog 732 saun v Česku a na Slovensku: data, mapa, filtry, žebříčky a co bylo na projektu těžké.",
    h1: "MapaSaun.cz: stovky saun na jedné mapě",
    crumb: "MapaSaun.cz",
    lead: [
      "Katalog saun a wellness míst v Česku a na Slovensku. Mapa, filtry, žebříčky a stránka pro každé místo.",
    ],
    // Obsah studie je v studies.ts
    blocks: [],
    related: {
      heading: "Související služby",
      links: [
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
      ],
    },
  },
  {
    slug: "hrs-sanitky-cz",
    title: "HRS Sanitky | Prezentační web pro zdravotní dopravu",
    description:
      "Případová studie webu HRS Sanitky. Prezentační web pro zdravotní dopravu s důrazem na srozumitelnost, důvěru a rychlý kontakt.",
    h1: "HRS Sanitky – prezentační web pro zdravotnickou dopravní službu",
    crumb: "HRS Sanitky",
    lead: [
      "HRS Sanitky je prezentační web pro poskytovatele zdravotnické dopravní služby.",
      "U podobného webu je důležité hlavně to, aby působil klidně, důvěryhodně a srozumitelně. Lidé na něj často přicházejí ve chvíli, kdy potřebují rychle zjistit, jaké převozy služba zajišťuje, pro koho je určená a jak ji objednat.",
      "Web proto jasně vysvětluje fungování zdravotnické dopravní služby, nezatěžuje návštěvníka zbytečnými informacemi a vede ho přímo ke kontaktu.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "srozumitelnou prezentaci zdravotnické dopravní služby",
          "jednoduchou strukturu webu",
          "klidný a důvěryhodný tón komunikace",
          "rychlý přístup ke kontaktu",
          "texty bez zbytečné omáčky",
          "přehledné používání na mobilu",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "HRS Sanitky ukazují, že u podobných služeb nejde jen o vzhled webu. Stejně důležité je, jak rychle se v něm člověk zorientuje a zda mu komunikace dodá potřebnou jistotu.",
      },
      {
        kind: "p",
        text: "U zdravotnické dopravní služby musí být informace věcné, klidné a jednoznačné. Návštěvník nemá složitě hledat, co služba zajišťuje, komu je určená a jak ji objednat. To nejdůležitější musí pochopit během několika vteřin.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "Texty a struktura webu", href: "/sluzby/tvorba-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "racingblood-eu",
    title: "Racingblood.eu | Motosport streetwear e-shop",
    description:
      "Případová studie Racingblood.eu. Shoptet e-shop pro motorsport streetwear, produktový obsah, fotografie, SEO a provoz.",
    h1: "Racingblood.eu – motorsport značka převedená do e-shopu",
    crumb: "Racingblood.eu",
    lead: [
      "Racingblood.eu je streetwear značka pro fanoušky motorsportu postavená na platformě Shoptet.",
      "Na projektu jsem se podílel od prvotního návrhu až po spuštění. Řešil jsem brandové barvy, strukturu e-shopu, produkty, obsah, SEO i technické úpravy šablony. Do standardního krabicového řešení Shoptetu jsem doplňoval vlastní kód a zakázkové prvky, aby web nepůsobil jako běžná šablona a lépe odpovídal charakteru značky.",
      "Součástí práce bylo také hledání efektivních cest, řešení technických výzev a příprava všeho, co e-shop potřebuje pro reálný provoz — od obchodních podmínek a dopravy až po produktovou komunikaci a spuštění prodeje.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "kompletní stavbu e-shopu na Shoptetu",
          "brandové barvy a vizuální směr",
          "vlastní úpravy šablony pomocí kódu",
          "strukturu kategorií a produktů",
          "produktové texty a SEO",
          "fotografie a vizuální prezentaci",
          "technické a provozní nastavení",
          "obchodní podmínky a další právní podklady",
          "přípravu e-shopu ke spuštění",
          "průběžné produktové, technické a obchodní poradenství",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Racingblood.eu ukazuje, že spuštění e-shopu není jen o vložení produktů do hotové šablony. Je potřeba propojit značku, technické řešení, obsah, právo, provoz i obchodní rozhodování.",
      },
      {
        kind: "p",
        text: "Projekt zároveň ukazuje, že i krabicové řešení lze pomocí vlastního kódu a promyšlených úprav přizpůsobit tak, aby působilo originálně a odpovídalo konkrétní značce.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba e-shopů", href: "/sluzby/tvorba-eshopu" },
        { label: "Úpravy Shoptetu", href: "/sluzby/shoptet-upravy" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "rephone-cz",
    title: "RePhone.cz | B2B e-shop s repasovanými iPhony",
    description:
      "Případová studie RePhone.cz. Landing page, rozsáhlý Shoptet e-shop, SEO a obchodní prezentace repasované elektroniky.",
    h1: "RePhone.cz – B2B e-shop s více než 10 000 produkty",
    crumb: "RePhone.cz",
    lead: [
      "RePhone.cz je projekt společnosti B2B Mobile s.r.o., ve které působím jako jednatel. E-shop byl zaměřený na B2B prodej repasované elektroniky a v největším rozsahu pracoval s katalogem přesahujícím 10 000 produktů.",
      "Projekt zahrnoval kompletní provoz e-shopu – od produktových dat, textů a obrázků až po cenotvorbu, skladové hospodářství, marže a obchodní strategii. Velké množství položek vyžadovalo nastavit procesy tak, aby bylo možné nabídku průběžně aktualizovat, udržovat přehlednou a obchodně použitelnou.",
      "Součástí práce byl také marketing e-shopu, tvorba obsahu pro sociální sítě, komunikace nabídky a hledání způsobů, jak zvýšit důvěryhodnost repasované elektroniky na českém trhu.",
      "RePhone.cz momentálně prochází přestavbou a připravuje se jeho nový směr.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "provoz B2B e-shopu pod vlastní společností",
          "katalog s více než 10 000 produkty",
          "produktová data, texty a obrázky",
          "cenotvorbu, marže a obchodní podmínky",
          "skladové hospodářství a dostupnost zboží",
          "strukturu kategorií a správu nabídky",
          "marketing e-shopu",
          "obsah a komunikaci pro sociální sítě",
          "důvěryhodnou prezentaci repasované elektroniky",
          "průběžnou optimalizaci obchodních a provozních procesů",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "RePhone.cz ukazuje zkušenost s e-shopem nejen z pohledu tvorby webu, ale také z pohledu majitele a provozovatele firmy.",
      },
      {
        kind: "p",
        text: "Projekt propojuje práci s rozsáhlými daty, cenami, sklady, obsahem, marketingem a každodenním obchodním rozhodováním. Ukazuje, že funkční e-shop není jen katalog produktů, ale celý systém navazujících procesů.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba e-shopů", href: "/sluzby/tvorba-eshopu" },
        { label: "Úpravy Shoptetu", href: "/sluzby/shoptet-upravy" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "chytresazeni-cz",
    title: "ChytreSazeni.cz | Matematické rozpisy pro loterie",
    description:
      "Případová studie ChytreSazeni.cz. Kombinatorika, reálná data a předplatné převedené do srozumitelné webové aplikace.",
    h1: "ChytreSazeni.cz – složitá matematika převedená do použitelné aplikace",
    crumb: "ChytreSazeni.cz",
    lead: [
      "ChytreSazeni.cz je výzkumný a datový nástroj pro tvorbu matematických rozpisů a práci s rozsáhlými soubory číselných kombinací.",
      "Projekt vychází z několikaleté odborné práce mého otce, technického inženýra, který se dlouhodobě zabýval kombinatorikou, matematickými rozpisy a hledáním efektivnějších způsobů zpracování velkého množství kombinací.",
      "Mým úkolem bylo jeho výpočty, postupy a matematické modely pochopit a převést do aplikace, kterou lze používat bez znalosti složité matematiky. Systém pracuje například s covering designem, strukturálními rozpisy, kombinatorikou, historickými daty a dalšími principy diskrétní matematiky.",
      "Loterijní hry zde slouží jako praktický a snadno pochopitelný datový model. Projekt neslibuje výhru ani se nesnaží obejít princip náhody.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "převod dlouholeté matematické práce do digitálního nástroje",
          "pochopení složitých výpočtů a číselných modelů",
          "práci s rozsáhlým množstvím kombinací",
          "několik typů matematických rozpisů",
          "algoritmy pro covering design a strukturální rozpisy",
          "práci s historickými a aktuálními daty",
          "srozumitelné uživatelské rozhraní",
          "výkon výpočtů a rozšiřitelnost aplikace",
          "předplatné, platby a uživatelské účty",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "ChytreSazeni.cz ukazuje schopnost převzít složitý odborný problém, postupně mu porozumět a převést ho do funkčního digitálního produktu.",
      },
      {
        kind: "p",
        text: "Projekt propojuje matematiku, práci s velkým množstvím dat, algoritmy a uživatelský návrh. Zároveň ukazuje, že i velmi složitý princip lze zpracovat tak, aby mu běžný uživatel porozuměl bez manuálu.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "bladers-eu",
    title: "Bladers.eu | Obsahový web pro Beyblade komunitu",
    description:
      "Případová studie Bladers.eu. Sesterský obsahový projekt pro Beyblade komunitu, informace a praktické nástroje.",
    h1: "Bladers.eu – vizuální landing page pro Beyblade",
    crumb: "Bladers.eu",
    lead: [
      "Bladers.eu je sesterský projekt webu Bladers.cz zaměřený výhradně na svět Beyblade.",
      "V současné podobě funguje především jako vizuální landing page, která představuje hlavní témata projektu a přivádí návštěvníky na rozsáhlejší platformu Bladers.cz.",
      "Hlavní důraz byl na výrazný vizuální styl, práci s postavami, animacemi a celkovou atmosférou webu. Cílem bylo vytvořit stránku, která rychle zaujme fanoušky Beyblade a zároveň nepůsobí jako běžná statická prezentace.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "vizuální směr projektu",
          "samostatnou identitu zaměřenou na Beyblade",
          "animace postav a dalších prvků",
          "dynamický vzhled landing page",
          "přehledné zobrazení na mobilu",
          "propojení s hlavním projektem Bladers.cz",
          "technické zpracování animací a interakcí",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Bladers.eu ukazuje, jak lze z jednoho většího projektu vytvořit samostatný vstupní web pro konkrétní část cílové skupiny.",
      },
      {
        kind: "p",
        text: "Projekt je zaměřený hlavně na vizuální prezentaci, atmosféru a práci s animacemi, které pomáhají značku odlišit a rychle předat její charakter.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "spravedlnost-cz",
    title: "Spravedlnost.cz: odpověděl politik na otázku? | Případová studie",
    description:
      "Jak vzniklo datové médium, které čte veřejné přepisy a měří, kolik otázek dostalo odpověď. Metodika, kontrola AI a otevřená data.",
    h1: "Spravedlnost.cz: dostal tazatel odpověď?",
    crumb: "Spravedlnost.cz",
    lead: [
      "Nezávislé satirické médium s jedním měřítkem. Nezkoumá, jestli má politik pravdu, ale jestli odpověděl na to, na co se ho ptali.",
    ],
    // Obsah studie je v studies.ts
    blocks: [],
    related: {
      heading: "Související služby",
      links: [
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
        { label: "Interní nástroje místo Excelu", href: "/sluzby/interni-systemy" },
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
      ],
    },
  },
  {
    slug: "volnost-cz",
    title: "Volnost.cz: hledání práce podle zkušeností | Případová studie",
    description:
      "Jak vznikl pracovní portál s desítkami tisíc nabídek, hledáním podle životopisu a prověrkou firem z veřejných rejstříků.",
    h1: "Volnost.cz: práce podle toho, co člověk umí",
    crumb: "Volnost.cz",
    lead: [
      "Pracovní portál, kde se nehledá podle názvu pozice, ale podle zkušeností. A kde je u firmy vidět, co o ní říkají rejstříky.",
    ],
    // Obsah studie je v studies.ts
    blocks: [],
    related: {
      heading: "Související služby",
      links: [
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
        { label: "Prototyp a první verze", href: "/sluzby/prototyp-mvp" },
      ],
    },
  },
  {
    slug: "osoby-cz",
    title: "Osoby.cz: rodokmen, který se dá procházet | Případová studie",
    description:
      "Jak z pátrání po vlastní rodině vznikla služba: rodokmeny z matrik jako interaktivní web s vějířem předků, mapou a časovou osou.",
    h1: "Osoby.cz: rodokmen, který se dá procházet",
    crumb: "Osoby.cz",
    lead: [
      "Vlastní služba, která sestavuje rodokmeny z archivních zápisů a předává je tak, aby si je rodina opravdu prošla.",
    ],
    // Obsah studie je v studies.ts
    blocks: [],
    related: {
      heading: "Související služby",
      links: [
        { label: "Prototyp a první verze", href: "/sluzby/prototyp-mvp" },
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
      ],
    },
  },
  {
    slug: "archa",
    title: "Archa: krizový portál bez internetu | Případová studie",
    description:
      "Jak vznikl český krizový portál s otevřeným kódem. Uloží se do telefonu a krok za krokem vede člověka i bez signálu.",
    h1: "Archa: co dělat v nouzi, i když nejde internet",
    crumb: "Archa",
    lead: [
      "Krizový portál, který si uložíte do telefonu, dokud internet jede. Potom funguje i bez něj.",
    ],
    // Obsah studie je v studies.ts
    blocks: [],
    related: {
      heading: "Související služby",
      links: [
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
        { label: "Prototyp a první verze", href: "/sluzby/prototyp-mvp" },
        { label: "Interní nástroje místo Excelu", href: "/sluzby/interni-systemy" },
      ],
    },
  },
  {
    slug: "safrankova-karolina-cz",
    title: "Karolína Šafránková – osobní portfolio pro herečku",
    description:
      "Osobní castingové portfolio české herečky, fotomodelky a dabérky Karolíny Šafránkové.",
    h1: "Karolína Šafránková – osobní portfolio pro herečku",
    crumb: "Karolína Šafránková",
    lead: [
      "Karolína Šafránková je česká herečka, fotomodelka a dabérka. Cílem bylo vytvořit osobní web, který nebude působit jako běžný životopis, ale jako profesionální castingové portfolio postavené především na obrazu, osobnosti a dosavadní práci.",
      "Web propojuje filmové a televizní role, divadelní angažmá, fotografické portfolio, dabing, profesní informace a kontakty do jednoho místa. Důležitá byla jednoduchá orientace pro castingové režiséry, produkce nebo fotografy a zároveň vizuální styl, který nechá vyniknout samotnou Karolínu.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "návrh celkového konceptu osobního hereckého portfolia",
          "vizuální směr inspirovaný filmem, módním editorialem a castingovými weby",
          "práci s výraznou typografií a velkoformátovými fotografiemi",
          "prezentaci filmových a televizních rolí",
          "přehled divadelního angažmá a vybraných inscenací",
          "fotografické portfolio rozdělené podle typu snímků",
          "samostatnou prezentaci dabingové tvorby",
          "profesní profil s nejdůležitějšími informacemi pro casting",
          "možnost stažení CV přímo z webu",
          "odkazy na externí profesní profily a reference",
          "kontaktní část připravenou pro casting a pracovní nabídky",
          "responzivní podobu webu pro mobilní zařízení",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Projekt ukazuje, že dobrý web nemusí stát na množství funkcí. U osobního portfolia je naopak důležité vědět, co upozadit a čemu dát prostor.",
      },
      {
        kind: "p",
        text: "Výsledkem je web navržený kolem konkrétního člověka a způsobu, jakým se v jeho oboru hledají nové pracovní příležitosti. Místo univerzální šablony vznikla prezentace, která propojuje osobnost, fotografie, zkušenosti a potřebné informace do jednoho vizuálně výrazného celku.",
      },
    ],
  },
];
