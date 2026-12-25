<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Nasazování webu

- `main` je jediný zdroj živého webu www.nachtigal-tomas.cz. Push na `main` ho automaticky nasadí.
- Nové úpravy začínej z aktuálního `origin/main`: `git fetch origin && git switch -c moje-uprava origin/main`.
- Nenasazuj přes `vercel --prod` změny, které nejsou commitnuté a v `main`. Jinak `main` zastará a další push živý web přepíše.
- Nikdy nepoužívej `git push --force` na `main`.
- Před pushem porovnej náhled s živým webem v prohlížeči. Když vypadají jako dva různé designy, zastav se a zjisti proč.
