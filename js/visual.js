// visual.js - ikon 3D (isometrik), ilustrasi, dan diagram tiap fase
// semua digambar pakai SVG supaya tidak perlu file gambar

// palet warna: atas (terang), kiri (asli), kanan (gelap)
var warna = {
  navy:  ["#3a5a68", "#213843", "#162a31"],
  teal:  ["#8cc4ba", "#468D8B", "#2f6b6a"],
  muda:  ["#b5ddd5", "#74B3A8", "#4f9387"],
  krem:  ["#fdf0e3", "#F6DAC0", "#dcb994"],
  peach: ["#ffd0a8", "#FEAF76", "#e08f55"],
  coral: ["#f0947f", "#DA6D58", "#b2503e"]
};

function poly(titik, isi) {
  var s = "";
  for (var i = 0; i < titik.length; i++) s += titik[i][0] + "," + titik[i][1] + " ";
  return "<polygon points='" + s + "' fill='" + isi + "'/>";
}

// balok isometrik. (cx, cy) = titik tengah sisi atas, s = setengah lebar, h = tinggi
function kubus(cx, cy, s, h, w) {
  var t = s / 2;
  return poly([[cx, cy - t], [cx + s, cy], [cx, cy + t], [cx - s, cy]], w[0]) +
         poly([[cx - s, cy], [cx, cy + t], [cx, cy + t + h], [cx - s, cy + h]], w[1]) +
         poly([[cx, cy + t], [cx + s, cy], [cx + s, cy + h], [cx, cy + t + h]], w[2]);
}

// jendela kecil di sisi kiri balok
function jendela(cx, cy, s, u1, u2, v1, v2, isi) {
  var t = s / 2;
  function p(u, v) { return [cx - s + u * s, cy + u * t + v]; }
  return poly([p(u1, v1), p(u2, v1), p(u2, v2), p(u1, v2)], isi);
}

function bayangan(cx, cy, rx) {
  return "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + (rx / 3.2) + "' fill='#213843' opacity='0.18'/>";
}

