// visual.js - ikon 3D (isometrik), ilustrasi, dan diagram tiap fase
// semua digambar pakai SVG supaya tidak perlu file gambar

// palet warna: atas (terang), kiri (asli), kanan (gelap)
var warna = {
  navy:  ["#34305a", "#1B1931", "#100f20"],
  teal:  ["#9a4a78", "#662249", "#44174E"],
  muda:  ["#f6e0dd", "#E9BCB9", "#c9938f"],
  krem:  ["#fbeeed", "#E9BCB9", "#cf9893"],
  peach: ["#f6c493", "#ED9E59", "#c97b3c"],
  coral: ["#c76476", "#A34054", "#7d2c3e"]
};

// warna versi palet "hijau" (palet pertama: hijau - oranye)
// kalau palet hijau aktif, setiap warna ungu di gambar diganti pasangannya
var petaHijau = {
  "#e9bcb9": "#F6DAC0", "#1b1931": "#213843", "#ed9e59": "#FEAF76", "#662249": "#468D8B",
  "#a34054": "#DA6D58", "#44174e": "#2f6b6a", "#f6e0dd": "#b5ddd5", "#cf9893": "#dcb994",
  "#c9938f": "#4f9387", "#7d2c3e": "#b2503e", "#6a5d70": "#4b5d63", "#34305a": "#3a5a68",
  "#100f20": "#162a31", "#fde2c6": "#ffe3c9", "#fbeeed": "#fdf0e3", "#f6c493": "#ffd0a8",
  "#c97b3c": "#e08f55", "#c76476": "#f0947f", "#b9a9b8": "#9aa8ad", "#9a4a78": "#8cc4ba"
};

