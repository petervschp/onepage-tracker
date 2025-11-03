# OnePager Tracker – 4F (PWA)

PWA na správu, kto odovzdal ktorý **one‑pager** a kto už z ktorých tém **odpovedal ústne**. Dáta sú uložené **lokálne** v `localStorage` (bez servera).

## Funkcie
- správa **žiakov** a **tém** (predloha 15 tém je na jedno kliknutie),
- **matica hodnotení**: pre každého žiaka a tému zadáš percentá pre *One-pager* aj *Ústnu*,
- **dochádzka** (prítomní/neprítomní),
- **férový výber** ďalších odpovedajúcich spomedzi prítomných (preferuje tých s najnižším počtom ústnych),
- **export/import JSON** (záloha/presun medzi zariadeniami),
- **PWA** – funguje offline, inštalovateľná na plochu.

## Ako spustiť
1. Rozbaľ tento adresár alebo ho naservuj cez ľubovoľný statický server (napr. VS Code Live Server, `python -m http.server`…).
2. Otvor `index.html`. Pri hostingu na GitHub Pages sa PWA nainštaluje aj s cache.

## Publikovanie na GitHub Pages
1. Vytvor repozitár, napr. `onepager-tracker`.
2. Nahraj všetky súbory z tohto balíka do vetvy `main` (koreň repozitára).
3. V repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main` / root.
4. Po chvíli aplikácia pobeží na URL GitHub Pages.

## Údaje a súkromie
- Všetky dáta ostávajú v prehliadači v `localStorage`.
- Export/Import umožňuje preniesť dáta medzi počítačmi ručne.

## Licencia
MIT
