# Co se měří

Oba weby posílají události do stejných Google Analytics 4, které už hlavní web používá. Je to zdarma, bez dalšího předplatného.

Nic se neodešle, dokud návštěvník nepovolí analytiku. Volbu si oba weby předají cookie `tn-consent` (funguje až na společné doméně, tedy na `experience.nachtigal-tomas.cz`).

## Hlavní web

| Co se stalo | Událost | Podrobnosti |
| --- | --- | --- |
| Zobrazilo se úvodní okno | `demo_popup_view` | |
| Zavření okna | `demo_popup_close` | `zpusob`: krizek, pokracovat, pozadi, esc |
| Klik na ukázku v okně | `demo_popup_click` | `prvek`: tlacitko, nahled |
| Klik na ukázku mimo okno | `demo_menu_click` | `misto`, `stranka` |
| Klik na „Popsat, co řešíte“ a další odkazy do poptávky | `lead_cta_click` | `misto`, `stranka` |
| Poptávka skutečně odeslaná | `generate_lead` | `typ`: web, nastroj, automatizace, ai, jine; `zdroj`: demo, web nebo název stránky |
| Poptávka připravená do e-mailu | `lead_email_open` | `typ`, `zdroj` |

## Interaktivní ukázka

| Co se stalo | Událost | Podrobnosti |
| --- | --- | --- |
| Spuštění 3D | `demo_start` | `rezim` |
| Zhlédnuto 25, 50, 75, 100 % | `demo_progress` | `procenta` |
| Dokončená kapitola | `demo_chapter_complete` | `kapitola` |
| Spuštění a dokoukání náhradního videa | `demo_video_start`, `demo_video_complete` | `format` |
| 3D se nepovedlo spustit | `demo_3d_selhalo` | |
| Klik na projekt | `project_click` | `projekt`, `cil` |
| „Chci podobný web.“ | `lead_web_click` | |
| „Chci se to naučit s AI.“ | `lead_ai_click` | |

Procenta se počítají z toho, co návštěvník opravdu viděl. Skok na konec není 100 %.

## Nastavení v Google Analytics

Události se objeví samy. Aby šlo filtrovat podle podrobností, založte v GA4 (Správce → Vlastní definice) vlastní dimenze `typ`, `zdroj`, `procenta`, `kapitola`, `projekt`, `zpusob`. Událost `generate_lead` označte jako klíčovou.

## Kampaně

Odkazy v kampani mějte ve tvaru:

```
https://www.nachtigal-tomas.cz/?utm_source=linkedin&utm_medium=social&utm_campaign=start
```

UTM parametry se přenesou do ukázky, zpátky na web i do poptávky.

## Ústředna

Stačí nastavit `NEXT_PUBLIC_EVENTS_URL` na adresu, která přijme POST. Pak se tam posílá kopie každé události, se stejným souhlasem:

```json
{ "event": "demo_progress", "params": { "procenta": 50 }, "at": "2026-12-31T21:00:00.000Z", "site": "demo", "utm": { "utm_source": "linkedin" } }
```

Tělo přichází jako `text/plain`, aby prohlížeč nepotřeboval předběžný dotaz. Příjemce v Ústředně zatím neexistuje.

## Kontrola

V konzoli prohlížeče vypíše posledních 200 událostí `window.__tnEvents`, i bez souhlasu (v tom případě nikam neodešly).
