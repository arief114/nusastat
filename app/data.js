// Data for NusaStat, the Indonesia national statistics portal.
//
// Every figure below was verified on 27 November 2026 against a live
// source before it was written in. Two sources only:
//   - World Bank, World Development Indicators (WDI), country IDN,
//     read from api.worldbank.org on 27 Nov 2026.
//   - Badan Pusat Statistik (BPS), via its published releases as reported
//     in the Indonesian press on 27 Nov 2026 (Susenas, Sakernas).
// The "source" field on each series names which one. Years are calendar
// years unless a month is given. Values are stored as plain numbers so the
// views can format them; nothing here is fetched at run time.

export const SOURCES = [
  {
    id: 'wdi',
    name: 'World Bank — World Development Indicators',
    note: 'Indikator untuk Indonesia (IDN), diakses 27 November 2026 melalui api.worldbank.org. Seri tahunan 2015–2024.',
  },
  {
    id: 'bps',
    name: 'Badan Pusat Statistik (BPS)',
    note: 'Rilis resmi: Susenas Maret dan September 2025 (kemiskinan), Sakernas Februari, Agustus dan November 2025 (ketenagakerjaan), serta publikasi jumlah penduduk menurut provinsi 2024.',
  },
];

// 2015-2024 annual series (World Bank WDI).
export const SERIES = {
  population: {
    label: 'Jumlah penduduk',
    unit: 'jiwa',
    source: 'wdi',
    values: [
      { year: 2015, value: 261799249 },
      { year: 2016, value: 264627418 },
      { year: 2017, value: 267346658 },
      { year: 2018, value: 269951846 },
      { year: 2019, value: 272489381 },
      { year: 2020, value: 274814866 },
      { year: 2021, value: 276758053 },
      { year: 2022, value: 278830529 },
      { year: 2023, value: 281190067 },
      { year: 2024, value: 283487931 },
    ],
  },
  gdpGrowth: {
    label: 'Pertumbuhan PDB',
    unit: '% per tahun',
    source: 'wdi',
    values: [
      { year: 2015, value: 4.88 },
      { year: 2016, value: 5.03 },
      { year: 2017, value: 5.07 },
      { year: 2018, value: 5.17 },
      { year: 2019, value: 5.02 },
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.7 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
    ],
  },
  inflation: {
    label: 'Inflasi (IHK)',
    unit: '% per tahun',
    source: 'wdi',
    values: [
      { year: 2015, value: 6.36 },
      { year: 2016, value: 3.53 },
      { year: 2017, value: 3.81 },
      { year: 2018, value: 3.2 },
      { year: 2019, value: 3.03 },
      { year: 2020, value: 1.92 },
      { year: 2021, value: 1.56 },
      { year: 2022, value: 4.21 },
      { year: 2023, value: 3.67 },
      { year: 2024, value: 2.18 },
    ],
  },
  gdpPerCapita: {
    label: 'PDB per kapita',
    unit: 'US$',
    source: 'wdi',
    values: [
      { year: 2015, value: 3288.22 },
      { year: 2016, value: 3521.47 },
      { year: 2017, value: 3798.88 },
      { year: 2018, value: 3860.95 },
      { year: 2019, value: 4106.95 },
      { year: 2020, value: 3853.7 },
      { year: 2021, value: 4287.17 },
      { year: 2022, value: 4730.83 },
      { year: 2023, value: 4876.3 },
      { year: 2024, value: 4925.44 },
    ],
  },
};

// Headline indicators shown on the home page.
export const HEADLINES = [
  {
    id: 'penduduk',
    label: 'Jumlah penduduk',
    value: '283,5 jt',
    detail: 'jiwa, 2024',
    change: '+0,82% dari 2023',
    route: '#/penduduk',
    source: 'wdi',
  },
  {
    id: 'pdb',
    label: 'PDB',
    value: 'US$1.396 M',
    detail: 'miliar, 2024',
    change: 'US$4.925 per kapita',
    route: '#/ekonomi',
    source: 'wdi',
  },
  {
    id: 'tumbuh',
    label: 'Pertumbuhan ekonomi',
    value: '5,03%',
    detail: '2024, year-on-year',
    change: '5,05% pada 2023',
    route: '#/ekonomi',
    source: 'wdi',
  },
  {
    id: 'inflasi',
    label: 'Inflasi',
    value: '2,18%',
    detail: '2024, IHK tahunan',
    change: 'turun dari 3,67% (2023)',
    route: '#/ekonomi',
    source: 'wdi',
  },
  {
    id: 'tpt',
    label: 'Pengangguran terbuka',
    value: '4,74%',
    detail: 'November 2025',
    change: '7,35 jt orang menganggur',
    route: '#/tenaga-kerja',
    source: 'bps',
  },
  {
    id: 'miskin',
    label: 'Penduduk miskin',
    value: '8,25%',
    detail: 'September 2025',
    change: '23,36 jt orang',
    route: '#/tenaga-kerja',
    source: 'bps',
  },
];

