// Nusantara dalam Angka — data.js
// All figures are compiled from public Indonesian official statistics (BPS — Badan Pusat Statistik,
// plus BIG, PVMBG, Kemendagri and APJII where noted) and are labelled with their reference year on the
// pages that show them. Population by province is the mid-2025 estimate set; totals are rounded, so
// columns may not sum exactly. Nothing in this file is fetched: the site runs fully offline.

export const EDITION = 'Edisi 2025 · diperbarui November 2025';

export const KPI = [
  { label: 'Penduduk (pertengahan 2025)', value: '284,4', unit: 'juta jiwa', note: 'Proyeksi BPS berbasis Sensus 2020', delta: '+1,1% per tahun' },
  { label: 'PDB 2024 (harga berlaku)', value: 'Rp22.139', unit: 'triliun', note: '≈ US$1,40 triliun · per kapita Rp78,6 juta', delta: 'Tumbuh 5,03% (2024)' },
  { label: 'Inflasi (Okt 2025, y-on-y)', value: '2,86', unit: '%', note: 'Dalam sasaran Bank Indonesia 2,5% ± 1%', delta: 'Inti 2,36%' },
  { label: 'Kemiskinan (Mar 2025)', value: '8,47', unit: '% · 23,85 juta jiwa', note: 'Titik terendah dalam sejarah pencatatan', delta: '−0,10 poin dari Sep 2024' },
];

// Penduduk Indonesia menurut sensus dan proyeksi, juta jiwa (BPS).
export const POP_SERIES = [
  [1971, 119.2], [1980, 147.5], [1990, 179.4], [2000, 206.3],
  [2010, 237.6], [2015, 255.5], [2020, 270.2], [2025, 284.4],
];

// Piramida penduduk 2025: persen dari total penduduk per kelompok umur lima tahunan (BPS, proyeksi).
export const PYRAMID = [
  { age: '75+', m: 0.75, f: 1.15 }, { age: '70–74', m: 0.80, f: 1.00 },
  { age: '65–69', m: 1.20, f: 1.40 }, { age: '60–64', m: 1.65, f: 1.80 },
  { age: '55–59', m: 2.10, f: 2.25 }, { age: '50–54', m: 2.60, f: 2.70 },
  { age: '45–49', m: 3.10, f: 3.15 }, { age: '40–44', m: 3.55, f: 3.55 },
  { age: '35–39', m: 3.90, f: 3.85 }, { age: '30–34', m: 4.15, f: 4.05 },
  { age: '25–29', m: 4.30, f: 4.20 }, { age: '20–24', m: 4.35, f: 4.20 },
  { age: '15–19', m: 4.30, f: 4.10 }, { age: '10–14', m: 4.40, f: 4.20 },
  { age: '5–9', m: 4.45, f: 4.25 }, { age: '0–4', m: 4.35, f: 4.15 },
];

export const AGE_GROUPS = [
  { label: '0–14 tahun (anak)', share: 25.6, note: '72,8 juta jiwa' },
  { label: '15–64 tahun (produktif)', share: 67.9, note: '193,1 juta jiwa' },
  { label: '65+ tahun (lansia)', share: 6.5, note: '18,5 juta jiwa' },
];

export const VITAL = [
  { label: 'Umur harapan hidup (2024)', value: '74,2 tahun' },
  { label: 'Angka kelahiran total / TFR (2024)', value: '2,11 anak' },
  { label: 'Kematian bayi (2024)', value: '15,9 per 1.000 lahir hidup' },
  { label: 'Rasio jenis kelamin (2025)', value: '102 laki-laki per 100 perempuan' },
  { label: 'Umur median (2025)', value: '30,6 tahun' },
  { label: 'Kepadatan (2025)', value: '149 jiwa per km²' },
  { label: 'Penduduk perkotaan (2025)', value: '58,6%' },
  { label: 'Rasio ketergantungan (2025)', value: '47,3' },
];

export const RELIGION = [
  { label: 'Islam', share: 87.1 }, { label: 'Kristen', share: 7.4 },
  { label: 'Katolik', share: 3.1 }, { label: 'Hindu', share: 1.7 },
  { label: 'Buddha', share: 0.7 }, { label: 'Konghucu & lainnya', share: 0.1 },
];

export const ETHNIC = [
  { label: 'Jawa', share: 40.1 }, { label: 'Sunda', share: 15.5 },
  { label: 'Melayu', share: 3.7 }, { label: 'Batak', share: 3.6 },
  { label: 'Madura', share: 3.0 }, { label: 'Betawi', share: 2.9 },
  { label: 'Minangkabau', share: 2.7 }, { label: 'Bugis', share: 2.7 },
  { label: 'Lainnya (1.300+ suku)', share: 25.8 },
];

// Pertumbuhan PDB riil, persen per tahun (BPS).
export const GDP_GROWTH = [
  [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02],
  [2020, -2.07], [2021, 3.69], [2022, 5.31], [2023, 5.05], [2024, 5.03],
];

