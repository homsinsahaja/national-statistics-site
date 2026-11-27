# NusaFigures — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/homsinsahaja/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/homsinsahaja/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![No network](https://img.shields.io/badge/runtime-offline-green)]()

A national statistics site for **Indonesia**, built from the country's own
official figures. It runs in a browser from static files with no network
request, on a desktop and on a phone.

## What's inside

- **Overview** — 8 headline indicators (population, GDP, growth, GDP per
  capita, inflation, unemployment, poverty, HDI), a 2015–2025 growth chart,
  the economy by industry, and population by island group.
- **Economy** — GDP and growth series, output by industry with a donut and
  table, foreign trade (exports US$264.70bn, imports US$233.66bn in 2024),
  top products and markets, and inflation.
- **People** — population growth, age structure, Human Development Index
  (75.90 in 2025), and the twenty-year fall in poverty from 11.13% to 8.07%.
- **Regions** — all 38 provinces, searchable, filterable by island group and
  sortable, with a compare-two-provinces tool and CSV download.
- **Trends** — one chart, five series (GDP growth, population, poverty,
  inflation, HDI), with range switching and CSV download.
- **Sources** — every figure traced to its release (BPS, UN, Ministry of
  Trade), with notes on rounding, years and method.

## Data

All figures are published official figures, mainly from Statistics Indonesia
(BPS — Badan Pusat Statistik): GDP 2025 Rp 23,821.1 trillion growing 5.11%,
population 284.4 million (2025), inflation 3.23% y/y (Oct 2026), unemployment
4.76% (Feb 2025), poverty 8.47% (Mar 2025), HDI 75.90 (2025). See the
Sources page in the site for the full list.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `app/index.html` directly, or serve it — either way it makes no network
requests. Hand in with `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Entry

Built for the make.fun bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
