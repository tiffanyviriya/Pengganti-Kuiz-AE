// app.js - navigasi fase, halaman panduan, popup, dan fungsi umum

var urutanFase = ["prelim", "a", "b", "c", "d", "e", "f", "g"];
var tabAktif = "panduan";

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
  var kode = location.hash.replace("#", "");
  if (kode === "") kode = "beranda";

  var link = document.querySelectorAll("#menuFase a");
  for (var i = 0; i < link.length; i++) {
    link[i].classList.toggle("aktif", link[i].getAttribute("data-kode") === kode);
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
    html += "<button class='tab " + (tabAktif === "artefak" ? "tab-aktif" : "") + "' onclick=\"gantiTab('artefak')\">Studio Artefak</button>";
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
  html += "<div class='kartu'><h3><span class='angka'>3</span> Output</h3>" + buatList(fase.output) + "</div>";
  html += "</div>";

  html += "<div class='kartu kartu-contoh'>";
  html += "<h3>Contoh penerapan: " + studiKasus.singkat + "</h3>";
  html += "<div class='visual'>" + visualFase(fase.kode) + "</div>";
  html += "<p>" + fase.contoh.intro + "</p>";
  html += buatList(fase.contoh.poin);
  if (fase.punyaArtefak) {
    html += "<button class='tombol' onclick=\"gantiTab('artefak')\">Buka Studio Artefak &rarr;</button>";
  }
  html += "</div>";

  html += "<p class='hubungan'><b>Hubungan dengan fase lain:</b> " + fase.hubungan + "</p>";

  document.getElementById("isiTab").innerHTML = html;
}

function gantiTab(nama) {
  tabAktif = nama;
  var posisiScroll = window.scrollY;
  tampilkanHalamanTanpaScroll();
  window.scrollTo(0, Math.min(posisiScroll, 200));
}

function tampilkanHalamanTanpaScroll() {
  var kode = location.hash.replace("#", "");
  var fase = cariFase(kode);
  if (fase) tampilkanFase(fase);
}

// ---------- reset ----------
document.getElementById("btnReset").addEventListener("click", function () {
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
});

window.addEventListener("hashchange", function () {
  tabAktif = "panduan";
  tutupModal();
  tampilkanHalaman();
});

muatDataC();
muatDataF();
tampilkanHalaman();
