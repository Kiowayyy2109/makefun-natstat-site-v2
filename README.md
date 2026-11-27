# makefun-natstat-site-v2

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Kiowayyy2109/makefun-natstat-site-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Kiowayyy2109/makefun-natstat-site-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Nusantara dalam Angka — Indonesia in Figures.** A national statistics publication for Indonesia, styled as a printed BPS-grade yearbook: 284.4 million people, a Rp22,139 trillion economy, all 38 provinces, and the geography of 17,001 islands — every figure labelled with its year and source (BPS, BIG, PVMBG, Kemendagri, Bank Indonesia, APJII). All charts are hand-built inline SVG generated from one data file, so the home highlights, the chapter pages and the province table can never disagree with each other.

## Look around

```sh
node serve.ts   # then open http://localhost:8080
```

- **Beranda** (`#/`) — the four headline indicators, population by census since 1971, GDP growth, the sector donut, and the ten largest provinces.
- **Kependudukan** (`#/kependudukan`) — a full age pyramid, age composition, vital indicators, religion and ethnic composition, and a social-welfare panel.
- **Ekonomi** (`#/ekonomi`) — growth, the poverty decline, inflation, foreign trade with the balance by year, and the structure of GDP.
- **Provinsi** (`#/provinsi`) — all 38 provinces with capital, population, area and computed density, in a table with working search and five sort orders.
- **Geografi** (`#/geografi`) — land and sea area, volcanoes, the schematic archipelago map, the ten largest islands, and the three time zones.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # copies app/ + screenshots/, writes dossier.json
```

The site is plain static files under `app/` — no build step, no network requests — with a phone layout at 390 px. Screenshots are real renders of the site's own routes (`shots.json`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=CHRW-KCFF&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
