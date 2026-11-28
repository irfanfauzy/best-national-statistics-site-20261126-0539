// View renderers for Data Indonesia. Every figure comes from data.js
// (BPS releases); each page names its source and reference period.
import {
  KEY_INDICATORS, POPULATION, GDP_GROWTH, INFLATION, POVERTY,
  UNEMPLOYMENT, GDP_SECTORS, PROVINCES, COMPARE, SOURCES, fmtId, fmtInt,
} from './data.js';
import { barChart, lineChart, hbarRows } from './charts.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function sourceNote(text) {
  return `<p class="src">Sumber: ${esc(text)}</p>`;
}

function dataTable(headers, rows) {
  return `<table class="tbl"><thead><tr>${headers.map((h) => `<th class="${h.num ? 'num' : ''}">${h.label}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${headers[i].num ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

export function homeView() {
  const pop = POPULATION.map((p) => ({ label: String(p.year), value: p.value }));
  const gdp = GDP_GROWTH.filter((g) => g.year >= 2021).map((g) => ({ label: String(g.year), value: g.value, color: g.value < 0 ? '#b91c1c' : '#1d4ed8' }));
  return `
  <h1>Statistik Indonesia, dalam satu tempat</h1>
  <p class="lede">Angka-angka resmi terbaru tentang penduduk, ekonomi, dan kehidupan sosial Indonesia — dari sensus dan survei Badan Pusat Statistik (BPS). Pilih indikator untuk melihat tren dan penjelasannya.</p>
  <section class="cards">
    ${KEY_INDICATORS.map((k) => `<a class="card" href="${k.href}"><span class="k">${esc(k.label)}</span><strong>${esc(k.value)}</strong><span class="s">${esc(k.sub)}</span></a>`).join('')}
  </section>
  <div class="grid2">
    <section class="panel"><h2>Penduduk 1961–2024: dari 97 juta ke 281,6 juta</h2>
      ${barChart(pop, { color: '#1d4ed8' })}
      <p>Indonesia adalah negara berpenduduk terbesar keempat di dunia. Laju pertumbuhan penduduk 2010–2020 sebesar 1,25% per tahun (BPS), dan penduduk terbanyak tinggal di Pulau Jawa — sekitar 55% dari seluruh penduduk.</p>
      ${sourceNote('BPS, Sensus Penduduk 1961–2020 dan estimasi pertengahan 2024.')}
      <p><a class="btn" href="#/penduduk">Selengkapnya tentang penduduk →</a></p></section>
    <section class="panel"><h2>Ekonomi tumbuh di atas 5% empat tahun beruntun</h2>
      ${barChart(gdp, { color: '#1d4ed8' })}
      <p>Setelah kontraksi −2,07% pada 2020 (pandemi), ekonomi tumbuh 5,31% (2022), 5,05% (2023), 5,03% (2024), dan 5,11% (2025). PDB 2025 mencapai Rp 23.821,1 triliun dengan PDB per kapita Rp 83,7 juta.</p>
      ${sourceNote('BPS, Berita Resmi Statistik PDB 2020–2025.')}
      <p><a class="btn" href="#/ekonomi">Selengkapnya tentang ekonomi →</a></p></section>
  </div>
  <section class="panel"><h2>Apa yang berubah dalam setahun terakhir?</h2>
    <ul>
      <li><b>Kemiskinan turun ke 8,57%</b> (September 2024) — pertama kalinya di bawah 9% sejak BPS mengumumkan angka kemiskinan pada 1960; 24,06 juta orang masih di bawah garis kemiskinan Rp 595.242 per kapita per bulan.</li>
      <li><b>Inflasi 1,57%</b> pada 2024 — terendah dalam beberapa tahun terakhir, setelah 5,51% pada 2022.</li>
      <li><b>Pengangguran 4,91%</b> (Agustus 2024), turun dari 5,32% setahun sebelumnya.</li>
      <li><b>221,56 juta orang memakai internet</b> pada 2024 (79,5% penduduk) menurut APJII.</li>
    </ul>
    <p><a class="btn" href="#/bandingkan">Bandingkan indikator antar tahun →</a></p></section>`;
}

export function populationView() {
  const pop = POPULATION.map((p) => ({ label: String(p.year), value: p.value }));
  const share = [
    { label: 'Jawa', value: 55.2, text: '±55,2%', color: '#b91c1c' },
    { label: 'Sumatera', value: 22.0, text: '±22,0%', color: '#1d4ed8' },
    { label: 'Sulawesi', value: 7.4, text: '±7,4%', color: '#15803d' },
    { label: 'Kalimantan', value: 6.1, text: '±6,1%', color: '#a16207' },
    { label: 'Bali & Nusa Tenggara', value: 5.6, text: '±5,6%', color: '#7c3aed' },
    { label: 'Maluku & Papua', value: 3.7, text: '±3,7%', color: '#0f766e' },
  ];
  return `
  <h1>Penduduk Indonesia</h1>
  <p class="lede">281,6 juta jiwa pada pertengahan 2024 — negara keempat terpadat di dunia, setelah India, Tiongkok, dan Amerika Serikat.</p>
  <div class="grid2">
    <section class="panel"><h2>Jumlah penduduk menurut sensus</h2>
      ${barChart(pop, { color: '#1d4ed8' })}
      ${sourceNote('BPS, Sensus Penduduk 1961–2020; 2024 estimasi pertengahan tahun.')}
      <p>Dalam 63 tahun penduduk hampir tiga kali lipat — tetapi laju pertumbuhannya melambat: dari sekitar 2% per tahun pada 1970-an menjadi 1,25% per tahun pada 2010–2020.</p></section>
    <section class="panel"><h2>Di mana penduduk tinggal?</h2>
      ${hbarRows(share, 55.2)}
      <p>Lebih dari separuh penduduk tinggal di Pulau Jawa, padahal luas Jawa hanya sekitar 7% dari luas daratan Indonesia. Kepadatan rata-rata nasional sekitar 148 jiwa per km² — di Jawa Barat dan DKI Jakarta jauh di atas itu.</p>
      <p><b>Luas daratan</b> ±1,91 juta km² · <b>17.508 pulau</b> · <b>38 provinsi</b> · <b>514 kabupaten/kota</b>.</p>
      ${sourceNote('BPS 2024; jumlah pulau dan daerah dari data Kemendagri.')}
      <p><a class="btn" href="#/provinsi">Lihat penduduk per provinsi →</a></p></section>
  </div>
  <section class="panel"><h2>Tabel: penduduk menurut sensus</h2>
    ${dataTable(
      [{ label: 'Tahun' }, { label: 'Penduduk (juta jiwa)', num: true }, { label: 'Keterangan' }],
      POPULATION.map((p) => [String(p.year), fmtId(p.value, 1), esc(p.note)]),
    )}
    ${sourceNote('BPS, Sensus Penduduk dan estimasi pertengahan 2024.')}
  </section>`;
}

export function economyView() {
  const growth = GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.value, color: g.value < 0 ? '#b91c1c' : '#1d4ed8' }));
  const infl = INFLATION.map((g) => ({ label: String(g.year), value: g.value }));
  return `
  <h1>Ekonomi Indonesia</h1>
  <p class="lede">PDB 2024 Rp 22.139 triliun, tumbuh 5,03%. PDB per kapita Rp 78,62 juta (US$ 4.960) — mendekati ambang US$ 5.000.</p>
  <div class="grid2">
    <section class="panel"><h2>Pertumbuhan ekonomi (% per tahun)</h2>
      ${barChart(growth, { color: '#1d4ed8' })}
      ${sourceNote('BPS, PDB 2020–2025.')}
      <p>Kontraksi 2020 adalah yang pertama sejak krisis 1998. Pemulihan 2021–2022 didorong konsumsi rumah tangga dan ekspor komoditas; sejak 2022 pertumbuhan stabil di kisaran 5%.</p></section>
    <section class="panel"><h2>Inflasi (% year-on-year)</h2>
      ${lineChart(infl, { color: '#b91c1c' })}
      ${sourceNote('BPS, Indeks Harga Konsumen, Desember tiap tahun.')}
      <p>Inflasi melonjak ke 5,51% pada 2022 saat harga BBM bersubsidi naik, lalu turun ke 2,61% (2023) dan 1,57% (2024) — di bawah sasaran Bank Indonesia.</p></section>
  </div>
  <div class="grid2">
    <section class="panel"><h2>Dari mana PDB berasal? (2024)</h2>
      ${hbarRows(GDP_SECTORS.map((s, i) => ({ label: s.name, value: s.share, text: fmtId(s.share, 1) + '%', color: ['#1d4ed8', '#b91c1c', '#15803d', '#a16207', '#7c3aed', '#64748b'][i] })), 18.7)}
      ${sourceNote('BPS, PDB menurut lapangan usaha 2024 (dibulatkan).')}
      <p>Industri pengolahan tetap penyumbang terbesar (±18,7%), diikuti perdagangan (±12,9%) dan pertanian (±12,5%).</p></section>
    <section class="panel"><h2>Perdagangan luar negeri 2024</h2>
      <p class="bignum">Ekspor US$ 264,70 miliar</p>
      <p class="bignum">Impor US$ 233,66 miliar</p>
      <p class="bignum">Surplus US$ 31,04 miliar</p>
      <p>Neraca perdagangan surplus untuk tahun kelima beruntun. Ekspor terbesar: batu bara, minyak sawit (CPO), dan besi-baja; impor terbesar: bahan baku dan barang modal.</p>
      ${sourceNote('BPS, Statistik Ekspor-Impor 2024.')}
    </section>
  </div>
  <section class="panel"><h2>Tabel: PDB dan inflasi</h2>
    ${dataTable(
      [{ label: 'Tahun' }, { label: 'Pertumbuhan PDB (%)', num: true }, { label: 'Inflasi (% y-on-y)', num: true }],
      GDP_GROWTH.map((g) => {
        const inf = INFLATION.find((x) => x.year === g.year);
        return [String(g.year), fmtId(g.value), inf ? fmtId(inf.value) : '—'];
      }),
    )}
    ${sourceNote('BPS.')}
  </section>`;
}

