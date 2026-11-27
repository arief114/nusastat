# NusaStat — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arief114/nusastat/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arief114/nusastat/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics portal for Indonesia, built as plain static
files. It runs offline in a desktop or phone browser from `app/` alone —
no network requests, no build step.

## What it shows

- **Beranda** — six headline indicators (population, GDP, growth,
  inflation, unemployment, poverty), a switchable 2015–2024 chart
  (population / GDP growth / inflation), the 2024 GDP sector mix, the
  latest releases, and the five most populous provinces.
- **Ekonomi** — GDP growth and inflation line charts 2015–2024, trade
  (exports/imports as % of GDP and in US$), sector mix, and a full
  2015–2024 table of GDP per capita, growth and inflation with a working
  **Download CSV** button.
- **Penduduk** — population bar chart 2015–2024, a horizontal bar chart
  and table of the ten most populous provinces (2024) with a live
  **search filter**, and demography cards (life expectancy, fertility,
  urban share, literacy).
- **Tenaga Kerja** — labour force, employment and unemployment
  (November 2025), open-unemployment trend, poverty trend, Gini ratio
  and the poverty line.
- **Sumber** — every source and the methodology notes.

## Data — all verified, all cited

Every figure was verified against a live source on 27 November 2026
before it was written in:

- **World Bank, World Development Indicators** (api.worldbank.org):
  population 283,487,931 (2024); GDP US$1,396.3 billion (2024); GDP per
  capita US$4,925.44 (2024); GDP growth 5.03% (2024); CPI inflation
  2.18% (2024); life expectancy 71.3 years; urban population 58.75%;
  sector shares 2024 (services 43.77%, industry 39.32%, agriculture
  12.61%); exports 22.31% and imports 20.50% of GDP.
- **Badan Pusat Statistik (BPS)**: poverty 8.25% (September 2025,
  23.36 million people), 8.47% (March 2025); open unemployment 4.74%
  (November 2025), 4.85% (August 2025); labour force 155.27 million;
  Gini ratio 0.363 (September 2025); poverty line Rp641,443 per capita
  per month; province populations 2024 (Jawa Barat 50.35m, Jawa Timur
  41.81m, Jawa Tengah 37.89m, …).

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `http://localhost:8080` in desktop Chrome or on a phone. Navigate
with the header links; every control works (chart tabs, province search,
CSV download).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Layout

- `main.ts` — the hand-in program (Node 22, stdlib only)
- `serve.ts` — tiny static server for local testing
- `vendor/makefun-frontend.ts` — vendored make.fun library, unchanged
- `app/index.html` — page shell (header, nav, footer)
- `app/main.js` — hash router and page controls
- `app/views.js` — page views and hand-drawn SVG charts
- `app/data.js` — the verified figures and their sources
- `app/style.css` — the design, including the phone layout
- `screenshots/` — four real renders of the site
- `shots.json` — what each screenshot shows