function warnaTema(teks) {
  if (typeof tema === "undefined" || tema !== "hijau") return teks;
  return teks.replace(/#[0-9a-fA-F]{6}\b/g, function (h) {
    return petaHijau[h.toLowerCase()] || h;
  });
}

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
  return "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + (rx / 3.2) + "' fill='#1B1931' opacity='0.18'/>";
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
    g += "<line x1='50' y1='38' x2='50' y2='10' stroke='#1B1931' stroke-width='2.5'/>";
    g += poly([[51, 10], [70, 16], [51, 22]], warna.coral[1]);
  } else if (kode === "a") {
    // gunung, bulan, dan bendera (visi)
    g += bayangan(50, 90, 38);
    g += "<circle cx='76' cy='20' r='10' fill='#E9BCB9'/><circle cx='76' cy='20' r='14' fill='#E9BCB9' opacity='0.25'/>";
    g += kubus(50, 72, 40, 7, warna.muda);
    g += poly([[30, 72], [58, 38], [84, 74]], warna.peach[2]);
    g += poly([[30, 72], [58, 38], [60, 78]], warna.peach[1]);
    g += poly([[14, 74], [42, 26], [48, 82]], warna.coral[1]);
    g += poly([[48, 82], [42, 26], [70, 76]], warna.coral[2]);
    g += poly([[42, 26], [36, 37], [41, 35], [45, 39], [48, 35]], "#E9BCB9");
    g += "<line x1='42' y1='26' x2='42' y2='8' stroke='#1B1931' stroke-width='2'/>";
    g += poly([[43, 8], [56, 12], [43, 16]], warna.navy[1]);
  } else if (kode === "b") {
    // gedung organisasi
    g += bayangan(52, 92, 36);
    g += kubus(38, 40, 17, 42, warna.navy);
    g += kubus(66, 58, 17, 24, warna.teal);
    for (var r = 0; r < 4; r++) {
      g += jendela(38, 40, 17, 0.2, 0.45, 8 + r * 9, 13 + r * 9, "#ED9E59");
      g += jendela(38, 40, 17, 0.6, 0.85, 8 + r * 9, 13 + r * 9, r % 2 ? "#E9BCB9" : "#ED9E59");
    }
    for (var q = 0; q < 2; q++) {
      g += jendela(66, 58, 17, 0.2, 0.45, 7 + q * 8, 12 + q * 8, "#E9BCB9");
      g += jendela(66, 58, 17, 0.6, 0.85, 7 + q * 8, 12 + q * 8, "#E9BCB9");
    }
  } else if (kode === "c") {
    // database + jendela aplikasi
    g += bayangan(48, 92, 38);
    g += "<rect x='16' y='40' width='40' height='36' fill='" + warna.teal[1] + "'/>";
    g += "<rect x='36' y='40' width='20' height='36' fill='" + warna.teal[2] + "'/>";
    g += "<ellipse cx='36' cy='76' rx='20' ry='8' fill='" + warna.teal[2] + "'/>";
    g += "<ellipse cx='36' cy='40' rx='20' ry='8' fill='" + warna.teal[0] + "'/>";
    g += "<path d='M16 52 a20 8 0 0 0 40 0' fill='none' stroke='#f6e0dd' stroke-width='2'/>";
    g += "<path d='M16 64 a20 8 0 0 0 40 0' fill='none' stroke='#f6e0dd' stroke-width='2'/>";
    g += poly([[56, 22], [90, 38], [90, 70], [56, 54]], "#E9BCB9");
    g += poly([[56, 22], [90, 38], [90, 45], [56, 29]], warna.coral[1]);
    g += poly([[90, 38], [93, 37], [93, 69], [90, 70]], warna.krem[2]);
    g += "<line x1='61' y1='36' x2='84' y2='47' stroke='#662249' stroke-width='3'/>";
    g += "<line x1='61' y1='43' x2='78' y2='51' stroke='#E9BCB9' stroke-width='3'/>";
    g += "<line x1='61' y1='50' x2='84' y2='61' stroke='#E9BCB9' stroke-width='3'/>";
  } else if (kode === "d") {
    // rak server
    g += bayangan(50, 94, 30);
    g += kubus(50, 22, 24, 56, warna.navy);
    for (var k = 1; k <= 5; k++) {
      var v = k * 10;
      g += "<line x1='" + (50 + 3) + "' y1='" + (22 + 12 - 1.5 + v) + "' x2='" + (50 + 21) + "' y2='" + (22 + 1.5 + v) + "' stroke='#34305a' stroke-width='3'/>";
      g += "<circle cx='" + (50 + 6) + "' cy='" + (22 + 10.5 + v - 4) + "' r='1.8' fill='" + (k % 2 ? "#ED9E59" : "#E9BCB9") + "'/>";
    }
    g += kubus(80, 80, 9, 6, warna.peach);
    g += kubus(20, 80, 9, 6, warna.muda);
  } else if (kode === "e") {
    // bola lampu ide
    g += bayangan(50, 94, 22);
    g += "<line x1='50' y1='4' x2='50' y2='12' stroke='#ED9E59' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='20' y1='16' x2='26' y2='22' stroke='#ED9E59' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='80' y1='16' x2='74' y2='22' stroke='#ED9E59' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='12' y1='42' x2='20' y2='42' stroke='#ED9E59' stroke-width='3' stroke-linecap='round'/>";
    g += "<line x1='88' y1='42' x2='80' y2='42' stroke='#ED9E59' stroke-width='3' stroke-linecap='round'/>";
    g += "<circle cx='50' cy='42' r='24' fill='#A34054'/>";
    g += "<circle cx='47' cy='39' r='21' fill='#ED9E59'/>";
    g += "<circle cx='41' cy='33' r='8' fill='#fde2c6'/>";
    g += "<rect x='40' y='64' width='20' height='8' fill='#E9BCB9'/>";
    g += "<rect x='50' y='64' width='10' height='8' fill='#c9938f'/>";
    g += "<rect x='41' y='72' width='18' height='6' fill='#662249'/>";
    g += "<rect x='50' y='72' width='9' height='6' fill='#44174E'/>";
    g += "<rect x='44' y='78' width='12' height='5' rx='2' fill='#1B1931'/>";
  } else if (kode === "f") {
    // papan jalan dengan pin (roadmap)
    g += bayangan(50, 94, 40);
    g += kubus(50, 64, 40, 8, warna.krem);
    g += "<path d='M16 64 Q34 72 46 62 T84 62' fill='none' stroke='#662249' stroke-width='4' stroke-dasharray='6 4'/>";
    var pin = [[24, 66, "#662249"], [50, 60, "#ED9E59"], [78, 62, "#A34054"]];
    for (var p = 0; p < pin.length; p++) {
      var x = pin[p][0], y = pin[p][1] - 4;
      g += poly([[x - 6, y - 16], [x + 6, y - 16], [x, y]], pin[p][2]);
      g += "<circle cx='" + x + "' cy='" + (y - 18) + "' r='7' fill='" + pin[p][2] + "'/>";
      g += "<circle cx='" + x + "' cy='" + (y - 18) + "' r='2.6' fill='#fff'/>";
    }
  } else if (kode === "g") {
    // perisai dengan centang
    g += bayangan(50, 94, 28);
    g += "<path d='M54 12 L84 22 L84 50 C84 70 70 82 54 90 C38 82 24 70 24 50 L24 22 Z' fill='#100f20'/>";
    g += "<path d='M50 8 L80 18 L80 46 C80 66 66 78 50 86 C34 78 20 66 20 46 L20 18 Z' fill='#662249'/>";
    g += "<path d='M50 8 L80 18 L80 46 C80 66 66 78 50 86 Z' fill='#44174E'/>";
    g += "<path d='M34 46 L46 58 L68 34' fill='none' stroke='#E9BCB9' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/>";
  } else if (kode === "h") {
    // panah melingkar (change management)
    g += bayangan(50, 92, 26);
    g += "<path d='M24 50 A26 26 0 0 1 70 32' fill='none' stroke='#A34054' stroke-width='9' stroke-linecap='round'/>";
    g += poly([[62, 20], [80, 30], [64, 42]], "#A34054");
    g += "<path d='M76 50 A26 26 0 0 1 30 68' fill='none' stroke='#ED9E59' stroke-width='9' stroke-linecap='round'/>";
    g += poly([[38, 80], [20, 70], [36, 58]], "#ED9E59");
  } else {
    // beranda: rumah kecil
    g += bayangan(50, 92, 34);
    g += kubus(50, 52, 28, 26, warna.krem);
    g += poly([[22, 52], [50, 22], [50, 66]], warna.coral[1]);
    g += poly([[50, 22], [78, 52], [50, 66]], warna.coral[2]);
  }
  return warnaTema("<svg class='ikon3d' viewBox='0 0 100 100' width='" + ukuran + "' height='" + ukuran + "'>" + g + "</svg>");
}

