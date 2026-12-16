BAJTOVŇA – Zadanie 1, WT 2026

Členovia skupiny: Norbert Kondás, Denis Landa, Patrik Hlivák, Andrii Kravchenko, Roman Khaliavka
Adresár / ZIP: zadanie1_WT2026_Norbert-Kondas_Denis-Landa_Patrik-Hlivak_Andrii-Kravchenko_Roman-Khaliavka

OTVORENIE (statická časť): dvojklik na index.html. Komentáre (bod 6) vyžadujú beh servera, pozri nižšie. Písma Space Grotesk a Source Sans 3
sa sťahujú z Google Fonts; offline sa použije systémové písmo, alebo cez URL: https://norbert.kondas.website.tuke.sk/

ROZDELENIE ÚLOH
1. Figma + UX texty (bez programovania)
   - Nakresliť wireframy (4 rozlíšenia: 360, 768, 1024, 1440 px).
   - Napísať text o prístupnosti v sekcii #sekcia_zmena.
   - Robil: Denis Landa

2. HTML + Bootstrap / Tailwind
   - Napísať kód hlavnej stránky (zoznam článkov) a 1. verziu článku pomocou frameworku.
   - Robil: Norbert Kondás

3. Čistý CSS (Flexbox/Grid)
   - Napísať kód 2. verzie článku bez frameworku.
   - Vytvoriť 4 responzívne CSS súbory pre rôzne šírky obrazovky.
   - Robil: Patrik Hlivák

4. JS skripty (interaktivita)
   - JS na zväčšenie textu v sekcii #sekcia_zmena (3 spôsoby: tlačidlá, klávesy, posuvník).
   - Skript na dvojnásobné zväčšenie a centrovanie obrázka.
   - Robil: Andrii Kravchenko

5. JS (dynamický CSS) + balenie
   - Skript na prepínanie CSS podľa šírky okna.
   - Zlúčenie kódu do jedného celku.
   - Príprava ZIP súboru na odovzdanie.
   - Robil: Roman Khaliavka

STRÁNKY
  index.html        Informačný odkaz na databázovú React aplikáciu
  zmeny.html        Pôvodná stránka so sekciou #sekcia_zmena

JS (bod 5, adresár js/, klasické skripty)
  5a js/text-size.js      veľkosť písma/obrázka v #sekcia_zmena: tlačidlá A−/A/A+, klávesy
                          Alt+↑/↓ (alebo Alt+ +/−), Alt+0, posuvník 80–200 %
  5b js/image-zoom.js     obrázok 2× a vycentrovaný na stred OBRAZOVKY (position:fixed, translate -50%)
  5c js/responsive-css.js dynamicky načíta css/dyn/screen-480|768|1024|1440.css podľa šírky okna
                          (každý súbor má viac ako 5 CSS3 vlastností); pri zmene okna súbor vymení
  js/nav.js (hamburger menu), js/card-hover.js (zvýraznenie kariet)

OPTIMALIZÁCIA UX/UI (bod 1): adresár optimalisation/
  00_styly.png, wireframe-povodny/ (sivý návrh), wireframe-optimalizovany/ (360, 768, 1024, 1440)

TAILWIND: zdroje v tailwind-src/ (npm install; npm run build:css). Skompilovaný css/tailwind.css je priložený.
POZNÁMKA: Aktívna titulka a zoznam článkov načítavajú obsah z databázy clanky; statické spravodajské karty sa už nepoužívajú.

BACK-END (bod 6): Node.js + Express + SQLite, adresár server/
  Spustenie:   cd server && npm install && npm start   -> web aj API na http://localhost:3000
  Testy:       cd server && npm test
  Súbory:      server.js (Express, routy, rate limit), db.js (SQLite + prepared statements),
               validate.js (validácia vstupov), test.js (testy API vrátane SQL injection)
  API:         GET  /api/comments?article=ultrabooky-test&limit=20&offset=0
               POST /api/comments  {"article","author","email","body"}  -> 201 / 400 s chybami po poliach
  Bezpečnosť:  prepared statements (žiadne zreťazovanie SQL), validácia a čistenie vstupov na serveri,
               whitelist článkov, limit veľkosti JSON (10 kB), rate limit na POST, e-mail sa nevracia klientovi,
               vo front-ende textContent namiesto innerHTML (XSS); server poskytuje React build a povolené statické zdroje.
  Front-end:     Pôvodná stránka so sekciou zmien ostáva; článkové routy zobrazujú databázovú aplikáciu.

ZADANIE 2 – React, SQLite a REST API
-----------------------------------
Projekt tvorí jedna aplikácia:
   - React aplikácia Bajtovňa na / (aj /index.html smeruje na React)
   - novinky, najnovšie články a najpopulárnejšie články sa načítavajú z SQLite
   - React podstránky /insert a /vypis-udajov
   - Express REST API
   - SQLite databáza server/bajtovna.db

Technické požiadavky:
   Node.js 20 alebo novší
   npm
   SQLite databáza sa vytvorí automaticky; XAMPP nie je potrebné
   React 19, React Router, Vite, Express, better-sqlite3

Spustenie:
   cd server
   npm install
   npm start

Potom otvorte http://localhost:3000.
Domov s článkami z databázy: http://localhost:3000/
INSERT: http://localhost:3000/insert
VYPIS_UDAJOV: http://localhost:3000/vypis-udajov
Staré adresy /index.html, /clanok.html a /clanok-flex.html už statické články nezobrazujú;
/clanok.html a /clanok-flex.html presmerujú na databázový výpis.

SQLite databáza: server/techpulse.db. Pôvodná databáza bajtovna.db bola odstránená.
Tabuľka clanky a 12 úvodných článkov vychádzajú z databázy databaza_na_dopnenie.zip:
   id, nazov, kategoria, autor, perex, datum_publikovania,
   pocet_zobrazeni, hodnotenie
Komentáre zostávajú v samostatnej prázdnej tabuľke comments.

Databáza sa inicializuje pri štarte. Príkazy:
   npm run db:reset   vymaže techpulse.db a vytvorí ju nanovo s 12 článkami
   npm run db:init    vytvorí databázu alebo doplní chýbajúcu schému
   npm run db:export  vytvorí server/export.sql s tabuľkou clanky

API:
   GET    /api/clanky?text=&category=&number_column=&min=&max=&sort=&order=&page=&limit=
   GET    /api/clanky/popular?limit=5
   GET    /api/clanky/:id
   POST   /api/clanky
   PUT    /api/clanky/:id
   DELETE /api/clanky/:id
   GET/POST /api/comments (komentáre k pôvodnému článku)

Bezpečnosť a validácia:
   SQL používa parametrizované dotazy; názvy polí na filtrovanie a zoradenie sú whitelistované
   články sa validujú na klientovi aj na serveri a databáza používa CHECK obmedzenia