// ---------- ikon 3D per fase ----------
function ikonFase(kode, ukuran) {
  ukuran = ukuran || 64;
  var g = "";
  if (kode === "prelim") {
    // fondasi bertingkat + bendera
    g += bayangan(50, 92, 36);
    g += kubus(50, 70, 34, 10, warna.krem);
    g += kubus(50, 58, 25, 10, warna.teal);
    g += kubus(50, 46, 16, 10, warna.peach);
    g += "<line x1='50' y1='38' x2='50' y2='10' stroke='#213843' stroke-width='2.5'/>";
    g += poly([[51, 10], [70, 16], [51, 22]], warna.coral[1]);
  } else if (kode === "a") {
    // gunung, bulan, dan bendera (visi)
    g += bayangan(50, 90, 38);
    g += "<circle cx='76' cy='20' r='10' fill='#F6DAC0'/><circle cx='76' cy='20' r='14' fill='#F6DAC0' opacity='0.25'/>";
    g += kubus(50, 72, 40, 7, warna.muda);
    g += poly([[30, 72], [58, 38], [84, 74]], warna.peach[2]);
    g += poly([[30, 72], [58, 38], [60, 78]], warna.peach[1]);
    g += poly([[14, 74], [42, 26], [48, 82]], warna.coral[1]);
    g += poly([[48, 82], [42, 26], [70, 76]], warna.coral[2]);
    g += poly([[42, 26], [36, 37], [41, 35], [45, 39], [48, 35]], "#F6DAC0");
    g += "<line x1='42' y1='26' x2='42' y2='8' stroke='#213843' stroke-width='2'/>";
    g += poly([[43, 8], [56, 12], [43, 16]], warna.navy[1]);
  } else if (kode === "b") {
    // gedung organisasi
    g += bayangan(52, 92, 36);
    g += kubus(38, 40, 17, 42, warna.navy);
    g += kubus(66, 58, 17, 24, warna.teal);
    for (var r = 0; r < 4; r++) {
      g += jendela(38, 40, 17, 0.2, 0.45, 8 + r * 9, 13 + r * 9, "#FEAF76");
      g += jendela(38, 40, 17, 0.6, 0.85, 8 + r * 9, 13 + r * 9, r % 2 ? "#F6DAC0" : "#FEAF76");
    }
    for (var q = 0; q < 2; q++) {
      g += jendela(66, 58, 17, 0.2, 0.45, 7 + q * 8, 12 + q * 8, "#F6DAC0");
      g += jendela(66, 58, 17, 0.6, 0.85, 7 + q * 8, 12 + q * 8, "#F6DAC0");
    }
  } else if (kode === "c") {
    // database + jendela aplikasi
    g += bayangan(48, 92, 38);
    g += "<rect x='16' y='40' width='40' height='36' fill='" + warna.teal[1] + "'/>";
    g += "<rect x='36' y='40' width='20' height='36' fill='" + warna.teal[2] + "'/>";
    g += "<ellipse cx='36' cy='76' rx='20' ry='8' fill='" + warna.teal[2] + "'/>";
    g += "<ellipse cx='36' cy='40' rx='20' ry='8' fill='" + warna.teal[0] + "'/>";
    g += "<path d='M16 52 a20 8 0 0 0 40 0' fill='none' stroke='#b5ddd5' stroke-width='2'/>";
    g += "<path d='M16 64 a20 8 0 0 0 40 0' fill='none' stroke='#b5ddd5' stroke-width='2'/>";
    g += poly([[56, 22], [90, 38], [90, 70], [56, 54]], "#F6DAC0");
    g += poly([[56, 22], [90, 38], [90, 45], [56, 29]], warna.coral[1]);
    g += poly([[90, 38], [93, 37], [93, 69], [90, 70]], warna.krem[2]);
    g += "<line x1='61' y1='36' x2='84' y2='47' stroke='#468D8B' stroke-width='3'/>";
    g += "<line x1='61' y1='43' x2='78' y2='51' stroke='#74B3A8' stroke-width='3'/>";
    g += "<line x1='61' y1='50' x2='84' y2='61' stroke='#74B3A8' stroke-width='3'/>";
  } else if (kode === "d") {
    // rak server
    g += bayangan(50, 94, 30);
    g += kubus(50, 22, 24, 56, warna.navy);
    for (var k = 1; k <= 5; k++) {
      var v = k * 10;
      g += "<line x1='" + (50 + 3) + "' y1='" + (22 + 12 - 1.5 + v) + "' x2='" + (50 + 21) + "' y2='" + (22 + 1.5 + v) + "' stroke='#3a5a68' stroke-width='3'/>";
      g += "<circle cx='" + (50 + 6) + "' cy='" + (22 + 10.5 + v - 4) + "' r='1.8' fill='" + (k % 2 ? "#FEAF76" : "#74B3A8") + "'/>";
    }
    g += kubus(80, 80, 9, 6, warna.peach);
    g += kubus(20, 80, 9, 6, warna.muda);
  } else if (kode === "e") {
    // bola lampu ide
    g += bayangan(50, 94, 22);
    g += "<line x1='50' y1='4' x2='50' y2='12' stroke='#FEAF76' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='20' y1='16' x2='26' y2='22' stroke='#FEAF76' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='80' y1='16' x2='74' y2='22' stroke='#FEAF76' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='12' y1='42' x2='20' y2='42' stroke='#FEAF76' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='88' y1='42' x2='80' y2='42' stroke='#FEAF76' stroke-width='3' stroke-linecap='round'/>";
    g += "<circle cx='50' cy='42' r='24' fill='#DA6D58'/>";
    g += "<circle cx='47' cy='39' r='21' fill='#FEAF76'/>";
    g += "<circle cx='41' cy='33' r='8' fill='#ffe3c9'/>";
    g += "<rect x='40' y='64' width='20' height='8' fill='#74B3A8'/>";
    g += "<rect x='50' y='64' width='10' height='8' fill='#4f9387'/>";
    g += "<rect x='41' y='72' width='18' height='6' fill='#468D8B'/>";
    g += "<rect x='50' y='72' width='9' height='6' fill='#2f6b6a'/>";
    g += "<rect x='44' y='78' width='12' height='5' rx='2' fill='#213843'/>";
  } else if (kode === "f") {
    // papan jalan dengan pin (roadmap)
    g += bayangan(50, 94, 40);
    g += kubus(50, 64, 40, 8, warna.krem);
    g += "<path d='M16 64 Q34 72 46 62 T84 62' fill='none' stroke='#468D8B' stroke-width='4' stroke-dasharray='6 4'/>";
    var pin = [[24, 66, "#468D8B"], [50, 60, "#FEAF76"], [78, 62, "#DA6D58"]];
    for (var p = 0; p < pin.length; p++) {
      var x = pin[p][0], y = pin[p][1] - 4;
      g += poly([[x - 6, y - 16], [x + 6, y - 16], [x, y]], pin[p][2]);
      g += "<circle cx='" + x + "' cy='" + (y - 18) + "' r='7' fill='" + pin[p][2] + "'/>";
      g += "<circle cx='" + x + "' cy='" + (y - 18) + "' r='2.6' fill='#fff'/>";
    }
  } else if (kode === "g") {
    // perisai dengan centang
    g += bayangan(50, 94, 28);
    g += "<path d='M54 12 L84 22 L84 50 C84 70 70 82 54 90 C38 82 24 70 24 50 L24 22 Z' fill='#162a31'/>";
    g += "<path d='M50 8 L80 18 L80 46 C80 66 66 78 50 86 C34 78 20 66 20 46 L20 18 Z' fill='#468D8B'/>";
    g += "<path d='M50 8 L80 18 L80 46 C80 66 66 78 50 86 Z' fill='#2f6b6a'/>";
    g += "<path d='M34 46 L46 58 L68 34' fill='none' stroke='#F6DAC0' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/>";
  } else {
    // beranda: rumah kecil
    g += bayangan(50, 92, 34);
    g += kubus(50, 52, 28, 26, warna.krem);
    g += poly([[22, 52], [50, 22], [50, 66]], warna.coral[1]);
    g += poly([[50, 22], [78, 52], [50, 66]], warna.coral[2]);
  }
  return "<svg class='ikon3d' viewBox='0 0 100 100' width='" + ukuran + "' height='" + ukuran + "'>" + g + "</svg>";
}

