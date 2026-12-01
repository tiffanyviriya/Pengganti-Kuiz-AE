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
  html += "<div class='kepala-halaman'>";
  html += "<span class='badge'>Beranda</span>";
  html += "<h2>TOGAF ADM Navigator</h2>";
  html += "<p class='sub'>Panduan menerapkan TOGAF ADM dari Preliminary sampai Phase G, dengan satu studi kasus yang sama di setiap fase.</p>";
  html += "</div>";

  html += "<div class='kartu'>";
  html += "<h3>Cara memakai website ini</h3>";
  html += "<ol>";
  html += "<li>Pilih fase dari menu di kiri atau klik lingkaran fase pada siklus ADM.</li>";
  html += "<li>Tab <b>Panduan Fase</b> berisi core question, tujuan, input, aktivitas, output, dan contoh penerapan untuk studi kasus.</li>";
  html += "<li>Phase C dan Phase F punya tab <b>Studio Artefak</b> untuk mengisi Data Entity/Data Component Catalog, Application Portfolio Catalog, dan Implementation and Migration Plan.</li>";
  html += "<li>Data artefak tersimpan otomatis di browser (localStorage). Tombol <b>Reset data ke contoh</b> mengembalikan data contoh.</li>";
  html += "</ol>";
  html += "</div>";

  html += "<div class='kartu'>";
  html += "<h3>Studi Kasus: " + studiKasus.nama + "</h3>";
  html += "<p>" + studiKasus.latar + "</p>";
  html += "<h4>Masalah utama</h4>";
  html += buatList(studiKasus.masalah);
  html += "<h4>Kendala</h4>";
  html += "<p>" + studiKasus.kendala + "</p>";
  html += "<p class='catatan'>Catatan: organisasi, angka, dan nama aplikasi dalam studi kasus ini fiktif, dibuat untuk latihan.</p>";
  html += "</div>";

  html += "<div class='kartu'>";
  html += "<h3>Alur hubungan antarfase dalam studi kasus</h3>";
  html += "<table class='tabel'><thead><tr><th>Fase</th><th>Hasil utama</th><th>Dipakai di</th></tr></thead><tbody>";
  html += "<tr><td>Preliminary</td><td>Tim arsitektur, prinsip P1 - P5</td><td>Semua fase (acuan keputusan)</td></tr>";
  html += "<tr><td>A</td><td>Visi \"Satu Pintu Beasiswa UCN\", KPI, ruang lingkup</td><td>B, F (nilai bisnis), G (review KPI)</td></tr>";
  html += "<tr><td>B</td><td>8 fungsi bisnis target (F1 - F8)</td><td>C (fungsi bisnis di katalog aplikasi)</td></tr>";
  html += "<tr><td>C</td><td>9 entitas data (DE), 8 aplikasi (APP)</td><td>D, E, F (aplikasi terkait paket kerja)</td></tr>";
  html += "<tr><td>D</td><td>Platform Laravel + PostgreSQL, storage terenkripsi, SFTP</td><td>E (gap teknologi)</td></tr>";
  html += "<tr><td>E</td><td>Konsolidasi gap, TA-1, TA-2, Target, 9 paket kerja</td><td>F</td></tr>";
  html += "<tr><td>F</td><td>Implementation and Migration Plan (WP-01 - WP-09)</td><td>G (proyek yang diawasi)</td></tr>";
  html += "<tr><td>G</td><td>Architecture Contract, compliance review</td><td>H (di luar cakupan)</td></tr>";
  html += "</tbody></table>";
  html += "<p style='margin-top:14px'><a class='tombol' href='#prelim'>Mulai dari Preliminary</a></p>";
  html += "</div>";

  document.getElementById("konten").innerHTML = html;
}

function tampilkanFase(fase) {
  var posisi = urutanFase.indexOf(fase.kode);
  var sebelum = posisi > 0 ? urutanFase[posisi - 1] : "beranda";
  var sesudah = posisi < urutanFase.length - 1 ? urutanFase[posisi + 1] : null;

  if (!fase.punyaArtefak) tabAktif = "panduan";

  var html = "";
  html += "<div class='kepala-halaman'>";
  html += "<span class='badge'>" + fase.nama.split(":")[0] + "</span> <span class='badge badge-ref'>" + fase.referensi + "</span>";
  html += "<h2>" + fase.nama + "</h2>";
  html += "<p class='sub'>" + fase.sub + "</p>";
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
  html += "<p class='label-kecil'>1. Core Question</p>";
  html += "<p class='pertanyaan'>" + fase.coreQuestion + "</p>";
  html += "</div>";

  html += "<div class='grid-dua'>";
  html += "<div class='kartu'><h3>2. Objectives (Tujuan)</h3>" + buatList(fase.tujuan) + "</div>";
  html += "<div class='kartu'><h3>3. Inputs (Masukan)</h3>" + buatList(fase.input) + "</div>";
  html += "</div>";

  html += "<div class='kartu'><h3>4. Activities (Langkah Utama)</h3><ol class='langkah'>";
  for (var i = 0; i < fase.aktivitas.length; i++) {
    html += "<li>" + fase.aktivitas[i] + "</li>";
  }
  html += "</ol></div>";

  html += "<div class='kartu'><h3>5. Outputs (Hasil dan Artefak)</h3>" + buatList(fase.output) + "</div>";

  html += "<div class='kartu kartu-contoh'>";
  html += "<h3>6. Example: Penerapan pada " + studiKasus.singkat + "</h3>";
  html += "<p>" + fase.contoh.intro + "</p>";
  html += buatList(fase.contoh.poin);
  if (fase.punyaArtefak) {
    html += "<p><button class='tombol' onclick=\"gantiTab('artefak')\">Buka Studio Artefak " + fase.nama.split(":")[0] + "</button></p>";
  }
  html += "</div>";

  html += "<div class='hubungan'><b>Hubungan dengan fase lain:</b> " + fase.hubungan + "</div>";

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

muatDataC();
muatDataF();
tampilkanHalaman();
