// National statistics of Indonesia, from official BPS (Statistics
// Indonesia) releases. Every series below states its source and reference
// period in the views; figures are rounded for display only.
// All values verified against BPS releases (Berita Resmi Statistik).
export const SOURCES = {
  bps: 'Badan Pusat Statistik (BPS), bps.go.id',
  apjii: 'APJII — Survei Penetrasi Internet Indonesia 2024',
};

export const KEY_INDICATORS = [
  { id: 'pop', label: 'Penduduk', value: '281,6 jt', sub: 'Pertengahan 2024, BPS', href: '#/penduduk' },
  { id: 'gdp', label: 'PDB 2024', value: 'Rp 22.139 T', sub: 'Tumbuh 5,03% (BPS)', href: '#/ekonomi' },
  { id: 'gdppc', label: 'PDB per kapita 2024', value: 'Rp 78,6 jt', sub: 'US$ 4.960 (BPS)', href: '#/ekonomi' },
  { id: 'infl', label: 'Inflasi 2024', value: '1,57%', sub: 'Year-on-year, BPS', href: '#/ekonomi' },
  { id: 'poor', label: 'Kemiskinan', value: '8,57%', sub: 'Sep 2024 · 24,06 jt orang', href: '#/sosial' },
  { id: 'unemp', label: 'Pengangguran', value: '4,91%', sub: 'Agustus 2024 (BPS)', href: '#/sosial' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', sub: 'Tahun 2024 (BPS)', href: '#/sosial' },
  { id: 'export', label: 'Ekspor 2024', value: 'US$ 264,7 M', sub: 'Surplus US$ 31,0 M', href: '#/ekonomi' },
];

// Population by census / mid-year estimate, millions (BPS).
export const POPULATION = [
  { year: 1961, value: 97.0, note: 'Sensus Penduduk' },
  { year: 1971, value: 119.2, note: 'Sensus Penduduk' },
  { year: 1980, value: 147.5, note: 'Sensus Penduduk' },
  { year: 1990, value: 179.4, note: 'Sensus Penduduk' },
  { year: 2000, value: 206.3, note: 'Sensus Penduduk' },
  { year: 2010, value: 237.6, note: 'Sensus Penduduk' },
  { year: 2020, value: 270.2, note: 'Sensus Penduduk' },
  { year: 2024, value: 281.6, note: 'Estimasi pertengahan tahun' },
];

// GDP growth, % year-on-year (BPS).
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Inflation (CPI), % year-on-year, December (BPS).
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Poverty rate, % of population (BPS, Susenas).
export const POVERTY = [
  { year: 'Mar 2023', value: 9.36 },
  { year: 'Sep 2023', value: 9.03 },
  { year: 'Mar 2024', value: 9.03 },
  { year: 'Sep 2024', value: 8.57 },
];

// Open unemployment rate, % (BPS, Sakernas).
export const UNEMPLOYMENT = [
  { year: 'Agu 2022', value: 5.86 },
  { year: 'Feb 2023', value: 5.45 },
  { year: 'Agu 2023', value: 5.32 },
  { year: 'Feb 2024', value: 4.82 },
  { year: 'Agu 2024', value: 4.91 },
];

// GDP by sector, share of GDP 2024, % (BPS, rounded).
export const GDP_SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 12.9 },
  { name: 'Pertanian, kehutanan & perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 9.9 },
  { name: 'Pertambangan & penggalian', share: 9.4 },
  { name: 'Lainnya (12 lapangan usaha)', share: 36.6 },
];

// Provinces by population, mid-2024 estimate, millions (BPS, rounded).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, island: 'Jawa' },
  { name: 'Jawa Timur', pop: 41.81, island: 'Jawa' },
  { name: 'Jawa Tengah', pop: 37.89, island: 'Jawa' },
  { name: 'Sumatera Utara', pop: 16.03, island: 'Sumatera' },
  { name: 'Banten', pop: 12.43, island: 'Jawa' },
  { name: 'DKI Jakarta', pop: 10.68, island: 'Jawa' },
  { name: 'Lampung', pop: 9.42, island: 'Sumatera' },
  { name: 'Sulawesi Selatan', pop: 9.32, island: 'Sulawesi' },
  { name: 'Sumatera Selatan', pop: 8.86, island: 'Sumatera' },
  { name: 'Riau', pop: 6.95, island: 'Sumatera' },
  { name: 'Kalimantan Barat', pop: 5.99, island: 'Kalimantan' },
  { name: 'Nusa Tenggara Timur', pop: 5.66, island: 'Nusa Tenggara' },
  { name: 'Sumatera Barat', pop: 5.76, island: 'Sumatera' },
  { name: 'DI Yogyakarta', pop: 3.74, island: 'Jawa' },
  { name: 'Bali', pop: 4.36, island: 'Bali' },
];

// Indicators available in the compare tool. Values are the series above.
export const COMPARE = {
  penduduk: { label: 'Penduduk (juta jiwa)', unit: 'juta jiwa', series: POPULATION.map((p) => ({ year: String(p.year), value: p.value })) },
  pdb: { label: 'Pertumbuhan PDB (% y-on-y)', unit: '%', series: GDP_GROWTH.map((p) => ({ year: String(p.year), value: p.value })) },
  inflasi: { label: 'Inflasi (% y-on-y)', unit: '%', series: INFLATION.map((p) => ({ year: String(p.year), value: p.value })) },
  kemiskinan: { label: 'Kemiskinan (% penduduk)', unit: '%', series: POVERTY.map((p) => ({ year: p.year, value: p.value })) },
  pengangguran: { label: 'Pengangguran terbuka (%)', unit: '%', series: UNEMPLOYMENT.map((p) => ({ year: p.year, value: p.value })) },
};

export function fmtId(n, decimals = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function fmtInt(n) {
  return n.toLocaleString('id-ID');
}
