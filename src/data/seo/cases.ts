import type { DetailPage } from "./types";

/** Karta projektu na rozcestníku /projekty. */
export type CaseCard = {
  slug: string;
  name: string;
  text: string;
};

export const caseCards: CaseCard[] = [
  {
    slug: "hrs-sanitky-cz",
    name: "HRS Sanitky",
    text: "Prezentační web pro službu v oblasti zdravotní dopravy. Důraz na srozumitelnost, důvěru, klidný tón a rychlé pochopení služby.",
  },
  {
    slug: "zaduchod-cz",
    name: "ZaDůchod.cz",
    text: "Web důchodových specialistů, který vysvětluje audit evidence z ČSSZ na reálném příkladu a kalkulačkami vede ke schůzce.",
  },
  {
    slug: "uvernareko-cz",
    name: "ÚvěrnaReko.cz",
    text: "Web úvěrového specialisty, který přehledně vysvětluje financování bydlení, rekonstrukcí a bezúročné dotační úvěry.",
  },
  {
    slug: "hernicentro-cz",
    name: "HerniCentro.cz",
    text: "E-shop zaměřený na herní a sběratelský sortiment. Projekt navazuje na obsahové weby a řeší propojení návštěvnosti, důvěry a nákupní cesty.",
  },
  {
    slug: "racingblood-eu",
    name: "Racingblood.eu",
    text: "Motosport streetwear e-shop postavený na Shoptetu — od struktury a produktového obsahu po fotografie, SEO a každodenní provoz.",
  },
  {
    slug: "rephone-cz",
    name: "RePhone.cz",
    text: "Landing page a rozsáhlý e-shop pro B2B prodej repasovaných iPhonů. Propojení nabídky, důvěry, SEO a obchodního příběhu.",
  },
  {
    slug: "bladers-cz",
    name: "Bladers.cz",
    text: "Obsahový a komunitní web pro sběratele Beyblade, Pokémon a TCG. Projekt stojí hlavně na velké obsahové struktuře, encyklopedii, databázi, SEO a praktických nástrojích pro sběratele.",
  },
  {
    slug: "mapasaun-cz",
    name: "MapaSaun.cz",
    text: "Jednoduchý obsahový a mapový projekt pro hledání saun. Ukázka toho, jak se dá z obyčejného nápadu vytvořit užitečný web s potenciálem pro lokální SEO.",
  },
  {
    slug: "chytresazeni-cz",
    name: "ChytreSazeni.cz",
    text: "Složitá kombinatorika a reálná data převedené do nástroje, který dokáže člověk používat bez studování matematické teorie.",
  },
  {
    slug: "bladers-eu",
    name: "Bladers.eu",
    text: "Sesterský obsahový projekt zaměřený na Beyblade komunitu, přehledné informace a praktické nástroje.",
  },
  {
    slug: "spravedlnost-cz",
    name: "Spravedlnost.cz",
    text: "Nezávislý datový projekt, který anonymně mapuje délku a průběh úředních a soudních procesů a převádí zkušenosti do srozumitelného veřejného pohledu.",
  },
  {
    slug: "volnost-cz",
    name: "Volnost.cz",
    text: "Personalizovaný pracovní portál, který spojuje nabídky z více zdrojů a hledá vhodné pozice podle zkušeností popsaných běžným jazykem.",
  },
  {
    slug: "osoby-cz",
    name: "Osoby.cz",
    text: "Vlastní služba, která sestavuje rodokmeny z matrik a archivů a předává je jako interaktivní rodinný web.",
  },
  {
    slug: "archa",
    name: "Archa",
    text: "Krizový portál s otevřeným kódem, který vede člověka krok za krokem a funguje i bez internetu.",
  },
  {
    slug: "safrankova-karolina-cz",
    name: "Karolína Šafránková",
    text: "Osobní portfolio pro českou herečku, fotomodelku a dabérku, které propojuje role, divadlo, fotografie, dabing a profesní informace.",
  },
];

export const projectsIndex = {
  slug: "projekty",
  title: "Projekty | Tomáš Nachtigal",
  description:
    "Vybrané weby, e-shopy a digitální projekty, na kterých pracoval Tomáš Nachtigal. Praktické ukázky tvorby webů, obsahu, struktury a online nástrojů.",
  h1: "Projekty",
  lead: [
    "Tady jsou vybrané projekty, na kterých jsem pracoval nebo které sám rozvíjím.",
    "Nejsou to jen odkazy do portfolia. Každý projekt ukazuje trochu jiný typ práce: někde šlo hlavně o obsah, jinde o e-shop, komunitu, strukturu webu, SEO, nebo nápad převedený do použitelné online podoby.",
    "U webů mě zajímá hlavně to, jestli dávají smysl. Jestli člověk rychle pochopí, o co jde. Jestli se v nich neztratí. A jestli mají šanci dlouhodobě růst.",
  ],
} as const;