// ---------- set ikon 3D tambahan (untuk menu, judul bagian, artefak) ----------

function silinder(cx, cy, rx, ry, h, w) {
  var s = "<ellipse cx='" + cx + "' cy='" + (cy + h) + "' rx='" + rx + "' ry='" + ry + "' fill='" + w[1] + "'/>";
  s += "<path d='M" + cx + " " + (cy + h) + " L" + (cx + rx) + " " + (cy + h) + " A" + rx + " " + ry + " 0 0 1 " + cx + " " + (cy + h + ry) + " Z' fill='" + w[2] + "'/>";
  s += "<rect x='" + (cx - rx) + "' y='" + cy + "' width='" + rx + "' height='" + h + "' fill='" + w[1] + "'/>";
  s += "<rect x='" + cx + "' y='" + cy + "' width='" + rx + "' height='" + h + "' fill='" + w[2] + "'/>";
  s += "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + ry + "' fill='" + w[0] + "'/>";
  return s;
}

function bintangPoin(cx, cy, r1, r2) {
  var titik = [];
  for (var i = 0; i < 10; i++) {
    var r = i % 2 === 0 ? r1 : r2;
    var a = -Math.PI / 2 + i * Math.PI / 5;
    titik.push([Math.round((cx + r * Math.cos(a)) * 10) / 10, Math.round((cy + r * Math.sin(a)) * 10) / 10]);
  }
  return titik;
}

