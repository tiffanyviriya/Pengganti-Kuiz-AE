// app.js - navigasi fase, halaman panduan, popup, dan fungsi umum

var urutanFase = ["prelim", "a", "b", "c", "d", "e", "f", "g"];

// palet warna: "ungu" (senja) atau "hijau"
var tema = "ungu"; // selalu dibuka dengan palet Sunset

function terapkanTema() {
  document.body.classList.toggle("tema-hijau", tema === "hijau");
  pasangIkonMenu();
  var tombol = document.querySelectorAll(".toggle-tema button");
  for (var i = 0; i < tombol.length; i++) {
    tombol[i].classList.toggle("aktif", tombol[i].getAttribute("data-tema") === tema);
  }
}

function gantiTema(namaTema) {
  tema = namaTema;
  terapkanTema();
  // gambar SVG perlu digambar ulang dengan warna baru
  var posisi = window.scrollY;
  tampilkanHalaman();
  window.scrollTo(0, posisi);
}
var tabAktif = "panduan";

// artefak yang WAJIB bisa diisi (sesuai ketentuan tugas)
var artefakWajib = [
  { hash: "c-data", fase: "c", ikon: "katalog-data", label: "Data Architecture (Phase C)", nama: "Data Entity / Data Component Catalog",
    isi: "Lihat data apa yang dipakai dan di mana data itu disimpan." },
  { hash: "c-aplikasi", fase: "c", ikon: "katalog-app", label: "Application Architecture (Phase C)", nama: "Application Portfolio Catalog",
    isi: "Lihat fungsi tiap aplikasi dan statusnya." },
  { hash: "f-rencana", fase: "f", ikon: "kalender", label: "Migration Planning (Phase F)", nama: "Implementation and Migration Plan",
    isi: "Lihat kapan tiap paket kerja dimulai dan apa yang perlu selesai lebih dulu." }
];

// judul dengan ikon 3D di depannya
function judulIkon(tag, ikon, teks, kelas) {
  return "<" + tag + " class='h-ikon " + (kelas || "") + "'>" + ikon3D(ikon, tag === "h2" ? 40 : 34) + "<span>" + teks + "</span></" + tag + ">";
}

// pasang ikon 3D di menu kiri (dipanggil ulang saat palet diganti)
function pasangIkonMenu() {
  var wadah = document.querySelectorAll(".ikon-menu");
  for (var i = 0; i < wadah.length; i++) {
    var fase = wadah[i].getAttribute("data-fase");
    wadah[i].innerHTML = fase ? ikonFase(fase, 34) : ikon3D(wadah[i].getAttribute("data-ikon"), 34);
  }
}