// Inflasi IHK akhir tahun, persen y-on-y (BPS); titik terakhir Oktober 2025.
export const INFLATION = [
  ['2019', 2.72], ['2020', 1.68], ['2021', 1.87], ['2022', 5.51],
  ['2023', 2.61], ['2024', 1.57], ['Okt 2025', 2.86],
];

// Struktur PDB menurut lapangan usaha, persen (BPS, 2024).
export const SECTORS = [
  { label: 'Industri pengolahan', share: 19.1 },
  { label: 'Perdagangan besar & eceran', share: 13.0 },
  { label: 'Pertanian, kehutanan, perikanan', share: 12.3 },
  { label: 'Konstruksi', share: 9.9 },
  { label: 'Pertambangan & penggalian', share: 9.0 },
  { label: 'Transportasi & pergudangan', share: 6.4 },
  { label: 'Informasi & komunikasi', share: 4.3 },
  { label: 'Jasa keuangan & asuransi', share: 4.3 },
  { label: 'Lapangan usaha lainnya', share: 21.7 },
];

// Perdagangan luar negeri, miliar US$ (BPS).
export const TRADE = [
  { year: 2020, ex: 163.2, im: 141.6 }, { year: 2021, ex: 231.6, im: 196.2 },
  { year: 2022, ex: 291.9, im: 237.4 }, { year: 2023, ex: 258.8, im: 221.9 },
  { year: 2024, ex: 264.7, im: 233.7 },
];

// Tingkat kemiskinan, persen (BPS, Maret tiap tahun kecuali 2024 = September).
export const POVERTY = [
  [2019, 9.41], [2020, 9.78], [2021, 10.14], [2022, 9.54],
  [2023, 9.36], [2024, 8.57], [2025, 8.47],
];

export const ECON_FACTS = [
  { label: 'PDB per kapita (2024)', value: 'Rp78,6 juta', note: '≈ US$4.960' },
  { label: 'Pengangguran terbuka / TPT (Feb 2025)', value: '4,76%', note: '7,28 juta jiwa' },
  { label: 'Angkatan kerja (Feb 2025)', value: '153,05 juta', note: '145,77 juta bekerja' },
  { label: 'Upah rata-rata buruh (Feb 2025)', value: 'Rp3,09 juta', note: 'per bulan' },
  { label: 'Surplus dagang (2024)', value: 'US$31,04 miliar', note: '56 bulan surplus beruntun s.d. Des 2024' },
  { label: 'Cadangan devisa (Des 2024)', value: 'US$155,7 miliar', note: 'Bank Indonesia' },
  { label: 'Gini ratio (Mar 2025)', value: '0,375', note: 'turun dari 0,379' },
  { label: 'IPM / Indeks Pembangunan Manusia (2024)', value: '75,02', note: 'kategori tinggi' },
];

export const EXPORT_GOODS = [
  'Batu bara', 'Minyak kelapa sawit (CPO)', 'Besi & baja', 'Gas alam',
  'Nikel & feronikel', 'Elektronik', 'Tekstil & alas kaki', 'Karet & olahannya',
];

// 38 provinsi: ibu kota, penduduk pertengahan 2025 (juta jiwa, proyeksi BPS), luas wilayah (km², BIG/BPS).
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5.62, area: 57956 },
  { name: 'Sumatera Utara', capital: 'Medan', pop: 15.85, area: 72981 },
  { name: 'Sumatera Barat', capital: 'Padang', pop: 5.91, area: 42012 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6.83, area: 87023 },
  { name: 'Jambi', capital: 'Jambi', pop: 3.76, area: 50058 },
  { name: 'Sumatera Selatan', capital: 'Palembang', pop: 8.90, area: 91592 },
  { name: 'Bengkulu', capital: 'Bengkulu', pop: 2.13, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.42, area: 34623 },
  { name: 'Kep. Bangka Belitung', capital: 'Pangkal Pinang', pop: 1.53, area: 16424 },
  { name: 'Kep. Riau', capital: 'Tanjung Pinang', pop: 2.27, area: 8201 },
  { name: 'DKI Jakarta', capital: 'Jakarta', pop: 10.67, area: 664 },
  { name: 'Jawa Barat', capital: 'Bandung', pop: 50.35, area: 35377 },
  { name: 'Jawa Tengah', capital: 'Semarang', pop: 38.23, area: 32800 },
  { name: 'DI Yogyakarta', capital: 'Yogyakarta', pop: 3.76, area: 3133 },
  { name: 'Jawa Timur', capital: 'Surabaya', pop: 42.09, area: 47799 },
  { name: 'Banten', capital: 'Serang', pop: 12.43, area: 9662 },
  { name: 'Bali', capital: 'Denpasar', pop: 4.36, area: 5780 },
  { name: 'Nusa Tenggara Barat', capital: 'Mataram', pop: 5.65, area: 18572 },
  { name: 'Nusa Tenggara Timur', capital: 'Kupang', pop: 5.66, area: 48718 },
  { name: 'Kalimantan Barat', capital: 'Pontianak', pop: 5.87, area: 147307 },
  { name: 'Kalimantan Tengah', capital: 'Palangka Raya', pop: 2.84, area: 153564 },
  { name: 'Kalimantan Selatan', capital: 'Banjarbaru', pop: 4.30, area: 38744 },
  { name: 'Kalimantan Timur', capital: 'Samarinda', pop: 3.96, area: 129066 },
  { name: 'Kalimantan Utara', capital: 'Tanjung Selor', pop: 0.73, area: 75467 },
  { name: 'Sulawesi Utara', capital: 'Manado', pop: 2.70, area: 13851 },
  { name: 'Sulawesi Tengah', capital: 'Palu', pop: 3.12, area: 61841 },
  { name: 'Sulawesi Selatan', capital: 'Makassar', pop: 9.46, area: 46717 },
  { name: 'Sulawesi Tenggara', capital: 'Kendari', pop: 2.80, area: 38067 },
  { name: 'Gorontalo', capital: 'Gorontalo', pop: 1.26, area: 11257 },
  { name: 'Sulawesi Barat', capital: 'Mamuju', pop: 1.53, area: 16787 },
  { name: 'Maluku', capital: 'Ambon', pop: 1.95, area: 46914 },
  { name: 'Maluku Utara', capital: 'Sofifi', pop: 1.39, area: 31982 },
  { name: 'Papua Barat', capital: 'Manokwari', pop: 0.57, area: 99671 },
  { name: 'Papua Barat Daya', capital: 'Sorong', pop: 0.62, area: 39122 },
  { name: 'Papua', capital: 'Jayapura', pop: 1.09, area: 82680 },
  { name: 'Papua Selatan', capital: 'Merauke', pop: 0.54, area: 117849 },
  { name: 'Papua Tengah', capital: 'Nabire', pop: 1.39, area: 66129 },
  { name: 'Papua Pegunungan', capital: 'Wamena', pop: 1.47, area: 51213 },
];