export const cases: DetailPage[] = [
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
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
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
        { label: "Shoptet úpravy", href: "/sluzby/shoptet-upravy" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
      ],
    },
  },
  {
    slug: "mapasaun-cz",
    title: "MapaSaun.cz | Lokální obsahový a mapový projekt",
    description:
      "Případová studie projektu MapaSaun.cz. Jednoduchý mapový a obsahový web pro hledání saun s potenciálem pro lokální SEO.",
    h1: "MapaSaun.cz – databázový katalog saun a wellness míst",
    crumb: "MapaSaun.cz",
    lead: [
      "MapaSaun.cz je mapový a databázový projekt pro hledání saun a wellness míst v Česku a na Slovensku.",
      "Základem je napojení na mapové podklady, rozsáhlá databáze míst, práce s aktuálními údaji, hodnocením a recenzemi. Uživatel může sauny procházet podle lokality, kraje, hodnocení, typu nebo atmosféry a rychle si porovnat základní informace před návštěvou.",
      "Projekt aktuálně pracuje se stovkami míst a více než půl milionem recenzí. Součástí jsou také žebříčky, tematické výběry a detailní stránky jednotlivých saun připravené pro lokální SEO i GEO.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "napojení na Google Maps a mapové zobrazení",
          "návrh databáze saun a wellness míst",
          "práci s aktuálními údaji a pravidelnou aktualizací",
          "hodnocení, recenze a řazení míst",
          "žebříčky nejlépe hodnocených saun",
          "filtrování podle lokality, kraje a typu",
          "brandovou identitu a vizuální směr",
          "lokální SEO a strukturu detailních stránek",
          "GEO pro vyhledávání prostřednictvím AI nástrojů",
          "efektivní správu a rozšiřování databáze",
          "možnost přidávání nových míst",
          "obsahové výběry podle atmosféry a prostředí",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "MapaSaun.cz ukazuje, jak lze spojit mapy, databázi, recenze, obsah a vyhledávání do jednoho praktického nástroje.",
      },
      {
        kind: "p",
        text: "Projekt není postavený jen na množství míst, ale hlavně na tom, aby byla data přehledná, aktuální a skutečně použitelná. Zároveň ukazuje práci s lokálním SEO, GEO a strukturou webu, která umožňuje dlouhodobě rozšiřovat obsah i organickou návštěvnost.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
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
        { label: "Shoptet úpravy", href: "/sluzby/shoptet-upravy" },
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
        { label: "Shoptet úpravy", href: "/sluzby/shoptet-upravy" },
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
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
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
    title: "Spravedlnost.cz | Datový projekt o fungování procesů",
    description:
      "Případová studie Spravedlnost.cz. Nezávislý civic-tech projekt mapující délku a průběh úředních a soudních procesů pomocí anonymizovaných zkušeností.",
    h1: "Spravedlnost.cz – datová infrastruktura pro efektivnější stát",
    crumb: "Spravedlnost.cz",
    lead: [
      "Spravedlnost.cz je nezávislý občanský datový projekt, který měří, kde se procesy ve veřejné správě zbytečně zpomalují a kolik času jejich neefektivita stojí.",
      "Projekt sbírá anonymní zkušenosti občanů i zaměstnanců veřejné správy s konkrétními agendami – například se stavebním řízením, doklady, registrem vozidel nebo katastrem. Cílem není hodnotit jednotlivé úředníky ani rozdělovat úřady na dobré a špatné, ale hledat opakující se překážky, příčiny zdržení a řešení, která skutečně fungují.",
      "Získaná data se převádějí do veřejných dashboardů, map, porovnání a benchmarků. U jednotlivých procesů se sleduje například délka vyřízení, předvídatelnost, počet výzev k doplnění, důvody zdržení nebo srozumitelnost komunikace.",
      "Součástí projektu je také veřejná metodika, práce s mírou nejistoty a ochrana malých vzorků. Statistiky se nezveřejňují bez dostatečného počtu odpovědí, tvrdá data jsou oddělena od subjektivního hodnocení a výsledky jsou publikovány pouze anonymně a souhrnně.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "návrh celkové vize a fungování projektu",
          "datový model pro zkušenosti občanů a úředníků",
          "anonymní formuláře a ochranu osobních údajů",
          "dashboard stavebních řízení",
          "mapu rychlosti a předvídatelnosti úřadů",
          "porovnávač konkrétních úředních agend",
          "metodiku, benchmarky a připravovaný index efektivity",
          "oddělení tvrdých dat od subjektivních hodnocení",
          "statistickou práci s malými vzorky a nejistotou",
          "otevřená anonymizovaná data a vlastní API",
          "hlídač zákonných lhůt řízení",
          "výpočty časových a finančních dopadů neefektivity",
          "vizuální identitu, strukturu a srozumitelnou komunikaci",
          "nástroje pro měření procesů také uvnitř firem",
        ],
      },
      { kind: "h2", text: "Nástroje pro veřejnou správu" },
      {
        kind: "p",
        text: "Projekt obsahuje dashboard stavebních řízení, mapu rychlosti úřadů a připravovaný porovnávač konkrétních služeb. Výsledky se mají posuzovat podle jednotlivých agend a jejich vývoje v čase, ne podle jednoho obecného pořadí celého úřadu.",
      },
      {
        kind: "p",
        text: "Součástí je také hlídač lhůt, který pomáhá občanům orientovat se v průběhu správního řízení, a otevřené datové výstupy určené pro novináře, výzkumníky, veřejnou správu i další projekty.",
      },
      { kind: "h2", text: "Přesah do firemních procesů" },
      {
        kind: "p",
        text: "Stejný princip lze použít také ve firmách. Spravedlnost.cz proto obsahuje nástroje pro rozložení procesu na jednotlivé kroky, měření aktivní práce a čekání, hledání úzkých míst a výpočet jejich ročního finančního dopadu.",
      },
      {
        kind: "p",
        text: "Patří sem například mapa procesu, výpočet návratnosti porad, měřič schvalování faktur nebo evidence opakovaně vyžadovaných dokladů.",
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Spravedlnost.cz ukazuje schopnost navrhnout digitální produkt, který propojuje veřejný zájem, databáze, metodiku, statistiku, anonymizaci a srozumitelnou vizualizaci složitých dat.",
      },
      {
        kind: "p",
        text: "Projekt nestojí na stížnostech ani hledání viníků. Staví na myšlence, že problémy lze nejdřív změřit, následně porovnat a teprve potom navrhovat konkrétní změny.",
      },
      {
        kind: "p",
        text: "Dlouhodobým cílem je vytvořit důvěryhodný zdroj dat, který pomůže občanům, úřadům, médiím i státu lépe pochopit, kde vznikají největší ztráty času, které procesy se zlepšují a která řešení mají největší dopad.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "volnost-cz",
    title: "Volnost.cz | Personalizované hledání práce",
    description:
      "Případová studie Volnost.cz. Pracovní portál, který agreguje nabídky z celé ČR a pomáhá lidem najít relevantní práci podle zkušeností popsaných vlastními slovy.",
    h1: "Volnost.cz – pracovní nabídky, které hledají za člověka",
    crumb: "Volnost.cz",
    lead: [
      "Volnost.cz je pracovní portál, který mění běžné hledání podle názvu pozice na hledání podle skutečných zkušeností člověka.",
      "Uživatel může vlastními slovy popsat, co umí, co má za sebou a jakou práci hledá. Systém projde desítky tisíc nabídek napříč českými pracovními portály i registrem Úřadu práce a vybere ty, které dávají smysl právě pro něj.",
      "Projekt spojuje více než 82 000 nabídek z osmi zdrojů. Vedle personalizovaného hledání nabízí podrobné filtry podle lokality, oboru, platu, typu firmy, docházky nebo přímého kontaktu na zaměstnavatele.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "návrh konceptu personalizovaného hledání práce",
          "agregaci pracovních nabídek z více českých zdrojů",
          "vyhledávání podle zkušeností popsaných běžným jazykem",
          "řazení a doporučování relevantních pozic",
          "filtry podle místa, oboru, platu, firmy a způsobu docházky",
          "odlišení nabídek s přímým kontaktem a bez personálních agentur",
          "uživatelský profil pro přesnější osobní shodu",
          "srozumitelné rozhraní bez nutnosti registrace pro první hledání",
          "responzivní podobu pro mobilní zařízení",
          "vizuální identitu a jasnou komunikaci hodnoty produktu",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Volnost.cz ukazuje, jak lze velké množství roztříštěných dat převést do služby, která člověka nezatěžuje složitým nastavováním a rychle ho dovede k relevantním výsledkům.",
      },
      {
        kind: "p",
        text: "Projekt propojuje datovou agregaci, personalizaci, vyhledávání a produktový design. Místo dalšího katalogu pracovních pozic vzniká nástroj, který vychází z toho, co člověk opravdu umí a jak chce pracovat.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "osoby-cz",
    title: "Osoby.cz | Rodokmeny na zakázku z matrik a archivů",
    description:
      "Případová studie Osoby.cz. Vlastní služba, která sestavuje rodokmeny z archivních záznamů a ukazuje je jako interaktivní web s vějířem předků, mapou a časovou osou.",
    h1: "Osoby.cz – rodokmen, který se dá procházet",
    crumb: "Osoby.cz",
    lead: [
      "Osoby.cz je moje vlastní služba. Sestavuji na ní rodokmeny z archivních záznamů a předávám je v podobě, kterou si rodina může opravdu projít.",
      "Vyrostla z pátrání po mé rodině. Dohledal jsem 156 osob v jedenácti generacích, první zápis je z roku 1612 a cesta vedla až do Chicaga.",
      "Kdo o rodokmenu teprve přemýšlí, nemusí si nic představovat. Na webu si projde ukázkový rodokmen smyšlené rodiny Novákových se vším, co k němu patří.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "koncept služby, texty a vizuální identitu",
          "úvod, který návštěvníka provede časem na rodinných fotografiích",
          "interaktivní ukázku s vějířem předků a stromem",
          "mapu, časovou osu, rodinné album a přepisy dokumentů",
          "Fotodetektiva, který s pomocí AI hledá stopy na starých fotografiích",
          "srozumitelný ceník a cestu k nezávazné konzultaci",
          "českou a anglickou verzi",
          "responzivní podobu pro mobilní zařízení",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Osoby.cz ukazuje, jak ze složitého tématu udělat službu, které člověk rozumí během chvilky. Místo popisu výsledku si ho rovnou vyzkouší.",
      },
      {
        kind: "p",
        text: "Projekt spojuje vlastní řemeslo, práci s historickými daty a produktový design od prvního nápadu až po poptávku.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "archa",
    title: "Archa | Krizový portál, který funguje bez internetu",
    description:
      "Případová studie projektu Archa. Český krizový portál s otevřeným kódem: plány krok za krokem, rádio, mapa a návody dostupné i bez internetu.",
    h1: "Archa – co dělat v nouzi, i když nejde internet",
    crumb: "Archa",
    lead: [
      "Archa je český krizový portál pro výpadek proudu, sítě nebo horší situace. Uložíte si ji do telefonu či počítače, dokud internet jede, a potom ji otevřete i bez něj.",
      "Na úvodu je jediná otázka: Co se děje? Osm velkých tlačítek pak vede člověka krok za krokem, česky a na přání i nahlas.",
      "Je zdarma, bez přihlášení a s otevřeným kódem. Rodinné kontakty zůstávají jen v prohlížeči a nikam se neposílají.",
    ],
    blocks: [
      { kind: "h2", text: "Co jsem řešil" },
      {
        kind: "ul",
        items: [
          "ovládání, které zvládne i člověk ve stresu",
          "32 krizových plánů rozdělených do jednoduchých kroků",
          "uložení celého portálu do zařízení, asi 150 MB",
          "čtení nahlas v češtině bez připojení",
          "frekvence rádia podle obce",
          "mapu Česka, která funguje bez signálu",
          "17 návodů na opravy a vybrané články z Wikipedie",
          "větší písmo, tmavý režim a verzi pro tisk",
          "rozšířenou verzi do počítače s celou českou Wikipedií",
        ],
      },
      { kind: "h2", text: "Co projekt ukazuje" },
      {
        kind: "p",
        text: "Archa ukazuje, že web nemusí skončit ve chvíli, kdy vypadne připojení. Velké množství informací drží pohromadě tak, aby se v nich člověk neztratil, když na tom opravdu záleží.",
      },
      {
        kind: "p",
        text: "Nenahrazuje záchranáře, lékaře ani pokyny úřadů. Zdravotní rady vycházejí z veřejných zdrojů uvedených u každého návodu.",
      },
    ],
    related: {
      heading: "Související služby",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "AI automatizace", href: "/sluzby/ai-automatizace" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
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
