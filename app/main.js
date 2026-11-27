// NusaStat router: hash routes for each section of the portal.
//
//   #/                home: headlines, chart tabs, sectors, releases
//   #/ekonomi         economy: growth, inflation, trade, tables, CSV download
//   #/penduduk        population: trend, province table with live search
//   #/tenaga-kerja    labour and welfare: unemployment, poverty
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
  DEMOGRAPHY,
  LABOUR,
  RELEASES,
  SOURCES,
} from './data.js';
import { home, economy, population, labour, sources, missing, barChart, lineChart, hbarChart, fmt } from './views.js';

const app = document.getElementById('app');
const data = {
  series: SERIES,
  headlines: HEADLINES,
  sectors: SECTORS_2024,
  trade: TRADE_2024,
  provinces: PROVINCES_2024,
  demography: DEMOGRAPHY,
  labour: LABOUR,
  releases: RELEASES,
  sources: SOURCES,
};

let homeChart = 'penduduk';

function bindHomeControls() {
  document.querySelectorAll('.tab[data-chart]').forEach((button) => {
    button.addEventListener('click', () => {
      homeChart = button.dataset.chart;
      document.querySelectorAll('.tab[data-chart]').forEach((b) => b.classList.toggle('active', b === button));
      const titles = { penduduk: 'Jumlah penduduk 2015–2024', tumbuh: 'Pertumbuhan PDB 2015–2024', inflasi: 'Inflasi 2015–2024' };
      const head = document.querySelector('.panel-head h2');
      if (head) head.textContent = titles[homeChart];
      const holder = document.getElementById('home-chart');
      if (!holder) return;
      if (homeChart === 'penduduk') {
        holder.innerHTML = barChart(SERIES.population.values, { unit: 'jiwa', valueFmt: (v) => `${fmt(v / 1e6, 1)} jt`, tickFmt: (v) => `${fmt(v / 1e6, 0)} jt` });
      } else {
        const series = homeChart === 'tumbuh' ? SERIES.gdpGrowth : SERIES.inflation;
        holder.innerHTML = lineChart(series.values, { unit: '% per tahun', valueFmt: (v) => `${fmt(v, 2)}%` });
      }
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

function bindCsvDownload() {
  const button = document.getElementById('download-csv');
  if (!button) return;
  button.addEventListener('click', () => {
    const lines = ['Tahun,PDB per kapita (US$),Pertumbuhan PDB (%),Inflasi (%)'];
    SERIES.gdpPerCapita.values.forEach((row) => {
      const growth = SERIES.gdpGrowth.values.find((g) => g.year === row.year).value;
      const inflation = SERIES.inflation.values.find((g) => g.year === row.year).value;
      lines.push(`${row.year},${row.value},${growth},${inflation}`);
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indonesia-pdb-2015-2024.csv';
    a.click();
    URL.revokeObjectURL(url);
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
  bindProvinceSearch();
  bindCsvDownload();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