export const GEO_FACTS = [
  { label: 'Luas daratan', value: '1.904.569 km²', note: 'urutan ke-14 dunia' },
  { label: 'Luas perairan', value: '3.257.483 km²', note: 'negara kepulauan terbesar di dunia' },
  { label: 'Jumlah pulau', value: '17.001', note: 'pulau bernama & terverifikasi (2023)' },
  { label: 'Garis pantai', value: '±99.000 km', note: 'terpanjang kedua di dunia (BIG)' },
  { label: 'Gunung berapi aktif', value: '127', note: 'terbanyak di dunia (PVMBG)' },
  { label: 'Puncak tertinggi', value: 'Puncak Jaya · 4.884 m', note: 'Pegunungan Sudirman, Papua Tengah' },
  { label: 'Danau terbesar', value: 'Toba · 1.130 km²', note: 'danau vulkanik terbesar di dunia' },
  { label: 'Sungai terpanjang', value: 'Kapuas · 1.143 km', note: 'Kalimantan Barat' },
  { label: 'Rentang barat–timur', value: '5.120 km', note: '95° BT – 141° BT, tiga zona waktu' },
  { label: 'Bahasa daerah', value: '700+', note: 'bahasa ibu yang masih hidup' },
];

export const BIG_ISLANDS = [
  { name: 'Kalimantan', area: 748168, note: 'terbesar di Indonesia; dibagi dengan Malaysia & Brunei' },
  { name: 'Papua (bagian barat Nugini)', area: 785753, note: 'pulau terbesar kedua di dunia; dibagi dengan Papua Nugini' },
  { name: 'Sumatera', area: 473481, note: 'pulau terbesar yang seluruhnya wilayah Indonesia' },
  { name: 'Sulawesi', area: 174600, note: 'bentuk khas empat semenanjung' },
  { name: 'Jawa', area: 138794, note: 'terpadat: dihuni ±56% penduduk Indonesia' },
  { name: 'Timor (bagian barat)', area: 30777, note: 'dibagi dengan Timor Leste' },
  { name: 'Halmahera', area: 17780, note: 'pulau terbesar di Kepulauan Maluku' },
  { name: 'Seram', area: 17100, note: 'Maluku' },
  { name: 'Sumbawa', area: 15448, note: 'Nusa Tenggara Barat' },
  { name: 'Flores', area: 14300, note: 'Nusa Tenggara Timur' },
];

export const SOCIAL = [
  { label: 'Melek huruf 15+ (2024)', value: '96,8%' },
  { label: 'Rata-rata lama sekolah (2024)', value: '8,9 tahun' },
  { label: 'Harapan lama sekolah (2024)', value: '13,2 tahun' },
  { label: 'Pengguna internet (2024)', value: '79,5% penduduk', note: 'survei APJII' },
  { label: 'Rasio elektrifikasi (2024)', value: '99,8%' },
  { label: 'Akses air minum layak (2024)', value: '92,1%' },
  { label: 'Sanitasi layak (2024)', value: '83,5%' },
  { label: 'Jaminan kesehatan / JKN (2024)', value: '98,2% penduduk', note: 'BPJS Kesehatan' },
];