function kartuArtefak(daftar) {
  var html = "<div class='artefak-grid'>";
  for (var i = 0; i < daftar.length; i++) {
    var a = daftar[i];
    html += "<a class='artefak-kartu' href='#" + a.hash + "'>";
    html += "<span class='badge-wajib'>Wajib</span>";
    html += ikon3D(a.ikon, 58);
    html += "<p class='label-kecil'>" + a.label + "</p>";
    html += "<b>" + a.nama + "</b>";
    html += "<span class='kecil'>" + a.isi + "</span>";
    html += "<span class='buka'>Buka artefak</span>";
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
  if (kode === "referensi") {
    filterReferensi = "semua";
    tampilkanReferensi();
  } else if (fase === null) {
    tampilkanBeranda();
  } else {
    tampilkanFase(fase);
  }
  window.scrollTo(0, 0);
}

function tampilkanBeranda() {
  var html = "";
  html += htmlPembuka();

  html += judulIkon("h2", "kotak", "Artefak tugas", "judul-seksi");
  html += kartuArtefak(artefakWajib);

  html += "<div id='pilihFase'></div>" + judulIkon("h2", "tangga", "Pilih fase", "judul-seksi");
  html += "<div class='fase-grid'>";
  for (var i = 0; i < dataFase.length; i++) {
    var f = dataFase[i];
    html += "<a class='fase-kartu' href='#" + f.kode + "'>" + ikonFase(f.kode, 56);
    html += "<div><b>" + f.nama.split(":")[0] + "</b><span>" + f.sub + "</span>";
    if (f.punyaArtefak) html += "<em>Isi artefak</em>";
    html += "</div></a>";
  }
  html += "</div>";

  html += judulIkon("h2", "dokumen", "Studi kasus", "judul-seksi");
  html += "<div class='angka-kasus'>";
  html += "<div>" + ikon3D("peringatan", 46) + "<p><b>37</b>penerima beasiswa ganda</p></div>";
  html += "<div>" + ikon3D("kalender", 46) + "<p><b>6 minggu</b>sampai dana cair</p></div>";
  html += "<div>" + ikon3D("dokumen", 46) + "<p><b>3 minggu</b>menyusun laporan donor</p></div>";
  html += "<div>" + ikon3D("koin", 46) + "<p><b>Rp750 jt</b>anggaran perbaikan</p></div>";
  html += "</div>";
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
  html += hiasan3d();
  html += ikonFase(fase.kode, 72);
  html += "<div>";
  html += "<p class='label-kecil'>" + fase.referensi + "</p>";
  html += "<h1>" + fase.nama + "</h1>";
  html += "<p class='core'><span>Pertanyaan utama</span>" + fase.coreQuestion + "</p>";
  html += "</div></div>";

  if (fase.punyaArtefak) {
    html += "<div class='tab-wrap'>";
    html += "<button class='tab " + (tabAktif === "panduan" ? "tab-aktif" : "") + "' onclick=\"gantiTab('panduan')\">Panduan</button>";
    html += "<button class='tab " + (tabAktif === "artefak" ? "tab-aktif" : "") + "' onclick=\"gantiTab('artefak')\">Isi artefak <span class='badge-wajib'>Wajib</span></button>";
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
    html += "<div class='kotak-wajib-judul'>" + ikon3D("cek", 40) + "<p>Buka artefak di bawah untuk melihat atau mengubah isinya.</p></div>";
    html += kartuArtefak(punyaFase);
    html += "</div>";
  }

  html += "<div class='kartu'>";
  html += judulIkon("h3", "target", "Tujuan fase");
  html += buatList(fase.tujuan);
  html += "</div>";

  // alur input -> langkah -> output
  html += "<div class='alur-tiga'>";
  html += "<div class='kartu'>" + judulIkon("h3", "input", "1. Bahan awal") + buatList(fase.input) + "</div>";
  html += "<div class='kartu'>" + judulIkon("h3", "tangga", "2. Langkah utama") + "<ol class='langkah'>";
  for (var i = 0; i < fase.aktivitas.length; i++) {
    html += "<li>" + fase.aktivitas[i] + "</li>";
  }
  html += "</ol></div>";
  html += "<div class='kartu'>" + judulIkon("h3", "kotak", "3. Hasil") + buatList(fase.output);
  html += "</div>";
  html += "</div>";

  html += "<div class='kartu kartu-contoh'>";
  html += judulIkon("h3", "bintang", "Contoh pada " + studiKasus.singkat);
  html += "<div class='visual'>" + visualFase(fase.kode) + "</div>";
  html += "<p>" + fase.contoh.intro + "</p>";
  html += buatList(fase.contoh.poin);
  if (fase.punyaArtefak) {
    html += "<button class='tombol' onclick=\"gantiTab('artefak')\">Isi artefak wajib fase ini &rarr;</button>";
  }
  html += "</div>";

  html += "<div class='hubungan'>" + ikon3D("rantai", 40) + "<p><b>Kaitan dengan fase lain.</b> " + fase.hubungan + "</p></div>";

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
  // popup penjelasan sebelum data dikembalikan
  var isiSekarang = daftarEntitas.length + " entitas data, " + daftarAplikasi.length + " aplikasi, dan " + daftarPaket.length + " paket kerja";
  var isiContoh = contohDataEntitas.length + " entitas data, " + contohAplikasi.length + " aplikasi, dan " + contohPaketKerja.length + " paket kerja";
  var f = "";
  f += "<div class='reset-info'>" + ikon3D("peringatan", 56) + "<p>Tombol ini mengembalikan <b>tiga artefak wajib</b> ke data contoh studi kasus Sistem Beasiswa UCN.</p></div>";
  f += "<p class='label-form'>Yang akan diganti</p>";
  f += "<ul class='reset-list'>";
  f += "<li>Data Entity / Data Component Catalog (Phase C)</li>";
  f += "<li>Application Portfolio Catalog (Phase C)</li>";
  f += "<li>Implementation and Migration Plan, termasuk strateginya (Phase F)</li>";
  f += "</ul>";
  f += "<div class='reset-angka'><div><span>Isi sekarang</span>" + isiSekarang + "</div><div><span>Setelah dikembalikan</span>" + isiContoh + "</div></div>";
  f += "<p class='label-form'>Kapan dipakai?</p>";
  f += "<ul class='reset-list'>";
  f += "<li>Setelah mencoba menambah, mengubah, atau menghapus data dan ingin mulai dari awal lagi.</li>";
  f += "<li>Kalau ada data contoh yang tidak sengaja terhapus.</li>";
  f += "</ul>";
  f += "<p class='reset-catatan'>Hanya berlaku di browser ini, jadi data orang lain dan pilihan warna tidak ikut berubah. Perubahan yang kamu buat akan hilang dan tidak bisa dibatalkan.</p>";
  f += "<div class='modal-tombol'><button class='tombol tombol-garis' onclick='tutupModal()'>Batal</button>";
  f += "<button class='tombol tombol-bahaya' id='btnYakinReset' onclick='jalankanReset()'>Ya, kembalikan data contoh</button></div>";
  bukaModal("Kembalikan data contoh?", f);
}

function jalankanReset() {
  localStorage.removeItem(KUNCI_DATA);
  localStorage.removeItem(KUNCI_APLIKASI);
  localStorage.removeItem(KUNCI_PAKET);
  localStorage.removeItem(KUNCI_STRATEGI);
  tutupModal();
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
