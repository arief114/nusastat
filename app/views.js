// HTML for every page of NusaStat v2, built from the verified data in
// data.js and asean.js. Charts are hand-drawn SVG from charts.js: no
// library, no network, deterministic output. Every value is escaped before
// it goes into the page.

import { fmt, fmtMillions, barChart, lineChart, hbarChart, donutChart, multiLineChart, compareBars } from './charts.js';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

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
  const names = {
    wdi: 'World Bank, World Development Indicators',
    bps: 'Badan Pusat Statistik (BPS)',
    dukcapil: 'Ditjen Dukcapil Kemendagri',
  };
  return `<p class="source">Sumber: ${esc(names[sourceId] ?? sourceId)}. <a href="#/sumber">Lihat semua sumber</a></p>`;
}

function dataTable(head, rows) {
  return `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}

// Formatters for the comparison table and bars (see asean.js `fmt` keys).
export function formatCompare(value, fmtKey, short = false) {
  switch (fmtKey) {
    case 'jt':
      return short ? fmtMillions(value) : `${fmt(value / 1e6, 1)} jt jiwa`;
    case 'usdM':
      return short ? `US$${fmt(value, 2)} M` : `US$${fmt(value, 2)} miliar`;
    case 'usd':
      return `US$${fmt(value, value % 1 ? 2 : 0)}`;
    case 'pct':
      return `${fmt(value, 2)}%`;
    case 'pctPdb':
      return short ? `${fmt(value, 2)}% PDB` : `${fmt(value, 2)}% dari PDB`;
    case 'thn':
      return short ? `${fmt(value, 2)} thn` : `${fmt(value, 2)} tahun`;
    case 'anak':
      return `${fmt(value, 2)} anak`;
    case 'per1000':
      return short ? fmt(value, 1) : `${fmt(value, 1)} per 1.000 kelahiran`;
    default:
      return fmt(value, 2);
  }
}

// ---- Home ----------------------------------------------------------------

export function home(d, chartKey) {
  const charts = {
    penduduk: {
      title: 'Jumlah penduduk 2010–2024',
      html: barChart(d.series.population.values, { unit: 'jiwa', valueFmt: (v) => fmtMillions(v), tickFmt: (v) => `${fmt(v / 1e6, 0)} jt` }),
      source: 'wdi',
    },
    pdbkapita: {
      title: 'PDB per kapita 2010–2024',
      html: lineChart(d.series.gdpPerCapita.values, { unit: 'US$', valueFmt: (v) => `US$${fmt(v, 0)}` }),
      source: 'wdi',
    },
    tumbuh: {
      title: 'Pertumbuhan PDB 2010–2024',
      html: lineChart(d.series.gdpGrowth.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` }),
      source: 'wdi',
    },
    inflasi: {
      title: 'Inflasi 2010–2024',
      html: lineChart(d.series.inflation.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` }),
      source: 'wdi',
    },
  };
  const active = charts[chartKey] ?? charts.penduduk;
  const tabs = Object.entries({
    penduduk: 'Penduduk',
    pdbkapita: 'PDB per kapita',
    tumbuh: 'Pertumbuhan PDB',
    inflasi: 'Inflasi',
  })
    .map(([k, label]) => `<button type="button" class="tab${(chartKey ?? 'penduduk') === k ? ' active' : ''}" data-chart="${k}">${label}</button>`)
    .join('');
  const gdpPc = d.asean.compare.find((r) => r.id === 'gdp_pc');
  const gdpRows = d.asean.countries.map((c) => ({
    code: c.code,
    name: c.name,
    color: c.color,
    value: gdpPc.values[c.code],
    label: formatCompare(gdpPc.values[c.code], gdpPc.fmt, true),
    highlight: c.code === 'IDN',
  }));
  return `<section class="hero">
  <p class="eyebrow">Portal Statistik Indonesia</p>
  <h1>Indonesia dalam angka</h1>
  <p class="lede">Penduduk, ekonomi, tenaga kerja, dan kesejahteraan — angka resmi yang diverifikasi dari World Bank dan Badan Pusat Statistik, dengan seri 15 tahun (2010–2024) dan perbandingan dengan lima negara tetangga di ASEAN.</p>
  <div class="hero-stats">
    <div><strong>283,5 jt</strong><span>penduduk, 2024</span></div>
    <div><strong>US$1.396 M</strong><span>PDB, 2024</span></div>
    <div><strong>5,03%</strong><span>pertumbuhan, 2024</span></div>
    <div><strong>2,18%</strong><span>inflasi, 2024</span></div>
  </div>
</section>
${kpiCards(d.headlines)}
<section class="panel">
  <div class="panel-head"><h2>${esc(active.title)}</h2><div class="tabs" role="tablist">${tabs}</div></div>
  <div id="home-chart">${active.html}</div>
  ${sourceNote(active.source)}
</section>
<section class="panel panel-asean">
  <div class="panel-head"><h2>Indonesia di ASEAN: PDB per kapita, 2024</h2><a class="btn btn-small" href="#/perbandingan">Bandingkan 16 indikator &rarr;</a></div>
  ${compareBars(gdpRows)}
  <p class="note">PDB per kapita Indonesia US$4.925 — kelima dari enam negara, di atas Filipina dan sedikit di atas Vietnam. Singapura tertinggi (US$94.897), Malaysia kedua (US$11.874). <a href="#/perbandingan">Lihat perbandingan lengkap</a>.</p>
  ${sourceNote('wdi')}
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

// ---- Economy ---------------------------------------------------------------

export function economy(d) {
  const gdpRows = d.series.gdpPerCapita.values
    .slice()
    .reverse()
    .map((v) => [
      `${v.year}`,
      `US$${fmt(v.value, 2)}`,
      `${fmt(d.series.gdpGrowth.values.find((g) => g.year === v.year).value, 2)}%`,
      `${fmt(d.series.inflation.values.find((g) => g.year === v.year).value, 2)}%`,
      `${fmt(d.series.exportsShare.values.find((g) => g.year === v.year).value, 2)}%`,
      `US$${fmt(d.series.fdi.values.find((g) => g.year === v.year).value, 2)} M`,
    ]);
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Ekonomi</h1>
<p class="lede">Produk domestik bruto, pertumbuhan, harga, perdagangan, dan investasi asing Indonesia 2010–2024.</p>
<section class="panel">
  <h2>Pertumbuhan PDB, 2010–2024</h2>
  ${lineChart(d.series.gdpGrowth.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` })}
  <p class="note">Ekonomi terkontraksi 2,07% pada 2020 (pandemi), lalu pulih dan tumbuh di atas 5% pada 2022–2024. Rata-rata 2015–2019: 5,04% per tahun.</p>
  ${sourceNote('wdi')}
</section>
<section class="two-col">
  <div class="panel">
    <h2>Inflasi (IHK), 2010–2024</h2>
    ${lineChart(d.series.inflation.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` })}
    <p class="note">Inflasi 2024 sebesar 2,18% — terendah kedua dalam 15 tahun setelah 1,56% pada 2021.</p>
    ${sourceNote('wdi')}
  </div>
  <div class="panel">
    <h2>Investasi asing langsung masuk, 2010–2024</h2>
    ${barChart(d.series.fdi.values, { unit: 'US$ miliar', valueFmt: (v) => `US$${fmt(v, 1)} M` })}
    <p class="note">FDI 2024 US$24,28 miliar — tertinggi kedua dalam 15 tahun setelah 2022 (US$24,70 miliar). Anjlok pada 2016 (US$4,54 miliar) lalu pulih.</p>
    ${sourceNote('wdi')}
  </div>
</section>
<section class="two-col">
  <div class="panel">
    <h2>Perdagangan, 2024</h2>
    <dl class="stats">
      <div><dt>Ekspor barang &amp; jasa</dt><dd>US$${fmt(d.trade.exportsUsd, 1)} miliar</dd><dd class="sub">${fmt(d.trade.exportsShare, 2)}% dari PDB</dd></div>
      <div><dt>Impor barang &amp; jasa</dt><dd>US$${fmt(d.trade.importsUsd, 1)} miliar</dd><dd class="sub">${fmt(d.trade.importsShare, 2)}% dari PDB</dd></div>
      <div><dt>Neraca perdagangan</dt><dd>Surplus US$${fmt(d.trade.exportsUsd - d.trade.importsUsd, 1)} miliar</dd><dd class="sub">dihitung dari pangsa PDB di atas</dd></div>
    </dl>
    <p class="note">Dalam daya beli (PPP), PDB Indonesia 2024 mencapai US$${fmt(d.trade.gdpPppUsd, 1)} miliar dan PNB per kapita (PPP) US$${fmt(d.trade.gniPcPppUsd, 0)} — ukuran yang membandingkan standar hidup antarnegara.</p>
    ${sourceNote('wdi')}
  </div>
  <div class="panel">
    <h2>Struktur PDB, 2024</h2>
    ${donutChart(d.sectors)}
    ${sourceNote('wdi')}
  </div>
</section>
<section class="panel">
  <h2>Ekspor sebagai pangsa PDB, 2010–2024</h2>
  ${lineChart(d.series.exportsShare.values, { unit: '% dari PDB', valueFmt: (v) => `${fmt(v, 2)}%` })}
  <p class="note">Pangsa ekspor tertinggi pada 2011 (26,33%) dan terendah pada 2020 (17,33%, pandemi). Pada 2024: 22,31%.</p>
  ${sourceNote('wdi')}
</section>
<section class="panel">
  <h2>PDB per kapita, pertumbuhan, inflasi, ekspor &amp; FDI</h2>
  ${dataTable(['Tahun', 'PDB per kapita', 'Pertumbuhan PDB', 'Inflasi', 'Ekspor (% PDB)', 'FDI masuk'], gdpRows)}
  <p><button type="button" class="btn" id="download-csv">Unduh tabel sebagai CSV</button></p>
  ${sourceNote('wdi')}
</section>`;
}

// ---- Population ------------------------------------------------------------

export function population(d) {
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Penduduk</h1>
<p class="lede">283,5 juta jiwa pada 2024 — negara berpenduduk terbesar keempat di dunia. Lebih dari separuhnya tinggal di Pulau Jawa.</p>
<section class="panel">
  <h2>Jumlah penduduk, 2010–2024</h2>
  ${barChart(d.series.population.values, { unit: 'jiwa', valueFmt: (v) => fmtMillions(v), tickFmt: (v) => `${fmt(v / 1e6, 0)} jt` })}
  <p class="note">Penduduk bertambah 37,2 juta jiwa dalam 15 tahun — dari 246,3 juta (2010) menjadi 283,5 juta (2024).</p>
  ${sourceNote('wdi')}
</section>
<section class="two-col">
  <div class="panel">
    <h2>Harapan hidup saat lahir, 2010–2024</h2>
    ${lineChart(d.series.lifeExpectancy.values, { unit: 'tahun', valueFmt: (v) => `${fmt(v, 2)} thn` })}
    <p class="note">Harapan hidup turun tajam saat pandemi — dari 70,35 tahun (2019) ke 67,45 tahun (2021) — lalu pulih ke 71,29 tahun pada 2024.</p>
    ${sourceNote('wdi')}
  </div>
  <div class="panel">
    <h2>Pengguna internet, 2010–2024</h2>
    ${lineChart(d.series.internetUsers.values, { unit: '% penduduk', valueFmt: (v) => `${fmt(v, 2)}%` })}
    <p class="note">Dari 10,92% pada 2010 menjadi 72,78% pada 2024: hampir tiga perempat penduduk kini terhubung ke internet.</p>
    ${sourceNote('wdi')}
  </div>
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
<section class="two-col">
  <div class="panel">
    <h2>Kepadatan penduduk di Pulau Jawa, 2024</h2>
    ${dataTable(
      ['Provinsi', 'Jiwa per km²'],
      d.javaDensity.map((p) => [esc(p.name), fmt(p.density, 0)]),
    )}
    <p class="note">DKI Jakarta adalah provinsi terpadat di Indonesia: 16.165 jiwa per km² — sekitar 12 kali Jawa Barat.</p>
    ${sourceNote('bps')}
  </div>
  <div class="panel">
    <h2>Demografi</h2>
    <dl class="stats">${d.demography
      .map((x) => `<div><dt>${esc(x.label)}</dt><dd>${esc(x.value)}</dd><dd class="sub">${esc(x.note)}</dd></div>`)
      .join('')}</dl>
    ${sourceNote('wdi')}
  </div>
</section>`;
}

// ---- Labour ----------------------------------------------------------------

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
</section>
<section class="panel">
  <h2>Catatan: dua ukuran pengangguran yang berbeda</h2>
  <p>${esc(l.iloNote)}</p>
  ${sourceNote('wdi')}
</section>`;
}

// ---- Comparison ------------------------------------------------------------

export function asean(d, indicatorId) {
  const a = d.asean;
  const active = a.compare.find((r) => r.id === indicatorId) ?? a.compare.find((r) => r.id === 'gdp_pc');
  const buttons = a.compare
    .map((r) => `<button type="button" class="tab${r.id === active.id ? ' active' : ''}" data-indicator="${r.id}">${esc(r.label)}</button>`)
    .join('');
  const rows = a.countries.map((c) => ({
    code: c.code,
    name: c.name,
    color: c.color,
    value: active.values[c.code],
    label: formatCompare(active.values[c.code], active.fmt, true),
    highlight: c.code === 'IDN',
  }));
  const indexLines = a.countries.map((c) => {
    const series = a.gdpPcSeries[c.code];
    const base = series[0];
    return {
      code: c.code,
      name: c.name,
      color: c.color,
      points: series.map((v, i) => ({ year: a.gdpPcYears[i], value: Math.round((v / base) * 1000) / 10 })),
    };
  });
  const tableRows = a.compare.map((r) => [
    esc(r.label),
    ...a.countries.map((c) => {
      const cell = formatCompare(r.values[c.code], r.fmt);
      return c.code === 'IDN' ? `<strong>${cell}</strong>` : cell;
    }),
  ]);
  return `<p class="crumb"><a href="#/">&larr; Beranda</a></p>
<h1>Perbandingan: Indonesia di ASEAN</h1>
<p class="lede">Enam negara, 16 indikator, semua untuk 2024 — dari World Bank World Development Indicators. Indonesia disorot di setiap tabel dan grafik.</p>
<section class="panel">
  <div class="panel-head"><h2>${esc(active.label)}, 2024</h2></div>
  <div class="tabs tabs-wrap" role="tablist">${buttons}</div>
  <div id="compare-chart">${compareBars(rows)}</div>
  <p class="note">Pilih indikator di atas untuk mengganti grafik. Angka Indonesia selalu ditandai tebal.</p>
  ${sourceNote('wdi')}
</section>
<section class="panel">
  <h2>PDB per kapita 2015–2024, indeks (2015 = 100)</h2>
  ${multiLineChart(indexLines, { unit: 'indeks, 2015 = 100', years: a.gdpPcYears })}
  <p class="note">Vietnam naik paling cepat (+83% sejak 2015), disusul Singapura (+71%). Indonesia naik 50% — dari US$3.288 menjadi US$4.925 per kapita. Indeks dipakai agar keenam negara muat dalam satu grafik meski levelnya sangat berbeda.</p>
  ${sourceNote('wdi')}
</section>
<section class="panel">
  <h2>Tabel perbandingan lengkap, 2024</h2>
  <p><label class="search-label">Cari indikator: <input type="search" id="compare-search" placeholder="mis. harapan hidup" aria-label="Cari indikator"></label></p>
  <div id="compare-table">${dataTable(
    ['Indikator', ...a.countries.map((c) => c.name)],
    tableRows,
  )}</div>
  <p><button type="button" class="btn" id="download-compare-csv">Unduh tabel sebagai CSV</button></p>
  ${sourceNote('wdi')}
</section>
<section class="panel">
  <h2>Yang bisa dibaca dari angka-angka ini</h2>
  <ul class="notes">${a.insights.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
  ${sourceNote('wdi')}
</section>`;
}

// ---- Sources ---------------------------------------------------------------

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
  <h2>Kode indikator World Bank (WDI)</h2>
  <p>Semua seri Indonesia dan perbandingan ASEAN memakai indikator berikut (api.worldbank.org, diakses 27–28 November 2026):</p>
  ${dataTable(
    ['Kode', 'Indikator'],
    [
      ['SP.POP.TOTL', 'Jumlah penduduk'],
      ['NY.GDP.MKTP.CD', 'PDB nominal (US$ berjalan)'],
      ['NY.GDP.PCAP.CD', 'PDB per kapita (US$ berjalan)'],
      ['NY.GDP.MKTP.PP.CD', 'PDB, paritas daya beli (PPP)'],
      ['NY.GNP.PCAP.PP.CD', 'PNB per kapita (PPP)'],
      ['NY.GDP.MKTP.KD.ZG', 'Pertumbuhan PDB tahunan (%)'],
      ['FP.CPI.TOTL.ZG', 'Inflasi, harga konsumen (%)'],
      ['SP.DYN.LE00.IN', 'Harapan hidup saat lahir (tahun)'],
      ['IT.NET.USER.ZS', 'Pengguna internet (% penduduk)'],
      ['NE.EXP.GNFS.ZS', 'Ekspor barang & jasa (% PDB)'],
      ['NE.IMP.GNFS.ZS', 'Impor barang & jasa (% PDB)'],
      ['BX.KLT.DINV.CD.WD', 'Investasi asing langsung masuk (US$)'],
      ['SL.UEM.TOTL.ZS', 'Pengangguran, model ILO (% angkatan kerja)'],
      ['SP.DYN.TFRT.IN', 'Angka kelahiran total'],
      ['SP.URB.TOTL.IN.ZS', 'Penduduk perkotaan (% total)'],
      ['SH.DYN.MORT', 'Kematian balita (per 1.000 kelahiran)'],
      ['SP.POP.1564.TO.ZS', 'Penduduk usia kerja 15–64 tahun (% total)'],
    ],
  )}
</section>
<section class="panel">
  <h2>Catatan metodologi</h2>
  <ul class="notes">
    <li>Angka penduduk, PDB, inflasi, perdagangan, dan investasi memakai seri tahunan World Bank World Development Indicators untuk Indonesia, 2010–2024, diakses 27–28 November 2026.</li>
    <li>Angka kemiskinan memakai Survei Sosial Ekonomi Nasional (Susenas) BPS; angka ketenagakerjaan memakai Survei Angkatan Kerja Nasional (Sakernas) BPS.</li>
    <li>Jumlah penduduk menurut provinsi memakai publikasi BPS pertengahan 2024 (total nasional BPS 281,6 juta jiwa); angka nasional 2024 memakai WDI (283,5 juta jiwa) sehingga total provinsi tidak sama persis dengan total nasional karena perbedaan metode dan waktu pencatatan. Kepadatan di Pulau Jawa memakai data BPS 2024 yang dirangkum Databoks.</li>
    <li>Nilai perdagangan dalam dolar AS dihitung dari pangsa terhadap PDB dan PDB nominal 2024 (US$1.396,3 miliar).</li>
    <li>Perbandingan ASEAN memakai nilai 2024 dari WDI untuk keenam negara. Pengangguran memakai pemodelan ILO Bank Dunia, bukan angka survei nasional — lihat catatan di halaman Tenaga Kerja.</li>
    <li>Grafik indeks PDB per kapita memakai 2015 = 100 agar negara dengan level berbeda (Singapura US$94.897 vs Filipina US$3.985) bisa dibandingkan dalam satu grafik.</li>
    <li>Semua angka diverifikasi terhadap sumbernya sebelum dimuat; tanggal akses terakhir: 28 November 2026.</li>
  </ul>
</section>
<section class="panel">
  <h2>Tentang portal ini</h2>
  <p>NusaStat adalah portal statistik karya orisinal yang menyajikan angka resmi Indonesia dalam satu tempat: indikator utama, grafik tren lima belas tahun, tabel provinsi, perbandingan dengan lima negara tetangga, dan rilis terbaru. Situs ini berjalan sepenuhnya dari berkas statisnya sendiri, tanpa mengambil data dari jaringan.</p>
</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke beranda</a>.</p>`;
}
