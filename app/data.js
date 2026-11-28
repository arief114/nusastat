// Data for NusaStat v2, the Indonesia national statistics portal.
//
// Every figure below was verified on 28 November 2026 against a live source
// before it was written in. Three sources only:
//   - World Bank, World Development Indicators (WDI), country IDN,
//     read from api.worldbank.org on 27-28 Nov 2026. Annual series 2010-2024.
//   - Badan Pusat Statistik (BPS), via its published releases as reported
//     in the Indonesian press (Susenas, Sakernas, publikasi penduduk 2024).
//   - Ditjen Dukcapil Kemendagri, Data Kependudukan Bersih Semester I 2024
//     (share of population living on Java, 55,93%).
// The "source" field on each series names which one. Years are calendar
// years unless a month is given. Values are stored as plain numbers so the
// views can format them; nothing here is fetched at run time.

export const SOURCES = [
  {
    id: 'wdi',
    name: 'World Bank — World Development Indicators',
    note: 'Indikator untuk Indonesia (IDN), diakses 27-28 November 2026 melalui api.worldbank.org. Seri tahunan 2010-2024. Kode indikator dicantumkan di halaman Sumber.',
  },
  {
    id: 'bps',
    name: 'Badan Pusat Statistik (BPS)',
    note: 'Rilis resmi: Susenas Maret dan September 2025 (kemiskinan), Sakernas Februari, Agustus dan November 2025 (ketenagakerjaan), serta publikasi jumlah penduduk menurut provinsi 2024.',
  },
  {
    id: 'dukcapil',
    name: 'Ditjen Dukcapil Kemendagri',
    note: 'Data Kependudukan Bersih (DKB) Semester I Tahun 2024: penduduk Indonesia 282.477.584 jiwa; 55,93 persen tinggal di Pulau Jawa.',
  },
];

