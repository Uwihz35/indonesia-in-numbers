// Indonesia in Numbers — every figure on the site lives in this one file.
// Each series names its official source and reference period inline, so a
// reader can trace any number back to the release that published it.
// Sources are Statistics Indonesia (BPS) unless a line says otherwise.

export const country = {
  name: 'Indonesia',
  tagline: 'The archipelago, counted honestly',
  capital: 'Jakarta',
  provincesNow: 38,
  islandsNote: 'more than 17,000 islands',
  landAreaKm2: 1904569,
  landAreaSource: 'BPS, Statistical Yearbook of Indonesia 2024',
  javaSharePct: 56.1,
  javaShareSource: 'BPS, 2020 Population Census (151.59 million of 270.20 million people lived on Java)',
};

export const headline = [
  { id: 'population', label: 'Population, mid-2024', value: '281.60', unit: 'million people', note: 'World\u2019s 4th largest population', source: 'BPS population projection, mid-year 2024' },
  { id: 'gdp-growth', label: 'GDP growth, 2024', value: '5.03', unit: '% in the year', note: 'Rp22,139.0 trillion at current prices', source: 'BPS Official Statistics News No. 17/02/Th. XXVIII, 5 Feb 2025' },
  { id: 'gdp-per-capita', label: 'GDP per capita, 2024', value: 'Rp78.6', unit: 'million (US$4,960.3)', note: 'Up from Rp75.0 million in 2023', source: 'BPS Official Statistics News, 5 Feb 2025' },
  { id: 'inflation', label: 'Inflation, Dec 2024', value: '1.57', unit: '% year on year', note: 'Lowest December reading in the series shown', source: 'BPS consumer price statistics, Dec 2024' },
  { id: 'unemployment', label: 'Open unemployment, Aug 2024', value: '4.91', unit: '% of the labour force', note: '7.47 million people, of 152.11 million in the labour force', source: 'BPS National Labour Force Survey (Sakernas), Aug 2024' },
  { id: 'poverty', label: 'Poverty rate, Sep 2024', value: '8.57', unit: '% of the population', note: '24.06 million people; first reading below 9% on record', source: 'BPS National Socioeconomic Survey (Susenas), Sep 2024' },
];

