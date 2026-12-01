// app.js - navigasi fase, halaman panduan, popup, dan fungsi umum

var urutanFase = ["prelim", "a", "b", "c", "d", "e", "f", "g"];

// palet warna: "ungu" (senja) atau "hijau"
var tema = localStorage.getItem("ucn_tema") || "ungu";

function terapkanTema() {
  document.body.classList.toggle("tema-hijau", tema === "hijau");
  var tombol = document.querySelectorAll(".toggle-tema button");
  for (var i = 0; i < tombol.length; i++) {
    tombol[i].classList.toggle("aktif", tombol[i].getAttribute("data-tema") === tema);
  }
}

function gantiTema(namaTema) {
  tema = namaTema;
  localStorage.setItem("ucn_tema", tema);
  terapkanTema();
  // gambar SVG perlu digambar ulang dengan warna baru
  var posisi = window.scrollY;
  tampilkanHalaman();
  window.scrollTo(0, posisi);
}
var tabAktif = "panduan";

// artefak yang WAJIB bisa diisi (sesuai ketentuan tugas)
var artefakWajib = [
  { hash: "c-data", fase: "c", label: "Phase C - Data Architecture", nama: "Data Entity / Data Component Catalog",
    isi: "Daftar entitas data, deskripsinya, dan komponen penyimpanannya (logis dan fisik)." },
  { hash: "c-aplikasi", fase: "c", label: "Phase C - Application Architecture", nama: "Application Portfolio Catalog",
    isi: "Daftar aplikasi, fungsi bisnis yang didukung, dan status aplikasi (dipertahankan, baru, dihentikan, dll.)." },
  { hash: "f-rencana", fase: "f", label: "Phase F - Migration Planning", nama: "Implementation and Migration Plan",
    isi: "Paket pekerjaan, urutan implementasi, jadwal, dan dependensi antarpaket." }
];

function kartuArtefak(daftar) {
  var html = "<div class='artefak-grid'>";
  for (var i = 0; i < daftar.length; i++) {
    var a = daftar[i];
    html += "<a class='artefak-kartu' href='#" + a.hash + "'>";
    html += "<span class='badge-wajib'>Wajib</span>";
    html += "<p class='label-kecil'>" + a.label + "</p>";
    html += "<b>" + a.nama + "</b>";
    html += "<span class='kecil'>" + a.isi + "</span>";
    html += "<span class='fitur'>Tambah &middot; Ubah &middot; Hapus &middot; Simpan &middot; Tampilkan</span>";
    html += "<span class='buka'>Buka artefak &rarr;</span>";
    html += "</a>";
  }
  return html + "</div>";
}

// ---------- fungsi bantu ----------