// ---------- ikon kecil untuk judul bagian ----------
function ikonBagian(jenis) {
  var w = { tanya: warna.peach, tujuan: warna.coral, input: warna.teal, aktivitas: warna.navy, output: warna.muda, contoh: warna.peach, visual: warna.teal };
  var c = w[jenis] || warna.teal;
  var g = "<rect x='4' y='9' width='32' height='29' rx='7' fill='" + c[2] + "'/>";
  g += "<rect x='4' y='4' width='32' height='29' rx='7' fill='" + c[1] + "'/>";
  g += "<rect x='8' y='6' width='24' height='8' rx='4' fill='" + c[0] + "' opacity='0.55'/>";
  var putih = jenis === "output" || jenis === "contoh" || jenis === "tanya" ? "#213843" : "#fff";
  if (jenis === "tanya") g += "<text x='20' y='26' text-anchor='middle' font-size='18' font-weight='bold' fill='" + putih + "'>?</text>";
  if (jenis === "tujuan") g += "<circle cx='20' cy='19' r='9' fill='none' stroke='#fff' stroke-width='2.5'/><circle cx='20' cy='19' r='3.5' fill='#fff'/>";
  if (jenis === "input") g += "<path d='M20 8 V20 M14 15 L20 21 L26 15 M11 22 V28 H29 V22' fill='none' stroke='#fff' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/>";
  if (jenis === "aktivitas") g += "<circle cx='12' cy='12' r='2' fill='#FEAF76'/><circle cx='12' cy='19' r='2' fill='#FEAF76'/><circle cx='12' cy='26' r='2' fill='#FEAF76'/><path d='M17 12 H29 M17 19 H29 M17 26 H26' stroke='#fff' stroke-width='2.5' stroke-linecap='round'/>";
  if (jenis === "output") g += "<path d='M11 16 V28 H29 V16 M20 22 V8 M14 13 L20 7 L26 13' fill='none' stroke='" + putih + "' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/>";
  if (jenis === "contoh") g += "<path d='M20 7 L23.5 14.5 L31.5 15.3 L25.5 20.7 L27.3 28.5 L20 24.4 L12.7 28.5 L14.5 20.7 L8.5 15.3 L16.5 14.5 Z' fill='" + putih + "'/>";
  if (jenis === "visual") g += "<rect x='10' y='22' width='4' height='7' fill='#fff'/><rect x='18' y='16' width='4' height='13' fill='#fff'/><rect x='26' y='10' width='4' height='19' fill='#FEAF76'/>";
  return "<svg class='ikon-bagian' viewBox='0 0 40 40' width='34' height='34'>" + g + "</svg>";
}

