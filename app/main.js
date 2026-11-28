// NusaStat v2 router: hash routes for each section of the portal.
//
//   #/                home: headlines, chart tabs, ASEAN teaser, sectors
//   #/ekonomi         economy: growth, inflation, FDI, trade, tables, CSV
//   #/penduduk        population: trend, life expectancy, internet, provinces
//   #/tenaga-kerja    labour and welfare: unemployment, poverty
//   #/perbandingan    ASEAN comparison: 16 indicators, indexed chart, table
//   #/sumber          sources and methodology
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  SERIES,
  HEADLINES,
  SECTORS_2024,
  TRADE_2024,
  PROVINCES_2024,
  JAVA_DENSITY_2024,
  DEMOGRAPHY,
  LABOUR,
  RELEASES,
  SOURCES,
} from './data.js';
import { COUNTRIES, COMPARE_2024, GDP_PC_SERIES, GDP_PC_YEARS, INSIGHTS } from './asean.js';
import { home, economy, population, labour, asean, sources, missing, formatCompare } from './views.js';
import { compareBars, barChart, lineChart, hbarChart, fmt } from './charts.js';

const app = document.getElementById('app');
const data = {
  series: SERIES,
  headlines: HEADLINES,
  sectors: SECTORS_2024,
  trade: TRADE_2024,
  provinces: PROVINCES_2024,
  javaDensity: JAVA_DENSITY_2024,
  demography: DEMOGRAPHY,
  labour: LABOUR,
  releases: RELEASES,
  sources: SOURCES,
  asean: { countries: COUNTRIES, compare: COMPARE_2024, gdpPcSeries: GDP_PC_SERIES, gdpPcYears: GDP_PC_YEARS, insights: INSIGHTS },
};

let homeChart = 'penduduk';
let aseanIndicator = 'gdp_pc';