function ikon3D(nama, ukuran) {
  ukuran = ukuran || 40;
  var g = "";
  if (nama === "rumah") {
    g += bayangan(50, 92, 34);
    g += kubus(50, 54, 26, 24, warna.krem);
    g += jendela(50, 54, 26, 0.5, 0.78, 10, 24, warna.navy[1]);
    g += poly([[56, 72], [68, 66], [68, 74], [56, 80]], warna.peach[1]);
    g += kubus(63, 30, 4, 10, warna.navy);
    g += poly([[22, 55], [50, 20], [50, 69]], warna.coral[1]);
    g += poly([[50, 20], [78, 55], [50, 69]], warna.coral[2]);
  } else if (nama === "target") {
    g += bayangan(50, 90, 32);
    g += "<ellipse cx='50' cy='68' rx='32' ry='14' fill='" + warna.coral[2] + "'/><ellipse cx='50' cy='63' rx='32' ry='14' fill='" + warna.coral[1] + "'/>";
    g += "<ellipse cx='50' cy='58' rx='22' ry='9.5' fill='" + warna.krem[2] + "'/><ellipse cx='50' cy='54' rx='22' ry='9.5' fill='" + warna.krem[0] + "'/>";
    g += "<ellipse cx='50' cy='50' rx='11' ry='5' fill='" + warna.coral[2] + "'/><ellipse cx='50' cy='46' rx='11' ry='5' fill='" + warna.coral[1] + "'/>";
    g += "<line x1='50' y1='46' x2='80' y2='12' stroke='" + warna.navy[1] + "' stroke-width='4' stroke-linecap='round'/>";
    g += poly([[78, 8], [90, 6], [84, 18]], warna.peach[1]);
  } else if (nama === "input") {
    g += bayangan(50, 92, 36);
    g += kubus(50, 62, 32, 14, warna.teal);
    g += poly([[50, 53], [72, 62], [50, 71], [28, 62]], warna.teal[2]);
    g += "<rect x='43' y='8' width='14' height='30' rx='2' fill='" + warna.peach[1] + "'/><rect x='50' y='8' width='7' height='30' fill='" + warna.peach[2] + "'/>";
    g += poly([[32, 36], [68, 36], [50, 60]], warna.peach[1]) + poly([[50, 36], [68, 36], [50, 60]], warna.peach[2]);
  } else if (nama === "tangga") {
    g += bayangan(52, 92, 38);
    g += kubus(26, 64, 13, 14, warna.muda);
    g += kubus(50, 52, 13, 28, warna.teal);
    g += kubus(74, 38, 13, 44, warna.peach);
    g += "<line x1='74' y1='38' x2='74' y2='10' stroke='" + warna.navy[1] + "' stroke-width='2.5'/>";
    g += poly([[75, 10], [90, 15], [75, 20]], warna.coral[1]);
  } else if (nama === "kotak") {
    g += bayangan(50, 94, 32);
    g += kubus(50, 46, 28, 30, warna.krem);
    g += poly([[39.6, 37.2], [67.6, 51.2], [60.4, 54.8], [32.4, 40.8]], warna.peach[1]);
    g += poly([[60.4, 54.8], [67.6, 51.2], [67.6, 81.2], [60.4, 84.8]], warna.peach[2]);
    g += poly([[50, 2], [62, 16], [55, 16], [55, 26], [45, 26], [45, 16], [38, 16]], warna.teal[1]);
  } else if (nama === "bintang") {
    g += bayangan(50, 92, 28);
    g += poly(bintangPoin(53, 52, 36, 15), warna.peach[2]);
    g += poly(bintangPoin(50, 48, 36, 15), warna.peach[1]);
    g += poly(bintangPoin(46, 42, 12, 5), warna.krem[0]);
    g += "<circle cx='84' cy='18' r='3' fill='" + warna.coral[1] + "'/><circle cx='16' cy='76' r='2.5' fill='" + warna.teal[1] + "'/>";
  } else if (nama === "rantai") {
    g += bayangan(50, 90, 30);
    g += "<ellipse cx='36' cy='54' rx='20' ry='12' transform='rotate(-30 36 54)' fill='none' stroke='" + warna.teal[2] + "' stroke-width='10'/>";
    g += "<ellipse cx='36' cy='51' rx='20' ry='12' transform='rotate(-30 36 51)' fill='none' stroke='" + warna.teal[1] + "' stroke-width='8'/>";
    g += "<ellipse cx='64' cy='46' rx='20' ry='12' transform='rotate(-30 64 46)' fill='none' stroke='" + warna.peach[2] + "' stroke-width='10'/>";
    g += "<ellipse cx='64' cy='43' rx='20' ry='12' transform='rotate(-30 64 43)' fill='none' stroke='" + warna.peach[1] + "' stroke-width='8'/>";
  } else if (nama === "kalender") {
    g += bayangan(52, 94, 34);
    g += poly([[78, 24], [85, 29], [85, 89], [78, 84]], warna.krem[2]) + poly([[22, 84], [78, 84], [85, 89], [29, 89]], warna.krem[2]);
    g += "<rect x='22' y='24' width='56' height='60' rx='4' fill='" + warna.krem[0] + "'/>";
    g += "<rect x='22' y='24' width='56' height='16' rx='4' fill='" + warna.coral[1] + "'/>";
    g += "<rect x='33' y='14' width='6' height='16' rx='3' fill='" + warna.navy[1] + "'/><rect x='61' y='14' width='6' height='16' rx='3' fill='" + warna.navy[1] + "'/>";
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 4; c++) {
        var isi = (r === 1 && c === 2) ? warna.peach[1] : warna.krem[1];
        g += "<rect x='" + (28 + c * 12) + "' y='" + (46 + r * 12) + "' width='8' height='8' rx='1.5' fill='" + isi + "'/>";
      }
    }
  } else if (nama === "katalog-data") {
    g += bayangan(50, 94, 32);
    g += silinder(50, 64, 28, 10, 12, warna.teal);
    g += silinder(50, 46, 28, 10, 12, warna.muda);
    g += silinder(50, 28, 28, 10, 12, warna.peach);
    g += "<ellipse cx='50' cy='28' rx='14' ry='5' fill='" + warna.peach[2] + "' opacity='0.5'/>";
  } else if (nama === "katalog-app") {
    g += bayangan(50, 92, 36);
    var lapis = [warna.teal, warna.muda, warna.peach];
    for (var k = 0; k < 3; k++) {
      var cy = 70 - k * 18;
      g += kubus(50, cy, 34, 5, lapis[k]);
    }
    g += poly([[50, 26], [62, 32], [50, 38], [38, 32]], warna.coral[1]);
    g += poly([[66, 34], [76, 39], [66, 44], [56, 39]], warna.navy[1]);
    g += poly([[34, 34], [44, 39], [34, 44], [24, 39]], warna.teal[1]);
  } else if (nama === "kompas") {
    g += bayangan(50, 90, 34);
    g += "<ellipse cx='50' cy='64' rx='34' ry='16' fill='" + warna.navy[2] + "'/><rect x='16' y='56' width='68' height='8' fill='" + warna.navy[1] + "'/>";
    g += "<ellipse cx='50' cy='56' rx='34' ry='16' fill='" + warna.krem[0] + "'/>";
    g += "<ellipse cx='50' cy='56' rx='26' ry='12' fill='none' stroke='" + warna.krem[2] + "' stroke-width='2'/>";
    g += poly([[50, 44], [56, 56], [50, 56]], warna.coral[1]) + poly([[50, 44], [44, 56], [50, 56]], warna.coral[2]);
    g += poly([[50, 68], [56, 56], [50, 56]], warna.navy[1]) + poly([[50, 68], [44, 56], [50, 56]], warna.navy[0]);
    g += "<circle cx='50' cy='56' r='2.5' fill='" + warna.peach[1] + "'/>";
  } else if (nama === "koin") {
    g += bayangan(50, 92, 34);
    g += silinder(36, 66, 20, 8, 8, warna.peach);
    g += silinder(36, 54, 20, 8, 8, warna.peach);
    g += silinder(36, 42, 20, 8, 8, warna.peach);
    g += silinder(66, 66, 20, 8, 8, warna.peach);
    g += silinder(66, 54, 20, 8, 8, warna.peach);
    g += "<ellipse cx='36' cy='42' rx='11' ry='4' fill='none' stroke='" + warna.peach[2] + "' stroke-width='2'/>";
    g += "<ellipse cx='66' cy='54' rx='11' ry='4' fill='none' stroke='" + warna.peach[2] + "' stroke-width='2'/>";
  } else if (nama === "dokumen") {
    g += bayangan(50, 92, 32);
    g += kubus(54, 66, 30, 4, warna.krem);
    g += kubus(50, 56, 30, 4, warna.muda);
    g += kubus(46, 46, 30, 4, warna.krem);
    g += "<line x1='34' y1='42' x2='52' y2='51' stroke='" + warna.teal[1] + "' stroke-width='3'/>";
    g += "<line x1='30' y1='46' x2='54' y2='58' stroke='" + warna.krem[2] + "' stroke-width='3'/>";
    g += "<line x1='40' y1='41' x2='60' y2='51' stroke='" + warna.krem[2] + "' stroke-width='3'/>";
  } else if (nama === "peringatan") {
    g += bayangan(50, 92, 30);
    g += "<path d='M54 14 L90 82 L18 82 Z' fill='" + warna.peach[2] + "' stroke='" + warna.peach[2] + "' stroke-width='8' stroke-linejoin='round'/>";
    g += "<path d='M50 10 L86 78 L14 78 Z' fill='" + warna.peach[1] + "' stroke='" + warna.peach[1] + "' stroke-width='8' stroke-linejoin='round'/>";
    g += "<rect x='46' y='32' width='8' height='26' rx='4' fill='" + warna.navy[1] + "'/><circle cx='50' cy='67' r='4.5' fill='" + warna.navy[1] + "'/>";
  } else if (nama === "cek") {
    g += bayangan(50, 92, 30);
    g += "<rect x='22' y='24' width='60' height='60' rx='16' fill='" + warna.teal[2] + "'/>";
    g += "<rect x='18' y='18' width='60' height='60' rx='16' fill='" + warna.teal[1] + "'/>";
    g += "<rect x='26' y='22' width='44' height='12' rx='6' fill='" + warna.teal[0] + "' opacity='0.5'/>";
    g += "<path d='M32 48 L44 60 L66 36' fill='none' stroke='#fff' stroke-width='8' stroke-linecap='round' stroke-linejoin='round'/>";
  } else if (nama === "orang") {
    g += bayangan(50, 92, 30);
    g += "<path d='M22 86 C22 62 34 54 50 54 C66 54 78 62 78 86 Z' fill='" + warna.teal[1] + "'/>";
    g += "<path d='M50 54 C66 54 78 62 78 86 L50 86 Z' fill='" + warna.teal[2] + "'/>";
    g += "<circle cx='50' cy='34' r='16' fill='" + warna.peach[1] + "'/>";
    g += "<path d='M50 18 A16 16 0 0 1 50 50 Z' fill='" + warna.peach[2] + "'/>";
  }
  return warnaTema("<svg class='ikon3d' viewBox='0 0 100 100' width='" + ukuran + "' height='" + ukuran + "'>" + g + "</svg>");
}