// ---------- ilustrasi pemandangan (seperti palet) ----------
function heroLandskap() {
  var s = "<svg class='hero-svg' viewBox='0 0 1000 340' preserveAspectRatio='xMidYMid slice'>";
  s += "<defs><linearGradient id='langit' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#1c2f37'/><stop offset='0.55' stop-color='#2d5a5d'/><stop offset='1' stop-color='#468D8B'/></linearGradient>";
  s += "<linearGradient id='laut' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#74B3A8'/><stop offset='1' stop-color='#213843'/></linearGradient></defs>";
  s += "<rect width='1000' height='340' fill='url(#langit)'/>";
  // bintang
  var bintang = [[120, 40], [260, 70], [410, 30], [560, 60], [690, 25], [880, 80], [940, 30], [330, 110], [60, 120]];
  for (var i = 0; i < bintang.length; i++) s += "<circle cx='" + bintang[i][0] + "' cy='" + bintang[i][1] + "' r='1.6' fill='#F6DAC0' opacity='0.7'/>";
  // bulan
  s += "<circle cx='790' cy='92' r='60' fill='#F6DAC0' opacity='0.12'/><circle cx='790' cy='92' r='38' fill='#F6DAC0'/>";
  // gunung belakang
  s += "<polygon points='0,230 120,150 230,205 360,120 480,200 600,140 720,210 850,130 1000,200 1000,260 0,260' fill='#F6DAC0' opacity='0.85'/>";
  // gunung tengah
  s += "<polygon points='0,250 90,175 170,240 300,160 420,250' fill='#FEAF76'/>";
  s += "<polygon points='90,175 130,250 170,240' fill='#e08f55'/>";
  s += "<polygon points='560,255 690,165 800,245 900,180 1000,240 1000,260 560,260' fill='#FEAF76'/>";
  s += "<polygon points='690,165 740,255 800,245' fill='#e08f55'/>";
  // gunung depan
  s += "<polygon points='0,270 60,215 140,270' fill='#DA6D58'/><polygon points='60,215 100,270 140,270' fill='#b2503e'/>";
  s += "<polygon points='250,270 330,200 430,270' fill='#DA6D58'/><polygon points='330,200 370,270 430,270' fill='#b2503e'/>";
  s += "<polygon points='820,270 910,205 1000,262 1000,270' fill='#DA6D58'/><polygon points='910,205 950,270 1000,262' fill='#b2503e'/>";
  // perahu layar kecil
  s += "<polygon points='520,262 520,205 552,262' fill='#213843'/><polygon points='516,206 516,262 494,262' fill='#2b4652'/><polygon points='488,264 560,264 548,274 500,274' fill='#213843'/>";
  // laut
  s += "<rect y='270' width='1000' height='70' fill='url(#laut)'/>";
  s += "<rect y='270' width='1000' height='2' fill='#b5ddd5' opacity='0.8'/>";
  for (var j = 0; j < 6; j++) s += "<rect x='" + (80 + j * 150) + "' y='" + (285 + (j % 3) * 12) + "' width='" + (60 + (j % 2) * 40) + "' height='2' rx='1' fill='#b5ddd5' opacity='0.35'/>";
  s += "<ellipse cx='790' cy='300' rx='26' ry='3' fill='#F6DAC0' opacity='0.4'/>";
  s += "</svg>";
  return s;
}