function bindHomeControls() {
  document.querySelectorAll('.tab[data-chart]').forEach((button) => {
    button.addEventListener('click', () => {
      homeChart = button.dataset.chart;
      document.querySelectorAll('.tab[data-chart]').forEach((b) => b.classList.toggle('active', b === button));
      const titles = {
        penduduk: 'Jumlah penduduk 2010–2024',
        pdbkapita: 'PDB per kapita 2010–2024',
        tumbuh: 'Pertumbuhan PDB 2010–2024',
        inflasi: 'Inflasi 2010–2024',
      };
      const head = document.querySelector('.panel-head h2');
      if (head) head.textContent = titles[homeChart];
      const holder = document.getElementById('home-chart');
      if (!holder) return;
      if (homeChart === 'penduduk') {
        holder.innerHTML = barChart(SERIES.population.values, { unit: 'jiwa', valueFmt: (v) => `${fmt(v / 1e6, 1)} jt`, tickFmt: (v) => `${fmt(v / 1e6, 0)} jt` });
      } else if (homeChart === 'pdbkapita') {
        holder.innerHTML = lineChart(SERIES.gdpPerCapita.values, { unit: 'US$', valueFmt: (v) => `US$${fmt(v, 0)}` });
      } else {
        const series = homeChart === 'tumbuh' ? SERIES.gdpGrowth : SERIES.inflation;
        holder.innerHTML = lineChart(series.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` });
      }
    });
  });
}

function bindAseanControls() {
  document.querySelectorAll('.tab[data-indicator]').forEach((button) => {
    button.addEventListener('click', () => {
      aseanIndicator = button.dataset.indicator;
      document.querySelectorAll('.tab[data-indicator]').forEach((b) => b.classList.toggle('active', b === button));
      const active = COMPARE_2024.find((r) => r.id === aseanIndicator);
      if (!active) return;
      const head = document.querySelector('.panel-head h2');
      if (head) head.textContent = `${active.label}, 2024`;
      const holder = document.getElementById('compare-chart');
      if (!holder) return;
      const rows = COUNTRIES.map((c) => ({
        code: c.code,
        name: c.name,
        color: c.color,
        value: active.values[c.code],
        label: formatCompare(active.values[c.code], active.fmt, true),
        highlight: c.code === 'IDN',
      }));
      holder.innerHTML = compareBars(rows);
    });
  });
}

function bindCompareSearch() {
  const input = document.getElementById('compare-search');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const table = document.querySelector('#compare-table table');
    if (!table) return;
    table.querySelectorAll('tbody tr').forEach((tr) => {
      const label = tr.querySelector('td')?.textContent.toLowerCase() ?? '';
      tr.style.display = label.includes(q) ? '' : 'none';
    });
  });
}

function bindProvinceSearch() {
  const input = document.getElementById('province-search');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const rows = PROVINCES_2024.filter((p) => p.name.toLowerCase().includes(q));
    const chart = document.getElementById('province-chart');
    const table = document.getElementById('province-table');
    if (chart) chart.innerHTML = rows.length ? hbarChart(rows) : '<p class="note">Tidak ada provinsi yang cocok.</p>';
    if (table) {
      table.innerHTML = rows.length
        ? `<div class="table-wrap"><table><thead><tr><th>#</th><th>Provinsi</th><th>Penduduk</th><th>Pangsa nasional</th></tr></thead><tbody>${rows
            .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${fmt(p.population / 1e6, 1)} jt</td><td>${fmt(p.share, 1)}%</td></tr>`)
            .join('')}</tbody></table></div>`
        : '<p class="note">Tidak ada provinsi yang cocok.</p>';
    }
  });
}

function downloadCsv(filename, lines) {
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function bindCsvDownload() {
  const button = document.getElementById('download-csv');
  if (!button) return;
  button.addEventListener('click', () => {
    const lines = ['Tahun,PDB per kapita (US$),Pertumbuhan PDB (%),Inflasi (%),Ekspor (% PDB),FDI masuk (US$ miliar)'];
    SERIES.gdpPerCapita.values.forEach((row) => {
      const growth = SERIES.gdpGrowth.values.find((g) => g.year === row.year).value;
      const inflation = SERIES.inflation.values.find((g) => g.year === row.year).value;
      const exportsShare = SERIES.exportsShare.values.find((g) => g.year === row.year).value;
      const fdi = SERIES.fdi.values.find((g) => g.year === row.year).value;
      lines.push(`${row.year},${row.value},${growth},${inflation},${exportsShare},${fdi}`);
    });
    downloadCsv('indonesia-pdb-2010-2024.csv', lines);
  });
}

function bindCompareCsv() {
  const button = document.getElementById('download-compare-csv');
  if (!button) return;
  button.addEventListener('click', () => {
    const lines = [['Indikator', ...COUNTRIES.map((c) => c.name)].join(',')];
    COMPARE_2024.forEach((r) => {
      lines.push([`"${r.label}"`, ...COUNTRIES.map((c) => r.values[c.code])].join(','));
    });
    downloadCsv('asean-perbandingan-2024.csv', lines);
  });
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  let html;
  let title;
  if (route === '' || route === undefined) {
    html = home(data, homeChart);
    title = 'NusaStat — Portal Statistik Indonesia';
  } else if (route === 'ekonomi') {
    html = economy(data);
    title = 'Ekonomi | NusaStat';
  } else if (route === 'penduduk') {
    html = population(data);
    title = 'Penduduk | NusaStat';
  } else if (route === 'tenaga-kerja') {
    html = labour(data);
    title = 'Tenaga Kerja & Kesejahteraan | NusaStat';
  } else if (route === 'perbandingan') {
    html = asean(data, aseanIndicator);
    title = 'Perbandingan ASEAN | NusaStat';
  } else if (route === 'sumber') {
    html = sources(data);
    title = 'Sumber & Metodologi | NusaStat';
  } else {
    html = missing();
    title = 'Tidak ditemukan | NusaStat';
  }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#/${route}` || (route === '' && href === '#/'));
  });
  bindHomeControls();
  bindAseanControls();
  bindCompareSearch();
  bindProvinceSearch();
  bindCsvDownload();
  bindCompareCsv();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