// bentuk 3D kecil yang melayang, untuk hiasan kepala halaman
function hiasan3d() {
  var s = "<svg class='hiasan3d' viewBox='0 0 220 120'>";
  s += "<g class='apung a1'>" + kubus(40, 46, 18, 18, warna.peach) + "</g>";
  s += "<g class='apung a2'><circle cx='112' cy='40' r='18' fill='" + warna.coral[1] + "'/><circle cx='106' cy='34' r='7' fill='" + warna.coral[0] + "'/></g>";
  s += "<g class='apung a3'><ellipse cx='176' cy='62' rx='22' ry='9' fill='none' stroke='" + warna.teal[1] + "' stroke-width='7'/></g>";
  s += "<g class='apung a2'>" + silinder(78, 84, 12, 5, 12, warna.muda) + "</g>";
  s += "<g class='apung a1'>" + kubus(150, 18, 9, 9, warna.navy) + "</g>";
  s += "</svg>";
  return warnaTema(s);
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
    h += "<div><p class='judul-mini'>Stakeholder Map berdasarkan pengaruh dan kepentingan</p>";
    h += "<div class='stake-wrap'><div class='stake-sumbu-y'>Pengaruh &uarr;</div><div class='stake-grid'>";
    h += "<div class='stake s-puas'><b>Keep satisfied</b>Wakil Dekan, Donor, SPI &amp; petugas PDP</div>";
    h += "<div class='stake s-kunci'><b>Key players</b>Direktur, Subdit Beasiswa, Dit. Keuangan, DSTI</div>";
    h += "<div class='stake s-pantau'><b>Monitor</b>Unit lain di kampus</div>";
    h += "<div class='stake s-info'><b>Keep informed</b>Mahasiswa pendaftar, Kabinet KM</div>";
    h += "</div></div><div class='stake-sumbu-x'>Kepentingan &rarr;</div></div>";
    h += "<div><p class='judul-mini'>Target layanan beasiswa</p><div class='kpi-grid'>";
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
    h += "<div><p class='judul-mini'>Aplikasi yang dipakai saat ini</p>" + diagramBaseline() + "</div>";
    h += "<div><p class='judul-mini'>Aplikasi yang direncanakan</p>" + diagramTarget() + "</div>";
    h += "</div>";
    h += "<p class='legenda'><span class='garis-putus'></span> data dipindah manual (unduh, salin, ketik ulang) &nbsp; <span class='garis-utuh'></span> integrasi otomatis</p>";
  } else if (kode === "d") {
    h += "<div class='dua-kolom'>";
    h += "<div>" + diagramStack() + "</div>";
    h += "<div><p class='judul-mini'>Technology Standards (ringkas)</p><div class='std-list'>";
    var std = [["Aplikasi", "PHP 8.2 + Laravel 10", warna.teal], ["Basis data", "PostgreSQL 15", warna.navy], ["Dokumen", "File storage terenkripsi", warna.coral], ["Akses", "HTTPS / TLS 1.2+ dan SSO", warna.peach], ["Integrasi", "Impor CSV, lalu REST API. SFTP untuk pencairan.", warna.muda]];
    for (var d = 0; d < std.length; d++) {
      h += "<div class='std'><svg viewBox='0 0 40 40' width='32' height='32'>" + kubus(20, 14, 14, 12, std[d][2]) + "</svg><div><b>" + std[d][0] + "</b><br>" + std[d][1] + "</div></div>";
    }
    h += "</div></div></div>";
  } else if (kode === "e") {
    h += "<p class='judul-mini'>Tahapan perubahan sistem</p>";
    h += "<div class='ta-jalan'>";
    h += "<div class='ta-kartu ta-k1'>" + ikonFase("prelim", 46) + "<b>TA-1</b><span>Pendaftaran Terpusat</span><small>Bulan 1 sampai 7 (WP-01 sampai WP-04)</small></div>";
    h += "<div class='ta-panah'></div>";
    h += "<div class='ta-kartu ta-k2'>" + ikonFase("c", 46) + "<b>TA-2</b><span>Seleksi &amp; Pencairan Terintegrasi</span><small>Bulan 6 sampai 10 (WP-05 sampai WP-07)</small></div>";
    h += "<div class='ta-panah'></div>";
    h += "<div class='ta-kartu ta-k3'>" + ikonFase("a", 46) + "<b>Target</b><span>Satu Pintu Beasiswa UCN</span><small>Bulan 11 dan 12 (WP-08 dan WP-09)</small></div>";
    h += "</div>";
  } else if (kode === "f") {
    h += "<p class='judul-mini'>Roadmap dari Januari sampai Desember 2027</p>" + diagramRoadmap();
    h += "<div class='kpi-grid kpi-3'>";
    h += "<div class='kpi k1'><span>9</span>paket kerja</div>";
    h += "<div class='kpi k2'><span>Rp720 jt</span>dari Rp750 jt</div>";
    h += "<div class='kpi k3'><span>3</span>transition architectures</div>";
    h += "</div>";
  } else if (kode === "g") {
    h += "<div class='dua-kolom'>";
    h += "<div class='kontrak'><svg viewBox='0 0 80 96' width='76' height='92'><rect x='10' y='10' width='60' height='80' rx='4' fill='#cf9893'/><rect x='6' y='6' width='60' height='80' rx='4' fill='#E9BCB9'/>" +
         "<rect x='14' y='16' width='36' height='5' rx='2' fill='#662249'/><rect x='14' y='28' width='44' height='3' rx='1' fill='#E9BCB9'/><rect x='14' y='35' width='40' height='3' rx='1' fill='#E9BCB9'/><rect x='14' y='42' width='44' height='3' rx='1' fill='#E9BCB9'/>" +
         "<circle cx='50' cy='70' r='9' fill='#A34054'/><path d='M46 70 l3 3 l6 -6' stroke='#fff' stroke-width='2' fill='none'/><path d='M14 70 q6 -8 12 0 t12 0' stroke='#1B1931' stroke-width='1.5' fill='none'/></svg>" +
         "<div><b>Architecture Contract</b><br>Tim arsitektur &harr; tim pengembang DSTI<br><span class='kecil'>Mencakup WP-01 sampai WP-09, prinsip P1 sampai P5, dan jadwal pemeriksaan</span></div></div>";
    h += "<div><p class='judul-mini'>Yang diperiksa saat Architecture Compliance Review</p><ul class='checklist'>";
    h += "<li class='ok'>Semua login lewat SSO (P2)</li>";
    h += "<li class='ok'>IPK dibaca dari SIAK, tidak diketik ulang (P3)</li>";
    h += "<li class='ok'>Dokumen di storage terenkripsi (P4)</li>";
    h += "<li class='ok'>Halaman pendaftaran nyaman di ponsel (P5)</li>";
    h += "<li class='catat'>Dua program masih boleh memakai Excel sampai WP-04 selesai</li>";
    h += "</ul></div></div>";
  }
  return warnaTema(h);
}

