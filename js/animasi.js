// animasi.js - pembuka beranda: siklus ADM yang terus berputar (efek 3D)
// fase A - H mengorbit "Requirements Management" di tengah.
// arahkan mouse ke orbit untuk berhenti, klik fase untuk membukanya.

var idAnimasi = null;

var fasePutar = [
  { kode: "a", huruf: "A", nama: "Vision" },
  { kode: "b", huruf: "B", nama: "Business" },
  { kode: "c", huruf: "C", nama: "Data & Aplikasi" },
  { kode: "d", huruf: "D", nama: "Technology" },
  { kode: "e", huruf: "E", nama: "Opportunities" },
  { kode: "f", huruf: "F", nama: "Migration" },
  { kode: "g", huruf: "G", nama: "Governance" },
  { kode: "h", huruf: "H", nama: "Change Mgmt" }
];

function htmlPembuka() {
  var h = "<section class='intro'>";
  // hiasan latar: bintang dan gelembung yang melayang
  h += "<div class='intro-latar'>";
  for (var i = 0; i < 18; i++) {
    var kiri = (i * 53) % 100;
    var atas = (i * 37) % 70;
    h += "<span class='bintang' style='left:" + kiri + "%; top:" + atas + "%; animation-delay:" + (i % 6) * 0.5 + "s'></span>";
  }
  h += "<span class='gelembung g1'></span><span class='gelembung g2'></span><span class='gelembung g3'></span>";
  h += "</div>";

  h += "<div class='intro-teks'>";
  h += "<p class='intro-label'>TOGAF Standard 9.2</p>";
  h += "<h1>Panduan TOGAF ADM</h1>";
  h += "<p>Ikuti studi kasus Sistem Beasiswa UCN dari Preliminary sampai Phase G. Kamu bisa mencoba mengisi katalog dan rencana migrasi di Phase C dan Phase F.</p>";
  h += "<div class='intro-tombol'><a class='tombol tombol-oranye' href='#prelim'>Mulai dari Preliminary &rarr;</a>";
  h += "<a class='tombol tombol-transparan' href='#pilih-fase' onclick=\"document.getElementById('pilihFase').scrollIntoView({behavior:'smooth'}); return false;\">Lihat semua fase</a></div>";
  h += "</div>";

  h += "<div class='orbit' id='orbit'>";
  h += "<a class='orbit-prelim' href='#prelim'>" + ikonFase("prelim", 40) + "<span>Preliminary</span></a>";
  h += "<svg class='orbit-cincin' viewBox='0 0 100 100' preserveAspectRatio='none'><ellipse cx='50' cy='50' rx='49' ry='48' /></svg>";
  h += "<div class='orbit-pusat'><span>Requirements<br>Management</span></div>";
  for (var k = 0; k < fasePutar.length; k++) {
    var f = fasePutar[k];
    var tag = f.kode === "h" ? "div" : "a";
    h += "<" + tag + " class='orbit-node" + (f.kode === "h" ? " node-luar" : "") + "' " + (f.kode === "h" ? "title='Phase H di luar cakupan website ini'" : "href='#" + f.kode + "'") + ">";
    h += ikonFase(f.kode, 66);
    h += "<span><b>" + f.huruf + "</b> " + f.nama + "</span>";
    h += "</" + tag + ">";
  }
  h += "<p class='orbit-ket'>Klik fase yang ingin dibuka. Arahkan kursor ke diagram untuk menjeda putarannya.</p>";
  h += "</div>";

  h += "</section>";
  return warnaTema(h);
}

function mulaiOrbit() {
  var wadah = document.getElementById("orbit");
  if (!wadah) return;
  var node = wadah.querySelectorAll(".orbit-node");
  var cincin = wadah.querySelector(".orbit-cincin");
  var pusat = wadah.querySelector(".orbit-pusat");
  var sudut = 0;
  var waktuLalu = null;
  var berhenti = false;
  var kurangiGerak = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  wadah.addEventListener("mouseenter", function () { berhenti = true; });
  wadah.addEventListener("mouseleave", function () { berhenti = false; });

  function gambar(waktu) {
    // kalau sudah pindah halaman, animasi dihentikan
    if (!document.getElementById("orbit")) {
      idAnimasi = null;
      return;
    }
    if (waktuLalu !== null && !berhenti && !kurangiGerak) {
      sudut += (waktu - waktuLalu) / 1000 * 0.32; // kecepatan putar (radian per detik)
    }
    waktuLalu = waktu;

    var lebar = wadah.clientWidth;
    var tinggi = wadah.clientHeight;
    var cx = lebar / 2;
    var cy = tinggi / 2 + 20;
    var kecil = lebar < 520; // layar HP
    var rx = lebar * (kecil ? 0.33 : 0.42);
    var ry = rx * 0.42; // cincin dibuat miring supaya terlihat 3D

    cincin.style.left = (cx - rx) + "px";
    cincin.style.top = (cy - ry) + "px";
    cincin.style.width = (rx * 2) + "px";
    cincin.style.height = (ry * 2) + "px";
    pusat.style.left = cx + "px";
    pusat.style.top = cy + "px";

    for (var i = 0; i < node.length; i++) {
      var t = sudut + i * (Math.PI * 2 / node.length) - Math.PI / 2;
      var x = cx + rx * Math.cos(t);
      var y = cy + ry * Math.sin(t);
      var dekat = (Math.sin(t) + 1) / 2; // 0 = belakang, 1 = depan
      var skala = (0.62 + 0.5 * dekat) * (kecil ? 0.78 : 1);
      node[i].style.transform = "translate(" + x + "px, " + y + "px) translate(-50%, -50%) scale(" + skala + ")";
      node[i].style.zIndex = Math.round(dekat * 100);
      node[i].style.opacity = 0.45 + 0.55 * dekat;
    }
    idAnimasi = requestAnimationFrame(gambar);
  }

  if (idAnimasi) cancelAnimationFrame(idAnimasi);
  idAnimasi = requestAnimationFrame(gambar);
}
