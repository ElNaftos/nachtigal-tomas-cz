import type { Study } from "./types";

/**
 * Podrobné případové studie vlastních projektů.
 * Všechna čísla pocházejí z veřejných stránek projektů. Při úpravě je ověřte a změňte `checked`.
 */
const CHECKED = "1. ledna 2027";

export const studies: Record<string, Study> = {
  "mapasaun-cz": {
    kind: "Vlastní projekt",
    checked: CHECKED,
    hero: {
      kind: "loop",
      src: "/studie/mapasaun.mp4",
      poster: "/studie/mapasaun.webp",
      alt: "Model mapy Česka, ze které vyrůstají sloupky v místech saun",
      note: "Sloupky vyrůstají ze skutečných souřadnic saun v katalogu.",
    },
    facts: [
      { value: "732", label: "saun a wellness míst" },
      { value: "580 541", label: "recenzí, ze kterých se počítá hodnocení" },
      { value: "2", label: "země: Česko a Slovensko" },
    ],
    problem: [
      "Kdo hledá saunu, proklikává mapu, weby jednotlivých míst a recenze zvlášť. Otevírací dobu najde na jednom místě, fotky na druhém a jestli je to soukromá sauna nebo velké wellness, často až po zavolání.",
    ],
    idea: [
      "Vzít data, která už veřejně existují, a poskládat je podle toho, jak se člověk rozhoduje: kde to je, jaké to tam je, kolik lidí to chválí a jestli je dnes otevřeno.",
    ],
    steps: [
      { title: "Katalog míst", text: "Databáze saun s polohou, kontaktem, otevírací dobou a hodnocením." },
      { title: "Mapa a filtry", text: "Všechna místa najednou, filtr podle atmosféry, hodnocení, otevírací doby a země." },
      { title: "Stránka pro každé místo i kraj", text: "Vlastní adresa, takže se dá najít ve vyhledávači i poslat kamarádovi." },
      { title: "Žebříčky a výběry", text: "Pro lidi, kteří nechtějí filtrovat, ale dostat tip." },
    ],
    tech: ["Next.js", "Supabase", "Google Maps", "Google Places"],
    obstacles: [
      {
        title: "Pět hvězdiček od tří lidí",
        text: "Jednoduché řazení podle průměru by nahoru dostalo místa s pár recenzemi. Žebříček proto hodnocení váží jejich počtem.",
      },
      {
        title: "Data, která stárnou",
        text: "Otevírací doba i hodnocení se mění. Údaje se proto aktualizují automaticky, ne ručním přepisováním.",
      },
      {
        title: "Stovky bodů na malém telefonu",
        text: "Mapa musí zůstat čitelná i na mobilu, kde ji člověk nejčastěji otevře.",
      },
    ],
    result: [
      "Veřejný katalog, ve kterém se dá hledat podle města, kraje, atmosféry nebo jen pohledem do mapy. Kdo zná místo, které chybí, může ho navrhnout přímo na webu.",
    ],
    limits:
      "Hodnocení a recenze pocházejí z Googlu, nejsou to vlastní testy. Počet míst se průběžně mění.",
    gallery: [
      {
        kind: "image",
        src: "/studie/mapasaun-mapa.webp",
        alt: "Mapa saun s filtry podle atmosféry, hodnocení a otevírací doby",
        note: "Mapa s filtry",
      },
      {
        kind: "image",
        src: "/studie/mapasaun-tel.webp",
        alt: "Úvodní stránka MapaSaun.cz na telefonu",
        note: "Telefon",
        phone: true,
      },
    ],
    offer: {
      title: "Máte data, která by někdo rád prohledával?",
      text: "Stejný základ se hodí na katalog poboček, servisů, ubytování, dodavatelů nebo čehokoli, co má polohu a vlastnosti.",
      leadType: "nastroj",
    },
  },

  "volnost-cz": {
    kind: "Vlastní projekt",
    checked: CHECKED,
    hero: {
      kind: "loop",
      src: "/studie/volnost.mp4",
      poster: "/studie/volnost.webp",
      alt: "Proudy částic se slévají z mnoha zdrojů do jednoho výběru",
      note: "Nabídky z více zdrojů se slévají do jednoho výběru.",
    },
    facts: [
      { value: "90 827", label: "pracovních nabídek na jednom místě" },
      { value: "10 137", label: "firem s vlastní stránkou" },
      { value: "11", label: "veřejných zdrojů v prověrce firem" },
    ],
    problem: [
      "Hledání práce začíná názvem pozice. Jenže kdo mění obor nebo dělal od všeho trochu, ten správný název nezná. A i když ho trefí, musí hlídat několik portálů a o firmě se dozví jen to, co o sobě sama napsala.",
    ],
    idea: [
      "Otočit to. Člověk popíše, co umí, nebo nahraje životopis. Nabídky se seřadí podle toho, jak mu sedí. U každé firmy je vidět, co o ní říkají veřejné rejstříky.",
    ],
    steps: [
      { title: "Sběr nabídek", text: "Nabídky z českých zdrojů a z Úřadu práce v jedné databázi a jednom tvaru." },
      { title: "Hledání vlastními slovy", text: "Místo názvu pozice stačí popsat zkušenosti. U nabídky je vidět procentní shoda." },
      { title: "Prověrka firem", text: "Údaje z rejstříků: kdo za firmou stojí, jak se jí daří, jestli nemá problémy." },
      { title: "Mzdy a články", text: "Kolik se v oboru opravdu platí, po krajích. A jak si o víc říct." },
    ],
    tech: ["Sběr a čištění dat", "AI hledání podle významu", "Veřejné rejstříky", "Web pro mobil i počítač"],
    obstacles: [
      {
        title: "Každý zdroj mluví jinak",
        text: "Stejná práce má pokaždé jiný název, jinak zapsaný plat i místo. Než se dá hledat, musí se data sjednotit.",
      },
      {
        title: "Životopis je osobní věc",
        text: "Nahraný soubor se neukládá. Použije se pro hledání a tím jeho cesta končí.",
      },
      {
        title: "Výsledek musí být vysvětlitelný",
        text: "Samotné procento nestačí. Profil proto ukazuje i důvod, proč se nabídka zobrazila.",
      },
    ],
    result: [
      "Portál, kde se dá začít bez registrace jednou větou. Kdo chce pokračovat další den, vytvoří si profil, který si pamatuje města, plat i práci, kterou už dělat nechce.",
    ],
    limits:
      "Počty nabídek a firem se mění každý den. Procentní shoda je pomůcka pro řazení, ne předpověď, že práci dostanete.",
    gallery: [
      {
        kind: "image",
        src: "/studie/volnost-pc.webp",
        alt: "Úvodní stránka Volnost.cz s hledáním podle zkušeností",
        note: "Hledání podle toho, co člověk umí",
      },
      {
        kind: "image",
        src: "/studie/volnost-tel.webp",
        alt: "Volnost.cz na telefonu",
        note: "Telefon",
        phone: true,
      },
    ],
    offer: {
      title: "Máte data na pěti místech a potřebujete jedno?",
      text: "Sběr z více zdrojů, sjednocení a chytré hledání se hodí i na nabídky dodavatelů, ceníky, poptávky nebo dokumenty.",
      leadType: "automatizace",
    },
  },

  "spravedlnost-cz": {
    kind: "Vlastní projekt · pilot",
    checked: CHECKED,
    hero: {
      kind: "image",
      src: "/studie/spravedlnost-cisla.webp",
      alt: "Graf délky odpovědí podle výsledku hodnocení na Spravedlnost.cz",
      note: "Každá čárka je jedna odpověď a její délka ve slovech.",
    },
    facts: [
      { value: "100", label: "náhodně vybraných otázek v pilotní studii" },
      { value: "39", label: "z nich dostalo přímou odpověď" },
      { value: "85 %", label: "shoda dvou nezávislých posudků" },
    ],
    problem: [
      "Na tiskovce nebo ve sněmovně zazní otázka, po ní dlouhá řeč a po ní další otázka. Jestli tazatel opravdu dostal odpověď, z běžného zpravodajství často nepoznáte.",
    ],
    idea: [
      "Měřit jedinou věc: dostal tazatel to, na co se ptal? Ne jestli je odpověď pravdivá nebo se někomu líbí. Stejný metr pro všechny strany a u každého výsledku odkaz na veřejný přepis.",
    ],
    steps: [
      { title: "Náhodný vzorek", text: "Otázky se losují z veřejných přepisů, nevybírají se ty nejzajímavější." },
      { title: "Skryté jméno", text: "Jazykový model hodnotí odpověď bez jména, funkce a strany." },
      { title: "Dva posudky, případně třetí", text: "Když se neshodnou nebo si nejsou jisté, rozhoduje třetí a výsledek se označí jako sporný." },
      { title: "Kontrola citace", text: "Program ověří, že doslovná citace v přepisu opravdu je. Když není, posudek se zahodí." },
      { title: "Schválení", text: "Zveřejnění i opravy schvaluje vydavatel." },
    ],
    tech: ["Veřejné přepisy", "Jazykový model", "Automatická kontrola citací", "Otevřená data", "RSS"],
    obstacles: [
      {
        title: "Aby to nebyla strana proti straně",
        text: "Pravidla jsou jedna pro všechny a při pochybnosti se volí kategorie příznivější pro politika.",
      },
      {
        title: "AI se umí splést",
        text: "Proto citace, nezávislé posudky, zveřejněná metodika a stránka s opravami. Každý si výsledek může zkontrolovat sám.",
      },
      {
        title: "Satira a data vedle sebe",
        text: "Do čísel vstupuje jen náhodný vzorek. Redakční výběry a komentáře jsou oddělené a je to u nich napsané.",
      },
    ],
    result: [
      "Ze 100 otázek dostalo přímou odpověď 39, částečnou 42, bez odpovědi zůstalo 11 a 8 nešlo posoudit. Celý vzorek, metodika i data jsou veřejné.",
      "Na stejné adrese do konce roku 2026 běžel jiný pilot o rychlosti úřadů. Současná podoba ho nahradila.",
    ],
    limits:
      "Pilotní vzorek 100 otázek není žebříček politiků ani hodnocení jejich práce. Vydavatel zveřejnění schvaluje po dávkách, ne po jednotlivých výsledcích, a na webu to otevřeně píše.",
    gallery: [
      {
        kind: "image",
        src: "/studie/spravedlnost-metodika.webp",
        alt: "Stránka s metodikou hodnocení odpovědí",
        note: "Metodika je součástí webu, ne příloha",
      },
    ],
    offer: {
      title: "Potřebujete posoudit stovky textů stejným metrem?",
      text: "Stejný postup (pevná pravidla, dva posudky, kontrola citací, člověk na konci) se hodí na recenze, zpětnou vazbu, reklamace nebo dokumenty.",
      leadType: "automatizace",
    },
  },

  "osoby-cz": {
    kind: "Vlastní služba",
    checked: CHECKED,
    hero: {
      kind: "loop",
      src: "/studie/rodokmen.mp4",
      poster: "/studie/rodokmen.webp",
      alt: "Portréty předků propojené svítícími liniemi rodokmenu",
      note: "Rodokmen jako prostor, kterým se dá projít.",
    },
    facts: [
      { value: "1612", label: "nejstarší zápis v mém vlastním rodokmenu" },
      { value: "156", label: "dohledaných osob" },
      { value: "11", label: "generací" },
    ],
    problem: [
      "Rodinná historie leží v matrikách, které většina lidí neumí najít ani přečíst. A když už rodokmen vznikne, často skončí jako papír se jmény, který nikdo podruhé neotevře.",
    ],
    idea: [
      "Začalo to pátráním po vlastní rodině, které vedlo až do Chicaga. Z něj vznikla služba: rodokmen z archivních zápisů, který se dá procházet jako web. Zájemce si ho může vyzkoušet na smyšlené rodině dřív, než se ozve.",
    ],
    steps: [
      { title: "Ukázka místo popisu", text: "Rodina Novákových s vějířem předků, mapou, časovou osou, albem a přepisy dokumentů." },
      { title: "Jasný postup služby", text: "Dotaz, krátký hovor zdarma, rozsah s cenou, potom teprve práce." },
      { title: "Fotodetektiv", text: "Nahrajete starou fotografii a nástroj popíše stopy, které na ní vidí." },
      { title: "Dva jazyky", text: "Čeština a angličtina, protože potomci vystěhovalců hledají také." },
    ],
    tech: ["Archivní výzkum", "Interaktivní vějíř a mapa", "AI analýza fotografií", "Čeština a angličtina"],
    obstacles: [
      {
        title: "Co je doložené a co ne",
        text: "Fotodetektiv rozlišuje, co je na fotografii vidět, co je pravděpodobné a co je jen domněnka. U historie je tenhle rozdíl zásadní.",
      },
      {
        title: "Čtyři století na obrazovce telefonu",
        text: "Vějíř, strom i seznam ukazují stejná data. Každý si vybere, v čem se vyzná.",
      },
      {
        title: "Důvěra dřív než cena",
        text: "Jde o rodinu a osobní údaje. Proto je na webu skutečný příběh, zdroje i přesný postup.",
      },
    ],
    result: [
      "Web, na kterém se dá výsledek vyzkoušet, přečíst skutečný příběh jedné rodiny, nahrát fotografii a teprve potom se rozhodnout, jestli se ozvat.",
    ],
    limits: "Ukázková rodina Novákových je smyšlená a je to u ní napsané. Čísla nahoře patří mému vlastnímu rodokmenu.",
    gallery: [
      {
        kind: "image",
        src: "/studie/osoby-ukazka.webp",
        alt: "Ukázkový rodokmen smyšlené rodiny Novákových",
        note: "Ukázka, kterou si projde každý",
      },
      {
        kind: "image",
        src: "/studie/osoby-tel.webp",
        alt: "Ukázkový rodokmen na telefonu",
        note: "Telefon",
        phone: true,
      },
      {
        kind: "image",
        src: "/studie/osoby-foto.webp",
        alt: "Fotodetektiv, nástroj na rozbor starých fotografií",
        note: "Fotodetektiv",
      },
    ],
    offer: {
      title: "Prodáváte něco, co se těžko vysvětluje?",
      text: "Ukázka, kterou si zákazník sám projde, řekne víc než tři odstavce textu. Hodí se na služby, kurzy i výrobky na míru.",
      leadType: "web",
    },
  },

  archa: {
    kind: "Vlastní projekt · otevřený kód",
    checked: CHECKED,
    hero: {
      kind: "loop",
      src: "/studie/archa.mp4",
      poster: "/studie/archa.webp",
      alt: "Světlo uprostřed temného moře částic",
      note: "Všechno kolem zhasne, tohle svítí dál.",
    },
    facts: [
      { value: "32", label: "krizových plánů krok za krokem" },
      { value: "150 MB", label: "zhruba tolik zabere uložená v telefonu" },
      { value: "0", label: "připojení potřeba po uložení" },
    ],
    problem: [
      "Když vypadne proud nebo síť, návod na internetu je k ničemu. A právě tehdy ho člověk potřebuje.",
    ],
    idea: [
      "Uložit celý web do telefonu, dokud připojení funguje. A na úvodní stránce se zeptat na jedinou věc: Co se děje?",
    ],
    steps: [
      { title: "Osm velkých tlačítek", text: "Zranění, oheň, proud, voda, siréna, podvodník u dveří, sousedé, nevím. Víc se ve stresu nečte." },
      { title: "Plány krok za krokem", text: "Dají se odškrtávat, vytisknout i přečíst nahlas." },
      { title: "Věci pro dny bez sítě", text: "Mapa Česka bez signálu, frekvence rádia podle obce, návody na opravy, články z Wikipedie." },
      { title: "Otevřený kód", text: "Zdarma, bez přihlášení. Kdo chce, může kód zkontrolovat nebo použít dál." },
    ],
    tech: ["Webová aplikace bez připojení (PWA)", "Offline mapa", "Čtení nahlas", "Licence MIT"],
    obstacles: [
      {
        title: "Ovládání pro člověka ve stresu",
        text: "Velká tlačítka, krátké věty, jedna cesta zpět na začátek. Nic se nedá pokazit.",
      },
      {
        title: "Všechno se musí vejít do telefonu",
        text: "Běžná verze má kolem 150 MB. Kdo chce víc, má větší vydání pro počítač.",
      },
      {
        title: "Soukromí",
        text: "Rodinné kontakty zůstávají v prohlížeči a nikam se neposílají.",
      },
    ],
    result: [
      "První veřejná verze vyšla 25. prosince 2026. Funguje v prohlížeči telefonu i počítače a po uložení běží bez internetu.",
    ],
    limits:
      "Nenahrazuje záchranáře, lékaře ani pokyny úřadů. Zdravotní rady vycházejí z veřejných zdrojů, odborník je zatím nečetl a je to v projektu napsané.",
    gallery: [
      {
        kind: "image",
        src: "/studie/archa-pc.webp",
        alt: "Úvodní stránka Archy s otázkou Co se děje?",
        note: "Jedna otázka, osm odpovědí",
      },
      {
        kind: "image",
        src: "/studie/archa-tel.webp",
        alt: "Archa na telefonu",
        note: "Telefon",
        phone: true,
      },
      {
        kind: "image",
        src: "/studie/archa-plan.webp",
        alt: "Seznam krizových plánů",
        note: "Plány podle situace",
      },
    ],
    offer: {
      title: "Pracují vaši lidé tam, kde není signál?",
      text: "Návody, formuláře nebo katalog, které fungují ve sklepě, v terénu nebo na cestách a srovnají se, až se připojení vrátí.",
      leadType: "nastroj",
    },
  },

  "interaktivni-ukazka": {
    kind: "Vlastní experiment",
    checked: CHECKED,
    hero: {
      kind: "loop",
      src: "/demo/clovek.mp4",
      poster: "/demo/clovek.webp",
      alt: "Částice, které se skládají do postavy člověka",
      note: "Postava se skládá z částic přímo v prohlížeči.",
    },
    facts: [
      { value: "5", label: "dní od první verze po dnešní podobu" },
      { value: "0", label: "aplikací, které je potřeba instalovat" },
      { value: "1", label: "odkaz, který funguje i uvnitř Instagramu" },
    ],
    problem: [
      "Portfolio většinou vypadá jako řada obrázků s názvy projektů. Neukáže, jak autor přemýšlí, a za minutu si ho nikdo nepamatuje.",
    ],
    idea: [
      "Převést projekty do jednoho prostoru, kterým návštěvník projede posouváním stránky. Mapa saun je opravdu mapa, rodokmen je opravdu rodokmen a autor se na konci složí z částic.",
    ],
    steps: [
      { title: "28. prosince 2026", text: "První verze: jeden souvislý průlet scénami." },
      { title: "31. prosince 2026", text: "Postava, rozcestník a vlastní export videí pro sociální sítě." },
      { title: "1. ledna 2027", text: "Člověk z částic, plynulejší rodokmen a oprava pro prohlížeč uvnitř Instagramu." },
    ],
    tech: ["Three.js", "WebGL", "React", "Next.js", "Automatické testy v prohlížeči"],
    obstacles: [
      {
        title: "Plynulost na běžném telefonu",
        text: "Část s rodokmenem se na mobilu zadrhávala. Pomohlo změřit, co přesně zdržuje, a připravit to dřív, než k tomu člověk doroluje.",
      },
      {
        title: "Prohlížeč uvnitř Instagramu",
        text: "Při posouvání mění výšku okna a obsah poskakoval. Stránka si teď výšku pamatuje a na lišty nereaguje.",
      },
      {
        title: "Slabší zařízení",
        text: "Počet částic a kvalita se přizpůsobí výkonu. Text zůstává skutečným textem, ne obrázkem.",
      },
    ],
    result: [
      "Ukázka běží na samostatné adrese, funguje na počítači i telefonu a ze stejných scén se dají vykreslit videa.",
    ],
    limits:
      "Je to experiment, ne vzor pro každý web. Firemní stránka má být hlavně rychlá a srozumitelná. Tady jde o to ukázat, kam až se dá zajít.",
    gallery: [],
    offer: {
      title: "Chcete, aby si vás lidé zapamatovali?",
      text: "Jeden takový moment stačí i na běžném webu: při představení výrobku, značky nebo výsledku. Zbytek může zůstat klidný a rychlý.",
      leadType: "web",
    },
  },
};