// gunung kecil untuk hiasan kepala halaman
function hiasanGunung() {
  return "<svg class='hiasan-gunung' viewBox='0 0 260 90' preserveAspectRatio='xMaxYMax meet'>" +
    "<circle cx='206' cy='26' r='14' fill='#F6DAC0'/>" +
    "<polygon points='40,90 110,30 170,90' fill='#FEAF76'/><polygon points='110,30 140,90 170,90' fill='#e08f55'/>" +
    "<polygon points='120,90 190,42 260,90' fill='#DA6D58'/><polygon points='190,42 220,90 260,90' fill='#b2503e'/>" +
    "<polygon points='110,30 100,40 108,38 113,44 118,38' fill='#F6DAC0'/>" +
    "</svg>";
}

// ---------- diagram per fase ----------
function visualFase(kode) {
  var h = "";
  if (kode === "prelim") {
    h += "<div class='org'>";
    h += "<div class='org-kotak org-sponsor'>Sponsor<br><b>Direktur Kemahasiswaan</b></div>";
    h += "<div class='org-garis'></div>";
    h += "<div class='org-kotak org-lead'>Lead Architect<br><b>Arsitek DSTI</b></div>";
    h += "<div class='org-garis'></div>";
    h += "<div class='org-baris'>";
    h += "<div class='org-kotak'>Kasubdit Beasiswa</div><div class='org-kotak'>Dit. Keuangan</div><div class='org-kotak'>Dit. Pendidikan</div>";
    h += "</div>";
    h += "<p class='org-ket'>Disahkan oleh <b>Komite TI Universitas</b></p>";
    h += "</div>";
    h += "<div class='prinsip-grid'>";
    var prinsip = [
      ["P1", "Pakai ulang > beli > buat", warna.teal],
      ["P2", "Satu login SSO", warna.navy],
      ["P3", "Data dari sumbernya", warna.muda],
      ["P4", "Lindungi data pribadi (UU PDP)", warna.coral],
      ["P5", "Nyaman di ponsel", warna.peach]
    ];
    for (var i = 0; i < prinsip.length; i++) {
      h += "<div class='prinsip'><svg class='ikon3d' viewBox='0 0 60 60' width='52' height='52'>" + kubus(30, 16, 22, 20, prinsip[i][2]) + "</svg>" +
           "<b class='p-kode'>" + prinsip[i][0] + "</b><span>" + prinsip[i][1] + "</span></div>";
    }
    h += "</div>";
  } else if (kode === "a") {
    h += "<div class='dua-kolom'>";
    h += "<div><p class='judul-mini'>Stakeholder Map (pengaruh vs kepentingan)</p>";
    h += "<div class='stake-wrap'><div class='stake-sumbu-y'>Pengaruh &uarr;</div><div class='stake-grid'>";
    h += "<div class='stake s-puas'><b>Keep satisfied</b>Wakil Dekan, Donor, SPI &amp; petugas PDP</div>";
    h += "<div class='stake s-kunci'><b>Key players</b>Direktur, Subdit Beasiswa, Dit. Keuangan, DSTI</div>";
    h += "<div class='stake s-pantau'><b>Monitor</b>Unit lain di kampus</div>";
    h += "<div class='stake s-info'><b>Keep informed</b>Mahasiswa pendaftar, Kabinet KM</div>";
    h += "</div></div><div class='stake-sumbu-x'>Kepentingan &rarr;</div></div>";
    h += "<div><p class='judul-mini'>KPI target (value proposition)</p><div class='kpi-grid'>";
    h += "<div class='kpi k1'><span>0</span>penerima ganda</div>";
    h += "<div class='kpi k2'><span>&le;14</span>hari dana cair</div>";
    h += "<div class='kpi k3'><span>3</span>hari kerja laporan donor</div>";
    h += "<div class='kpi k4'><span>1&times;</span>unggah dokumen / semester</div>";
    h += "</div></div>";
    h += "</div>";
  } else if (kode === "b") {
    h += "<p class='judul-mini'>Value chain proses beasiswa target (8 fungsi bisnis)</p>";
    h += "<div class='chevron-wrap'>";
    for (var f = 0; f < fungsiBisnis.length; f++) {
      var bagian = fungsiBisnis[f].split(" ");
      h += "<div class='chevron c" + (f % 4) + "'><b>" + bagian[0] + "</b>" + bagian.slice(1).join(" ") + "</div>";
    }
    h += "</div>";
    h += "<div class='banding'>";
    h += "<div class='banding-kotak baseline'><b>Baseline</b>Google Form &rarr; Excel &rarr; email ke fakultas &rarr; ketik ulang SK &rarr; ketik ulang rekening</div>";
    h += "<div class='banding-panah'>&rarr;</div>";
    h += "<div class='banding-kotak target'><b>Target</b>Satu alur di Portal: daftar dengan SSO, verifikasi otomatis, seleksi fakultas, cek ganda, pencairan terintegrasi</div>";
    h += "</div>";
  } else if (kode === "c") {
    h += "<div class='dua-kolom'>";
    h += "<div><p class='judul-mini'>Application landscape - Baseline</p>" + diagramBaseline() + "</div>";
    h += "<div><p class='judul-mini'>Application landscape - Target</p>" + diagramTarget() + "</div>";
    h += "</div>";
    h += "<p class='legenda'><span class='garis-putus'></span> data dipindah manual (unduh, salin, ketik ulang) &nbsp; <span class='garis-utuh'></span> integrasi otomatis</p>";
  } else if (kode === "d") {
    h += "<div class='dua-kolom'>";
    h += "<div>" + diagramStack() + "</div>";
    h += "<div><p class='judul-mini'>Technology Standards (ringkas)</p><div class='std-list'>";
    var std = [["Aplikasi", "PHP 8.2 + Laravel 10", warna.teal], ["Basis data", "PostgreSQL 15", warna.navy], ["Dokumen", "File storage terenkripsi", warna.coral], ["Akses", "HTTPS / TLS 1.2+ dan SSO", warna.peach], ["Integrasi", "Impor CSV &rarr; REST API, SFTP", warna.muda]];
    for (var d = 0; d < std.length; d++) {
      h += "<div class='std'><svg viewBox='0 0 40 40' width='32' height='32'>" + kubus(20, 14, 14, 12, std[d][2]) + "</svg><div><b>" + std[d][0] + "</b><br>" + std[d][1] + "</div></div>";
    }
    h += "</div></div></div>";
  } else if (kode === "e") {
    h += "<p class='judul-mini'>Dari gap ke Transition Architectures</p>";
    h += "<div class='ta-jalan'>";
    h += "<div class='ta-kartu ta-k1'>" + ikonFase("prelim", 46) + "<b>TA-1</b><span>Pendaftaran Terpusat</span><small>Bulan 1 - 7 · WP-01 s.d. WP-04</small></div>";
    h += "<div class='ta-panah'></div>";
    h += "<div class='ta-kartu ta-k2'>" + ikonFase("c", 46) + "<b>TA-2</b><span>Seleksi &amp; Pencairan Terintegrasi</span><small>Bulan 6 - 10 · WP-05 s.d. WP-07</small></div>";
    h += "<div class='ta-panah'></div>";
    h += "<div class='ta-kartu ta-k3'>" + ikonFase("a", 46) + "<b>Target</b><span>Satu Pintu Beasiswa UCN</span><small>Bulan 11 - 12 · WP-08, WP-09</small></div>";
    h += "</div>";
  } else if (kode === "f") {
    h += "<p class='judul-mini'>Roadmap 12 bulan (Jan - Des 2027)</p>" + diagramRoadmap();
    h += "<div class='kpi-grid kpi-3'>";
    h += "<div class='kpi k1'><span>9</span>paket kerja</div>";
    h += "<div class='kpi k2'><span>Rp720 jt</span>dari Rp750 jt</div>";
    h += "<div class='kpi k3'><span>3</span>transition architectures</div>";
    h += "</div>";
  } else if (kode === "g") {
    h += "<div class='dua-kolom'>";
    h += "<div class='kontrak'><svg viewBox='0 0 80 96' width='76' height='92'><rect x='10' y='10' width='60' height='80' rx='4' fill='#dcb994'/><rect x='6' y='6' width='60' height='80' rx='4' fill='#F6DAC0'/>" +
         "<rect x='14' y='16' width='36' height='5' rx='2' fill='#468D8B'/><rect x='14' y='28' width='44' height='3' rx='1' fill='#74B3A8'/><rect x='14' y='35' width='40' height='3' rx='1' fill='#74B3A8'/><rect x='14' y='42' width='44' height='3' rx='1' fill='#74B3A8'/>" +
         "<circle cx='50' cy='70' r='9' fill='#DA6D58'/><path d='M46 70 l3 3 l6 -6' stroke='#fff' stroke-width='2' fill='none'/><path d='M14 70 q6 -8 12 0 t12 0' stroke='#213843' stroke-width='1.5' fill='none'/></svg>" +
         "<div><b>Architecture Contract</b><br>Tim arsitektur &harr; tim pengembang DSTI<br><span class='kecil'>Ruang lingkup WP-01 - WP-09, prinsip P1 - P5, jadwal review</span></div></div>";
    h += "<div><p class='judul-mini'>Checklist compliance review</p><ul class='checklist'>";
    h += "<li class='ok'>Semua login lewat SSO (P2)</li>";
    h += "<li class='ok'>IPK dibaca dari SIAK, tidak diketik ulang (P3)</li>";
    h += "<li class='ok'>Dokumen di storage terenkripsi (P4)</li>";
    h += "<li class='ok'>Halaman pendaftaran nyaman di ponsel (P5)</li>";
    h += "<li class='catat'>Excel lama masih dipakai 2 program &rarr; dispensasi sampai WP-04 selesai</li>";
    h += "</ul></div></div>";
  }
  return h;
}