function kotakNode(x, y, w, h, teks, isi, warnaTeks) {
  var s = "<rect x='" + (x + 3) + "' y='" + (y + 4) + "' width='" + w + "' height='" + h + "' rx='7' fill='#1B1931' opacity='0.18'/>";
  s += "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='7' fill='" + isi + "'/>";
  var baris = teks.split("|");
  for (var i = 0; i < baris.length; i++) {
    s += "<text x='" + (x + w / 2) + "' y='" + (y + h / 2 + 4 + (i - (baris.length - 1) / 2) * 13) + "' text-anchor='middle' font-size='11' font-weight='600' fill='" + (warnaTeks || "#fff") + "'>" + baris[i] + "</text>";
  }
  return s;
}

function garis(x1, y1, x2, y2, putus) {
  return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='" + (putus ? "#A34054" : "#662249") +
         "' stroke-width='2.5'" + (putus ? " stroke-dasharray='6 5'" : "") + "/>";
}

function diagramBaseline() {
  var s = "<svg class='diagram' viewBox='0 0 380 250'>";
  s += garis(85, 45, 190, 45, true) + garis(250, 45, 300, 110, true) + garis(85, 45, 80, 125, true) + garis(80, 145, 190, 190, true);
  s += garis(300, 130, 250, 190, true) + garis(80, 145, 190, 125, true);
  s += kotakNode(20, 25, 120, 40, "Google Form|& Drive", "#E9BCB9", "#1B1931");
  s += kotakNode(180, 25, 110, 40, "Excel staf", "#ED9E59", "#1B1931");
  s += kotakNode(20, 115, 120, 40, "Email", "#E9BCB9", "#1B1931");
  s += kotakNode(250, 100, 110, 40, "SIAK", "#1B1931");
  s += kotakNode(180, 175, 110, 40, "Sistem|Keuangan", "#662249");
  s += kotakNode(158, 116, 74, 28, "SiBea", "#A34054");
  s += "<text x='150' y='240' font-size='10' fill='#7d2c3e'>terisolasi, tanpa SSO</text>";
  s += "</svg>";
  return s;
}

