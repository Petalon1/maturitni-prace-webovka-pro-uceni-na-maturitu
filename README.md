# Maturita učení

Školní webový projekt pro přípravu na maturitu z IT. Aktuální verze je statický prototyp vytvořený v HTML, CSS a JavaScriptu.

Autor: Petr Lorenz · školní rok 2026/27

## Co aplikace obsahuje

- Přihlašovací obrazovku. Přihlášení je pouze ukázkové; účet ani heslo se neověřují.
- Hlavní menu s položkami Přehled, Předměty, Testy a Statistiky. Výběr mění nadpis stránky; obsah těchto sekcí zatím není implementovaný.
- Administraci pro vytvoření a úpravu otázek. Otázky zůstávají pouze v paměti stránky a po obnovení se smažou.
- Návrhové soubory databázového schématu v `docs/img/`. Webová aplikace je zatím nepoužívá.

## Spuštění

Otevři `public/login/login.html` přímo v prohlížeči nebo spusť složku projektu přes rozšíření Live Server ve Visual Studio Code. Projekt nemá build krok ani externí závislosti.

## Struktura

```text
public/
  admin/index.html          Správa otázek
  login/login.html          Ukázková přihlašovací obrazovka
  main-menu/index.html      Hlavní menu
  assets/css/               Styly stránek
  assets/js/                Chování navigace, přihlášení a správy otázek
docs/
  img/                      Návrhové soubory databázového schématu
  programatorska-dokumentace.md
  uzivatelska-prirucka.md
```

Podrobnosti jsou v [programátorské dokumentaci](docs/programatorska-dokumentace.md) a [uživatelské příručce](docs/uzivatelska-prirucka.md).
