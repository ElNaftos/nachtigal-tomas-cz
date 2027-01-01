import type { DetailPage } from "./types";

/** Karta služby na rozcestníku /sluzby. */
export type ServiceCard = {
  slug: string;
  name: string;
  text: string;
  cta: string;
};

export const serviceCards: ServiceCard[] = [
  {
    slug: "tvorba-webu",
    name: "Tvorba webů",
    text: "Firma, služba nebo osobní značka potřebuje místo, kde zákazník rychle pochopí, co nabízíte a co má udělat dál.",
    cta: "Více o tvorbě webů",
  },
  {
    slug: "redesign-webu",
    name: "Redesign webu",
    text: "Web funguje, ale je pomalý, nepřehledný nebo neodpovídá tomu, co dnes děláte. Nejdřív zjistíme, co stojí za to zachovat.",
    cta: "Více o redesignu",
  },
  {
    slug: "webove-aplikace",
    name: "Webové aplikace",
    text: "Databáze, kalkulačka, portál nebo mapa. Když nestačí stránky s textem a návštěvník má na webu něco opravdu udělat.",
    cta: "Více o aplikacích",
  },
  {
    slug: "interni-systemy",
    name: "Interní nástroje místo Excelu",
    text: "Zakázky, poptávky nebo evidence rozházené v tabulkách a e-mailech. Jeden nástroj, ve kterém je vidět, co se děje.",
    cta: "Více o interních nástrojích",
  },
  {
    slug: "ai-automatizace",
    name: "Automatizace a AI",
    text: "Práce, kterou někdo dělá každý den stejně: opisuje, třídí, kontroluje. Část z ní zvládne stroj, kontrola zůstane vám.",
    cta: "Více o automatizaci",
  },
  {
    slug: "prototyp-mvp",
    name: "Prototyp a první verze",
    text: "Máte nápad a nevíte, jestli bude fungovat. Postavím první verzi, na které se to dá zjistit dřív než na papíře.",
    cta: "Více o prototypech",
  },
  {
    slug: "tvorba-eshopu",
    name: "Tvorba e-shopů",
    text: "E-shop, ve kterém se zákazník vyzná. Od struktury kategorií přes texty až po věci potřebné ke spuštění.",
    cta: "Více o tvorbě e-shopů",
  },
  {
    slug: "shoptet-upravy",
    name: "Úpravy Shoptetu",
    text: "Shoptet je dobrý základ, ale často potřebuje doladit. Texty, kategorie, vzhled i úpravy vlastním kódem.",
    cta: "Více o úpravách Shoptetu",
  },
  {
    slug: "seo-geo-optimalizace",
    name: "SEO a GEO optimalizace",
    text: "Aby web dával smysl lidem, vyhledávačům i AI nástrojům. Struktura, texty, odkazy a technické základy.",
    cta: "Více o SEO a GEO",
  },
];

export const servicesIndex = {
  slug: "sluzby",
  title: "Weby, aplikace a automatizace | Služby | Tomáš Nachtigal",
  description:
    "Tvorba webů a e-shopů, webové aplikace, interní nástroje, automatizace a prototypy. Jeden člověk od prvního rozhovoru po spuštění.",
  h1: "S čím pomůžu",
  lead: [
    "Stavím weby, aplikace a automatizace. Od prvního rozhovoru po spuštění mluvíte s jedním člověkem, který to celé i udělá.",
    "Nemusíte vědět, jestli potřebujete web, nástroj nebo jen propojit dva programy. Popište problém a řešení vybereme podle něj.",
  ],
  listHeading: "Podle čeho se zorientovat:",
  list: [
    "zákazník nechápe, co nabízíte, nebo vás nenajde: web, redesign, SEO",
    "návštěvník má na webu něco spočítat, vyhledat nebo porovnat: webová aplikace",
    "data žijí v tabulkách a nikdo přesně neví, co platí: interní nástroj",
    "někdo každý den opisuje totéž: automatizace",
    "máte nápad a chcete ho ověřit, než do něj dáte víc peněz: prototyp",
  ],
  outro:
    "Když vám bude stačit hotový program nebo malá úprava, řeknu vám to. Ušetří to čas oběma.",
} as const;