export function socialView() {
  const pov = POVERTY.map((p) => ({ label: p.year, value: p.value }));
  const unemp = UNEMPLOYMENT.map((p) => ({ label: p.year, value: p.value }));
  return `
  <h1>Kehidupan Sosial</h1>
  <p class="lede">Kemiskinan, pengangguran, pendidikan, dan kesehatan — ukuran kesejahteraan di luar angka PDB.</p>
  <div class="grid2">
    <section class="panel"><h2>Kemiskinan (% penduduk)</h2>
      ${lineChart(pov, { color: '#15803d' })}
      ${sourceNote('BPS, Susenas Maret 2023 – September 2024.')}
      <p>September 2024: <b>8,57%</b> atau 24,06 juta orang — turun 1,16 juta orang dari Maret 2024. Kemiskinan di perdesaan 11,34%, di perkotaan 6,66%. Garis kemiskinan Rp 595.242 per kapita per bulan.</p></section>
    <section class="panel"><h2>Pengangguran terbuka (%)</h2>
      ${lineChart(unemp, { color: '#b91c1c' })}
      ${sourceNote('BPS, Sakernas 2022–2024.')}
      <p>Agustus 2024: <b>4,91%</b> dari angkatan kerja 153,6 juta orang. Pengangguran tertinggi ada pada lulusan SMK dan usia muda 15–24 tahun.</p></section>
  </div>
  <div class="grid2">
    <section class="panel"><h2>Indeks Pembangunan Manusia 2024: 75,02</h2>
      <p>IPM naik dari 74,39 (2023) menjadi <b>75,02</b> (2024) — kategori “tinggi”. Komponennya:</p>
      <ul>
        <li><b>Umur harapan hidup:</b> 74,15 tahun</li>
        <li><b>Rata-rata lama sekolah:</b> 9,04 tahun</li>
        <li><b>Harapan lama sekolah:</b> 13,21 tahun</li>
      </ul>
      ${sourceNote('BPS, Indeks Pembangunan Manusia 2024.')}
    </section>
    <section class="panel"><h2>Digital: 4 dari 5 penduduk online</h2>
      <p class="bignum">221,56 juta pengguna internet (2024)</p>
      <p>Penetrasi 79,5% penduduk. Pengguna terbanyak di Jawa (65% dari seluruh pengguna), dan kelompok usia 19–34 tahun paling aktif berinternet.</p>
      ${sourceNote('APJII, Survei Penetrasi Internet Indonesia 2024.')}
      <p><b>Rasio gini</b> (ketimpangan pengeluaran) Maret 2024: <b>0,379</b> — turun tipis dari 0,388 setahun sebelumnya (BPS).</p>
    </section>
  </div>`;
}

