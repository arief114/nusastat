// Hand-drawn SVG charts for NusaStat v2: no library, no network,
// deterministic output. Every chart is a pure function of its data.
//
//   barChart(series)      one bar per year
//   lineChart(series)     one line, one dot per year
//   hbarChart(rows)       horizontal bars for provinces
//   donutChart(sectors)   sector shares of GDP
//   multiLineChart(lines) several indexed lines, one per country,
//                         with the country code at each line's end
//   compareBars(rows)     one horizontal bar per country for the
//                         selected comparison indicator

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Indonesian number formatting: dot for thousands, comma for decimals.
export function fmt(n, decimals = 0) {
  const fixed = Number(n).toFixed(decimals);
  const [whole, frac] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return frac === undefined ? grouped : `${grouped},${frac}`;
}

export function fmtMillions(n) {
  return `${fmt(n / 1e6, 1)} jt`;
}

const CHART_W = 760;
const CHART_H = 300;
const PAD = { l: 56, r: 16, t: 18, b: 34 };

function chartFrame(min, max, yTicks, tickFmt) {
  const { l, r, t, b } = PAD;
  const innerW = CHART_W - l - r;
  const innerH = CHART_H - t - b;
  const y = (v) => t + ((max - v) / (max - min)) * innerH;
  // Only ticks inside the plot: a tick below the axis collides with the
  // year labels underneath.
  const shown = yTicks.filter((v) => v >= min - 1e-9 && v <= max + 1e-9);
  const grid = shown
    .map(
      (v) =>
        `<line x1="${l}" y1="${y(v)}" x2="${CHART_W - r}" y2="${y(v)}" class="grid"/>` +
        `<text x="${l - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${tickFmt(v)}</text>`,
    )
    .join('');
  const zero = min < 0 ? `<line x1="${l}" y1="${y(0)}" x2="${CHART_W - r}" y2="${y(0)}" class="zero"/>` : '';
  return { l, r, t, b, innerW, innerH, y, grid, zero };
}

