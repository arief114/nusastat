// Comparison data for the "Perbandingan" page: Indonesia against five
// regional peers (Vietnam, Thailand, Malaysia, Philippines, Singapore).
//
// Every figure was read live from the World Bank, World Development
// Indicators (api.worldbank.org) on 28 November 2026. All comparison-table
// values are for 2024; the GDP-per-capita series runs 2015-2024. Money
// values are stored in US$ billions where the label says so, to keep the
// file small; the views format them.

export const COUNTRIES = [
  { code: 'IDN', name: 'Indonesia', color: '#0f766e' },
  { code: 'VNM', name: 'Vietnam', color: '#d97706' },
  { code: 'THA', name: 'Thailand', color: '#1d4ed8' },
  { code: 'MYS', name: 'Malaysia', color: '#7c3aed' },
  { code: 'PHL', name: 'Filipina', color: '#e11d48' },
  { code: 'SGP', name: 'Singapura', color: '#0891b2' },
];

// One row per indicator. `values` maps country code to the 2024 value;
// `fmt` names the formatter the views use ('jt' = millions of people,
// 'usdM' = US$ billions, 'usd' = US$ per person, 'pct' = percent,
// 'thn' = years, 'anak' = children per woman, 'per1000' = per 1,000 births).
export const COMPARE_2024 = [
  {
    id: 'population',
    label: 'Jumlah penduduk',
    fmt: 'jt',
    values: { IDN: 283487931, VNM: 100987686, THA: 71668011, MYS: 35557673, PHL: 115843670, SGP: 6036860 },
  },
  {
    id: 'gdp',
    label: 'PDB (nominal)',
    fmt: 'usdM',
    values: { IDN: 1396.3, VNM: 476.32, THA: 529.39, MYS: 422.23, PHL: 461.67, SGP: 572.88 },
  },
  {
    id: 'gdp_pc',
    label: 'PDB per kapita',
    fmt: 'usd',
    values: { IDN: 4925.44, VNM: 4716.66, THA: 7386.64, MYS: 11874.43, PHL: 3985.29, SGP: 94896.56 },
  },
  {
    id: 'gdp_ppp',
    label: 'PDB (PPP)',
    fmt: 'usdM',
    values: { IDN: 4669.75, VNM: 1654.98, THA: 1785.19, MYS: 1380.9, PHL: 1368.55, SGP: 924.61 },
  },
  {
    id: 'gni_pc_ppp',
    label: 'PNB per kapita (PPP)',
    fmt: 'usd',
    values: { IDN: 16050, VNM: 15850, THA: 24110, MYS: 37510, PHL: 13350, SGP: 126630 },
  },
  {
    id: 'growth',
    label: 'Pertumbuhan PDB',
    fmt: 'pct',
    values: { IDN: 5.03, VNM: 7.04, THA: 2.95, MYS: 5.11, PHL: 5.71, SGP: 5.34 },
  },
  {
    id: 'inflation',
    label: 'Inflasi (IHK)',
    fmt: 'pct',
    values: { IDN: 2.18, VNM: 3.62, THA: 0.4, MYS: 1.83, PHL: 3.21, SGP: 2.39 },
  },
  {
    id: 'lifeexp',
    label: 'Harapan hidup saat lahir',
    fmt: 'thn',
    values: { IDN: 71.29, VNM: 74.74, THA: 76.56, MYS: 76.82, PHL: 69.95, SGP: 83.35 },
  },
  {
    id: 'internet',
    label: 'Pengguna internet',
    fmt: 'pct',
    values: { IDN: 72.78, VNM: 84.15, THA: 90.87, MYS: 98.02, PHL: 67.26, SGP: 94.38 },
  },
  {
    id: 'exports_pct',
    label: 'Ekspor barang & jasa',
    fmt: 'pctPdb',
    values: { IDN: 22.31, VNM: 90.17, THA: 69.67, MYS: 71.34, PHL: 25.74, SGP: 174.66 },
  },
  {
    id: 'imports_pct',
    label: 'Impor barang & jasa',
    fmt: 'pctPdb',
    values: { IDN: 20.5, VNM: 83.72, THA: 66.05, MYS: 66.02, PHL: 40.13, SGP: 138.64 },
  },
  {
    id: 'fdi',
    label: 'FDI masuk',
    fmt: 'usdM',
    values: { IDN: 24.28, VNM: 20.17, THA: 14.3, MYS: 17.72, PHL: 9.4, SGP: 135.08 },
  },
  {
    id: 'unemp_ilo',
    label: 'Pengangguran (model ILO)',
    fmt: 'pct',
    values: { IDN: 3.3, VNM: 1.6, THA: 0.78, MYS: 3.85, PHL: 2.2, SGP: 2.74 },
  },
  {
    id: 'fertility',
    label: 'Angka kelahiran total',
    fmt: 'anak',
    values: { IDN: 2.12, VNM: 1.9, THA: 1.2, MYS: 1.54, PHL: 1.89, SGP: 0.97 },
  },
  {
    id: 'urban',
    label: 'Penduduk perkotaan',
    fmt: 'pct',
    values: { IDN: 58.75, VNM: 38.49, THA: 61.87, MYS: 76.92, PHL: 55.45, SGP: 100 },
  },
  {
    id: 'u5mort',
    label: 'Kematian balita',
    fmt: 'per1000',
    values: { IDN: 17.7, VNM: 17.3, THA: 9.0, MYS: 8.3, PHL: 26.5, SGP: 2.7 },
  },
];