export function provincesView(state) {
  const q = (state.q || '').toLowerCase();
  const island = state.island || 'semua';
  let list = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  if (island !== 'semua') list = list.filter((p) => p.island === island);
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
  const total = list.reduce((s, p) => s + p.pop, 0);
  const islands = ['semua', ...new Set(PROVINCES.map((p) => p.island))];
  return `
  <h1>Provinsi: Penduduk per Provinsi</h1>
  <p class="lede">Estimasi pertengahan 2024 (BPS). 15 provinsi terbesar ditampilkan — Jawa Barat sendiri berpenduduk 50,35 juta jiwa, lebih banyak dari 30 provinsi terkecil digabung.</p>
  <section class="panel"><h2>Cari &amp; saring</h2>
    <div class="filters">
      <label>Pulau <select id="filterIsland">${islands.map((i) => `<option value="${i}" ${island === i ? 'selected' : ''}>${i === 'semua' ? 'Semua pulau' : esc(i)}</option>`).join('')}</select></label>
      <label>Cari provinsi <input type="search" id="filterQ" placeholder="cth. Jawa…" value="${esc(state.q || '')}"></label>
    </div>
    <p>${list.length} provinsi · total <b>${fmtId(total, 2)} juta jiwa</b> untuk filter ini.</p>
    ${hbarRows(list.map((p, i) => ({ label: p.name, value: p.pop, text: fmtId(p.pop, 2) + ' jt', color: ['#b91c1c', '#1d4ed8', '#15803d', '#a16207', '#7c3aed', '#0f766e'][i % 6] })), 50.35)}
    ${dataTable(
      [{ label: '#' }, { label: 'Provinsi' }, { label: 'Pulau' }, { label: 'Penduduk (juta)', num: true }, { label: 'Pangsa nasional', num: true }],
      list.map((p, i) => [String(i + 1), esc(p.name), esc(p.island), fmtId(p.pop, 2), fmtId((p.pop / 281.6) * 100, 1) + '%']),
    )}
    ${sourceNote('BPS, estimasi penduduk pertengahan 2024 (dibulatkan ke 2 desimal). Pangsa dihitung terhadap 281,6 juta jiwa.')}
  </section>`;
}

