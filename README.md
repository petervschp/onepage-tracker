# OnePager Tracker (mobile-first PWA)

PWA na správu one-pagerov a ústnych odpovedí s dôrazom na mobilné používanie.

## Nový UX
- prepínanie **Podľa žiaka / Podľa témy**,
- dva dropdowny na výber žiaka a témy,
- editácia percent za **One-pager** a **Ústnu** v kartách,
- **timestamp** poslednej zmeny pri každej dvojici hodnôt,
- **log zmien** s filtrami podľa žiaka a témy, zoskupený podľa dátumu,
- dochádzka a spravodlivý návrh ďalších odpovedajúcich.

## Dáta
Aplikácia používa `localStorage` a export/import JSON.

## GitHub Pages
Nahraj obsah repozitára do vetvy `main` a v Settings → Pages nastav deploy z vetvy `main` / root.


## Zmeny v mobile-first verzii
- sekcie **Dochádzka a spravodlivé odpovedanie** a **Hodnotenia** majú ovládacie prvky priamo vo svojich moduloch,
- modul **Rýchle filtre a editácia** bol odstránený,
- všetky hlavné moduly sú **zbaliteľné/rozbaliteľné** kliknutím na nadpis,
- hodnotenia sa upravujú v sekcii **Hodnotenia** cez dropdown **Zobrazenie** + výber žiaka alebo témy,
- log zmien obsahuje timestampy a filtre podľa žiaka a témy.


## Workflow tém vo verzii v3
- každá dvojica **žiak × téma** má timestampy:
  - `assignedAt`
  - `submittedAt`
  - `submitEvaluatedAt`
  - `oralEvaluatedAt`
- po vyplnení `submittedAt` sa téma už **neponúka na ďalšie pridelenie**
- tlačidlo **Prideliť témy prítomným** pridelí témy prítomným žiakom tak, aby sa v rámci jedného dňa neopakovali, ak je to možné
- loguje sa:
  - pridelenie témy
  - odovzdanie one-pagera
  - zrušenie odovzdania
  - zmena hodnotenia


## UX verzia v4
- dashboard s akčnými počtami
- sekcia Práca ako prepínateľný zoznam Podľa žiaka / Podľa témy
- detail sa otvára v samostatnom paneli (drawer / sheet)
- detail zoskupuje položky podľa stavu
- zachované: dochádzka, prideľovanie tém, log zmien


## UX v5.1 – zbaľovanie blokov
- hlavné sekcie sa dajú zrolovať/rozrolovať kliknutím na nadpis
- v detaile sú zbaliteľné aj skupiny podľa stavu
- v dochádzke a nastavení triedy sú zbaliteľné aj podsekcie