// GDP per capita, 2015-2024, current US$ (World Bank WDI). The views turn
// these into an index (2015 = 100) so the six countries can be compared on
// one chart despite Singapore's much higher level.
export const GDP_PC_SERIES = {
  IDN: [3288.22, 3521.47, 3798.88, 3860.95, 4106.95, 3853.7, 4287.17, 4730.83, 4876.3, 4925.44],
  VNM: [2577.57, 2735.06, 2956.11, 3222.31, 3440.9, 3534.04, 3704.19, 4147.7, 4322.83, 4716.66],
  THA: [5688.85, 5833.58, 6413.09, 7099.78, 7605.7, 6983.03, 7055.19, 6910.01, 7210.54, 7386.64],
  MYS: [9648.68, 9476.53, 9862.55, 10901.8, 10920.19, 9957.53, 10903.1, 11754.57, 11386.04, 11874.43],
  PHL: [2909.86, 2985.2, 3038.12, 3168.51, 3400.79, 3227.58, 3484.39, 3548.07, 3804.08, 3985.29],
  SGP: [55645.61, 57204.03, 61436.13, 67032.82, 66068.7, 61772.5, 80884.86, 91227.7, 86382.59, 94896.56],
};
export const GDP_PC_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// What the table says, in plain words. Every claim here is a reading of
// the table above — no outside numbers.
export const INSIGHTS = [
  'Indonesia punya penduduk terbanyak (283,5 juta jiwa) dan PDB nominal terbesar (US$1.396,3 miliar) di antara enam negara ini — tapi PDB per kapitanya (US$4.925) hanya kelima, di atas Filipina dan sedikit di atas Vietnam.',
  'Vietnam tumbuh paling cepat pada 2024 (7,04%) dan PDB per kapitanya naik 83% sejak 2015 — laju kejar tertinggi di kawasan. Pada 2015 selisihnya dengan Indonesia US$711; pada 2024 tinggal US$209.',
  'Singapura jauh di depan soal kemakmuran: PDB per kapita US$94.897 (19 kali Indonesia), harapan hidup 83,35 tahun, dan FDI masuk US$135,08 miliar — lebih dari lima kali Indonesia.',
  'Indonesia termasuk yang paling sedikit bergantung pada perdagangan: ekspor hanya 22,31% dari PDB, jauh di bawah Vietnam (90,17%) dan Singapura (174,66%). Sebaliknya, pasar domestiknya yang besar menopang pertumbuhan.',
  'Soal konektivitas, Indonesia masih tertinggal: pengguna internet 72,78%, di bawah Malaysia (98,02%), Singapura (94,38%), Thailand (90,87%), dan Vietnam (84,15%).',
  'Harapan hidup Indonesia 71,29 tahun — kedua terendah setelah Filipina (69,95 tahun) — dan kematian balita 17,7 per 1.000 kelahiran, jauh di atas Malaysia (8,3) dan Singapura (2,7).',
];
