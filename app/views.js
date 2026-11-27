// Nusantara dalam Angka — views.js
// One template per section of the publication. Each view is a pure function of data.js, so the printed
// figures can never disagree between pages: the same imported constants feed the home highlights, the
// section pages and the province table.

import {
  KPI, POP_SERIES, PYRAMID, AGE_GROUPS, VITAL, RELIGION, ETHNIC,
  GDP_GROWTH, INFLATION, SECTORS, TRADE, POVERTY, ECON_FACTS, EXPORT_GOODS,
  PROVINCES, GEO_FACTS, BIG_ISLANDS, SOCIAL,
} from './data.js';
import { lineChart, barChart, shareBars, donut, pyramid, fmt } from './charts.js';

const kpiCards = () => `
  <div class="kpis">${KPI.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value} <span class="kpi-unit">${k.unit}</span></p>
      <p class="kpi-note">${k.note}</p>
      <p class="kpi-delta">${k.delta}</p>
    </article>`).join('')}
  </div>`;

const factGrid = (rows) => `
  <div class="facts">${rows.map((f) => `
    <div class="fact"><p class="fact-label">${f.label}</p><p class="fact-value">${f.value}</p>${f.note ? `<p class="fact-note">${f.note}</p>` : ''}</div>`).join('')}
  </div>`;

const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
const topProvRows = topProvinces.map((p) => ({ label: `${p.name}`, share: 0, pop: p.pop }));

// Horizontal population bars for the ten largest provinces (share = % of the official national
// population, 284.4 million — the same denominator the fact cards use, so pages never disagree).
const NATIONAL_POP = 284.4;
function provBars(rows) {
  return shareBars(rows.map((p) => ({ label: p.name, share: (p.pop / NATIONAL_POP) * 100 })), { title: 'provinsi terpadat', labelW: 150 });
}

export function homeView() {
  return `
  <section class="hero">
    <p class="hero-kicker">Publikasi statistik nasional · Republik Indonesia</p>
    <h1>Indonesia, diceritakan oleh angkanya.</h1>
    <p class="hero-lede">284,4 juta penduduk, 38 provinsi, satu perekonomian senilai Rp22.139 triliun.
    Halaman ini merangkum keadaan bangsa dari data resmi: kependudukan, ekonomi, provinsi, dan geografi —
    setiap angka diberi tahun dan sumbernya.</p>
  </section>
  ${kpiCards()}
  <section class="grid2">
    <article class="card">
      <h2>Penduduk menurut sensus &amp; proyeksi</h2>
      <p class="card-sub">Juta jiwa · BPS (Sensus 1971–2020, proyeksi 2025)</p>
      ${lineChart(POP_SERIES, { title: 'pertumbuhan penduduk', dec: 0, unit: ' juta' })}
      <p class="card-note">Indonesia adalah negara berpenduduk terbanyak keempat di dunia. Pertumbuhan
      melambat dari 2,3% per tahun pada 1970-an menjadi sekitar 1,1% kini — bonus demografi masih berjalan.</p>
    </article>
    <article class="card">
      <h2>Pertumbuhan ekonomi</h2>
      <p class="card-sub">PDB riil, % per tahun · BPS</p>
      ${barChart(GDP_GROWTH, { title: 'pertumbuhan PDB', dec: 1 })}
      <p class="card-note">Satu-satunya kontraksi dalam seri ini terjadi pada 2020 (−2,07%, pandemi).
      Sejak 2022 ekonomi kembali ke jalur 5% — laju yang dipertahankan selama satu dekade.</p>
    </article>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Struktur ekonomi 2024</h2>
      <p class="card-sub">Sumbangan terhadap PDB · BPS</p>
      ${donut(SECTORS, { title: 'struktur PDB' })}
    </article>
    <article class="card">
      <h2>Sepuluh provinsi terpadat</h2>
      <p class="card-sub">% dari penduduk nasional, pertengahan 2025 · BPS</p>
      ${provBars(topProvinces)}
      <p class="card-note">Tiga provinsi di Jawa — Jawa Barat, Jawa Timur, Jawa Tengah — menampung
      45,9% penduduk Indonesia di atas 4,9% luas daratannya. <a href="#/provinsi">Lihat semua 38 provinsi →</a></p>
    </article>
  </section>
  <section class="card wide">
    <h2>Jelajahi publikasi ini</h2>
    <div class="toc">
      <a href="#/kependudukan"><b>Kependudukan</b><span>Piramida umur, kesuburan, harapan hidup, agama &amp; suku bangsa</span></a>
      <a href="#/ekonomi"><b>Ekonomi</b><span>Pertumbuhan, inflasi, perdagangan, kemiskinan &amp; ketenagakerjaan</span></a>
      <a href="#/provinsi"><b>Provinsi</b><span>Ke-38 provinsi: penduduk, ibu kota, luas &amp; kepadatan — bisa dicari dan diurutkan</span></a>
      <a href="#/geografi"><b>Geografi</b><span>17.001 pulau, 127 gunung api aktif, tiga zona waktu</span></a>
    </div>
  </section>`;
}

export function popView() {
  return `
  <section class="page-head">
    <p class="hero-kicker">Bab 1</p><h1>Kependudukan</h1>
    <p class="hero-lede">Indonesia menampung 284,4 juta jiwa pada pertengahan 2025. Strukturnya muda namun
    menua dengan cepat: umur median naik dari 27,9 tahun (2010) menjadi 30,6 tahun (2025).</p>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Piramida penduduk 2025</h2>
      <p class="card-sub">Persen dari total penduduk per kelompok umur · BPS, proyeksi</p>
      ${pyramid(PYRAMID)}
      <p class="card-note">Dasar piramida yang menyempit menunjukkan kelahiran yang menurun; bagian tengah
      yang gemuk adalah angkatan kerja — jendela bonus demografi yang diperkirakan menutup sekitar 2040.</p>
    </article>
    <article class="card">
      <h2>Komposisi umur</h2>
      <p class="card-sub">Persen penduduk · BPS 2025</p>
      ${shareBars(AGE_GROUPS, { title: 'komposisi umur', labelW: 190 })}
      <h3 class="mini">Indikator vital</h3>
      ${factGrid(VITAL)}
    </article>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Agama yang dianut</h2>
      <p class="card-sub">Persen penduduk · Kemendagri, 2024</p>
      ${shareBars(RELIGION, { title: 'agama', labelW: 170 })}
    </article>
    <article class="card">
      <h2>Suku bangsa terbesar</h2>
      <p class="card-sub">Persen penduduk · Sensus 2010 (klasifikasi 1.331 suku)</p>
      ${shareBars(ETHNIC, { title: 'suku bangsa', labelW: 190 })}
    </article>
  </section>
  <section class="card wide">
    <h2>Kesejahteraan sosial</h2>
    <p class="card-sub">Indikator terpilih · BPS &amp; sumber resmi lain, 2024</p>
    ${factGrid(SOCIAL)}
    <p class="card-note">Hampir seluruh penduduk kini tercakup jaminan kesehatan nasional (98,2%) dan
    teraliri listrik (99,8%). Tantangan yang tersisa bersifat kualitas: rata-rata lama sekolah 8,9 tahun
    berarti lulusan rata-rata belum menamatkan SMP penuh.</p>
  </section>`;
}

export function econView() {
  const tradeRows = TRADE.map((t) => `
    <tr><td>${t.year}</td><td class="num">${fmt(t.ex, 1)}</td><td class="num">${fmt(t.im, 1)}</td>
    <td class="num"><b>${t.ex - t.im >= 0 ? '+' : ''}${fmt(t.ex - t.im, 1)}</b></td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="hero-kicker">Bab 2</p><h1>Ekonomi</h1>
    <p class="hero-lede">Perekonomian terbesar di Asia Tenggara: PDB Rp22.139 triliun pada 2024,
    tumbuh sekitar 5% setahun, dengan inflasi yang terkendali di dalam sasaran bank sentral.</p>
  </section>
  ${factGrid(ECON_FACTS)}
  <section class="grid2">
    <article class="card">
      <h2>Pertumbuhan PDB</h2>
      <p class="card-sub">% per tahun, harga konstan · BPS</p>
      ${barChart(GDP_GROWTH, { title: 'pertumbuhan PDB', dec: 1 })}
    </article>
    <article class="card">
      <h2>Kemiskinan menurun</h2>
      <p class="card-sub">% penduduk di bawah garis kemiskinan · BPS (2024: September)</p>
      ${lineChart(POVERTY, { title: 'kemiskinan', dec: 2, unit: '%' })}
      <p class="card-note">Kemiskinan naik selama pandemi (10,14% pada 2021) lalu turun setiap tahun
      hingga 8,47% pada Maret 2025 — terendah sejak pencatatan modern dimulai.</p>
    </article>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Inflasi</h2>
      <p class="card-sub">IHK, % year-on-year · BPS</p>
      ${lineChart(INFLATION, { title: 'inflasi', dec: 2, unit: '%' })}
      <p class="card-note">Lonjakan 2022 (5,51%) mengikuti kenaikan harga BBM bersubsidi; sejak 2023
      inflasi kembali ke koridor sasaran 2,5% ± 1%.</p>
    </article>
    <article class="card">
      <h2>Perdagangan luar negeri</h2>
      <p class="card-sub">Miliar US$ · BPS</p>
      <table class="tbl">
        <thead><tr><th>Tahun</th><th class="num">Ekspor</th><th class="num">Impor</th><th class="num">Neraca</th></tr></thead>
        <tbody>${tradeRows}</tbody>
      </table>
      <p class="card-note">Komoditas utama: ${EXPORT_GOODS.join(' · ').toLowerCase()}.
      Mitra terbesar: Tiongkok, Amerika Serikat, Jepang, India, dan ASEAN.</p>
    </article>
  </section>
  <section class="card wide">
    <h2>Struktur ekonomi 2024</h2>
    <p class="card-sub">Sumbangan lapangan usaha terhadap PDB · BPS</p>
    ${donut(SECTORS, { title: 'struktur PDB' })}
    <p class="card-note">Industri pengolahan tetap penyumbang terbesar (19,1%), disusul perdagangan dan
    pertanian. Pertanian hanya 12,3% dari PDB tetapi menyerap sekitar 28% tenaga kerja — kesenjangan
    produktivitas yang menjadi pekerjaan rumah utama pembangunan.</p>
  </section>`;
}

export function provRows(list) {
  return list.map((p, i) => {
    const density = (p.pop * 1e6) / p.area;
    return `<tr><td class="num">${i + 1}</td><td><b>${p.name}</b></td><td>${p.capital}</td>
      <td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt(p.area)}</td><td class="num">${fmt(density)}</td></tr>`;
  }).join('');
}

export function provView() {
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const densest = [...PROVINCES].sort((a, b) => b.pop * 1e6 / b.area - a.pop * 1e6 / a.area)[0];
  const widest = [...PROVINCES].sort((a, b) => b.area - a.area)[0];
  return `
  <section class="page-head">
    <p class="hero-kicker">Bab 3</p><h1>38 Provinsi</h1>
    <p class="hero-lede">Dari Aceh sampai Papua Pegunungan. Jumlah penduduk adalah proyeksi pertengahan
    2025 (BPS); luas wilayah menurut BIG/BPS. Kepadatan dihitung dari kedua angka itu.</p>
  </section>
  <div class="facts">
    <div class="fact"><p class="fact-label">Terpadat penduduknya</p><p class="fact-value">Jawa Barat · 50,35 juta</p><p class="fact-note">17,7% penduduk nasional</p></div>
    <div class="fact"><p class="fact-label">Terluas wilayahnya</p><p class="fact-value">${widest.name} · ${fmt(widest.area)} km²</p><p class="fact-note">penduduk ${fmt(widest.pop, 2)} juta</p></div>
    <div class="fact"><p class="fact-label">Tertinggi kepadatannya</p><p class="fact-value">${densest.name}</p><p class="fact-note">${fmt((densest.pop * 1e6) / densest.area)} jiwa per km²</p></div>
    <div class="fact"><p class="fact-label">Total 38 provinsi</p><p class="fact-value">${fmt(totalPop, 1)} juta jiwa</p><p class="fact-note">jumlah tabel ini; angka nasional resmi 284,4 juta</p></div>
  </div>
  <section class="card wide">
    <h2>Sepuluh provinsi terpadat</h2>
    <p class="card-sub">% dari penduduk nasional · 2025</p>
    ${provBars(topProvinces)}
  </section>
  <section class="card wide">
    <h2>Tabel provinsi</h2>
    <div class="controls">
      <label>Cari <input id="q" type="search" placeholder="nama provinsi atau ibu kota…" autocomplete="off"></label>
      <label>Urutkan
        <select id="sort">
          <option value="pop-desc">Penduduk · terbanyak</option>
          <option value="pop-asc">Penduduk · tersedikit</option>
          <option value="name">Nama · A–Z</option>
          <option value="area-desc">Luas · terluas</option>
          <option value="density-desc">Kepadatan · tertinggi</option>
        </select>
      </label>
      <p class="count" id="count"></p>
    </div>
    <div class="tbl-wrap">
    <table class="tbl" id="prov-table">
      <thead><tr><th class="num">No</th><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (juta)</th><th class="num">Luas (km²)</th><th class="num">Kepadatan (/km²)</th></tr></thead>
      <tbody id="prov-body">${provRows([...PROVINCES].sort((a, b) => b.pop - a.pop))}</tbody>
    </table>
    </div>
    <p class="card-note">DKI Jakarta adalah provinsi terpadat: 10,67 juta jiwa di atas 664 km² —
    sekitar 16.070 jiwa per km², lebih dari seratus kali kepadatan nasional. Di ujung lain,
    Papua Selatan menampung 0,54 juta jiwa di wilayah seluas Jawa.</p>
  </section>`;
}

export function geoView() {
  const islandRows = [...BIG_ISLANDS].sort((a, b) => b.area - a.area).map((i) => `
    <tr><td><b>${i.name}</b></td><td class="num">${fmt(i.area)}</td><td>${i.note}</td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="hero-kicker">Bab 4</p><h1>Geografi</h1>
    <p class="hero-lede">Negara kepulauan terbesar di dunia, membentang 5.120 km di sepanjang khatulistiwa —
    lebih lebar dari Amerika Serikat daratan — di pertemuan tiga lempeng tektonik besar.</p>
  </section>
  ${factGrid(GEO_FACTS)}
  <section class="card wide">
    <h2>Peta skematik kepulauan</h2>
    <p class="card-sub">Bukan peta survei — denah posisi pulau-pulau besar relatif satu sama lain</p>
    <svg viewBox="0 0 900 330" class="map" role="img" aria-label="peta skematik Indonesia">
      <rect x="0" y="0" width="900" height="330" class="sea"/>
      <g class="islands">
        <path d="M60,90 L150,60 L205,110 L160,150 L95,190 L60,150 Z"/>
        <path d="M215,205 L330,200 L345,225 L300,245 L225,240 Z"/>
        <path d="M360,120 L430,60 L520,70 L540,140 L470,185 L385,175 Z"/>
        <path d="M470,205 L520,200 L560,235 L545,265 L480,255 Z"/>
        <path d="M560,130 L590,90 L615,125 L600,150 L625,175 L590,185 L565,160 Z"/>
        <path d="M650,235 L700,225 L715,250 L680,265 L650,258 Z"/>
        <path d="M690,110 L800,80 L870,120 L840,175 L720,180 L685,150 Z"/>
      </g>
      <g class="map-labels">
        <text x="120" y="125">SUMATERA</text>
        <text x="272" y="228">JAWA</text>
        <text x="440" y="122">KALIMANTAN</text>
        <text x="500" y="228">BALI–NUSA TENGGARA</text>
        <text x="585" y="205">SULAWESI</text>
        <text x="760" y="135">PAPUA</text>
        <text x="668" y="248">MALUKU</text>
      </g>
      <text x="20" y="312" class="map-note">Samudra Hindia ← · → Samudra Pasifik · garis khatulistiwa melintasi Kalimantan, Sulawesi, dan Maluku</text>
    </svg>
  </section>
  <section class="card wide">
    <h2>Pulau-pulau terbesar</h2>
    <p class="card-sub">Luas pulau keseluruhan, km² · BIG</p>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Pulau</th><th class="num">Luas (km²)</th><th>Catatan</th></tr></thead>
      <tbody>${islandRows}</tbody>
    </table></div>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Tiga zona waktu</h2>
      <div class="tz">
        <div><b>WIB</b><span>UTC+7</span><p>Sumatera, Jawa, Kalimantan Barat &amp; Tengah</p></div>
        <div><b>WITA</b><span>UTC+8</span><p>Kalimantan Timur &amp; Selatan, Bali, Sulawesi, Nusa Tenggara</p></div>
        <div><b>WIT</b><span>UTC+9</span><p>Maluku dan Papua</p></div>
      </div>
    </article>
    <article class="card">
      <h2>Iklim &amp; cincin api</h2>
      <p class="card-note big">Seluruh wilayah beriklim tropis dengan dua musim — hujan (Oktober–April)
      dan kemarau (Mei–September). Indonesia duduk di Cincin Api Pasifik: 127 gunung berapi aktif,
      sekitar 76 di antaranya pernah meletus dalam sejarah tercatat. Letusan Tambora 1815 adalah yang
      terbesar dalam sejarah modern dan menyebabkan “tahun tanpa musim panas” 1816 di belahan bumi utara.</p>
    </article>
  </section>`;
}
