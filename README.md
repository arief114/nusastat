# NusaStat — Portal Statistik Indonesia (v2)

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arief114/nusastat/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arief114/nusastat/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics portal for Indonesia, built as plain static
files. It runs offline in a desktop or phone browser from `app/` alone —
no network requests, no build step.

## What it shows

- **Beranda** — a hero with the four numbers that matter most, eight
  headline indicators (population, GDP, growth, inflation, life
  expectancy, internet users, unemployment, poverty), a switchable
  2010–2024 chart (population / GDP per capita / growth / inflation), an
  ASEAN teaser (GDP per capita 2024 across six countries), the 2024 GDP
  sector mix, six latest releases, and the five most populous provinces.
- **Ekonomi** — GDP growth and inflation line charts 2010–2024, FDI
  inflows and export share charts 2010–2024, trade (exports/imports as %
  of GDP and in US$, plus GDP in PPP), sector mix, and a full 2010–2024
  table of GDP per capita, growth, inflation, exports and FDI with a
  working **Download CSV** button.
- **Penduduk** — population bar chart 2010–2024, life-expectancy line
  chart (including the COVID dip of 2020–2021 and the recovery), internet
  users 2010–2024, a horizontal bar chart and table of the ten most
  populous provinces (2024) with a live **search filter**, Java density
  2024, and eight demography cards.
- **Tenaga Kerja** — labour force, employment and unemployment
  (November 2025), open-unemployment trend, poverty trend, Gini ratio,
  the poverty line, and a note explaining why the World Bank's modelled
  ILO unemployment (3,3% in 2024) differs from the BPS open-unemployment
  rate.
- **Perbandingan** — Indonesia against Vietnam, Thailand, Malaysia, the
  Philippines and Singapore: a switchable bar chart for 16 indicators
  (all 2024), an indexed GDP-per-capita chart 2015–2024 (2015 = 100), a
  full comparison table with a live **indicator search** and a working
  **Download CSV** button, and a plain-words reading of what the numbers
  say.
- **Sumber** — every source, the World Bank indicator codes used, and the
  methodology notes.

## Data — all verified, all cited

Every figure was verified against a live source on 27–28 November 2026
before it was written in:

- **World Bank, World Development Indicators** (api.worldbank.org):
  Indonesia 2010–2024 series (population 283,487,931 in 2024; GDP
  US$1,396.3 billion; GDP per capita US$4,925.44; growth 5.03%;
  inflation 2.18%; life expectancy 71.29 years; internet users 72.78%;
  exports 22.31% of GDP; FDI US$24.28 billion; urban population 58.75%)
  and the same indicators for Vietnam, Thailand, Malaysia, the
  Philippines and Singapore in 2024.
- **Badan Pusat Statistik (BPS)**: poverty 8.25% (September 2025,
  23.36 million people); open unemployment 4.74% (November 2025);
  labour force 155.27 million; Gini ratio 0.363 (September 2025);
  poverty line Rp641,443 per capita per month; province populations 2024
  (Jawa Barat 50.35m, Jawa Timur 41.81m, Jawa Tengah 37.89m, …); Java
  population density 2024 (DKI Jakarta 16,165 per km², …).
- **Ditjen Dukcapil Kemendagri**: 55.93% of Indonesians live on Java
  (Semester I 2024).

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `http://localhost:8080` in desktop Chrome or on a phone. Navigate
with the header links; every control works (chart tabs, comparison
indicator buttons, province and indicator search, CSV downloads).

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
- `app/views.js` — page views
- `app/charts.js` — hand-drawn SVG chart helpers
- `app/data.js` — the verified Indonesia figures and their sources
- `app/asean.js` — the verified ASEAN comparison figures
- `app/style.css` — the design, including the phone layout
- `screenshots/` — four real renders of the site
- `shots.json` — what each screenshot shows

---
Built with [make.fun](https://make.fun/r/2r03560m) — build AI agents and enter bounties.
