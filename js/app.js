// app.js - navigasi fase, halaman panduan, dan fungsi umum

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
    .replace(/"/g, "&quot;");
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

// ---------- halaman ----------

function tampilkanHalaman() {
  var kode = location.hash.replace("#", "");
  if (kode === "") kode = "beranda";

  // tandai menu yang aktif
  var link = document.querySelectorAll("#menuFase a");
  for (var i = 0; i < link.length; i++) {
    link[i].classList.toggle("aktif", link[i].getAttribute("data-kode") === kode);
  }
  var node = document.querySelectorAll("#gambarSiklus .node");
  for (var j = 0; j < node.length; j++) {
    node[j].classList.toggle("node-aktif", node[j].getAttribute("data-kode") === kode);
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
  html += "<div class='hero'>" + heroLandskap();
  html += "<div class='hero-teks'><span class='badge badge-terang'>TOGAF Standard 9.2</span>";
  html += "<h2>TOGAF ADM Navigator</h2>";
  html += "<p>Panduan menerapkan TOGAF ADM dari Preliminary sampai Phase G, lengkap dengan studio artefak dan satu studi kasus yang konsisten.</p>";
  html += "<a class='tombol tombol-peach' href='#prelim'>Mulai dari Preliminary &rarr;</a></div>";
  html += "</div>";

  // angka-angka masalah studi kasus
  html += "<div class='stat-grid'>";
  html += "<div class='stat s1'>" + ikonFase("g", 52) + "<div><span>37</span>penerima beasiswa ganda ditemukan audit</div></div>";
  html += "<div class='stat s2'>" + ikonFase("f", 52) + "<div><span>6 minggu</span>rata-rata dana baru cair</div></div>";
  html += "<div class='stat s3'>" + ikonFase("c", 52) + "<div><span>~4.000</span>pendaftaran per semester, tanpa aplikasi bersama</div></div>";
  html += "<div class='stat s4'>" + ikonFase("e", 52) + "<div><span>Rp750 jt</span>anggaran 12 bulan untuk perbaikan</div></div>";
  html += "</div>";

  html += "<div class='kartu'>";
  html += "<div class='judul-bagian'>" + ikonBagian("visual") + "<h3>Jelajahi fase ADM</h3></div>";
  html += "<div class='fase-grid'>";
  for (var i = 0; i < dataFase.length; i++) {
    var f = dataFase[i];
    html += "<a class='fase-kartu' href='#" + f.kode + "'>" + ikonFase(f.kode, 70);
    html += "<b>" + f.nama.split(":")[0] + "</b><span>" + f.sub + "</span>";
    if (f.punyaArtefak) html += "<em>Studio artefak</em>";
    html += "</a>";
  }
  html += "</div></div>";

  html += "<div class='grid-dua'>";
  html += "<div class='kartu'>";
  html += "<div class='judul-bagian'>" + ikonBagian("contoh") + "<h3>Studi Kasus</h3></div>";
  html += "<p><b>" + studiKasus.nama + "</b></p>";
  html += "<p>" + studiKasus.latar + "</p>";
  html += "<h4>Kendala</h4>";
  html += "<p>" + studiKasus.kendala + "</p>";
  html += "<p class='catatan'>Catatan: organisasi, angka, dan nama aplikasi dalam studi kasus ini fiktif, dibuat untuk latihan.</p>";
  html += "</div>";
  html += "<div class='kartu'>";
  html += "<div class='judul-bagian'>" + ikonBagian("tujuan") + "<h3>Masalah utama</h3></div>";
  html += "<ul class='daftar-masalah'>";
  for (var m = 0; m < studiKasus.masalah.length; m++) html += "<li>" + studiKasus.masalah[m] + "</li>";
  html += "</ul>";
  html += "<h4>Cara memakai website ini</h4>";
  html += "<ol>";
  html += "<li>Pilih fase dari menu atau klik lingkaran pada siklus ADM.</li>";
  html += "<li>Tab <b>Panduan Fase</b>: core question, tujuan, input, aktivitas, output, gambaran visual, dan contoh.</li>";
  html += "<li>Phase C dan F punya tab <b>Studio Artefak</b> untuk mengisi artefak.</li>";
  html += "<li>Data tersimpan otomatis di browser; tombol <b>Reset</b> mengembalikan data contoh.</li>";
  html += "</ol>";
  html += "</div>";
  html += "</div>";

  html += "<div class='kartu'>";
  html += "<div class='judul-bagian'>" + ikonBagian("aktivitas") + "<h3>Alur hubungan antarfase dalam studi kasus</h3></div>";
  html += "<div class='alur'>";
  var alur = [
    ["prelim", "Preliminary", "Tim arsitektur, prinsip P1 - P5"],
    ["a", "Phase A", "Visi Satu Pintu Beasiswa, KPI"],
    ["b", "Phase B", "8 fungsi bisnis F1 - F8"],
    ["c", "Phase C", "9 entitas data, 8 aplikasi"],
    ["d", "Phase D", "Laravel, PostgreSQL, SFTP"],
    ["e", "Phase E", "Gap, TA-1, TA-2, Target"],
    ["f", "Phase F", "Rencana WP-01 - WP-09"],
    ["g", "Phase G", "Contract & compliance"]
  ];
  for (var k = 0; k < alur.length; k++) {
    html += "<a class='alur-item' href='#" + alur[k][0] + "'>" + ikonFase(alur[k][0], 44) + "<b>" + alur[k][1] + "</b><span>" + alur[k][2] + "</span></a>";
    if (k < alur.length - 1) html += "<div class='alur-panah'>&rarr;</div>";
  }
  html += "</div></div>";

  document.getElementById("konten").innerHTML = html;
}

function tampilkanFase(fase) {
  var posisi = urutanFase.indexOf(fase.kode);
  var sebelum = posisi > 0 ? urutanFase[posisi - 1] : "beranda";
  var sesudah = posisi < urutanFase.length - 1 ? urutanFase[posisi + 1] : null;

  if (!fase.punyaArtefak) tabAktif = "panduan";

  var html = "";
  html += "<div class='kepala-halaman kepala-fase'>";
  html += "<div class='kepala-ikon'>" + ikonFase(fase.kode, 92) + "</div>";
  html += "<div class='kepala-teks'>";
  html += "<span class='badge'>" + fase.nama.split(":")[0] + "</span> <span class='badge badge-ref'>" + fase.referensi + "</span>";
  html += "<h2>" + fase.nama + "</h2>";
  html += "<p class='sub'>" + fase.sub + "</p>";
  html += "</div>" + hiasanGunung();
  html += "</div>";

  html += "<div class='baris-tab'>";
  html += "<div>";
  html += "<button class='tab " + (tabAktif === "panduan" ? "tab-aktif" : "") + "' onclick=\"gantiTab('panduan')\">Panduan Fase</button>";
  if (fase.punyaArtefak) {
    html += "<button class='tab " + (tabAktif === "artefak" ? "tab-aktif" : "") + "' onclick=\"gantiTab('artefak')\">Studio Artefak</button>";
  }
  html += "</div>";
  html += "<div>";
  html += "<a class='tombol tombol-abu' href='#" + sebelum + "'>&larr; Sebelumnya</a> ";
  if (sesudah) html += "<a class='tombol tombol-abu' href='#" + sesudah + "'>Berikutnya &rarr;</a>";
  html += "</div>";
  html += "</div>";

  html += "<div id='isiTab'></div>";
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
  html += "<div class='kotak-pertanyaan'>";
  html += "<div class='judul-bagian'>" + ikonBagian("tanya") + "<p class='label-kecil'>1. Core Question</p></div>";
  html += "<p class='pertanyaan'>&ldquo;" + fase.coreQuestion + "&rdquo;</p>";
  html += "</div>";

  html += "<div class='grid-dua'>";
  html += "<div class='kartu'><div class='judul-bagian'>" + ikonBagian("tujuan") + "<h3>2. Objectives (Tujuan)</h3></div>" + buatList(fase.tujuan) + "</div>";
  html += "<div class='kartu'><div class='judul-bagian'>" + ikonBagian("input") + "<h3>3. Inputs (Masukan)</h3></div>" + buatList(fase.input) + "</div>";
  html += "</div>";

  html += "<div class='kartu'><div class='judul-bagian'>" + ikonBagian("aktivitas") + "<h3>4. Activities (Langkah Utama)</h3></div><ol class='langkah'>";
  for (var i = 0; i < fase.aktivitas.length; i++) {
    html += "<li><span class='nomor'>" + (i + 1) + "</span>" + fase.aktivitas[i] + "</li>";
  }
  html += "</ol></div>";

  html += "<div class='kartu'><div class='judul-bagian'>" + ikonBagian("output") + "<h3>5. Outputs (Hasil dan Artefak)</h3></div>" + buatList(fase.output) + "</div>";

  html += "<div class='kartu kartu-visual'><div class='judul-bagian'>" + ikonBagian("visual") + "<h3>Gambaran Visual</h3></div>" + visualFase(fase.kode) + "</div>";

  html += "<div class='kartu kartu-contoh'>";
  html += "<div class='judul-bagian'>" + ikonBagian("contoh") + "<h3>6. Example: Penerapan pada " + studiKasus.singkat + "</h3></div>";
  html += "<p>" + fase.contoh.intro + "</p>";
  html += buatList(fase.contoh.poin);
  if (fase.punyaArtefak) {
    html += "<p><button class='tombol' onclick=\"gantiTab('artefak')\">Buka Studio Artefak " + fase.nama.split(":")[0] + "</button></p>";
  }
  html += "</div>";

  html += "<div class='hubungan'>" + ikonFase(urutanFase[Math.min(urutanFase.indexOf(fase.kode) + 1, urutanFase.length - 1)], 40) + "<div><b>Hubungan dengan fase lain:</b> " + fase.hubungan + "</div></div>";

  document.getElementById("isiTab").innerHTML = html;
}

function gantiTab(nama) {
  tabAktif = nama;
  tampilkanHalaman();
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
});

window.addEventListener("hashchange", function () {
  tabAktif = "panduan";
  tampilkanHalaman();
});

// pasang ikon 3D di menu
var linkMenu = document.querySelectorAll("#menuFase a");
for (var n = 0; n < linkMenu.length; n++) {
  var kodeMenu = linkMenu[n].getAttribute("data-kode");
  linkMenu[n].innerHTML = "<span class='ikon-menu'>" + ikonFase(kodeMenu, 34) + "</span><span class='teks-menu'>" + linkMenu[n].innerHTML + "</span>";
}

muatDataC();
muatDataF();
tampilkanHalaman();