function kotakNode(x, y, w, h, teks, isi, warnaTeks) {
  var s = "<rect x='" + (x + 3) + "' y='" + (y + 4) + "' width='" + w + "' height='" + h + "' rx='7' fill='#213843' opacity='0.18'/>";
  s += "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='7' fill='" + isi + "'/>";
  var baris = teks.split("|");
  for (var i = 0; i < baris.length; i++) {
    s += "<text x='" + (x + w / 2) + "' y='" + (y + h / 2 + 4 + (i - (baris.length - 1) / 2) * 13) + "' text-anchor='middle' font-size='11' font-weight='600' fill='" + (warnaTeks || "#fff") + "'>" + baris[i] + "</text>";
  }
  return s;
}

function garis(x1, y1, x2, y2, putus) {
  return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='" + (putus ? "#DA6D58" : "#468D8B") +
         "' stroke-width='2.5'" + (putus ? " stroke-dasharray='6 5'" : "") + "/>";
}

function diagramBaseline() {
  var s = "<svg class='diagram' viewBox='0 0 380 250'>";
  s += garis(85, 45, 190, 45, true) + garis(250, 45, 300, 110, true) + garis(85, 45, 80, 125, true) + garis(80, 145, 190, 190, true);
  s += garis(300, 130, 250, 190, true) + garis(80, 145, 190, 125, true);
  s += kotakNode(20, 25, 120, 40, "Google Form|& Drive", "#74B3A8", "#213843");
  s += kotakNode(180, 25, 110, 40, "Excel staf", "#FEAF76", "#213843");
  s += kotakNode(20, 115, 120, 40, "Email", "#F6DAC0", "#213843");
  s += kotakNode(250, 100, 110, 40, "SIAK", "#213843");
  s += kotakNode(180, 175, 110, 40, "Sistem|Keuangan", "#468D8B");
  s += kotakNode(158, 116, 74, 28, "SiBea", "#DA6D58");
  s += "<text x='150' y='240' font-size='10' fill='#b2503e'>terisolasi, tanpa SSO</text>";
  s += "</svg>";
  return s;
}