// 2024 sector shares of GDP, value added (World Bank WDI). The remainder
// (~4,3%) is pajak atas produk dikurangi subsidi.
export const SECTORS_2024 = [
  { name: 'Jasa', share: 43.77 },
  { name: 'Industri', share: 39.32 },
  { name: 'Pertanian, kehutanan & perikanan', share: 12.61 },
  { name: 'Pajak atas produk (neto)', share: 4.3 },
];

// Trade, 2024 (World Bank WDI, % of GDP).
export const TRADE_2024 = {
  exportsShare: 22.31,
  importsShare: 20.5,
  exportsUsd: 311.5,
  importsUsd: 286.2,
};

// Population by province, 2024 (BPS, pertengahan 2024), top 10.
export const PROVINCES_2024 = [
  { name: 'Jawa Barat', population: 50350000, share: 17.9 },
  { name: 'Jawa Timur', population: 41810000, share: 14.8 },
  { name: 'Jawa Tengah', population: 37890000, share: 13.5 },
  { name: 'Sumatera Utara', population: 15590000, share: 5.5 },
  { name: 'Banten', population: 12430000, share: 4.4 },
  { name: 'DKI Jakarta', population: 10680000, share: 3.8 },
  { name: 'Sulawesi Selatan', population: 9460000, share: 3.4 },
  { name: 'Lampung', population: 9420000, share: 3.3 },
  { name: 'Sumatera Selatan', population: 8840000, share: 3.1 },
  { name: 'Riau', population: 6730000, share: 2.4 },
];

// Demography, 2024 (World Bank WDI unless noted).
export const DEMOGRAPHY = [
  { label: 'Harapan hidup saat lahir', value: '71,3 tahun', note: '2024, WDI' },
  { label: 'Angka kelahiran total', value: '2,12 anak per perempuan', note: '2024, WDI' },
  { label: 'Penduduk perkotaan', value: '58,75%', note: '2024, WDI' },
  { label: 'Penduduk di Pulau Jawa', value: '55,93%', note: 'Semester I 2024, Dukcapil' },
  { label: 'Kematian balita', value: '17,7 per 1.000 kelahiran', note: '2024, WDI' },
  { label: 'Melek huruf dewasa', value: '96%', note: '2020, WDI' },
];

// Labour and welfare (BPS).
export const LABOUR = {
  labourForce: { label: 'Angkatan kerja', value: '155,27 jt orang', period: 'November 2025' },
  employed: { label: 'Penduduk bekerja', value: '147,91 jt orang', period: 'November 2025' },
  unemployed: { label: 'Penganggur', value: '7,35 jt orang', period: 'November 2025' },
  tptSeries: [
    { period: '2024', value: 4.82 },
    { period: 'Feb 2025', value: 4.76 },
    { period: 'Agu 2025', value: 4.85 },
    { period: 'Nov 2025', value: 4.74 },
  ],
  tptNote: 'Tingkat Pengangguran Terbuka (TPT), Sakernas BPS.',
  poverty: [
    { period: 'Mar 2024', value: 9.03 },
    { period: 'Sep 2024', value: 8.57 },
    { period: 'Mar 2025', value: 8.47 },
    { period: 'Sep 2025', value: 8.25 },
  ],
  povertyLine: { label: 'Garis kemiskinan', value: 'Rp641.443', period: 'per kapita per bulan, Sep 2025' },
  gini: { label: 'Rasio gini', value: '0,363', period: 'Sep 2025, dari 0,375 pada Mar 2025' },
  povertyNote: 'Persentase penduduk miskin, Susenas BPS. Jumlah penduduk miskin September 2025: 23,36 juta orang.',
};

// Latest releases, in the order a statistics office would list them.
export const RELEASES = [
  {
    date: 'Nov 2025',
    title: 'Keadaan Ketenagakerjaan Indonesia November 2025',
    text: 'Tingkat Pengangguran Terbuka 4,74 persen; penduduk bekerja 147,91 juta orang dari angkatan kerja 155,27 juta orang.',
    route: '#/tenaga-kerja',
  },
  {
    date: 'Sep 2025',
    title: 'Profil Kemiskinan di Indonesia September 2025',
    text: 'Penduduk miskin 8,25 persen (23,36 juta orang), turun dari 8,47 persen pada Maret 2025; rasio gini 0,363.',
    route: '#/tenaga-kerja',
  },
  {
    date: '2024',
    title: 'Penduduk Indonesia 2024: 283,5 juta jiwa',
    text: 'Jumlah penduduk naik 2,30 juta jiwa dari 2023; 55,93 persen tinggal di Pulau Jawa.',
    route: '#/penduduk',
  },
  {
    date: '2024',
    title: 'Pertumbuhan Ekonomi Indonesia 2024',
    text: 'PDB tumbuh 5,03 persen; PDB per kapita US$4.925; inflasi 2,18 persen.',
    route: '#/ekonomi',
  },
];
