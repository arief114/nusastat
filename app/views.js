// HTML for every page of NusaStat, built from the verified data in data.js.
// Charts are hand-drawn SVG: no library, no network, deterministic output.
// Every value is escaped before it goes into the page.

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Indonesian number formatting: dot for thousands, comma for decimals.
export function fmt(n, decimals = 0) {
  const fixed = Number(n).toFixed(decimals);
  const [whole, frac] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return frac === undefined ? grouped : `${grouped},${frac}`;
}

function fmtMillions(n) {
  return `${fmt(n / 1e6, 1)} jt`;
}

// ---- SVG chart helpers -------------------------------------------------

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
  const barW = Math.min(44, slot * 0.62);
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
  return `<svg viewBox="0 0 ${CHART_W} ${CHART_H}" role="img" aria-label="Grafik batang ${esc(series[0]?.label ?? '')}">${f.grid}${f.zero}${bars}</svg>` +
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
        `<circle cx="${x(i).toFixed(1)}" cy="${f.y(d.value).toFixed(1)}" r="4.5" class="dot"/>` +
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

// ---- Shared page pieces -------------------------------------------------

function kpiCards(headlines) {
  return `<section class="kpi-grid" aria-label="Indikator utama">${headlines
    .map(
      (h) => `<a class="kpi" href="${h.route}">
  <span class="kpi-label">${esc(h.label)}</span>
  <span class="kpi-value">${esc(h.value)}</span>
  <span class="kpi-detail">${esc(h.detail)}</span>
  <span class="kpi-change">${esc(h.change)}</span>
</a>`,
    )
    .join('')}</section>`;
}

function sourceNote(sourceId) {
  const names = { wdi: 'World Bank, World Development Indicators', bps: 'Badan Pusat Statistik (BPS)' };
  return `<p class="source">Sumber: ${esc(names[sourceId] ?? sourceId)}. <a href="#/sumber">Lihat semua sumber</a></p>`;
}

function dataTable(head, rows) {
  return `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}

// ---- Pages ---------------------------------------------------------------

export function home(d, chartKey) {
  const charts = {
    penduduk: {
      title: 'Jumlah penduduk 2015–2024',
      html: barChart(d.series.population.values, { unit: 'jiwa', valueFmt: (v) => fmtMillions(v), tickFmt: (v) => `${fmt(v / 1e6, 0)} jt` }),
      source: 'wdi',
    },
    tumbuh: {
      title: 'Pertumbuhan PDB 2015–2024',
      html: lineChart(d.series.gdpGrowth.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` }),
      source: 'wdi',
    },
    inflasi: {
      title: 'Inflasi 2015–2024',
      html: lineChart(d.series.inflation.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` }),
      source: 'wdi',
    },
  };
  const active = charts[chartKey] ?? charts.penduduk;
  const tabs = Object.entries({
    penduduk: 'Penduduk',
    tumbuh: 'Pertumbuhan PDB',
    inflasi: 'Inflasi',
  })
    .map(([k, label]) => `<button type="button" class="tab${(chartKey ?? 'penduduk') === k ? ' active' : ''}" data-chart="${k}">${label}</button>`)
    .join('');
  return `<section class="hero">
  <p class="eyebrow">Portal Statistik Indonesia</p>
  <h1>Indonesia dalam angka</h1>
  <p class="lede">Penduduk, ekonomi, tenaga kerja, dan kesejahteraan — angka resmi yang diverifikasi dari World Bank dan Badan Pusat Statistik, diperbarui sampai November 2025.</p>
</section>
${kpiCards(d.headlines)}
<section class="panel">
  <div class="panel-head"><h2>${esc(active.title)}</h2><div class="tabs" role="tablist">${tabs}</div></div>
  <div id="home-chart">${active.html}</div>
  ${sourceNote(active.source)}
</section>
<section class="two-col">
  <div class="panel">
    <h2>Struktur PDB menurut sektor, 2024</h2>
    ${donutChart(d.sectors)}
    <p class="note">Sisa 4,30% adalah pajak atas produk dikurangi subsidi.</p>
    ${sourceNote('wdi')}
  </div>
  <div class="panel">
    <h2>Rilis terbaru</h2>
    <ul class="releases">${d.releases
      .map(
        (r) => `<li><span class="release-date">${esc(r.date)}</span><a href="${r.route}"><strong>${esc(r.title)}</strong></a><p>${esc(r.text)}</p></li>`,
      )
      .join('')}</ul>
  </div>
</section>
<section class="panel">
  <h2>Lima provinsi terpadat, 2024</h2>
  ${dataTable(
    ['#', 'Provinsi', 'Penduduk', 'Pangsa nasional'],
    d.provinces.slice(0, 5).map((p, i) => [`${i + 1}`, esc(p.name), fmtMillions(p.population), `${fmt(p.share, 1)}%`]),
  )}
  <p><a href="#/penduduk">Lihat semua provinsi &rarr;</a></p>
  ${sourceNote('bps')}
</section>`;
}

export function economy(d) {
  const gdpRows = d.series.gdpPerCapita.values
    .slice()
    .reverse()
    .map((v) => [`${v.year}`, `US$${fmt(v.value, 2)}`, `${fmt(d.series.gdpGrowth.values.find((g) => g.year === v.year).value, 2)}%`, `${fmt(d.series.inflation.values.find((g) => g.year === v.year).value, 2)}%`]);
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Ekonomi</h1>
<p class="lede">Produk domestik bruto, pertumbuhan, harga, dan perdagangan Indonesia 2015–2024.</p>
<section class="panel">
  <h2>Pertumbuhan PDB, 2015–2024</h2>
  ${lineChart(d.series.gdpGrowth.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` })}
  <p class="note">Ekonomi terkontraksi 2,07% pada 2020 (pandemi), lalu pulih dan tumbuh di atas 5% pada 2022–2024.</p>
  ${sourceNote('wdi')}
