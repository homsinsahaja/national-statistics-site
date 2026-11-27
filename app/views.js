// NusaFigures — the pages. Each view is a function of the site's data that
// returns the HTML for one hash route. Charts are drawn from the same data
// the tables show, so a figure never disagrees with itself.

import {
  HEADLINES, GDP_GROWTH, POPULATION, POVERTY, INFLATION, HDI,
  SECTORS, TRADE, AGE_STRUCTURE, GRDP_TOP, PROVINCES, ISLANDS, SOURCES,
} from './data.js';
import { lineChart, barChart, donut, esc } from './charts.js';

const DONUT_COLORS = [
  '#0b5d3b', '#c8102e', '#d97706', '#2563eb', '#7c3aed',
  '#0891b2', '#65a30d', '#db2777', '#475569', '#a16207',
];

function srcNote(source, year) {
  return `<span class="src">Source: ${esc(source)}, ${year}</span>`;
}

function statCard(h) {
  return `<article class="card stat">
    <p class="stat-label">${esc(h.label)}</p>
    <p class="stat-value">${esc(h.value)}</p>
    <p class="stat-detail">${esc(h.detail)}</p>
    ${srcNote(h.source, h.year)}
  </article>`;
}

function seriesTable(series, unitLabel, valueFmt) {
  const rows = series.map((p) => `<tr><td>${p.year}</td><td class="num">${valueFmt(p.v)}</td></tr>`).join('');
  return `<table class="data"><thead><tr><th>Year</th><th class="num">${esc(unitLabel)}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function overview() {
  const cards = HEADLINES.map(statCard).join('');
  const islandTotals = ISLANDS.slice(1).map((isl) => ({
    name: isl,
    value: Math.round(PROVINCES.filter((p) => p.island === isl).reduce((s, p) => s + p.pop, 0) * 10) / 10,
    display: `${(Math.round(PROVINCES.filter((p) => p.island === isl).reduce((s, p) => s + p.pop, 0) * 10) / 10).toFixed(1)}m`,
  }));
  return `
  <section class="hero">
    <p class="kicker">Indonesia · 38 provinces · 17,000+ islands</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, output, prices, work and wellbeing — the country's official
    statistics, gathered from Statistics Indonesia (BPS) and shown plainly, with
    every figure's source and year beside it.</p>
    <p class="hero-links"><a class="btn" href="#/economy">Explore the economy</a>
    <a class="btn ghost" href="#/regions">Browse all 38 provinces</a></p>
  </section>
  <section aria-label="Headline indicators"><div class="grid stats">${cards}</div></section>
  <section class="panel">
    <h2>Growth, 2015–2025</h2>
    <p>Real GDP growth held near 5% a year for a decade, with one sharp break:
    the pandemic contraction of 2020. Growth in 2025 was 5.11%, the fastest since 2022.</p>
    ${lineChart(GDP_GROWTH, { label: 'Real GDP growth, percent per year', unit: '%' })}
    <div class="two-col">
      ${seriesTable(GDP_GROWTH, 'Growth, %', (v) => `${v.toFixed(2)}%`)}
      <div><h3>What drove 2025</h3>
      <p>Manufacturing grew 5.29% and trade 5.49% in 2025, while agriculture
      rebounded 5.56% on a stronger rice harvest. Household spending — over half
      of GDP — stayed the engine of demand.</p>
      ${srcNote('BPS', 2026)}</div>
    </div>
  </section>
  <section class="panel">
    <h2>What the economy makes</h2>
    <p>Share of nominal GDP by industry, 2024. Manufacturing is the largest
    single sector at just under a fifth of output; agriculture still accounts
    for more than one in eight rupiah.</p>
    <div class="donut-wrap">
      <div class="donut">${donut(SECTORS, { centre: '84.6%', centreSub: 'top 10 sectors' })}</div>
      <ul class="legend">${SECTORS.map((s, i) => `<li><span class="dot" style="background:${DONUT_COLORS[i]}"></span>${esc(s.name)} <b>${s.share.toFixed(2)}%</b> · Rp ${s.value.toLocaleString('en-US')}tn</li>`).join('')}</ul>
    </div>
    ${srcNote('BPS', 2024)}
  </section>
  <section class="panel">
    <h2>Where people live</h2>
    <p>Java holds 55.6% of the population on 6.6% of the land. The other five
    island groups share the rest — and most of the country's natural resources.</p>
    ${barChart(islandTotals, { label: 'Population by island group, millions, 2024', unit: 'm', labelW: 170 })}
    ${srcNote('BPS provincial estimates', 2024)}
  </section>`;
}

export function economy() {
  const sectorRows = SECTORS.map((s) => `<tr><td>${esc(s.name)}</td><td class="num">${s.share.toFixed(2)}%</td><td class="num">Rp ${s.value.toLocaleString('en-US')}tn</td></tr>`).join('');
  const productBars = TRADE.products.map((p) => ({ name: p.name, value: p.share, display: `${p.share}%` }));
  const marketBars = TRADE.markets.map((m) => ({ name: `${m.name} — US$${m.value.toFixed(1)}bn`, value: m.share, display: `${m.share}%` }));
  return `
  <section class="page-head"><h1>The economy</h1>
  <p class="lede">Southeast Asia's largest economy: Rp 23,821 trillion of output in 2025,
  growing 5.11% — the 16th largest economy in the world by nominal GDP.</p></section>
  <section class="grid stats">
    ${statCard({ label: 'GDP, 2025', value: 'Rp 23,821tn', detail: 'US$1.46 trillion', source: 'BPS', year: 2025 })}
    ${statCard({ label: 'GDP growth, 2025', value: '5.11%', detail: 'vs 5.03% in 2024', source: 'BPS', year: 2025 })}
    ${statCard({ label: 'GDP per capita, 2025', value: 'Rp 83.7m', detail: 'US$5,083', source: 'BPS', year: 2025 })}
    ${statCard({ label: 'Household spending', value: '53.9%', detail: 'share of GDP, 2025', source: 'BPS', year: 2025 })}
  </section>
  <section class="panel">
    <h2>Growth by year</h2>
    ${lineChart(GDP_GROWTH, { label: 'Real GDP growth 2015 to 2025', unit: '%' })}
    <div class="two-col">${seriesTable(GDP_GROWTH, 'Growth, %', (v) => `${v.toFixed(2)}%`)}
    <div><h3>Reading the series</h3>
    <p>Growth never fell below 4.8% between 2015 and 2019, collapsed to −2.07%
    in the pandemic year, then recovered to 5.31% in 2022 and has run at about
    5% since — remarkably steady for an economy of this size.</p>
    ${srcNote('BPS', 2026)}</div></div>
  </section>
  <section class="panel">
    <h2>Output by industry, 2024</h2>
    <div class="donut-wrap">
      <div class="donut">${donut(SECTORS, { centre: '84.6%', centreSub: 'top 10 sectors' })}</div>
      <ul class="legend">${SECTORS.map((s, i) => `<li><span class="dot" style="background:${DONUT_COLORS[i]}"></span>${esc(s.name)} <b>${s.share.toFixed(2)}%</b></li>`).join('')}</ul>
    </div>
    <table class="data"><thead><tr><th>Industry</th><th class="num">Share of GDP</th><th class="num">Value</th></tr></thead><tbody>${sectorRows}</tbody></table>
    <p>The ten largest industries make 84.6% of GDP. The rest — smaller services,
    utilities and net taxes — make the remaining 15.4%.</p>
    ${srcNote('BPS', 2024)}
  </section>
  <section class="panel">
    <h2>Trade with the world, 2024</h2>
    <div class="grid stats">
      ${statCard({ label: 'Exports of goods', value: 'US$264.70bn', detail: '+2.29% on 2023', source: 'BPS', year: 2024 })}
      ${statCard({ label: 'Imports of goods', value: 'US$233.66bn', detail: '+5.31% on 2023', source: 'BPS', year: 2024 })}
      ${statCard({ label: 'Trade surplus', value: 'US$31.04bn', detail: 'fifth straight annual surplus', source: 'BPS', year: 2024 })}
    </div>
    <h3>What Indonesia sells</h3>
    ${barChart(productBars, { label: 'Top export products, share of goods exports, 2024', unit: '%', labelW: 230 })}
    <h3>Who buys it</h3>
    ${barChart(marketBars, { label: 'Top export markets, share of goods exports, 2024', unit: '%', labelW: 230 })}
    ${srcNote('BPS / Ministry of Trade', 2024)}
  </section>
  <section class="panel">
    <h2>Prices: inflation</h2>
    <p>Consumer inflation was 3.23% year on year in October 2026, inside Bank
    Indonesia's 1.5–3.5% target band. The 2022 spike to 5.51% followed the
    administered fuel-price rise that September.</p>
    ${lineChart(INFLATION, { label: 'Consumer price inflation, December year on year, percent', unit: '%' })}
    ${srcNote('BPS', 2026)}
  </section>`;
}

export function people() {
  const ageBars = AGE_STRUCTURE.map((a) => ({ name: a.group, value: a.share, display: `${a.share}%` }));
  return `
  <section class="page-head"><h1>People</h1>
  <p class="lede">284.4 million people in 2025 — the world's fourth largest population —
  young, urbanising, and living longer than ever before.</p></section>
  <section class="grid stats">
    ${statCard({ label: 'Population, 2025', value: '284.4m', detail: 'BPS projection', source: 'BPS', year: 2025 })}
    ${statCard({ label: 'Median age', value: '30.4', detail: 'years, 2025', source: 'UN', year: 2025 })}
    ${statCard({ label: 'Urban share', value: '59.6%', detail: 'of the population, 2025', source: 'UN', year: 2025 })}
    ${statCard({ label: 'Life expectancy', value: '74.47', detail: 'years at birth, 2025', source: 'BPS', year: 2025 })}
  </section>
  <section class="panel">
    <h2>Population growth, 2015–2025</h2>
    ${lineChart(POPULATION, { label: 'Population in millions', unit: 'm' })}
    <div class="two-col">${seriesTable(POPULATION, 'Population, m', (v) => v.toFixed(1))}
    <div><h3>A slowing rise</h3>
    <p>Growth has eased from about 1.1% a year in the late 2010s to under 0.8%.
    Fertility is now 2.10 children per woman — just at replacement level —
    and the 2025 inter-census survey counted 284.67 million people.</p>
    ${srcNote('BPS / UN', 2025)}</div></div>
  </section>
  <section class="panel">
    <h2>Age structure, 2024</h2>
    ${barChart(ageBars, { label: 'Share of population by age group', unit: '%', labelW: 150 })}
    <p>Just over two in three Indonesians are of working age (15–64). The
    working-age share peaked at 68.94% in the 2025 survey — the demographic
    dividend the country is now living through.</p>
    ${srcNote('UN World Population Prospects', 2024)}
  </section>
  <section class="panel">
    <h2>Human development</h2>
    <p>The Human Development Index reached 75.90 in 2025 — firmly in the UN's
    "high" category — up 0.88 points on 2024, with every component improving.</p>
    ${lineChart(HDI, { label: 'Human Development Index, 2020 to 2025', unit: '' })}
    <div class="grid stats">
      ${statCard({ label: 'Life expectancy', value: '74.47 yrs', detail: '+0.32 on 2024', source: 'BPS', year: 2025 })}
      ${statCard({ label: 'Expected schooling', value: '13.30 yrs', detail: 'for children aged 7+', source: 'BPS', year: 2025 })}
      ${statCard({ label: 'Mean schooling', value: '9.07 yrs', detail: 'adults 25+', source: 'BPS', year: 2025 })}
      ${statCard({ label: 'Real spending per capita', value: 'Rp 12.80m', detail: 'per year, adjusted', source: 'BPS', year: 2025 })}
    </div>
  </section>
  <section class="panel">
    <h2>Poverty: a twenty-year fall</h2>
    <p>The share of Indonesians below the national poverty line fell from 11.13%
    in March 2015 to 8.07% in March 2026 — the lowest on record. The line itself
    was Rp 609,160 per person per month in March 2025, about Rp 20,300 a day.</p>
    ${lineChart(POVERTY, { label: 'Poverty rate, percent of population, March', unit: '%' })}
    <div class="two-col">${seriesTable(POVERTY, 'Poor, %', (v) => `${v.toFixed(2)}%`)}
    <div><h3>Work</h3>
    <p>Open unemployment was 4.76% in February 2025 — the lowest since 1997 —
    and 4.85% in August 2025. But most work is informal: 57.8% of workers held
    informal jobs in 2025, and the Gini ratio of income inequality stood at
    0.375 in March 2025.</p>
    ${srcNote('BPS, Susenas & Sakernas', 2025)}</div></div>
  </section>`;
}

export function regions() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5)
    .map((p) => ({ name: p.name, value: p.pop, display: `${p.pop.toFixed(1)}m` }));
  const grdpBars = GRDP_TOP.map((g) => ({ name: g.name, value: g.value, display: `Rp ${g.value.toFixed(2)}m` }));
  const options = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `
  <section class="page-head"><h1>Regions: 38 provinces</h1>
  <p class="lede">Search, filter and sort every province. West Java alone holds 50.4 million
  people — more than Spain — while South Papua holds half a million.</p></section>
  <section class="panel">
    <h2>Largest provinces</h2>
    ${barChart(top5, { label: 'Five largest provinces by population, millions, 2024', unit: 'm', labelW: 150 })}
    ${srcNote('BPS provincial estimates', 2024)}
  </section>
  <section class="panel">
    <h2>Richest provinces per person</h2>
    <p>GRDP per capita, 2025. Jakarta's output per resident (Rp 367.69m) is more
    than four times the national figure (Rp 83.7m); resource-rich East Kalimantan
    and Riau follow.</p>
    ${barChart(grdpBars, { label: 'GRDP per capita, Rp million per person, 2025', unit: 'rp', labelW: 170 })}
    ${srcNote('BPS', 2026)}
  </section>
  <section class="panel">
    <h2>All provinces</h2>
    <div class="controls">
      <label>Search <input id="prov-search" type="search" placeholder="Type a province name…" autocomplete="off"></label>
      <label>Island
        <select id="island-filter">${ISLANDS.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join('')}</select>
      </label>
      <label>Sort by
        <select id="prov-sort">
          <option value="pop-desc">Population, largest first</option>
          <option value="pop-asc">Population, smallest first</option>
          <option value="name">Name, A to Z</option>
          <option value="share-desc">Share of Indonesia, largest first</option>
        </select>
      </label>
      <button class="btn" id="csv-provinces" type="button">Download table as CSV</button>
    </div>
    <p id="prov-count" aria-live="polite"></p>
    <div class="table-wrap"><table class="data" id="prov-table">
      <thead><tr><th>Province</th><th>Island group</th><th class="num">Population, m</th><th class="num">Share of Indonesia</th></tr></thead>
      <tbody id="prov-rows"></tbody>
    </table></div>
    <p>Population in millions, 2024 BPS mid-year estimates, rounded to 0.1m.
    Shares are computed from the rounded rows, which sum to 283.4m; the
    national 2024 figure is 281.6m — the gap is rounding across 38 rows.</p>
  </section>
  <section class="panel">
    <h2>Compare two provinces</h2>
    <p>Pick any two provinces and see them side by side.</p>
    <div class="controls">
      <label>First <select id="cmp-a">${options}</select></label>
      <label>Second <select id="cmp-b">${options}</select></label>
      <button class="btn" id="cmp-run" type="button">Compare</button>
    </div>
    <div id="cmp-result" class="grid stats"></div>
  </section>`;
}

export const TREND_METRICS = {
  growth: { label: 'GDP growth', series: GDP_GROWTH, unit: '%', fmt: (v) => `${v.toFixed(2)}%`, note: 'Real GDP growth, % year on year (BPS).' },
  population: { label: 'Population', series: POPULATION, unit: 'm', fmt: (v) => `${v.toFixed(1)}m`, note: 'Population, millions (BPS; 2020 is the census count).' },
  poverty: { label: 'Poverty rate', series: POVERTY, unit: '%', fmt: (v) => `${v.toFixed(2)}%`, note: 'Poverty rate, % of population in March (BPS, Susenas).' },
  inflation: { label: 'Inflation', series: INFLATION, unit: '%', fmt: (v) => `${v.toFixed(2)}%`, note: 'Consumer price inflation, % year on year in December (BPS).' },
  hdi: { label: 'Human Development Index', series: HDI, unit: '', fmt: (v) => v.toFixed(2), note: 'Human Development Index (BPS).' },
};

export function trends() {
  const buttons = Object.entries(TREND_METRICS)
    .map(([k, m], i) => `<button type="button" class="chip${i === 0 ? ' active' : ''}" data-metric="${k}">${esc(m.label)}</button>`).join('');
  return `
  <section class="page-head"><h1>Trends</h1>
  <p class="lede">One chart, five series. Switch the indicator and the range to see a
  decade of Indonesia's numbers move.</p></section>
  <section class="panel">
    <div class="controls" role="group" aria-label="Choose an indicator">
      ${buttons}
    </div>
    <div class="controls" role="group" aria-label="Choose a range">
      <button type="button" class="chip active" data-range="all">2015 – latest</button>
      <button type="button" class="chip" data-range="recent">2020 – latest</button>
    </div>
    <h2 id="trend-title">GDP growth</h2>
    <div id="trend-chart"></div>
    <p id="trend-note"></p>
    <div id="trend-table"></div>
    <p><button class="btn" id="csv-trend" type="button">Download this series as CSV</button></p>
  </section>`;
}

export function sources() {
  const rows = SOURCES.map((s) => `<tr><td>${esc(s.figure)}</td><td>${esc(s.release)}</td></tr>`).join('');
  return `
  <section class="page-head"><h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site comes from a published official release.
  Nothing here is estimated by us, and nothing is scraped from a live feed —
  the site works entirely offline from the figures below.</p></section>
  <section class="panel">
    <h2>Where each figure comes from</h2>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>Figure</th><th>Release</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>How to read the numbers</h2>
    <ul class="notes">
      <li><b>Rounding.</b> Figures are shown as the sources publish them, rounded to the decimals in the tables. Provincial populations are rounded to 0.1 million, so their sum (283.4m) differs slightly from the national total.</li>
      <li><b>Years.</b> Each figure carries its own year. GDP and trade are full-year figures; inflation is the latest monthly release (October 2026); poverty and unemployment are survey dates (March and February/August).</li>
      <li><b>Current prices.</b> GDP, GRDP and trade values are at current prices unless labelled "real" (growth rates are always real, year on year).</li>
      <li><b>Provinces.</b> Indonesia has 38 provinces since the 2022 creation of four new provinces in Papua. The 2020 census counted 270.2 million people.</li>
      <li><b>Updates.</b> This edition was compiled on 27 November 2026. The next GDP release (Q4 2026) is due in February 2027.</li>
    </ul>
    <p>Built as an independent explainer. Not affiliated with Statistics Indonesia
    (BPS) or any government body. Figures are reproduced for information; the
    releases linked above are the authoritative record.</p>
  </section>`;
}

export function missing() {
  return `<section class="page-head"><h1>Page not found</h1>
  <p class="lede">There is no page at this address. Try one of the sections above.</p>
  <p><a class="btn" href="#/">Back to the overview</a></p></section>`;
}
