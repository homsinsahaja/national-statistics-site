// NusaFigures — routing and the working controls.
// Hash routes: #/ overview, #/economy, #/people, #/regions, #/trends, #/sources.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { PROVINCES } from './data.js';
import { lineChart } from './charts.js';
import { overview, economy, people, regions, trends, sources, missing, TREND_METRICS } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

const ROUTES = {
  '/': { view: overview, title: 'Indonesia in Numbers' },
  '/economy': { view: economy, title: 'The economy' },
  '/people': { view: people, title: 'People' },
  '/regions': { view: regions, title: 'Regions: 38 provinces' },
  '/trends': { view: trends, title: 'Trends' },
  '/sources': { view: sources, title: 'Sources & method' },
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : null;
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const entry = route ? ROUTES[route] : null;
  document.title = entry ? `${entry.title} | NusaFigures` : 'Page not found | NusaFigures';
  app.innerHTML = entry ? entry.view() : missing();
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#${route || '/'}`);
    if (href === `#${route || '/'}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (route === '/regions') wireRegions();
  if (route === '/trends') wireTrends();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// --- Regions page: search, island filter, sort, table, compare, CSV. ---

const provTotal = PROVINCES.reduce((s, p) => s + p.pop, 0);

function provinceRows(list) {
  return list
    .map((p) => {
      const share = ((p.pop / provTotal) * 100).toFixed(1);
      return `<tr><td>${p.name}</td><td>${p.island}</td><td class="num">${p.pop.toFixed(1)}</td><td class="num">${share}%</td></tr>`;
    })
    .join('');
}

function applyProvinceFilter() {
  const q = document.getElementById('prov-search').value.trim().toLowerCase();
  const island = document.getElementById('island-filter').value;
  const sort = document.getElementById('prov-sort').value;
  let list = PROVINCES.filter((p) => (island === 'All' || p.island === island) && p.name.toLowerCase().includes(q));
  if (sort === 'pop-asc') list = [...list].sort((a, b) => a.pop - b.pop);
  else if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'share-desc') list = [...list].sort((a, b) => b.pop - a.pop);
  else list = [...list].sort((a, b) => b.pop - a.pop);
  document.getElementById('prov-rows').innerHTML = provinceRows(list);
  document.getElementById('prov-count').textContent =
    list.length === PROVINCES.length
      ? `Showing all ${list.length} provinces.`
      : `Showing ${list.length} of ${PROVINCES.length} provinces.`;
  return list;
}

function downloadCsv(filename, header, rows) {
  const body = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([body], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function compareProvinces() {
  const a = PROVINCES.find((p) => p.name === document.getElementById('cmp-a').value);
  const b = PROVINCES.find((p) => p.name === document.getElementById('cmp-b').value);
  const out = document.getElementById('cmp-result');
  if (!a || !b) return;
  const card = (p, other) => {
    const share = ((p.pop / provTotal) * 100).toFixed(1);
    const ratio = (p.pop / other.pop).toFixed(1);
    return `<article class="card stat">
      <p class="stat-label">${p.name} · ${p.island}</p>
      <p class="stat-value">${p.pop.toFixed(1)}m people</p>
      <p class="stat-detail">${share}% of Indonesia · ${ratio}× the population of ${other.name}</p>
      <span class="src">Source: BPS provincial estimates, 2024</span>
    </article>`;
  };
  out.innerHTML = card(a, b) + card(b, a);
}

function wireRegions() {
  const search = document.getElementById('prov-search');
  const island = document.getElementById('island-filter');
  const sort = document.getElementById('prov-sort');
  search.addEventListener('input', applyProvinceFilter);
  island.addEventListener('change', applyProvinceFilter);
  sort.addEventListener('change', applyProvinceFilter);
  document.getElementById('csv-provinces').addEventListener('click', () => {
    const list = applyProvinceFilter();
    downloadCsv(
      'indonesia-provinces-2024.csv',
      ['Province', 'Island group', 'Population (millions, 2024)', 'Share of Indonesia (%)'],
      list.map((p) => [p.name, p.island, p.pop.toFixed(1), ((p.pop / provTotal) * 100).toFixed(1)]),
    );
  });
  document.getElementById('cmp-a').value = 'West Java';
  document.getElementById('cmp-b').value = 'Jakarta';
  document.getElementById('cmp-run').addEventListener('click', compareProvinces);
  compareProvinces();
  applyProvinceFilter();
}

// --- Trends page: metric switcher, range switcher, chart, table, CSV. ---

let trendMetric = 'growth';
let trendRange = 'all';

function trendSeries() {
  const m = TREND_METRICS[trendMetric];
  return trendRange === 'recent' ? m.series.filter((p) => p.year >= 2020) : m.series;
}

function renderTrend() {
  const m = TREND_METRICS[trendMetric];
  const series = trendSeries();
  document.getElementById('trend-title').textContent = m.label;
  document.getElementById('trend-note').textContent = m.note;
  document.querySelectorAll('[data-metric]').forEach((b) => b.classList.toggle('active', b.dataset.metric === trendMetric));
  document.querySelectorAll('[data-range]').forEach((b) => b.classList.toggle('active', b.dataset.range === trendRange));
  // The chart is drawn synchronously, so __shotReady (set by render) only
  // turns true once the chart is on screen.
  document.getElementById('trend-chart').innerHTML = lineChart(series, {
    label: `${m.label}, ${series[0].year} to ${series[series.length - 1].year}`,
    unit: m.unit,
  });
  const rows = series.map((p) => `<tr><td>${p.year}</td><td class="num">${m.fmt(p.v)}</td></tr>`).join('');
  document.getElementById('trend-table').innerHTML =
    `<table class="data"><thead><tr><th>Year</th><th class="num">${m.label}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function wireTrends() {
  document.querySelectorAll('[data-metric]').forEach((b) =>
    b.addEventListener('click', () => {
      trendMetric = b.dataset.metric;
      renderTrend();
    }),
  );
  document.querySelectorAll('[data-range]').forEach((b) =>
    b.addEventListener('click', () => {
      trendRange = b.dataset.range;
      renderTrend();
    }),
  );
  document.getElementById('csv-trend').addEventListener('click', () => {
    const m = TREND_METRICS[trendMetric];
    downloadCsv(
      `indonesia-${trendMetric}.csv`,
      ['Year', m.label],
      trendSeries().map((p) => [p.year, m.fmt(p.v)]),
    );
  });
  renderTrend();
}

window.addEventListener('hashchange', render);
render();
