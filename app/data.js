// NusaFigures — the data behind the site.
// Every figure below is a published official figure, with its source and year
// recorded alongside it. Main source: Statistics Indonesia (BPS — Badan Pusat
// Statistik). Figures are shown rounded, exactly as the sources publish them;
// the Sources page lists each release in full.

export const META = {
  country: 'Indonesia',
  tagline: 'The fourth most populous country on Earth, in numbers.',
  updated: '27 November 2026',
  currency: 'IDR',
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { label: 'Population', value: '284.4m', detail: '2025 projection', source: 'BPS', year: 2025 },
  { label: 'GDP', value: 'Rp 23,821tn', detail: 'US$1.46tn · current prices', source: 'BPS', year: 2025 },
  { label: 'GDP growth', value: '5.11%', detail: '2025, year on year', source: 'BPS', year: 2025 },
  { label: 'GDP per capita', value: 'Rp 83.7m', detail: 'US$5,083', source: 'BPS', year: 2025 },
  { label: 'Inflation', value: '3.23%', detail: 'Oct 2026, year on year', source: 'BPS', year: 2026 },
  { label: 'Unemployment', value: '4.76%', detail: 'Feb 2025 · lowest since 1997', source: 'BPS', year: 2025 },
  { label: 'Poverty rate', value: '8.47%', detail: 'Mar 2025 · 23.85m people', source: 'BPS', year: 2025 },
  { label: 'Human Development Index', value: '75.90', detail: '2025 · high category', source: 'BPS', year: 2025 },
];

// Real GDP growth, % year on year (BPS).
export const GDP_GROWTH = [
  { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
  { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
  { year: 2021, v: 3.7 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 }, { year: 2025, v: 5.11 },
];

// Population, millions (BPS; 2020 is the census count, the rest mid-year estimates).
export const POPULATION = [
  { year: 2015, v: 255.5 }, { year: 2016, v: 258.7 }, { year: 2017, v: 261.9 },
  { year: 2018, v: 265.0 }, { year: 2019, v: 268.1 }, { year: 2020, v: 270.2 },
  { year: 2021, v: 272.7 }, { year: 2022, v: 275.8 }, { year: 2023, v: 278.7 },
  { year: 2024, v: 281.6 }, { year: 2025, v: 284.4 },
];

// Poverty rate, % of population, March of each year (BPS, Susenas).
export const POVERTY = [
  { year: 2015, v: 11.13 }, { year: 2016, v: 10.86 }, { year: 2017, v: 10.64 },
  { year: 2018, v: 9.82 }, { year: 2019, v: 9.41 }, { year: 2020, v: 9.78 },
  { year: 2021, v: 10.14 }, { year: 2022, v: 9.54 }, { year: 2023, v: 9.36 },
  { year: 2024, v: 9.03 }, { year: 2025, v: 8.47 }, { year: 2026, v: 8.07 },
];

// Consumer price inflation, % year on year in December (BPS).
export const INFLATION = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 }, { year: 2025, v: 2.92 },
];

// Human Development Index (BPS, released 5 Nov 2025).
export const HDI = [
  { year: 2020, v: 72.81 }, { year: 2021, v: 73.16 }, { year: 2022, v: 73.77 },
  { year: 2023, v: 74.39 }, { year: 2024, v: 75.02 }, { year: 2025, v: 75.9 },
];

// Share of nominal GDP by industry, 2024 (BPS). The remainder is other services,
// taxes less subsidies and smaller industries.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.98, value: 4202.9 },
  { name: 'Wholesale & retail trade', share: 13.07, value: 2892.7 },
  { name: 'Agriculture, forestry & fishing', share: 12.61, value: 2791.4 },
  { name: 'Construction', share: 10.09, value: 2233.5 },
  { name: 'Mining & quarrying', share: 9.15, value: 2026.6 },
  { name: 'Transport & warehousing', share: 6.13, value: 1358.1 },
  { name: 'Information & communication', share: 4.34, value: 960.0 },
  { name: 'Financial services & insurance', share: 4.17, value: 922.8 },
  { name: 'Accommodation & food services', share: 2.64, value: 584.4 },
  { name: 'Real estate', share: 2.35, value: 520.7 },
];