function diagramTarget() {
  var s = "<svg class='diagram' viewBox='0 0 380 250'>";
  s += garis(190, 125, 70, 45, false) + garis(190, 125, 310, 45, false) + garis(190, 125, 70, 205, false) + garis(190, 125, 310, 205, false) + garis(190, 125, 190, 215, false);
  s += kotakNode(15, 25, 110, 40, "SSO UCN", "#1B1931");
  s += kotakNode(255, 25, 110, 40, "SIAK (API)", "#1B1931");
  s += kotakNode(15, 185, 110, 40, "Sistem|Keuangan", "#662249");
  s += kotakNode(255, 185, 110, 40, "e-Persuratan", "#662249");
  s += kotakNode(140, 200, 100, 34, "Dasbor Donor", "#E9BCB9", "#1B1931");
  s += kotakNode(120, 95, 140, 56, "Portal Beasiswa|UCN", "#ED9E59", "#1B1931");
  s += "<text x='88' y='84' font-size='9.5' fill='#44174E'>login</text><text x='262' y='84' font-size='9.5' fill='#44174E'>IPK, status</text>";
  s += "<text x='70' y='168' font-size='9.5' fill='#44174E'>file SFTP</text><text x='262' y='168' font-size='9.5' fill='#44174E'>data SK</text>";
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
    s += "<line x1='162' y1='" + (cy + 8) + "' x2='185' y2='" + (cy + 8) + "' stroke='#b9a9b8' stroke-width='1.5'/>";
    s += "<text x='190' y='" + (cy + 5) + "' font-size='12' font-weight='bold' fill='#1B1931'>" + lapis[i][0] + "</text>";
    s += "<text x='190' y='" + (cy + 20) + "' font-size='10.5' fill='#6a5d70'>" + lapis[i][1] + "</text>";
  }
  s += "</svg>";
  return s;
}

