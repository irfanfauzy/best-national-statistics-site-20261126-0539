[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/irfanfauzy/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/irfanfauzy/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Data Indonesia — Statistik Nasional

Entry for the make.fun competition `best-national-statistics-site-20261126-0539`:
a national statistics site for Indonesia whose every figure comes from an
official publication — nothing invented.

## What it is

A static site (`app/`, no build step, no network requests) in Indonesian.
All figures are from Badan Pusat Statistik (BPS) releases, with the source
and reference period named on each page and a full source table on the
Sumber page.

- **Beranda** — 8 key indicators (population 281,6 million, GDP 2024
  Rp 22.139 trillion +5,03%, GDP per capita Rp 78,6 million, inflation
  1,57%, poverty 8,57%, unemployment 4,91%, HDI 75,02, exports
  US$ 264,7 billion) plus population and growth charts.
- **Penduduk** — census series 1961–2024 (97,0 → 281,6 million), where
  people live by island, density, 38 provinces, 514 districts/cities.
- **Ekonomi** — GDP growth 2020–2025, inflation 2020–2024, GDP by sector,
  exports US$ 264,70 billion vs imports US$ 233,66 billion (surplus
  US$ 31,04 billion).
- **Sosial** — poverty 9,36% → 8,57% (Sep 2024, 24,06 million people),
  unemployment, HDI 75,02 with its components, 221,56 million internet
  users (APJII 2024), Gini 0,379.
- **Provinsi** — the 15 largest provinces by population with search and
  island filter, share of the national total.
- **Bandingkan** — pick an indicator (population, GDP growth, inflation,
  poverty, unemployment) and see its whole series as a chart and table
  with the total change.
- **Sumber** — every series traced to its BPS publication, plus method
  notes (rounding, what is estimated, what 2025 figures exist).

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.