/** Společný postup, stejný jako na úvodní stránce. */
const POSTUP = [
  { title: "Úvodní rozhovor", text: "Probereme, co má výsledek udělat a co dnes nefunguje." },
  { title: "Rozsah a cena", text: "Pošlu konkrétní rozsah, termín a cenu. Teprve potom se rozhodujete." },
  { title: "První verze", text: "Postavím základ, který si můžete otevřít a vyzkoušet." },
  { title: "Dokončení a spuštění", text: "Doladím, otestuji na mobilu i počítači a spustím. Zůstávám k dispozici na úpravy." },
];

export const services: DetailPage[] = [
  {
    slug: "tvorba-webu",
    title: "Tvorba webu na míru pro firmy | Tomáš Nachtigal",
    description:
      "Weby pro firmy, živnostníky a služby. Struktura, texty, vývoj a spuštění od jednoho člověka. Rozsah, termín a cenu znáte předem.",
    h1: "Tvorba webu pro firmy a živnostníky",
    crumb: "Tvorba webů",
    leadType: "web",
    lead: [
      "Návštěvník webu si chce odpovědět na tři otázky: jestli jste na správném místě, jestli vám může věřit a co má udělat dál.",
      "Weby stavím tak, aby na ně odpověděl rychle. Vzhled je důležitý, ale nejdřív musí být jasné, co nabízíte.",
    ],
    blocks: [
      { kind: "h2", text: "Kdy dává nový web smysl" },
      {
        kind: "ul",
        items: [
          "zákazníci se ptají na věci, které už by měli vědět z webu",
          "web máte jen jako vizitku a poptávky chodí odjinud",
          "začínáte a potřebujete nabídku ukázat světu",
          "nabídka se změnila, ale web pořád popisuje tu starou",
        ],
      },
      { kind: "h2", text: "Co je součástí" },
      {
        kind: "ul",
        items: [
          "struktura stránek podle toho, jak se zákazník rozhoduje",
          "doporučení, co a jak napsat, případně propojení s copywriterem",
          "návrh a vývoj, nejdřív pro mobil",
          "poptávkový formulář nebo jiný jasný další krok",
          "základní SEO: titulky, adresy, odkazy, strukturovaná data",
          "měření návštěvnosti a lišta cookies",
        ],
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
      { kind: "h2", text: "Co ovlivňuje cenu" },
      {
        kind: "p",
        text: "Nejvíc počet stránek, kolik obsahu je hotového a jestli web potřebuje něco počítat nebo s něčím komunikovat. Jednoduchá prezentace a web s kalkulačkami jsou dvě různé práce.",
      },
    ],
    proof: [
      { slug: "zaduchod-cz", note: "Složité téma vysvětlené na příkladu a kalkulačky, které vedou ke schůzce." },
      { slug: "uvernareko-cz", note: "Tři typy zákazníků, každý se svou cestou a výpočtem." },
      { slug: "hrs-sanitky-cz", note: "Služba, u které musí být kontakt k nalezení hned." },
    ],
    cta: "Napište, co děláte a co má web přinést. Jestli nějaký máte, přidejte adresu.",
    faq: [
      {
        q: "Kolik stojí tvorba webu?",
        a: "Záleží na rozsahu, textech a napojeních. Po úvodním rozhovoru pošlu konkrétní rozsah, termín a cenu, takže se nerozhodujete naslepo.",
      },
      {
        q: "Musím dodat texty?",
        a: "Podklady dodáváte podle mých doporučení, co a jak napsat. Když je chcete mít bez starostí, propojím vás s copywriterem.",
      },
      {
        q: "Děláte i menší weby?",
        a: "Ano. Někdy stačí jedna dobře postavená stránka. Větší web má smysl až tehdy, když je co říct.",
      },
      {
        q: "Musíme se sejít osobně?",
        a: "Ne. Většina spolupráce může proběhnout na dálku, po celé republice.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Redesign webu", href: "/sluzby/redesign-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
        { label: "Jak připravit zadání pro web", href: "/znalosti/jak-pripravit-zadani-pro-web" },
      ],
    },
  },
  {
    slug: "redesign-webu",
    title: "Redesign webu a e-shopu | Tomáš Nachtigal",
    description:
      "Předělám web nebo e-shop, který už nestačí. Struktura, texty, vzhled i technika, s ohledem na adresy, které už lidé a vyhledávače znají.",
    h1: "Redesign webu, který už nestačí",
    crumb: "Redesign webu",
    leadType: "web",
    lead: [
      "Starý web málokdy selže najednou. Spíš po malých kouscích přestane odpovídat tomu, co děláte.",
      "Redesign proto nezačínám barvami. Nejdřív projdu, co na současném webu funguje, a to se snažím zachovat.",
    ],
    blocks: [
      { kind: "h2", text: "Podle čeho poznáte, že web nestačí" },
      {
        kind: "ul",
        items: [
          "na mobilu se špatně čte nebo dlouho načítá",
          "zákazníkům posíláte vysvětlení e-mailem, protože na webu není",
          "bojíte se ho upravit, aby se něco nerozbilo",
          "sami ho lidem radši neukazujete",
        ],
      },
      { kind: "h2", text: "Upravit, nebo postavit znovu" },
      {
        kind: "p",
        text: "Když je základ v pořádku, stačí změnit texty, pořadí a pár bloků. Nový web má smysl, když vás brzdí technika nebo se zásadně změnila nabídka. Řeknu vám, co z toho vidím u vás.",
      },
      { kind: "h2", text: "Na co dávám pozor" },
      {
        kind: "ul",
        items: [
          "seznam současných adres a jejich přesměrování na nové",
          "stránky, na které už lidé chodí z vyhledávače",
          "formuláře, měření a napojení na další služby",
          "srovnání starého a nového webu před spuštěním",
        ],
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
    ],
    proof: [
      { slug: "hernicentro-cz", note: "Existující herní e-shop: nová úvodní stránka, jednotný styl a přestavěné kategorie." },
    ],
    cta: "Pošlete adresu webu a jednu větu o tom, co vám na něm vadí.",
    faq: [
      {
        q: "Přijdu o pozice ve vyhledávačích?",
        a: "Bez přípravy to hrozí. Proto před spuštěním projdu stávající adresy a nastavím přesměrování. Konkrétní pozice zaručit nejde a nikdo poctivý vám je neslíbí.",
      },
      { q: "Musí se měnit všechno?", a: "Nemusí. Někdy stačí texty, struktura a několik bloků." },
      {
        q: "Co potřebujete vědět na začátku?",
        a: "Adresu webu, co na něm nefunguje a co má nový web dělat. Zbytek zjistíme spolu.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
        { label: "Úpravy Shoptetu", href: "/sluzby/shoptet-upravy" },
        { label: "Proč nestačí mít jen hezkou webovku", href: "/znalosti/proc-nestaci-mit-jen-hezkou-webovku" },
      ],
    },
  },
  {
    slug: "webove-aplikace",
    title: "Vývoj webových aplikací na míru | Tomáš Nachtigal",
    description:
      "Databáze, mapy, kalkulačky, portály a datové nástroje v prohlížeči. Od rozboru zadání po první funkční verzi. Podívejte se na ty, které běží.",
    h1: "Webové aplikace a datové nástroje na míru",
    crumb: "Webové aplikace",
    leadType: "nastroj",
    lead: [
      "Web informuje. Aplikace něco udělá: vyhledá, spočítá, porovná, uloží.",
      "Na několika vlastních projektech si to můžete rovnou vyzkoušet. Běží veřejně, s opravdovými daty.",
    ],
    blocks: [
      { kind: "h2", text: "Kdy stačí web a kdy je potřeba aplikace" },
      {
        kind: "p",
        text: "Dobrá zkouška: co má člověk na stránce udělat? Když si má něco přečíst a zavolat, stačí web. Když má zadat vstup a dostat vlastní výsledek, potřebujete aplikaci.",
      },
      { kind: "h2", text: "Co stavím" },
      {
        kind: "ul",
        items: [
          "katalogy a databáze s vyhledáváním a filtry",
          "mapy a adresáře míst",
          "kalkulačky a výpočty, které člověku ukážou jeho případ",
          "portály, které skládají data z více zdrojů",
          "nástroje, které fungují i bez připojení k internetu",
        ],
      },
      { kind: "h2", text: "Jak vzniká první verze" },
      {
        kind: "p",
        text: "Vybereme jednu hlavní úlohu a postavíme ji celou, od zadání po výsledek. Teprve když funguje, přidává se další. Aplikace, která umí dobře jednu věc, je užitečnější než pět rozdělaných.",
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
    ],
    proof: [
      { slug: "volnost-cz", note: "Desítky tisíc pracovních nabídek z více zdrojů a hledání vlastními slovy." },
      { slug: "bladers-cz", note: "Katalog přes 114 000 karet s cenami, filtry a vlastní sbírkou." },
      { slug: "mapasaun-cz", note: "Přes 730 míst na mapě, s hodnocením a stránkou pro každé z nich." },
      { slug: "archa", note: "Celý portál uložený v telefonu, funguje bez internetu." },
    ],
    cta: "Popište, co má člověk do aplikace zadat a co z ní má dostat.",
    faq: [
      {
        q: "Jaké aplikace jste už postavil?",
        a: "Veřejně běží například databáze karet Bladers.cz, hledání práce Volnost.cz, mapa saun MapaSaun.cz nebo offline portál Archa. Jde o moje vlastní projekty, takže je můžete celé proklikat.",
      },
      { q: "Jde začít menší verzí?", a: "Ano a doporučuji to. Nejdřív jedna úloha, na které se ověří, že to lidem pomáhá." },
      { q: "Komu patří kód a data?", a: "Domluvíme se na tom písemně ještě před začátkem." },
      {
        q: "Poběží to i na mobilu?",
        a: "Ano. Aplikace běží v prohlížeči, takže se nic nestahuje z obchodu a funguje na telefonu i počítači.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Prototyp a první verze", href: "/sluzby/prototyp-mvp" },
        { label: "Interní nástroje místo Excelu", href: "/sluzby/interni-systemy" },
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
      ],
    },
  },
  {
    slug: "interni-systemy",
    title: "Interní systém místo Excelu | Tomáš Nachtigal",
    description:
      "Evidence zakázek, poptávek a dat v jednom nástroji místo tabulek a e-mailů. Začneme jedním procesem a řeknu vám i to, když stačí hotový program.",
    h1: "Interní nástroj místo rozházených tabulek",
    crumb: "Interní nástroje",
    leadType: "nastroj",
    lead: [
      "Tabulka je skvělý začátek. Problém nastane ve chvíli, kdy existují tři její verze a nikdo neví, která platí.",
      "Vedl jsem pobočku a potom vlastní obchod, takže vím, jak rychle se z jedné špatně nastavené věci stane práce pro všechny kolem.",
    ],
    blocks: [
      { kind: "h2", text: "Signály, že tabulka přestává stačit" },
      {
        kind: "ul",
        items: [
          "stejný údaj se zapisuje na víc míst",
          "na otázku „v jakém je to stavu“ musíte někomu volat",
          "soubor umí upravovat jen jeden člověk",
          "na důležité termíny si vzpomenete, místo aby vás nástroj upozornil",
        ],
      },
      { kind: "h2", text: "Hotový program, nebo na míru?" },
      {
        kind: "p",
        text: "Často stačí hotový program. Na míru má smysl jít, když váš postup neumí, nebo vás nutí data stejně opisovat vedle. Nejdřív se podívám na hotové možnosti, a když některá stačí, doporučím ji.",
      },
      { kind: "h2", text: "Začneme jedním procesem" },
      {
        kind: "p",
        text: "Například tím, co se stane od chvíle, kdy přijde poptávka, po chvíli, kdy je vyřízená. Ten se převede do nástroje celý. Další se přidává, až první lidé opravdu používají.",
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
    ],
    proof: [
      { slug: "bladers-cz", note: "Velká databáze s pravidelnou aktualizací, účty a osobní evidencí sbírky." },
      { slug: "spravedlnost-cz", note: "Hodnocení otázek podle pevné metodiky, zdroj u každého výroku." },
    ],
    cta: "Popište jeden postup, který dnes držíte v tabulce, a kdo s ní pracuje. Citlivá data neposílejte.",
    faq: [
      {
        q: "Máte k ukázání interní systém u klienta?",
        a: "Veřejně zatím ne. Ukázat můžu vlastní datové projekty, na kterých je vidět stejná práce: evidence, aktualizace, hledání a přehledy.",
      },
      { q: "Co bude s daty v Excelu?", a: "Projdou se, vyčistí a přenesou. Kolik je s tím práce, záleží na jejich stavu." },
      {
        q: "Kdo data uvidí?",
        a: "Přístupová práva navrhneme hned na začátku. Kdo co smí vidět a měnit, patří do zadání stejně jako funkce.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Automatizace a AI", href: "/sluzby/ai-automatizace" },
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
      ],
    },
  },
  {
    slug: "ai-automatizace",
    title: "Automatizace procesů a AI pro firmy | Tomáš Nachtigal",
    description:
      "Propojím nástroje a uberu ruční přepisování: poptávky, e-maily, dokumenty, data. AI jen tam, kde pomůže, a s kontrolou člověka.",
    h1: "Automatizace firemních procesů a praktické AI",
    crumb: "Automatizace a AI",
    leadType: "automatizace",
    lead: [
      "Nejlepší kandidát na automatizaci je nudný úkol. Opakuje se, má jasná pravidla a nikoho nebaví.",
      "AI k tomu někdy potřebujete a někdy ne. Propojit dva programy bývá levnější a předvídatelnější.",
    ],
    blocks: [
      { kind: "h2", text: "Modelový příklad: poptávka z webu" },
      {
        kind: "steps",
        items: [
          { title: "Přijde zpráva z formuláře", text: "Uloží se na jedno místo, nic se neopisuje z e-mailu." },
          { title: "Roztřídí se podle obsahu", text: "Tady pomůže AI: pozná, čeho se zpráva týká a co v ní chybí." },
          { title: "Připraví se návrh odpovědi", text: "S otázkami na chybějící údaje." },
          { title: "Odešle ji člověk", text: "Přečte, upraví a potvrdí. Bez toho zákazníkovi nic neodejde." },
        ],
      },
      { kind: "h2", text: "Co se automatizovat vyplatí" },
      {
        kind: "ul",
        items: [
          "přepisování údajů mezi programy",
          "třídění zpráv, dokumentů nebo nabídek",
          "pravidelné kontroly a upozornění na změnu",
          "sběr dat z veřejných zdrojů na jedno místo",
          "první verze opakovaných textů",
        ],
      },
      { kind: "h2", text: "Kdy ji nedoporučím" },
      {
        kind: "p",
        text: "Když se úkol dělá jednou za měsíc, když ho každý dělá jinak nebo když by chyba měla vážné následky a nikdo by ji nekontroloval. Nejdřív je potřeba srovnat postup, potom ho zrychlovat.",
      },
      { kind: "h2", text: "Spočítejte si to předem" },
      {
        kind: "p",
        text: "Kolikrát týdně se úkol dělá × kolik minut trvá × kolik stojí hodina práce. Když je výsledek za rok menší než cena automatizace, nechte to být.",
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
    ],
    proof: [
      { slug: "volnost-cz", note: "Nabídky práce se sbírají z více zdrojů, třídí a řadí podle toho, co člověk umí." },
      { slug: "osoby-cz", note: "Fotodetektiv hledá stopy na starých fotografiích a říká, co je jisté a co jen domněnka." },
      { slug: "mapasaun-cz", note: "Katalog, který si údaje o místech aktualizuje sám." },
    ],
    cta: "Popište jeden úkol, který se pořád opakuje: odkud data přicházejí, co s nimi děláte a kam mají jít.",
    faq: [
      { q: "Potřebuji kvůli tomu AI?", a: "Často ne. Propojení nástrojů bývá jednodušší a předvídatelnější." },
      {
        q: "Kam půjdou firemní data?",
        a: "Před nasazením sepíšeme, které služby data zpracují a co se do nich nikdy neposílá.",
      },
      {
        q: "Co když AI udělá chybu?",
        a: "Udělá ji. Proto ji zapojuji tam, kde výsledek někdo zkontroluje nebo kde chyba nic nezpůsobí.",
      },
      { q: "Jak začít?", a: "Jedním úkolem. Když se osvědčí, přidá se další." },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Interní nástroje místo Excelu", href: "/sluzby/interni-systemy" },
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
      ],
    },
  },
  {
    slug: "prototyp-mvp",
    title: "Prototyp a MVP aplikace | Tomáš Nachtigal",
    description:
      "Z nápadu první funkční verze, na které zjistíte, jestli dává smysl. Vymezený rozsah, cena a termín předem.",
    h1: "Prototyp a první verze vašeho nápadu",
    crumb: "Prototyp a první verze",
    leadType: "nastroj",
    lead: [
      "Nápad v hlavě je vždycky lepší než ve skutečnosti. Proto se vyplatí zjistit brzo, co z něj zůstane.",
      "Postavím první verzi, kterou můžete ukázat lidem a sledovat, jestli ji použijí.",
    ],
    blocks: [
      { kind: "h2", text: "Tři různé věci" },
      {
        kind: "steps",
        items: [
          { title: "Prototyp", text: "Ukáže, jak to bude fungovat. Může být na zahození." },
          { title: "MVP", text: "Nejmenší verze, kterou už někdo opravdu používá." },
          { title: "Produkt", text: "Udržuje se, rozšiřuje a počítá se s provozem." },
        ],
      },
      { kind: "h2", text: "Co bude v první verzi" },
      {
        kind: "p",
        text: "Jedna věc, kvůli které nápad stojí za to. Přihlášení, nastavení a další drobnosti často počkají. Seznam toho, co v první verzi nebude, je stejně důležitý jako seznam toho, co bude.",
      },
      { kind: "h2", text: "Co zjistíte" },
      {
        kind: "ul",
        items: [
          "jestli lidé pochopí, k čemu to je",
          "jestli to použijí i podruhé",
          "co je na tom technicky těžké a co snadné",
          "jestli má smysl pokračovat",
        ],
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
    ],
    proof: [
      { slug: "chytresazeni-cz", note: "Složitá matematika převedená do nástroje, který lze používat hned." },
      { slug: "osoby-cz", note: "Služba, která vyrostla z vlastního pátrání. Výsledek si zájemce projde dřív, než se ozve." },
      { slug: "interaktivni-ukazka", note: "Experiment: kam až se dá dostat web v prohlížeči na běžném telefonu." },
    ],
    cta: "Popište nápad několika větami a pro koho je. Hotové zadání nepotřebujete.",
    faq: [
      {
        q: "Co je MVP?",
        a: "První použitelná verze jen s tím nejnutnějším. Slouží k ověření, jestli o věc někdo stojí a jak ji používá.",
      },
      { q: "Nestačila by mi jednoduchá stránka?", a: "Pokud ověřujete jen zájem, často ano. Řeknu vám to." },
      {
        q: "Dá se z prototypu pokračovat?",
        a: "Záleží, jak vznikl. Předem se domluvíme, jestli je na zahození, nebo jako základ dalšího vývoje.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Webové aplikace", href: "/sluzby/webove-aplikace" },
        { label: "Co je landing page", href: "/znalosti/co-je-landing-page" },
      ],
    },
  },
  {
    slug: "tvorba-eshopu",
    title: "Tvorba e-shopu na Shoptetu a na míru | Tomáš Nachtigal",
    description:
      "E-shop od struktury kategorií po spuštění: produkty, texty, doprava, měření. Vycházím i ze zkušenosti s vlastním provozem.",
    h1: "Tvorba e-shopu, ve kterém se zákazník vyzná",
    crumb: "Tvorba e-shopů",
    leadType: "web",
    lead: [
      "E-shop se nepozná podle toho, kolik má produktů, ale jak rychle v něm najdete ten svůj.",
      "Obchod jsem nejen stavěl, ale i provozoval. Vím, že po spuštění teprve začíná doprava, sklad, reklamace a marže.",
    ],
    blocks: [
      { kind: "h2", text: "Co řeším" },
      {
        kind: "ul",
        items: [
          "strukturu kategorií a filtrů podle toho, jak lidé hledají",
          "úvodní stránku, která řekne, proč nakoupit právě u vás",
          "texty kategorií a produktů",
          "nastavení dopravy, plateb a měření",
          "vzhled a úpravy šablony vlastním kódem",
          "přípravu obchodních podkladů ke spuštění",
        ],
      },
      { kind: "h2", text: "Shoptet, nebo na míru" },
      {
        kind: "p",
        text: "Pro většinu menších obchodů je hotová platforma rozumnější: je rychleji hotová a o provoz se nestaráte. Řešení na míru má smysl, když sortiment nebo způsob prodeje do krabicového řešení nepasuje.",
      },
      { kind: "h2", text: "Jak to probíhá" },
      { kind: "steps", items: POSTUP },
    ],
    proof: [
      { slug: "hernicentro-cz", note: "Redesign herního e-shopu včetně kategorií a vlastních bannerů." },
      { slug: "rephone-cz", note: "Prodej repasovaných telefonů od první stránky po e-shop." },
      { slug: "racingblood-eu", note: "Motosportové oblečení na Shoptetu s vlastními úpravami šablony." },
    ],
    cta: "Napište, co prodáváte, kolik máte produktů a jestli už e-shop běží.",
    faq: [
      { q: "Na jaké platformě stavíte?", a: "Nejčastěji na Shoptetu. Jiné řešení podle sortimentu a potřeb." },
      {
        q: "Pomůžete i s provozními věcmi?",
        a: "Ano, s dopravou, produktovými daty a přípravou podkladů. Právní texty nechte zkontrolovat právníkem.",
      },
      { q: "Řešíte i SEO kategorií?", a: "Ano: názvy, adresy, texty a odkazy mezi kategoriemi." },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Úpravy Shoptetu", href: "/sluzby/shoptet-upravy" },
        { label: "Redesign webu", href: "/sluzby/redesign-webu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "shoptet-upravy",
    title: "Úpravy Shoptetu, texty a vylepšení e-shopu | Tomáš Nachtigal",
    description:
      "Shoptet úpravy na míru: šablona, homepage, kategorie, texty a SEO. Aby byl e-shop přehlednější, důvěryhodnější a nevypadal jako každý druhý.",
    h1: "Úpravy Shoptetu bez zbytečné omáčky",
    crumb: "Úpravy Shoptetu",
    leadType: "web",
    lead: [
      "Shoptet je dobrý základ. Problém je, že hodně e-shopů na Shoptetu pak vypadá podobně, nemá jasné texty a zákazník z nich necítí důvěru.",
      "Pomůžu Shoptet upravit tak, aby odpovídal tomu, co prodáváte a komu. Nejde jen o grafiku. Často je důležitější struktura, názvy kategorií, popisy, úvodní bloky, tlačítka a celkový dojem.",
    ],
    blocks: [
      {
        kind: "p",
        text: "Někdy stačí pár menších úprav. Jindy dává smysl projít celý e-shop a poskládat ho tak, aby byl srozumitelnější.",
      },
      { kind: "h2", text: "Co můžu na Shoptetu řešit" },
      {
        kind: "ul",
        items: [
          "úpravu homepage",
          "texty kategorií",
          "produktové popisy",
          "strukturu menu",
          "vzhled a rozložení bloků",
          "HTML a CSS úpravy šablony",
          "přidání obsahových sekcí",
          "základní SEO nastavení",
          "propojení s Google Analytics nebo Search Console",
          "prvky, které zvyšují důvěryhodnost e-shopu",
        ],
      },
      { kind: "h2", text: "Kdy to dává smysl" },
      {
        kind: "ul",
        items: [
          "e-shop působí nedodělaně",
          "zákazníci se v nabídce hůř orientují",
          "kategorie nemají texty",
          "homepage nevysvětluje, proč u vás nakoupit",
          "e-shop vypadá moc genericky",
          "chcete ho připravit lépe pro SEO",
        ],
      },
      { kind: "h2", text: "Co upravit nejde" },
      {
        kind: "p",
        text: "Shoptet je uzavřená platforma. Vzhled, texty a prvky na stránce se upravit dají, některé části košíku a vnitřní fungování ne. Když narazíme na hranici, řeknu to předem, ne až v půlce práce.",
      },
    ],
    proof: [
      { slug: "racingblood-eu", note: "Vlastní úpravy šablony kódem, barvy značky, struktura a texty." },
      { slug: "rephone-cz", note: "Rozsáhlý e-shop na Shoptetu včetně obsahu a SEO." },
    ],
    cta: "Pošlete adresu e-shopu a napište, co vám na něm nejvíc vadí.",
    faq: [
      {
        q: "Musí se kvůli úpravám měnit celý e-shop?",
        a: "Nemusí. Často stačí upravit jen nejdůležitější části: homepage, kategorie, texty, menu, produktové detaily a základní SEO.",
      },
      {
        q: "Umíte upravit vzhled Shoptetu?",
        a: "Ano, v rozumném rozsahu. Nejčastěji jde o HTML a CSS úpravy, přehlednější bloky, lepší texty a čistší rozložení.",
      },
      {
        q: "Pomůžete i s kategoriemi?",
        a: "Ano. Kategorie jsou pro Shoptet zásadní. Mají vliv na orientaci zákazníka i na SEO. Dává smysl je pojmenovat jednoduše, logicky a doplnit normálním textem.",
      },
      {
        q: "Dává smysl řešit SEO na Shoptetu?",
        a: "Ano. Hlavně u kategorií, produktů a obsahových stránek. Shoptet má technický základ, ale bez dobré struktury a textů z toho vyhledávače moc nepochopí.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Tvorba e-shopů", href: "/sluzby/tvorba-eshopu" },
        { label: "SEO a GEO optimalizace", href: "/sluzby/seo-geo-optimalizace" },
      ],
    },
  },
  {
    slug: "seo-geo-optimalizace",
    title: "SEO a GEO optimalizace webu | Tomáš Nachtigal",
    description:
      "Pomáhám webům být srozumitelnější pro lidi, vyhledávače i AI nástroje. Řeším strukturu, texty, metadata, FAQ, interní odkazy a obsahovou vrstvu.",
    h1: "SEO a GEO optimalizace bez zbytečných triků",
    crumb: "SEO a GEO optimalizace",
    leadType: "web",
    lead: [
      "SEO není jen o klíčových slovech. A GEO není kouzelný trik pro AI. V obou případech jde hlavně o to, aby byl web jasný, strukturovaný a důvěryhodný.",
      "Když někdo přijde na web, musí rychle pochopit, co nabízíte. Když web čte vyhledávač nebo AI nástroj, měl by pochopit to samé.",
    ],
    blocks: [
      {
        kind: "p",
        text: "Pomůžu vytvořit nebo upravit obsahovou strukturu webu tak, aby dávala smysl lidem i strojům. To znamená lepší podstránky, titulky, popisky, nadpisy, interní odkazy, FAQ, případové studie a technické prvky, které pomáhají web správně zařadit.",
      },
      { kind: "h2", text: "Co řeším" },
      {
        kind: "ul",
        items: [
          "title a meta description",
          "H1, H2 a strukturu obsahu",
          "jasné URL adresy",
          "interní prolinkování",
          "obsahové podstránky",
          "FAQ otázky a odpovědi",
          "strukturovaná data",
          "sitemapu",
          "případové studie",
          "texty služeb",
          "obsah pro AI vyhledávače",
        ],
      },
      { kind: "h2", text: "Jaký je rozdíl mezi SEO a GEO" },
      { kind: "p", text: "SEO pomáhá webu ve vyhledávačích jako Google nebo Seznam." },
      {
        kind: "p",
        text: "GEO pomáhá tomu, aby obsah webu dokázaly lépe pochopit a použít AI nástroje, chatboti a generativní vyhledávání.",
      },
      {
        kind: "p",
        text: "V praxi se to hodně překrývá. Dobře napsaný, strukturovaný a důvěryhodný obsah pomáhá oběma směrům.",
      },
    ],
    proof: [
      { slug: "mapasaun-cz", note: "Vlastní stránka pro každé místo i kraj, žebříčky a výběry." },
      { slug: "hernicentro-cz", note: "Přestavba kategorií se zaměřením na zákazníka i vyhledávače." },
    ],
    cta: "Pošlete adresu webu a napište, na co by vás lidé měli najít.",
    faq: [
      {
        q: "Co je SEO?",
        a: "SEO je úprava webu tak, aby ho lépe pochopily vyhledávače a aby se mohl zobrazovat na relevantní dotazy. Nejde jen o klíčová slova, ale hlavně o obsah, strukturu, technický stav a důvěryhodnost.",
      },
      {
        q: "Co je GEO?",
        a: "GEO znamená optimalizace obsahu pro generativní vyhledávání a AI odpovědi. Cílem je, aby AI nástroje lépe pochopily, kdo jste, co děláte a proč je váš obsah relevantní.",
      },
      {
        q: "Zaručíte první místo?",
        a: "Ne. Pořadí určuje vyhledávač a záleží i na konkurenci. Zaručit můžu, co na webu udělám a jak to potom změříme.",
      },
      {
        q: "Musí se kvůli SEO přepsat celá homepage?",
        a: "Ne vždy. Často je lepší nechat homepage čistou a vytvořit pod ní kvalitní síť podstránek, služeb, případových studií a článků.",
      },
    ],
    related: {
      heading: "Související",
      links: [
        { label: "Co je SEO", href: "/znalosti/co-je-seo" },
        { label: "Co je GEO optimalizace", href: "/znalosti/co-je-geo-optimalizace" },
        { label: "Tvorba webů", href: "/sluzby/tvorba-webu" },
      ],
    },
  },
];