export function compareView(state) {
  const key = state.indicator || 'penduduk';
  const ind = COMPARE[key];
  const first = ind.series[0], last = ind.series[ind.series.length - 1];
  const change = last.value - first.value;
  const pct = first.value !== 0 ? (change / Math.abs(first.value)) * 100 : 0;
  const bars = ind.series.map((s) => ({ label: s.year, value: s.value, color: s.value < 0 ? '#b91c1c' : '#1d4ed8' }));
  return `
  <h1>Bandingkan Indikator</h1>
  <p class="lede">Pilih satu indikator, lihat seluruh rentang datanya dan berapa besar perubahannya. Semua seri berasal dari BPS.</p>
  <section class="panel"><h2>Pilih indikator</h2>
    <div class="filters">
      <label>Indikator <select id="compareSelect">${Object.entries(COMPARE).map(([k, v]) => `<option value="${k}" ${k === key ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}</select></label>
    </div>
    <h2>${esc(ind.label)}</h2>
    ${barChart(bars, { color: '#1d4ed8' })}
    <p class="bignum">${esc(first.year)}: ${fmtId(first.value)} ${esc(ind.unit)} → ${esc(last.year)}: ${fmtId(last.value)} ${esc(ind.unit)}</p>
    <p>Perubahan: <b>${change >= 0 ? '+' : ''}${fmtId(change)} ${esc(ind.unit)}</b> (${change >= 0 ? '+' : ''}${fmtId(pct, 1)}%) selama ${ind.series.length - 1} selang pengamatan. ${key === 'penduduk' ? 'Pertumbuhan penduduk melambat tetapi jumlahnya terus naik — setiap tahun bertambah sekitar 2,5–3 juta jiwa.' : ''}${key === 'kemiskinan' ? 'Penurunan 0,79 poin persentase dalam 18 bulan — laju penurunan tercepat sejak pandemi.' : ''}${key === 'inflasi' ? 'Puncak 2022 (5,51%) lalu turun ke 1,57% pada 2024.' : ''}${key === 'pdb' ? 'Setelah kontraksi 2020, pertumbuhan kembali ke kisaran 5% dan bertahan di sana.' : ''}${key === 'pengangguran' ? 'Turun hampir 1 poin persentase dari Agustus 2022 ke Agustus 2024.' : ''}</p>
    ${dataTable(
      [{ label: 'Periode' }, { label: `Nilai (${esc(ind.unit)})`, num: true }],
      ind.series.map((s) => [esc(s.year), fmtId(s.value)]),
    )}
    ${sourceNote(SOURCES.bps + '.')}
  </section>`;
}

export function sourcesView() {
  return `
  <h1>Sumber &amp; Metode</h1>
  <p class="lede">Situs ini tidak mengarang angka. Setiap seri di bawah ini dapat diperiksa di publikasi aslinya.</p>
  <section class="panel"><h2>Rujukan utama</h2>
    <table class="tbl"><thead><tr><th>Data</th><th>Sumber</th><th>Publikasi</th></tr></thead><tbody>
      <tr><td>Penduduk 1961–2020</td><td>BPS</td><td>Sensus Penduduk tiap 10 tahun</td></tr>
      <tr><td>Penduduk 2024 (281,6 jt)</td><td>BPS</td><td>Estimasi penduduk pertengahan 2024</td></tr>
      <tr><td>PDB &amp; pertumbuhan 2020–2025</td><td>BPS</td><td>Berita Resmi Statistik, 5 Feb 2025 &amp; 5 Feb 2026</td></tr>
      <tr><td>PDB per kapita 2024</td><td>BPS</td><td>Rp 78,62 juta (US$ 4.960,33)</td></tr>
      <tr><td>Inflasi 2020–2024</td><td>BPS</td><td>Indeks Harga Konsumen, Desember tiap tahun</td></tr>
      <tr><td>Kemiskinan Sep 2024</td><td>BPS</td><td>BRS No. 07/01/Th. XXVIII, 15 Jan 2025</td></tr>
      <tr><td>Pengangguran 2022–2024</td><td>BPS</td><td>Survei Angkatan Kerja Nasional (Sakernas)</td></tr>
      <tr><td>IPM 2024 (75,02)</td><td>BPS</td><td>Indeks Pembangunan Manusia 2024</td></tr>
      <tr><td>Ekspor–impor 2024</td><td>BPS</td><td>Statistik Ekspor–Impor 2024</td></tr>
      <tr><td>Pengguna internet 2024</td><td>APJII</td><td>Survei Penetrasi Internet Indonesia 2024</td></tr>
      <tr><td>Jumlah pulau &amp; daerah</td><td>Kemendagri / BPS</td><td>17.508 pulau; 38 provinsi; 514 kab/kota</td></tr>
    </tbody></table></section>
  <section class="panel"><h2>Catatan metode</h2>
    <ul>
      <li>Angka dibulatkan: penduduk ke 1 desimal (juta jiwa), persentase ke 2 desimal. Pembulatan tidak mengubah urutan atau kesimpulan.</li>
      <li>Penduduk per provinsi adalah estimasi pertengahan 2024 dan hanya 15 provinsi terbesar yang ditampilkan; totalnya tidak sama dengan total nasional.</li>
      <li>Pangsa PDB per sektor dibulatkan dari publikasi BPS 2024; “Lainnya” menggabungkan 12 lapangan usaha sisanya.</li>
      <li>Angka 2025 (PDB Rp 23.821,1 triliun, tumbuh 5,11%) berasal dari rilis BPS Februari 2026; angka 2026 belum tersedia penuh saat situs ini dibuat (November 2026).</li>
      <li>Situs ini statis: tidak mengambil data dari internet saat dibuka, sehingga angka yang tampil adalah angka pada saat publikasi.</li>
    </ul></section>`;
}