function diagramTarget() {
  var s = "<svg class='diagram' viewBox='0 0 380 250'>";
  s += garis(190, 125, 70, 45, false) + garis(190, 125, 310, 45, false) + garis(190, 125, 70, 205, false) + garis(190, 125, 310, 205, false) + garis(190, 125, 190, 215, false);
  s += kotakNode(15, 25, 110, 40, "SSO UCN", "#213843");
  s += kotakNode(255, 25, 110, 40, "SIAK (API)", "#213843");
  s += kotakNode(15, 185, 110, 40, "Sistem|Keuangan", "#468D8B");
  s += kotakNode(255, 185, 110, 40, "e-Persuratan", "#468D8B");
  s += kotakNode(140, 200, 100, 34, "Dasbor Donor", "#74B3A8", "#213843");
  s += kotakNode(120, 95, 140, 56, "Portal Beasiswa|UCN", "#FEAF76", "#213843");
  s += "<text x='88' y='84' font-size='9.5' fill='#2f6b6a'>login</text><text x='262' y='84' font-size='9.5' fill='#2f6b6a'>IPK, status</text>";
  s += "<text x='70' y='168' font-size='9.5' fill='#2f6b6a'>file SFTP</text><text x='262' y='168' font-size='9.5' fill='#2f6b6a'>data SK</text>";
  s += "</svg>";
  return s;
}