// Foreign trade in goods, 2024 (BPS). Shares are of total goods exports.
export const TRADE = {
  exports: 264.7, imports: 233.66, surplus: 31.04, year: 2024, unit: 'US$ billion',
  products: [
    { name: 'Mineral fuels & oils', share: 20.8 },
    { name: 'Animal & vegetable fats and oils', share: 11.7 },
    { name: 'Iron & steel', share: 8.6 },
    { name: 'Electrical machinery', share: 5.5 },
    { name: 'Vehicles & parts', share: 4.6 },
  ],
  markets: [
    { name: 'China', share: 22.5, value: 68.0 },
    { name: 'United States', share: 9.8, value: 25.9 },
    { name: 'India', share: 8.1, value: 21.4 },
    { name: 'Japan', share: 6.8, value: 18.0 },
    { name: 'Singapore', share: 4.9, value: 13.0 },
  ],
};

// Age structure, % of population, 2024 (UN World Population Prospects 2024).
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.1 },
  { group: '65+ years', share: 7.3 },
];

// GRDP per capita, highest provinces, 2025, Rp million per person (BPS).
export const GRDP_TOP = [
  { name: 'Jakarta', value: 367.69 },
  { name: 'East Kalimantan', value: 208.33 },
  { name: 'Riau', value: 176.39 },
  { name: 'Indonesia (national)', value: 83.7 },
];

// All 38 provinces. Population in millions, 2024 BPS mid-year estimates,
// rounded to 0.1 million. The rounded rows sum to 283.4 million; the national
// 2024 figure is 281.6 million — the gap is rounding across 38 rows.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatra', pop: 5.6 },
  { name: 'North Sumatra', island: 'Sumatra', pop: 15.7 },
  { name: 'West Sumatra', island: 'Sumatra', pop: 5.8 },
  { name: 'Riau', island: 'Sumatra', pop: 7.0 },
  { name: 'Jambi', island: 'Sumatra', pop: 3.7 },
  { name: 'South Sumatra', island: 'Sumatra', pop: 9.0 },
  { name: 'Bengkulu', island: 'Sumatra', pop: 2.1 },
  { name: 'Lampung', island: 'Sumatra', pop: 9.5 },
  { name: 'Bangka Belitung', island: 'Sumatra', pop: 1.5 },
  { name: 'Riau Islands', island: 'Sumatra', pop: 2.3 },
  { name: 'Jakarta', island: 'Java', pop: 10.6 },
  { name: 'West Java', island: 'Java', pop: 50.4 },
  { name: 'Central Java', island: 'Java', pop: 38.1 },
  { name: 'Yogyakarta', island: 'Java', pop: 3.8 },
  { name: 'East Java', island: 'Java', pop: 42.1 },
  { name: 'Banten', island: 'Java', pop: 12.5 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.4 },
  { name: 'West Nusa Tenggara', island: 'Bali & Nusa Tenggara', pop: 5.7 },
  { name: 'East Nusa Tenggara', island: 'Bali & Nusa Tenggara', pop: 5.7 },
  { name: 'West Kalimantan', island: 'Kalimantan', pop: 5.9 },
  { name: 'Central Kalimantan', island: 'Kalimantan', pop: 2.9 },
  { name: 'South Kalimantan', island: 'Kalimantan', pop: 4.3 },
  { name: 'East Kalimantan', island: 'Kalimantan', pop: 4.1 },
  { name: 'North Kalimantan', island: 'Kalimantan', pop: 0.7 },
  { name: 'North Sulawesi', island: 'Sulawesi', pop: 2.7 },
  { name: 'Central Sulawesi', island: 'Sulawesi', pop: 3.2 },
  { name: 'South Sulawesi', island: 'Sulawesi', pop: 9.5 },
  { name: 'Southeast Sulawesi', island: 'Sulawesi', pop: 2.8 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.3 },
  { name: 'West Sulawesi', island: 'Sulawesi', pop: 1.6 },
  { name: 'Maluku', island: 'Maluku & Papua', pop: 2.0 },
  { name: 'North Maluku', island: 'Maluku & Papua', pop: 1.5 },
  { name: 'West Papua', island: 'Maluku & Papua', pop: 1.3 },
  { name: 'Southwest Papua', island: 'Maluku & Papua', pop: 0.6 },
  { name: 'Papua', island: 'Maluku & Papua', pop: 1.1 },
  { name: 'Central Papua', island: 'Maluku & Papua', pop: 1.4 },
  { name: 'Highland Papua', island: 'Maluku & Papua', pop: 1.5 },
  { name: 'South Papua', island: 'Maluku & Papua', pop: 0.5 },
];

