# Programátorská dokumentace

## Stav projektu

Projekt je statický front-end prototyp. Používá HTML, CSS a JavaScript bez knihoven, balíčkovacího nástroje nebo serverového backendu. Přihlášení neověřuje účty. Otázky vytvořené v administraci jsou uloženy jen v paměti aktuální stránky a po jejím obnovení zaniknou. Položky hlavního menu zatím mění nadpis, vlastní obsah sekcí není implementován.

## Struktura

- `public/login/login.html` – ukázková přihlašovací obrazovka.
- `public/main-menu/index.html` – hlavní navigace a oblast s nadpisem vybrané sekce.
- `public/admin/index.html` – formulář pro tvorbu, zobrazení a úpravu otázek.
- `public/assets/css/theme.css` – sdílené barvy, typografie a základní styly stránky.
- `public/assets/css/login.css` – vzhled přihlašovací obrazovky.
- `public/assets/css/main-menu.css` – horní navigace a hlavní obsah.
- `public/assets/css/admin.css` – vzhled administrace a editoru otázek.
- `public/assets/js/login.js` – přesměrování po ukázkovém odeslání přihlašovacího formuláře; hodnoty se neukládají ani neposílají.
- `public/assets/js/main-menu.js` – přepnutí nadpisu, aktivní položky a URL kotvy hlavního menu.
- `public/assets/js/admin.js` – dynamická pole odpovědí a dočasná správa otázek.
- `docs/img/databaze maturita.sql` a `docs/img/databaze schema.mwb` – návrhové soubory schématu, které aplikace nenačítá.

## Chování administrace

Formulář podporuje výběr z možností, krátkou textovou odpověď a pravda/nepravda. Otázky lze přidat do seznamu a otevřít k úpravě. Data jsou v poli JavaScriptu v prohlížeči. Neexistuje API, trvalé úložiště ani databázové připojení.

## Spuštění a ověření

Otevři `public/login/login.html` v prohlížeči nebo použij Live Server ve Visual Studio Code. Projekt nemá build krok ani automatickou testovací sadu. Základní kontrola změn: projít hlavní menu, odeslání formuláře, navigaci do administrace a přidání i úpravu otázky.

## Možné další kroky

- Doplnit skutečné stránky Předměty, Testy a Statistiky.
- Přidat serverové ověřování účtů a bezpečnou správu relací.
- Ukládat otázky do databáze přes serverové API.
- Doplnit automatické testy a nasazovací postup.