// 2010-2024 annual series (World Bank WDI).
export const SERIES = {
  population: {
    label: 'Jumlah penduduk',
    unit: 'jiwa',
    source: 'wdi',
    values: [
      { year: 2010, value: 246305322 },
      { year: 2011, value: 249470032 },
      { year: 2012, value: 252698525 },
      { year: 2013, value: 255852467 },
      { year: 2014, value: 258877399 },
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
      { year: 2010, value: 6.22 },
      { year: 2011, value: 6.17 },
      { year: 2012, value: 6.03 },
      { year: 2013, value: 5.56 },
      { year: 2014, value: 5.01 },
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
      { year: 2010, value: 5.13 },
      { year: 2011, value: 5.36 },
      { year: 2012, value: 4.28 },
      { year: 2013, value: 6.41 },
      { year: 2014, value: 6.39 },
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
      { year: 2010, value: 3065.68 },
      { year: 2011, value: 3579.46 },
      { year: 2012, value: 3632.27 },
      { year: 2013, value: 3566.6 },
      { year: 2014, value: 3441.07 },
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
  lifeExpectancy: {
    label: 'Harapan hidup saat lahir',
    unit: 'tahun',
    source: 'wdi',
    values: [
      { year: 2010, value: 68.36 },
      { year: 2011, value: 68.63 },
      { year: 2012, value: 68.86 },
      { year: 2013, value: 69.06 },
      { year: 2014, value: 69.29 },
      { year: 2015, value: 69.52 },
      { year: 2016, value: 69.73 },
      { year: 2017, value: 69.95 },
      { year: 2018, value: 70.08 },
      { year: 2019, value: 70.35 },
      { year: 2020, value: 68.82 },
      { year: 2021, value: 67.45 },
      { year: 2022, value: 70.92 },
      { year: 2023, value: 71.15 },
      { year: 2024, value: 71.29 },
    ],
  },
  internetUsers: {
    label: 'Pengguna internet',
    unit: '% penduduk',
    source: 'wdi',
    values: [
      { year: 2010, value: 10.92 },
      { year: 2011, value: 12.28 },
      { year: 2012, value: 14.52 },
      { year: 2013, value: 14.94 },
      { year: 2014, value: 17.14 },
      { year: 2015, value: 22.06 },
      { year: 2016, value: 25.45 },
      { year: 2017, value: 32.34 },
      { year: 2018, value: 39.9 },
      { year: 2019, value: 47.69 },
      { year: 2020, value: 53.73 },
      { year: 2021, value: 62.1 },
      { year: 2022, value: 66.48 },
      { year: 2023, value: 69.21 },
      { year: 2024, value: 72.78 },
    ],
  },
  exportsShare: {
    label: 'Ekspor barang & jasa',
    unit: '% dari PDB',
    source: 'wdi',
    values: [
      { year: 2010, value: 24.3 },
      { year: 2011, value: 26.33 },
      { year: 2012, value: 24.59 },
      { year: 2013, value: 23.92 },
      { year: 2014, value: 23.67 },
      { year: 2015, value: 21.16 },
      { year: 2016, value: 19.09 },
      { year: 2017, value: 20.18 },
      { year: 2018, value: 21.0 },
      { year: 2019, value: 18.59 },
      { year: 2020, value: 17.33 },
      { year: 2021, value: 21.42 },
      { year: 2022, value: 24.5 },
      { year: 2023, value: 21.81 },
      { year: 2024, value: 22.31 },
    ],
  },
  fdi: {
    label: 'Investasi asing langsung masuk (FDI)',
    unit: 'US$ miliar',
    source: 'wdi',
    values: [
      { year: 2010, value: 15.29 },
      { year: 2011, value: 20.56 },
      { year: 2012, value: 21.2 },
      { year: 2013, value: 23.28 },
      { year: 2014, value: 25.12 },
      { year: 2015, value: 19.78 },
      { year: 2016, value: 4.54 },
      { year: 2017, value: 20.51 },
      { year: 2018, value: 18.91 },
      { year: 2019, value: 24.99 },
      { year: 2020, value: 19.18 },
      { year: 2021, value: 21.21 },
      { year: 2022, value: 24.7 },
      { year: 2023, value: 21.54 },
      { year: 2024, value: 24.28 },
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
    id: 'hidup',
    label: 'Harapan hidup',
    value: '71,3 thn',
    detail: 'saat lahir, 2024',
    change: 'pulih dari 67,5 thn (2021)',
    route: '#/penduduk',
    source: 'wdi',
  },
  {
    id: 'internet',
    label: 'Pengguna internet',
    value: '72,8%',
    detail: 'penduduk, 2024',
    change: 'dari 10,9% pada 2010',
    route: '#/penduduk',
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

// Trade, 2024 (World Bank WDI, % of GDP; US$ values computed from the
// shares and nominal GDP 2024, US$1.396,3 miliar).
export const TRADE_2024 = {
  exportsShare: 22.31,
  importsShare: 20.5,
  exportsUsd: 311.5,
  importsUsd: 286.2,
  gdpPppUsd: 4669.8,
  gniPcPppUsd: 16050,
};

// Population by province, 2024 (BPS, pertengahan 2024), top 10. Shares are
// against the BPS 2024 national total of 281,6 juta jiwa.
export const PROVINCES_2024 = [
  { name: 'Jawa Barat', population: 50345200, share: 17.9 },
  { name: 'Jawa Timur', population: 41814500, share: 14.8 },
  { name: 'Jawa Tengah', population: 37892300, share: 13.5 },
  { name: 'Sumatera Utara', population: 15588500, share: 5.5 },
  { name: 'Banten', population: 12430000, share: 4.4 },
  { name: 'DKI Jakarta', population: 10684900, share: 3.8 },
  { name: 'Sulawesi Selatan', population: 9460000, share: 3.4 },
  { name: 'Lampung', population: 9420000, share: 3.3 },
  { name: 'Sumatera Selatan', population: 8840000, share: 3.1 },
  { name: 'Riau', population: 6730000, share: 2.4 },
];

// Population density in Java's six provinces, 2024 (BPS, via Databoks).
export const JAVA_DENSITY_2024 = [
  { name: 'DKI Jakarta', density: 16165 },
  { name: 'Jawa Barat', density: 1359 },
  { name: 'Banten', density: 1329 },
  { name: 'DI Yogyakarta', density: 1193 },
  { name: 'Jawa Tengah', density: 1104 },
  { name: 'Jawa Timur', density: 870 },
];

// Demography, 2024 (World Bank WDI unless noted).
export const DEMOGRAPHY = [
  { label: 'Harapan hidup saat lahir', value: '71,3 tahun', note: '2024, WDI' },
  { label: 'Angka kelahiran total', value: '2,12 anak per perempuan', note: '2024, WDI' },
  { label: 'Penduduk perkotaan', value: '58,75%', note: '2024, WDI' },
  { label: 'Penduduk di Pulau Jawa', value: '55,93%', note: 'Semester I 2024, Dukcapil' },
  { label: 'Kematian balita', value: '17,7 per 1.000 kelahiran', note: '2024, WDI' },
  { label: 'Melek huruf dewasa', value: '96%', note: '2020, WDI' },
  { label: 'Pengguna internet', value: '72,78%', note: '2024, WDI' },
  { label: 'Penduduk usia kerja (15-64 thn)', value: '68,1%', note: '2024, WDI' },
];

// Labour and welfare (BPS, plus the WDI modelled ILO unemployment series).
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
  iloNote:
    'Bank Dunia (model ILO) mencatat pengangguran Indonesia 3,3% pada 2024 — lebih rendah dari TPT BPS 4,74% karena definisi dan metodenya berbeda: ILO memakai pemodelan dari berbagai survei, BPS memakai hasil Sakernas langsung.',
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
    title: 'Investasi asing langsung masuk US$24,28 miliar',
    text: 'FDI 2024 naik dari US$21,54 miliar pada 2023; tertinggi kedua dalam 15 tahun setelah 2022 (US$24,70 miliar).',
    route: '#/ekonomi',
  },
  {
    date: '2024',
    title: 'Pengguna internet mencapai 72,78 persen penduduk',
    text: 'Naik dari 69,21 persen pada 2023 dan 10,92 persen pada 2010 — hampir tiga perempat penduduk kini terhubung.',
    route: '#/penduduk',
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