function niceTicks(min, max, count = 4) {
  const step = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const ticks = [];
  for (let v = Math.floor(min / s) * s; v <= max + 1e-9; v += s) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

export function barChart(series, { unit = '', valueFmt = (v) => fmt(v), tickFmt = null } = {}) {
  const values = series.map((d) => d.value);
  const min = Math.min(0, ...values);
  const max = Math.max(...values) * 1.08;
  const f = chartFrame(min, max, niceTicks(min, max), tickFmt ?? valueFmt);
  const slot = f.innerW / series.length;
  const barW = Math.min(30, slot * 0.62);
  const bars = series
    .map((d, i) => {
      const x = f.l + i * slot + (slot - barW) / 2;
      const yTop = f.y(Math.max(0, d.value));
      const yBot = f.y(Math.min(0, d.value));
      return (
        `<rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW}" height="${Math.max(1, yBot - yTop).toFixed(1)}" rx="3" class="bar"/>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(yTop - 6).toFixed(1)}" class="bar-label" text-anchor="middle">${valueFmt(d.value)}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${CHART_H - 10}" class="axis" text-anchor="middle">${d.year ?? d.period}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${CHART_W} ${CHART_H}" role="img" aria-label="Grafik batang">${f.grid}${f.zero}${bars}</svg>` +
    (unit ? `<p class="chart-unit">Satuan: ${esc(unit)}</p>` : '');
}

export function lineChart(series, { unit = '', valueFmt = (v) => fmt(v, 2), tickFmt = null } = {}) {
  const values = series.map((d) => d.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad;
  max += pad;
  const f = chartFrame(min, max, niceTicks(min, max), tickFmt ?? ((v) => fmt(v)));
  const x = (i) => f.l + (i / (series.length - 1)) * f.innerW;
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${f.y(d.value).toFixed(1)}`).join(' ');
  const dots = series
    .map(
      (d, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${f.y(d.value).toFixed(1)}" r="4" class="dot"/>` +
        `<text x="${x(i).toFixed(1)}" y="${(f.y(d.value) - 10).toFixed(1)}" class="bar-label" text-anchor="middle">${valueFmt(d.value)}</text>` +
        `<text x="${x(i).toFixed(1)}" y="${CHART_H - 10}" class="axis" text-anchor="middle">${d.year ?? d.period}</text>`,
    )
    .join('');
  return `<svg viewBox="0 0 ${CHART_W} ${CHART_H}" role="img" aria-label="Grafik garis">${f.grid}${f.zero}<polyline points="${pts}" class="line" fill="none"/>${dots}</svg>` +
    (unit ? `<p class="chart-unit">Satuan: ${esc(unit)}</p>` : '');
}

export function hbarChart(rows, { valueFmt = (v) => fmtMillions(v) } = {}) {
  const max = Math.max(...rows.map((r) => r.population));
  const w = 760;
  const rowH = 34;
  const h = rows.length * rowH + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const bw = (r.population / max) * 480;
      return (
        `<text x="0" y="${y + 15}" class="axis">${esc(r.name)}</text>` +
        `<rect x="150" y="${y}" width="${bw.toFixed(1)}" height="20" rx="3" class="bar"/>` +
        `<text x="${(158 + bw).toFixed(1)}" y="${y + 15}" class="bar-label">${valueFmt(r.population)} (${fmt(r.share, 1)}%)</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang provinsi">${bars}</svg>`;
}

export function donutChart(sectors) {
  const size = 220;
  const c = size / 2;
  const r = 82;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const colors = ['#0f766e', '#0b2a4a', '#d97706', '#94a3b8'];
  const arcs = sectors
    .map((s, i) => {
      const len = (s.share / 100) * circ;
      const el = `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${colors[i]}" stroke-width="30" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${c} ${c})"/>`;
      offset += len;
      return el;
    })
    .join('');
  const legend = sectors
    .map(
      (s, i) =>
        `<li><span class="swatch" style="background:${colors[i]}"></span>${esc(s.name)} — <strong>${fmt(s.share, 2)}%</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Struktur PDB menurut sektor">${arcs}<text x="${c}" y="${c - 4}" class="donut-big" text-anchor="middle">PDB</text><text x="${c}" y="${c + 18}" class="donut-small" text-anchor="middle">2024</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Several indexed lines on one chart (one per country). Each line is
// { code, name, color, points: [{year, value}] } with values already
// indexed (e.g. 2015 = 100). The country code sits at the line's end.
export function multiLineChart(lines, { unit = '', years = [] } = {}) {
  const all = lines.flatMap((l) => l.points.map((p) => p.value));
  let min = Math.min(...all);
  let max = Math.max(...all);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const W = 760;
  const H = 300;
  const l = 56;
  const r = 46;
  const t = 18;
  const b = 34;
  const innerW = W - l - r;
  const innerH = H - t - b;
  const y = (v) => t + ((max - v) / (max - min)) * innerH;
  const x = (i, n) => l + (i / (n - 1)) * innerW;
  const grid = niceTicks(min, max)
    .filter((v) => v >= min - 1e-9 && v <= max + 1e-9)
    .map(
      (v) =>
        `<line x1="${l}" y1="${y(v)}" x2="${W - r}" y2="${y(v)}" class="grid"/>` +
        `<text x="${l - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${fmt(v, 0)}</text>`,
    )
    .join('');
  const yearLabels = years
    .map((yr, i) => `<text x="${x(i, years.length).toFixed(1)}" y="${H - 10}" class="axis" text-anchor="middle">${yr}</text>`)
    .join('');
  const drawn = lines
    .map((ln) => {
      const pts = ln.points.map((p, i) => `${x(i, ln.points.length).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
      const last = ln.points[ln.points.length - 1];
      const lastX = x(ln.points.length - 1, ln.points.length);
      const lastY = y(last.value);
      return (
        `<polyline points="${pts}" fill="none" stroke="${ln.color}" stroke-width="2.5"/>` +
        ln.points.map((p, i) => `<circle cx="${x(i, ln.points.length).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="${ln.color}" stroke="#fff" stroke-width="1.5"/>`).join('') +
        `<text x="${(lastX + 8).toFixed(1)}" y="${(lastY + 4).toFixed(1)}" class="bar-label" fill="${ln.color}">${esc(ln.code)}</text>`
      );
    })
    .join('');
  const legend = lines
    .map((ln) => `<li><span class="swatch" style="background:${ln.color}"></span>${esc(ln.name)}</li>`)
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis perbandingan negara">${grid}${drawn}${yearLabels}</svg>` +
    (unit ? `<p class="chart-unit">Satuan: ${esc(unit)}</p>` : '') +
    `<ul class="legend legend-inline">${legend}</ul>`;
}

// One horizontal bar per country for the selected comparison indicator.
// rows: [{ code, name, color, value, label }]; the row flagged highlight
// (Indonesia) gets a darker bar and a bold label.
export function compareBars(rows) {
  const max = Math.max(...rows.map((r) => r.value));
  const w = 760;
  const rowH = 40;
  const h = rows.length * rowH + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const bw = Math.max(2, (r.value / max) * 470);
      const stroke = r.highlight ? ` stroke="#0b2a4a" stroke-width="2"` : '';
      return (
        `<text x="0" y="${y + 16}" class="axis${r.highlight ? ' axis-hl' : ''}">${esc(r.name)}</text>` +
        `<rect x="110" y="${y}" width="${bw.toFixed(1)}" height="22" rx="3" fill="${r.color}"${stroke}/>` +
        `<text x="${(118 + bw).toFixed(1)}" y="${y + 16}" class="bar-label">${esc(r.label)}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Perbandingan antar negara">${bars}</svg>`;
}