export const gdpGrowth = {
  title: 'Real GDP growth',
  unit: '% per year',
  source: 'BPS national accounts, annual growth (c-to-c)',
  points: [
    { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
    { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
  reading: 'Five steady years near 5%, one pandemic contraction of \u22122.07% in 2020, then a return to the same 5% path \u2014 5.31% in 2022, 5.05% in 2023 and 5.03% in 2024.',
};

export const inflationDec = {
  title: 'Inflation each December',
  unit: '% year on year',
  source: 'BPS consumer price index, December readings',
  points: [
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  ],
  reading: 'The 2022 fuel-price shock pushed December inflation to 5.51%; by December 2024 it had fallen to 1.57%, inside Bank Indonesia\u2019s target band.',
};

export const unemploymentAug = {
  title: 'Open unemployment each August',
  unit: '% of labour force',
  source: 'BPS Sakernas, August rounds',
  points: [
    { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
  ],
  reading: 'Unemployment peaked at 7.07% in August 2020 and has fallen every August since, reaching 4.91% in 2024 \u2014 below its pre-pandemic level.',
};

export const povertyMar = {
  title: 'Poverty rate each March',
  unit: '% of population',
  source: 'BPS Susenas, March rounds; Sep 2024 shown in the headline',
  points: [
    { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 }, { year: 2021, value: 10.14 },
    { year: 2022, value: 9.54 }, { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
  ],
  reading: 'Poverty rose to 10.14% in March 2021, then fell for three straight years to 9.03% (25.22 million people) in March 2024, and to 8.57% by September 2024.',
};

export const giniMar = {
  title: 'Gini ratio each March',
  unit: '0 = equal, 1 = unequal',
  source: 'BPS Susenas, March rounds, expenditure-based',
  points: [
    { year: 2019, value: 0.382 }, { year: 2020, value: 0.381 }, { year: 2021, value: 0.384 },
    { year: 2022, value: 0.381 }, { year: 2023, value: 0.388 }, { year: 2024, value: 0.379 },
  ],
  reading: 'Inequality eased to 0.379 in March 2024, below its pre-pandemic level. Urban poverty was 7.09% and rural poverty 11.79% in the same round.',
};

export const populationSeries = {
  title: 'Population at each census and mid-2024',
  unit: 'million people',
  source: 'BPS population censuses 1971\u20132020; 2024 is the BPS mid-year projection',
  points: [
    { year: 1971, value: 119.21 }, { year: 1980, value: 147.49 }, { year: 1990, value: 179.38 },
    { year: 2000, value: 206.26 }, { year: 2010, value: 237.64 }, { year: 2020, value: 270.20 },
    { year: 2024, value: 281.60 },
  ],
  reading: 'The 2020 census counted 270.20 million people. The mid-2024 projection is 281.60 million, up from 278.69 million in mid-2023.',
};

export const ageStructure = [
  { group: 'Aged 0\u201314', pct: 23.33, source: 'BPS, 2020 Census' },
  { group: 'Aged 15\u201364 (working age)', pct: 70.72, source: 'BPS, 2020 Census' },
  { group: 'Aged 65 and over', pct: 5.95, source: 'BPS, 2020 Census' },
];

export const urbanShare = { pct: 56.64, source: 'BPS, 2020 Census: share of the population living in urban areas' };

export const gdpSectors2024 = [
  { sector: 'Manufacturing', share: 18.98 },
  { sector: 'Wholesale & retail trade', share: 13.07 },
  { sector: 'Agriculture, forestry & fishing', share: 12.61 },
  { sector: 'Construction', share: 10.09 },
  { sector: 'Mining & quarrying', share: 9.15 },
  { sector: 'All other industries', share: 36.10 },
];

export const trade2024 = {
  exportsBn: 264.70, importsBn: 233.66, surplusBn: 31.04,
  source: 'BPS foreign trade statistics, full year 2024 (US$ billion)',
  note: 'A fifth straight annual trade surplus. Foreign visitor arrivals reached 13.90 million in 2024 (BPS border and immigration statistics).',
};

export const hdi = {
  value2024: 75.02, value2023: 74.39, category: 'High',
  source: 'BPS Human Development Index (IPM) release, 2024 \u2014 Indonesia\u2019s IPM is published on a 0\u2013100 scale',
  note: 'IPM combines life expectancy, expected and mean years of schooling, and adjusted per-capita expenditure.',
};

// Population by province, 2020 Census (BPS), in millions, rounded to 2 dp.
// Papua is shown as it was enumerated in 2020, before its 2022 split into
// four provinces; the site now counts 38 provinces in total.
export const provinces = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 48.27 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 40.67 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 36.52 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 14.80 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 11.90 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.56 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9.07 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9.01 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 8.47 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6.39 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 5.53 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', pop: 5.41 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Lesser Sunda', pop: 5.33 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Lesser Sunda', pop: 5.32 },
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop: 5.27 },
  { name: 'Bali', capital: 'Denpasar', island: 'Lesser Sunda', pop: 4.32 },
  { name: 'Papua (2020 boundaries)', capital: 'Jayapura', island: 'Papua', pop: 4.30 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', pop: 4.07 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', pop: 3.77 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', pop: 3.67 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatra', pop: 3.55 },
  { name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', pop: 2.99 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', pop: 2.67 },
  { name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', pop: 2.62 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', pop: 2.62 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', pop: 2.06 },
  { name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', pop: 2.01 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku', pop: 1.85 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', island: 'Sumatra', pop: 1.46 },
  { name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', pop: 1.42 },
  { name: 'North Maluku', capital: 'Sofifi', island: 'Maluku', pop: 1.28 },
  { name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', pop: 1.17 },
  { name: 'West Papua (2020 boundaries)', capital: 'Manokwari', island: 'Papua', pop: 1.13 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', pop: 0.70 },
];

export const sources = [
  { name: 'GDP growth & GDP per capita 2024', publisher: 'BPS \u2014 Statistics Indonesia', detail: 'Official Statistics News No. 17/02/Th. XXVIII, 5 February 2025: growth 5.03%, GDP Rp22,139.0 trillion, per capita Rp78.6 million / US$4,960.3.' },
  { name: 'Population', publisher: 'BPS', detail: '2020 Population Census (270.20 million) and the official population projection: 278.69 million in mid-2023, 281.60 million in mid-2024.' },
  { name: 'Inflation', publisher: 'BPS', detail: 'Consumer price index releases; December year-on-year readings, including 1.57% in December 2024.' },
  { name: 'Jobs', publisher: 'BPS Sakernas', detail: 'National Labour Force Survey, August rounds: open unemployment 4.91% in August 2024; labour force 152.11 million.' },
  { name: 'Poverty & inequality', publisher: 'BPS Susenas', detail: 'National Socioeconomic Survey: poverty 9.03% in March 2024 (25.22 million) and 8.57% in September 2024; Gini ratio 0.379 in March 2024; poverty line Rp582,932 per person per month in March 2024.' },
  { name: 'Human development', publisher: 'BPS', detail: 'Indeks Pembangunan Manusia (IPM): 74.39 in 2023 and 75.02 in 2024, category High (70\u201380 on the 0\u2013100 scale).' },
  { name: 'Trade & visitors', publisher: 'BPS', detail: 'Foreign trade statistics 2024: exports US$264.70 billion, imports US$233.66 billion, surplus US$31.04 billion; foreign visitor arrivals 13.90 million.' },
  { name: 'Provinces', publisher: 'BPS', detail: '2020 Census counts by province, as enumerated in 2020 (34 provinces then; Papua has since split, taking the total to 38).' },
];