// supaya teks dari user tidak dianggap HTML
function esc(teks) {
  if (teks === undefined || teks === null) return "";
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function ambilData(kunci, dataContoh) {
  var isi = localStorage.getItem(kunci);
  if (isi === null) {
    // pertama kali dibuka -> pakai data contoh
    return JSON.parse(JSON.stringify(dataContoh));
  }
  try {
    return JSON.parse(isi);
  } catch (e) {
    return JSON.parse(JSON.stringify(dataContoh));
  }
}

function simpanKeStorage(kunci, data) {
  localStorage.setItem(kunci, JSON.stringify(data));
}

function cariFase(kode) {
  for (var i = 0; i < dataFase.length; i++) {
    if (dataFase[i].kode === kode) return dataFase[i];
  }
  return null;
}

function buatList(arr) {
  var html = "<ul>";
  for (var i = 0; i < arr.length; i++) {
    html += "<li>" + arr[i] + "</li>";
  }
  return html + "</ul>";
}

// ---------- popup (modal) ----------

function bukaModal(judul, isiHtml) {
  document.getElementById("modalJudul").innerText = judul;
  document.getElementById("modalBody").innerHTML = isiHtml;
  document.getElementById("modal").style.display = "flex";
  var pertama = document.querySelector("#modalBody input, #modalBody textarea");
  if (pertama) pertama.focus();
}

function tutupModal() {
  document.getElementById("modal").style.display = "none";
  document.getElementById("modalBody").innerHTML = "";
}

// klik area gelap di luar popup = tutup
document.getElementById("modal").addEventListener("click", function (e) {
  if (e.target.id === "modal") tutupModal();
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") tutupModal();
});

// pesan singkat di pojok bawah
function tampilNotif(teks) {
  var lama = document.getElementById("notif");
  if (lama) lama.remove();
  var el = document.createElement("div");
  el.id = "notif";
  el.className = "notif";
  el.innerText = teks;
  document.body.appendChild(el);
  setTimeout(function () { el.remove(); }, 2500);
}

function tampilPesan(idEl, teks, error) {
  var el = document.getElementById(idEl);
  if (!el) return;
  el.innerText = teks;
  el.className = error ? "pesan pesan-error" : "pesan";
}

// ---------- halaman ----------

function tampilkanHalaman() {
  var hash = location.hash.replace("#", "");
  if (hash === "") hash = "beranda";

  // hash khusus untuk membuka artefak langsung
  var kode = hash;
  if (hash === "c-data" || hash === "c-aplikasi") {
    kode = "c";
    tabAktif = "artefak";
    katalogAktif = hash === "c-data" ? "data" : "aplikasi";
  } else if (hash === "f-rencana") {
    kode = "f";
    tabAktif = "artefak";
  } else {
    tabAktif = "panduan";
  }

  var link = document.querySelectorAll("#menuFase a");
  for (var i = 0; i < link.length; i++) {
    var k = link[i].getAttribute("data-kode");
    link[i].classList.toggle("aktif", k === hash || (k === kode && tabAktif === "panduan"));
  }

  // di HP menu jadi baris yang bisa digeser, jadi geser ke menu yang aktif
  var menuAktif = document.querySelector("#menuFase a.aktif");
  if (menuAktif && window.innerWidth <= 900) {
    var nav = document.getElementById("menuFase");
    nav.scrollLeft = menuAktif.offsetLeft - 20;
  }

  var fase = cariFase(kode);
  if (fase === null) {
    tampilkanBeranda();
  } else {
    tampilkanFase(fase);
  }
  window.scrollTo(0, 0);
}

function tampilkanBeranda() {
  var html = "";
  html += htmlPembuka();

  html += "<h2 class='judul-seksi'>Artefak wajib yang bisa diisi</h2>";
  html += "<p class='kecil sub-seksi'>Sesuai ketentuan tugas, hanya tiga artefak ini yang wajib interaktif. Fase lain berisi panduan dan contoh.</p>";
  html += kartuArtefak(artefakWajib);

  html += "<h2 class='judul-seksi' id='pilihFase'>Pilih fase</h2>";
  html += "<div class='fase-grid'>";
  for (var i = 0; i < dataFase.length; i++) {
    var f = dataFase[i];
    html += "<a class='fase-kartu' href='#" + f.kode + "'>" + ikonFase(f.kode, 56);
    html += "<div><b>" + f.nama.split(":")[0] + "</b><span>" + f.sub + "</span>";
    if (f.punyaArtefak) html += "<em>Studio artefak</em>";
    html += "</div></a>";
  }
  html += "</div>";

  html += "<h2 class='judul-seksi'>Studi kasus</h2>";
  html += "<div class='kartu kasus'>";
  html += "<div class='kasus-kiri'>";
  html += "<h3>" + studiKasus.nama + "</h3>";
  html += "<p>" + studiKasus.latar + "</p>";
  html += "<p class='kecil'><b>Kendala:</b> " + studiKasus.kendala + "</p>";
  html += "</div>";
  html += "<div class='kasus-kanan'>";
  html += "<p class='label-kecil'>Masalah yang ingin diselesaikan</p>";
  html += buatList(studiKasus.masalah);
  html += "</div>";
  html += "</div>";

  document.getElementById("konten").innerHTML = html;
  mulaiOrbit();
}

function tampilkanFase(fase) {
  var posisi = urutanFase.indexOf(fase.kode);
  if (!fase.punyaArtefak) tabAktif = "panduan";

  var html = "";
  html += "<div class='kepala-fase'>";
  html += ikonFase(fase.kode, 72);
  html += "<div>";
  html += "<p class='label-kecil'>" + fase.nama.split(":")[0] + " &middot; " + fase.referensi + "</p>";
  html += "<h1>" + fase.nama + "</h1>";
  html += "<p class='core'><span>Core question</span>" + fase.coreQuestion + "</p>";
  html += "</div></div>";

  if (fase.punyaArtefak) {
    html += "<div class='tab-wrap'>";
    html += "<button class='tab " + (tabAktif === "panduan" ? "tab-aktif" : "") + "' onclick=\"gantiTab('panduan')\">Panduan</button>";
    html += "<button class='tab " + (tabAktif === "artefak" ? "tab-aktif" : "") + "' onclick=\"gantiTab('artefak')\">Studio Artefak <span class='badge-wajib'>Wajib</span></button>";
    html += "</div>";
  }

  html += "<div id='isiTab'></div>";

  // tombol sebelumnya / berikutnya di bawah
  html += "<div class='navigasi-bawah'>";
  if (posisi > 0) {
    var sblm = cariFase(urutanFase[posisi - 1]);
    html += "<a class='tombol tombol-garis' href='#" + sblm.kode + "'>&larr; " + sblm.nama.split(":")[0] + "</a>";
  } else {
    html += "<a class='tombol tombol-garis' href='#beranda'>&larr; Beranda</a>";
  }
  if (posisi < urutanFase.length - 1) {
    var ssdh = cariFase(urutanFase[posisi + 1]);
    html += "<a class='tombol' href='#" + ssdh.kode + "'>" + ssdh.nama.split(":")[0] + " &rarr;</a>";
  }
  html += "</div>";

  document.getElementById("konten").innerHTML = html;

  if (tabAktif === "artefak" && fase.kode === "c") {
    tampilkanStudioC();
  } else if (tabAktif === "artefak" && fase.kode === "f") {
    tampilkanStudioF();
  } else {
    tampilkanPanduan(fase);
  }
}

function tampilkanPanduan(fase) {
  var html = "";

  if (fase.punyaArtefak) {
    var punyaFase = artefakWajib.filter(function (a) { return a.fase === fase.kode; });
    html += "<div class='kotak-wajib'>";
    html += "<p><b>Fase ini punya artefak wajib.</b> Selain membaca panduan, kamu bisa langsung mengisi artefaknya:</p>";
    html += kartuArtefak(punyaFase);
    html += "</div>";
  }

  html += "<div class='kartu'>";
  html += "<h3>Tujuan fase</h3>";
  html += buatList(fase.tujuan);
  html += "</div>";

  // alur input -> langkah -> output
  html += "<div class='alur-tiga'>";
  html += "<div class='kartu'><h3><span class='angka'>1</span> Input</h3>" + buatList(fase.input) + "</div>";
  html += "<div class='kartu'><h3><span class='angka'>2</span> Langkah utama</h3><ol class='langkah'>";
  for (var i = 0; i < fase.aktivitas.length; i++) {
    html += "<li>" + fase.aktivitas[i] + "</li>";
  }
  html += "</ol></div>";
  html += "<div class='kartu'><h3><span class='angka'>3</span> Output</h3>" + buatList(fase.output);
  if (!fase.punyaArtefak) {
    html += "<p class='catatan-artefak'>Artefak fase ini cukup dipahami lewat contoh di bawah. Artefak yang wajib diisi ada di <a href='#c-data'>Phase C</a> dan <a href='#f-rencana'>Phase F</a>.</p>";
  }
  html += "</div>";
  html += "</div>";

  html += "<div class='kartu kartu-contoh'>";
  html += "<h3>Contoh penerapan: " + studiKasus.singkat + "</h3>";
  html += "<div class='visual'>" + visualFase(fase.kode) + "</div>";
  html += "<p>" + fase.contoh.intro + "</p>";
  html += buatList(fase.contoh.poin);
  if (fase.punyaArtefak) {
    html += "<button class='tombol' onclick=\"gantiTab('artefak')\">Isi artefak wajib fase ini &rarr;</button>";
  }
  html += "</div>";

  html += "<p class='hubungan'><b>Hubungan dengan fase lain:</b> " + fase.hubungan + "</p>";

  document.getElementById("isiTab").innerHTML = html;
}

function gantiTab(nama) {
  var kode = location.hash.replace("#", "").split("-")[0];
  if (nama === "panduan") {
    location.hash = kode;
  } else if (kode === "c") {
    location.hash = katalogAktif === "aplikasi" ? "c-aplikasi" : "c-data";
  } else {
    location.hash = "f-rencana";
  }
}

// ---------- reset ----------
function resetData() {
  var yakin = confirm("Semua isian artefak akan diganti dengan data contoh. Lanjutkan?");
  if (!yakin) return;
  localStorage.removeItem(KUNCI_DATA);
  localStorage.removeItem(KUNCI_APLIKASI);
  localStorage.removeItem(KUNCI_PAKET);
  localStorage.removeItem(KUNCI_STRATEGI);
  muatDataC();
  muatDataF();
  tampilkanHalaman();
  tampilNotif("Data artefak dikembalikan ke contoh.");
}

document.getElementById("btnReset").addEventListener("click", resetData);

window.addEventListener("hashchange", function () {
  tutupModal();
  tampilkanHalaman();
});

terapkanTema();
muatDataC();
muatDataF();
tampilkanHalaman();