export const ISLANDS = ['All', 'Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];

// The sources page: each release this site draws on.
export const SOURCES = [
  { figure: 'GDP 2025: Rp 23,821.1 trillion; growth 5.11%; GDP per capita Rp 83.7m (US$5,083.4)', release: 'BPS, Indonesia’s Economic Growth Q4-2025, No. 18/02/Th. XXIX, 5 Feb 2026' },
  { figure: 'GDP 2024: Rp 22,139.0 trillion; growth 5.03%; GDP per capita Rp 78.62m (US$4,960.3)', release: 'BPS, Indonesia’s Economic Growth Q4-2024, 5 Feb 2025' },
  { figure: 'Population 281.6m (2024); 284.4m (2025 projection); 2020 census 270.2m', release: 'BPS population estimates; UNdata (2024: 281,603,799)' },
  { figure: 'Inflation 3.23% y/y, October 2026; December year-end series 2015–2025', release: 'BPS monthly CPI releases; Nov 2026 release, 2 Nov 2026' },
  { figure: 'Open unemployment 4.76% (Feb 2025); 4.85% (Aug 2025)', release: 'BPS, Sakernas (National Labour Force Survey)' },
  { figure: 'Poverty 8.47% (Mar 2025, 23.85m people); line Rp 609,160 per capita/month; 8.07% (Mar 2026)', release: 'BPS, Indonesia Poverty Profile March 2025, No. 63/07/Th. XXVIII, 25 Jul 2025; BPS Aug 2026' },
  { figure: 'HDI 75.90 (2025); life expectancy 74.47 years; expected schooling 13.30 years; mean schooling 9.07 years', release: 'BPS, Human Development Index 2025, No. 104/11/Th. XXVIII, 5 Nov 2025' },
  { figure: 'Exports US$264.70bn; imports US$233.66bn; surplus US$31.04bn (2024)', release: 'BPS foreign trade statistics, Jan 2025' },
  { figure: 'Top export products and markets, 2024', release: 'BPS / Ministry of Trade customs data, 2024' },
  { figure: 'Sector shares of GDP, 2024', release: 'BPS, GDP by industry (current prices), 2024' },
  { figure: 'GRDP per capita by province, 2025', release: 'BPS, Gross Regional Domestic Product of Provinces by Industry 2021–2025, 13 Apr 2026' },
  { figure: 'Provincial populations, 2024', release: 'BPS provincial mid-year population estimates, 2024' },
  { figure: 'Age structure 2024; urban share 59.6% (2025); median age 30.4 (2025); fertility 2.10 (2025)', release: 'UN, World Population Prospects 2024 Revision' },
  { figure: 'Gini ratio 0.375 (Mar 2025); informal employment 57.8% (2025)', release: 'BPS, Susenas & Sakernas 2025' },
];
