# nachtigal-tomas.cz

Osobní web a portfolio Tomáše Nachtigala. Živá verze: [www.nachtigal-tomas.cz](https://www.nachtigal-tomas.cz)

## Použité technologie

- Next.js (App Router), React a TypeScript
- Tailwind CSS a CSS moduly
- Three.js přes React Three Fiber a GSAP pro 3D scénu na úvodní stránce
- Hosting na Vercelu

## Spuštění

Potřebuješ Node.js 20.9 nebo novější.

```bash
npm install
npm run dev
```

Web pak běží na http://localhost:3000.

| Příkaz | Co dělá |
| --- | --- |
| `npm run dev` | vývojový server |
| `npm run typecheck` | kontrola typů |
| `npm run build` | produkční sestavení |
| `npm start` | spuštění sestavené verze |

## Nastavení

Web funguje i bez proměnných prostředí. Přehled je v `.env.example`. Dokud není nastavené odesílání poptávek, formulář připraví zprávu do poštovního programu návštěvníka.

## Struktura

```
src/app          stránky a API
src/components   komponenty, v immersive/ je 3D úvodní stránka
src/data         projekty, služby a články
src/hooks        sdílené React hooky
src/lib          poptávky, měření a pomocné funkce
docs/MERENI.md   přehled měřených událostí
```

Texty stránek projektů, služeb a článků jsou v `src/data/seo`, mapa webu se z nich vytvoří sama. Projekty pro úvodní stránku jsou v `src/data/immersive-projects.ts`.

## Nasazení

- Živý web se nasazuje z větve `main`. Každý push do ní spustí nasazení.
- Úpravy vznikají ve vlastní větvi z aktuálního `origin/main` a mají vlastní náhled na Vercelu.
- Před sloučením porovnej náhled s živým webem.
- Nenasazuj přes `vercel --prod` změny, které nejsou v `main`. Další push by je přepsal.
- Do `main` se nepoužívá `git push --force`.