</section>
<section class="panel">
  <h2>Inflasi (IHK), 2015–2024</h2>
  ${lineChart(d.series.inflation.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` })}
  <p class="note">Inflasi 2024 sebesar 2,18% — terendah kedua dalam satu dekade setelah 1,56% pada 2021.</p>
  ${sourceNote('wdi')}
</section>
<section class="two-col">
  <div class="panel">
    <h2>Perdagangan, 2024</h2>
    <dl class="stats">
      <div><dt>Ekspor barang &amp; jasa</dt><dd>US$${fmt(d.trade.exportsUsd, 1)} miliar</dd><dd class="sub">${fmt(d.trade.exportsShare, 2)}% dari PDB</dd></div>
      <div><dt>Impor barang &amp; jasa</dt><dd>US$${fmt(d.trade.importsUsd, 1)} miliar</dd><dd class="sub">${fmt(d.trade.importsShare, 2)}% dari PDB</dd></div>
      <div><dt>Neraca perdagangan</dt><dd>Surplus US$${fmt(d.trade.exportsUsd - d.trade.importsUsd, 1)} miliar</dd><dd class="sub">dihitung dari pangsa PDB di atas</dd></div>
    </dl>
    ${sourceNote('wdi')}
  </div>
  <div class="panel">
    <h2>Struktur PDB, 2024</h2>
    ${donutChart(d.sectors)}
    ${sourceNote('wdi')}
  </div>
</section>
<section class="panel">
  <h2>PDB per kapita, pertumbuhan &amp; inflasi</h2>
  ${dataTable(['Tahun', 'PDB per kapita', 'Pertumbuhan PDB', 'Inflasi'], gdpRows)}
  <p><button type="button" class="btn" id="download-csv">Unduh tabel sebagai CSV</button></p>
  ${sourceNote('wdi')}
</section>`;
}

export function population(d) {
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Penduduk</h1>
<p class="lede">283,5 juta jiwa pada 2024 — negara berpenduduk terbesar keempat di dunia. Lebih dari separuhnya tinggal di Pulau Jawa.</p>
<section class="panel">
  <h2>Jumlah penduduk, 2015–2024</h2>
  ${barChart(d.series.population.values, { unit: 'jiwa', valueFmt: (v) => fmtMillions(v), tickFmt: (v) => `${fmt(v / 1e6, 0)} jt` })}
  ${sourceNote('wdi')}
</section>
<section class="panel">
  <h2>Sepuluh provinsi terpadat, 2024</h2>
  <p><label class="search-label">Cari provinsi: <input type="search" id="province-search" placeholder="mis. Jawa Barat" aria-label="Cari provinsi"></label></p>
  <div id="province-chart">${hbarChart(d.provinces)}</div>
  <div id="province-table">${dataTable(
    ['#', 'Provinsi', 'Penduduk', 'Pangsa nasional'],
    d.provinces.map((p, i) => [`${i + 1}`, esc(p.name), fmtMillions(p.population), `${fmt(p.share, 1)}%`]),
  )}</div>
  ${sourceNote('bps')}
</section>
<section class="panel">
  <h2>Demografi</h2>
  <dl class="stats">${d.demography
    .map((x) => `<div><dt>${esc(x.label)}</dt><dd>${esc(x.value)}</dd><dd class="sub">${esc(x.note)}</dd></div>`)
    .join('')}</dl>
  ${sourceNote('wdi')}
</section>`;
}

export function labour(d) {
  const l = d.labour;
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Tenaga kerja &amp; kesejahteraan</h1>
<p class="lede">Pengangguran terbuka 4,74% pada November 2025 dan kemiskinan 8,25% pada September 2025 — keduanya melanjutkan tren menurun.</p>
<section class="panel">
  <h2>Angkatan kerja, November 2025</h2>
  <dl class="stats">
    <div><dt>${esc(l.labourForce.label)}</dt><dd>${esc(l.labourForce.value)}</dd><dd class="sub">${esc(l.labourForce.period)}</dd></div>
    <div><dt>${esc(l.employed.label)}</dt><dd>${esc(l.employed.value)}</dd><dd class="sub">${esc(l.employed.period)}</dd></div>
    <div><dt>${esc(l.unemployed.label)}</dt><dd>${esc(l.unemployed.value)}</dd><dd class="sub">${esc(l.unemployed.period)}</dd></div>
  </dl>
  ${sourceNote('bps')}
</section>
<section class="two-col">
  <div class="panel">
    <h2>Pengangguran terbuka (TPT)</h2>
    ${barChart(l.tptSeries, { unit: '% angkatan kerja', valueFmt: (v) => `${fmt(v, 2)}%` })}
    <p class="note">${esc(l.tptNote)}</p>
    ${sourceNote('bps')}
  </div>
  <div class="panel">
    <h2>Penduduk miskin</h2>
    ${lineChart(l.poverty, { unit: '% penduduk', valueFmt: (v) => `${fmt(v, 2)}%` })}
    <p class="note">${esc(l.povertyNote)}</p>
    ${sourceNote('bps')}
  </div>
</section>
<section class="panel">
  <h2>Ketimpangan &amp; garis kemiskinan</h2>
  <dl class="stats">
    <div><dt>${esc(l.gini.label)}</dt><dd>${esc(l.gini.value)}</dd><dd class="sub">${esc(l.gini.period)}</dd></div>
    <div><dt>${esc(l.povertyLine.label)}</dt><dd>${esc(l.povertyLine.value)}</dd><dd class="sub">${esc(l.povertyLine.period)}</dd></div>
  </dl>
  ${sourceNote('bps')}
</section>`;
}

export function sources(d) {
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Sumber &amp; metodologi</h1>
<p class="lede">Setiap angka di portal ini dapat dilacak ke sumbernya. Tidak ada angka yang dibuat-buat.</p>
<section class="panel">
  <h2>Sumber data</h2>
  <ul class="sources">${d.sources
    .map((s) => `<li><strong>${esc(s.name)}</strong><p>${esc(s.note)}</p></li>`)
    .join('')}</ul>
</section>
<section class="panel">
  <h2>Catatan metodologi</h2>
  <ul class="notes">
    <li>Angka penduduk, PDB, inflasi, dan perdagangan memakai seri tahunan World Bank World Development Indicators untuk Indonesia, diakses 27 November 2026.</li>
    <li>Angka kemiskinan memakai Survei Sosial Ekonomi Nasional (Susenas) BPS; angka ketenagakerjaan memakai Survei Angkatan Kerja Nasional (Sakernas) BPS.</li>
    <li>Jumlah penduduk menurut provinsi memakai publikasi BPS pertengahan 2024; angka nasional 2024 memakai WDI (283,5 juta jiwa) sehingga total provinsi tidak sama persis dengan total nasional karena perbedaan metode dan waktu pencatatan.</li>
    <li>Nilai perdagangan dalam dolar AS dihitung dari pangsa terhadap PDB dan PDB nominal 2024 (US$1.396,3 miliar).</li>
    <li>Semua angka diverifikasi terhadap sumbernya sebelum dimuat; tanggal akses terakhir: 27 November 2026.</li>
  </ul>
</section>
<section class="panel">
  <h2>Tentang portal ini</h2>
  <p>NusaStat adalah portal statistik karya orisinal yang menyajikan angka resmi Indonesia dalam satu tempat: indikator utama, grafik tren sepuluh tahun, tabel provinsi, dan rilis terbaru. Situs ini berjalan sepenuhnya dari berkas statisnya sendiri, tanpa mengambil data dari jaringan.</p>
</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke beranda</a>.</p>`;
}