function diagramStack() {
  var lapis = [
    ["Pengguna", "Browser & ponsel (3 kampus)", warna.peach],
    ["Aplikasi", "VM aplikasi: Laravel + SSO", warna.teal],
    ["Data", "VM PostgreSQL + storage terenkripsi", warna.coral],
    ["Infrastruktur", "Pusat data DSTI, jaringan, backup", warna.navy]
  ];
  var s = "<svg class='diagram' viewBox='0 0 380 260'>";
  for (var i = lapis.length - 1; i >= 0; i--) {
    var cy = 40 + i * 52;
    s += kubus(90, cy, 70, 16, lapis[i][2]);
    s += "<line x1='162' y1='" + (cy + 8) + "' x2='185' y2='" + (cy + 8) + "' stroke='#9aa8ad' stroke-width='1.5'/>";
    s += "<text x='190' y='" + (cy + 5) + "' font-size='12' font-weight='bold' fill='#213843'>" + lapis[i][0] + "</text>";
    s += "<text x='190' y='" + (cy + 20) + "' font-size='10.5' fill='#4b5d63'>" + lapis[i][1] + "</text>";
  }
  s += "</svg>";
  return s;
}

function diagramRoadmap() {
  var s = "<svg class='diagram roadmap' viewBox='0 0 760 150'>";
  s += "<path d='M20 110 C140 40 220 140 340 80 S560 30 740 90' fill='none' stroke='#F6DAC0' stroke-width='22' stroke-linecap='round'/>";
  s += "<path d='M20 110 C140 40 220 140 340 80 S560 30 740 90' fill='none' stroke='#fff' stroke-width='2.5' stroke-dasharray='10 8'/>";
  var pin = [[40, 98, "#468D8B", "Mulai", "Jan 2027"], [330, 82, "#468D8B", "TA-1", "Bulan 7"], [520, 54, "#FEAF76", "TA-2", "Bulan 10"], [720, 82, "#DA6D58", "Target", "Bulan 12"]];
  for (var i = 0; i < pin.length; i++) {
    var x = pin[i][0], y = pin[i][1];
    s += "<ellipse cx='" + x + "' cy='" + (y + 4) + "' rx='9' ry='3' fill='#213843' opacity='0.25'/>";
    s += "<path d='M" + x + " " + y + " L" + (x - 9) + " " + (y - 16) + " A11 11 0 1 1 " + (x + 9) + " " + (y - 16) + " Z' fill='" + pin[i][2] + "'/>";
    s += "<circle cx='" + x + "' cy='" + (y - 22) + "' r='4' fill='#fff'/>";
    s += "<text x='" + x + "' y='" + (y - 40) + "' text-anchor='middle' font-size='12' font-weight='bold' fill='#213843'>" + pin[i][3] + "</text>";
    s += "<text x='" + x + "' y='" + (y + 20) + "' text-anchor='middle' font-size='10' fill='#4b5d63'>" + pin[i][4] + "</text>";
  }
  s += "</svg>";
  return s;
}