function diagramRoadmap() {
  var s = "<svg class='diagram roadmap' viewBox='0 0 760 150'>";
  s += "<path d='M20 110 C140 40 220 140 340 80 S560 30 740 90' fill='none' stroke='#E9BCB9' stroke-width='22' stroke-linecap='round'/>";
  s += "<path d='M20 110 C140 40 220 140 340 80 S560 30 740 90' fill='none' stroke='#fff' stroke-width='2.5' stroke-dasharray='10 8'/>";
  var pin = [[40, 98, "#662249", "Mulai", "Jan 2027"], [330, 82, "#662249", "TA-1", "Bulan 7"], [520, 54, "#ED9E59", "TA-2", "Bulan 10"], [720, 82, "#A34054", "Target", "Bulan 12"]];
  for (var i = 0; i < pin.length; i++) {
    var x = pin[i][0], y = pin[i][1];
    s += "<ellipse cx='" + x + "' cy='" + (y + 4) + "' rx='9' ry='3' fill='#1B1931' opacity='0.25'/>";
    s += "<path d='M" + x + " " + y + " L" + (x - 9) + " " + (y - 16) + " A11 11 0 1 1 " + (x + 9) + " " + (y - 16) + " Z' fill='" + pin[i][2] + "'/>";
    s += "<circle cx='" + x + "' cy='" + (y - 22) + "' r='4' fill='#fff'/>";
    s += "<text x='" + x + "' y='" + (y - 40) + "' text-anchor='middle' font-size='12' font-weight='bold' fill='#1B1931'>" + pin[i][3] + "</text>";
    s += "<text x='" + x + "' y='" + (y + 20) + "' text-anchor='middle' font-size='10' fill='#6a5d70'>" + pin[i][4] + "</text>";
  }
  s += "</svg>";
  return s;
}
