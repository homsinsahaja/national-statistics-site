// NusaFigures — small SVG chart builders, no libraries.
// Every chart is drawn from the site's own data at render time, so the
// numbers on screen always match the tables beside them.

function svgOpen(w, h, label) {
  // No xmlns: these SVGs are inserted into the page as HTML, where the
  // parser already knows the SVG namespace — and the site names no absolute
  // URL anywhere.
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}">`;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const ticks = [];
  for (let t = Math.floor(min / s) * s; t <= max + 1e-9; t += s) ticks.push(t);
  return ticks;
}

// A line chart with an area fill, dots and year labels under the axis.
export function lineChart(series, opts = {}) {
  const w = opts.width || 760;
  const h = opts.height || 300;
  const pad = { l: 52, r: 14, t: 16, b: 30 };
  const color = opts.color || '#0b5d3b';
  const unit = opts.unit || '';
  const values = series.map((p) => p.v);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (opts.floor !== undefined) min = Math.min(min, opts.floor);
  if (opts.zero !== false && min > 0) min = Math.min(min, 0);
  const padY = (max - min) * 0.12 || 1;
  min -= padY;
  max += padY;
  const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / (series.length - 1);
  const y = (v) => pad.t + ((max - v) * (h - pad.t - pad.b)) / (max - min);
  const ticks = niceTicks(min, max, 4).filter((t) => t >= min - 1e-9 && t <= max + 1e-9);
  let out = svgOpen(w, h, opts.label || 'Line chart');
  for (const t of ticks) {
    out += `<line x1="${pad.l}" y1="${y(t)}" x2="${w - pad.r}" y2="${y(t)}" stroke="#e4ded2" stroke-width="1"/>`;
    out += `<text x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b655a">${fmtTick(t, unit)}</text>`;
  }
  if (min < 0 && max > 0) {
    out += `<line x1="${pad.l}" y1="${y(0)}" x2="${w - pad.r}" y2="${y(0)}" stroke="#b9b2a4" stroke-width="1"/>`;
  }
  const line = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const area = `${line} L${x(series.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`;
  out += `<path d="${area}" fill="${color}" fill-opacity="0.10"/>`;
  out += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((p, i) => {
    const show = series.length <= 12 || i % 2 === 0 || i === series.length - 1;
    out += `<circle cx="${x(i)}" cy="${y(p.v)}" r="3.4" fill="#faf7f2" stroke="${color}" stroke-width="2"/>`;
    if (show) {
      out += `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#6b655a">${p.year}</text>`;
    }
  });
  const last = series[series.length - 1];
  out += `<text x="${x(series.length - 1)}" y="${y(last.v) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${fmtTick(last.v, unit)}</text>`;
  out += '</svg>';
  return out;
}

function fmtTick(v, unit) {
  if (unit === '%') return `${trimNum(v)}%`;
  if (unit === 'm') return `${trimNum(v)}m`;
  if (unit === 'rp') return `Rp ${trimNum(v)}`;
  return trimNum(v);
}

function trimNum(v) {
  const r = Math.round(v * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0$/, '');
}

// Horizontal bars, sorted as given, with a value label at each bar's end.
export function barChart(items, opts = {}) {
  const w = opts.width || 760;
  const rowH = opts.rowH || 30;
  const h = items.length * rowH + 14;
  const max = Math.max(...items.map((d) => d.value));
  const labelW = opts.labelW || 190;
  const color = opts.color || '#0b5d3b';
  const unit = opts.unit || '';
  let out = svgOpen(w, h, opts.label || 'Bar chart');
  items.forEach((d, i) => {
    const y = 8 + i * rowH;
    const barW = ((w - labelW - 86) * d.value) / max;
    const fill = d.color || color;
    out += `<text x="0" y="${y + 14}" font-size="12.5" fill="#1c2430">${esc(d.name)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${Math.max(barW, 2)}" height="18" rx="3" fill="${fill}"/>`;
    out += `<text x="${labelW + Math.max(barW, 2) + 8}" y="${y + 14}" font-size="12" font-weight="600" fill="#1c2430">${d.display || fmtTick(d.value, unit)}</text>`;
  });
  out += '</svg>';
  return out;
}

// A donut: slices with a centre total, plus a legend list underneath in HTML.
export function donut(items, opts = {}) {
  const size = opts.size || 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;
  const inner = r * 0.58;
  const palette = opts.palette || [
    '#0b5d3b', '#c8102e', '#d97706', '#2563eb', '#7c3aed',
    '#0891b2', '#65a30d', '#db2777', '#475569', '#a16207',
  ];
  const total = items.reduce((s, d) => s + d.share, 0);
  let angle = -Math.PI / 2;
  let out = svgOpen(size, size, opts.label || 'Donut chart');
  items.forEach((d, i) => {
    const a0 = angle;
    const a1 = angle + (d.share / total) * Math.PI * 2;
    angle = a1;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    out += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${palette[i % palette.length]}"/>`;
  });
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2430">${opts.centre || ''}</text>`;
  out += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#6b655a">${opts.centreSub || ''}</text>`;
  out += '</svg>';
  return out;
}

export function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}
