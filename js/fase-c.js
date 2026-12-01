// fase-c.js - Studio Artefak Phase C
// 1) Data Entity/Data Component Catalog (TOGAF 9.2 bagian 31.6.4)
// 2) Application Portfolio Catalog (TOGAF 9.2 bagian 31.6.5)

var KUNCI_DATA = "ucn_dataEntitas";
var KUNCI_APLIKASI = "ucn_aplikasi";

var daftarEntitas = [];
var daftarAplikasi = [];
var idEditEntitas = null;   // null = mode tambah
var idEditAplikasi = null;
var katalogAktif = "data";  // "data" atau "aplikasi"

var pilihanKlasifikasi = ["Publik", "Internal", "Rahasia", "Sangat Rahasia"];
var pilihanStatus = ["Dipertahankan", "Dikembangkan", "Diganti", "Dihentikan", "Baru"];

function muatDataC() {
  daftarEntitas = ambilData(KUNCI_DATA, contohDataEntitas);
  daftarAplikasi = ambilData(KUNCI_APLIKASI, contohAplikasi);
  idEditEntitas = null;
  idEditAplikasi = null;
}

// bikin ID berikutnya, misal DE-09 -> DE-10
function buatIdBaru(daftar, awalan) {
  var max = 0;
  for (var i = 0; i < daftar.length; i++) {
    var angka = parseInt(daftar[i].id.replace(awalan, ""), 10);
    if (!isNaN(angka) && angka > max) max = angka;
  }
  var berikut = max + 1;
  return awalan + (berikut < 10 ? "0" + berikut : berikut);
}

function buatOpsi(pilihan, terpilih) {
  var html = "";
  for (var i = 0; i < pilihan.length; i++) {
    html += "<option" + (pilihan[i] === terpilih ? " selected" : "") + ">" + pilihan[i] + "</option>";
  }
  return html;
}

function ambilCeklis(idWadah) {
  var hasil = [];
  var kotak = document.querySelectorAll("#" + idWadah + " input:checked");
  for (var i = 0; i < kotak.length; i++) hasil.push(kotak[i].value);
  return hasil;
}

function gantiKatalog(nama) {
  katalogAktif = nama;
  location.hash = nama === "data" ? "c-data" : "c-aplikasi";
}

function tampilkanStudioC() {
  var html = "";
  html += "<div class='subtab-wrap'>";
  html += "<button class='subtab " + (katalogAktif === "data" ? "subtab-aktif" : "") + "' onclick=\"gantiKatalog('data')\">Data Entity / Data Component Catalog <span>" + daftarEntitas.length + "</span></button>";
  html += "<button class='subtab " + (katalogAktif === "aplikasi" ? "subtab-aktif" : "") + "' onclick=\"gantiKatalog('aplikasi')\">Application Portfolio Catalog <span>" + daftarAplikasi.length + "</span></button>";
  html += "</div>";

  html += "<div class='kartu'>";
  if (katalogAktif === "data") {
    html += "<div class='kepala-artefak'><div class='kepala-artefak-kiri'>" + ikon3D("katalog-data", 64) + "<div>";
    html += "<h3>Data Entity / Data Component Catalog <span class='badge-wajib'>Wajib</span></h3>";
    html += "<p class='kecil'>Di katalog ini kamu bisa melihat data apa yang dipakai, bagaimana data dikelompokkan, dan di mana data disimpan (TOGAF 9.2, 31.6.4).</p>";
    html += "</div></div><button class='tombol' id='btnTambahEntitas' onclick='bukaFormEntitas(null)'>+ Tambah entitas</button></div>";
    html += "<div class='info-artefak'><span><b>Cara pakai:</b> klik + Tambah, atau Ubah / Hapus di tiap baris</span><span><b>Simpan:</b> otomatis di browser</span><span><b>Terhubung ke:</b> Application Portfolio Catalog (kolom Dipakai oleh)</span></div>";
    html += "<div class='scroll-tabel'><table class='tabel'><thead><tr>";
    html += "<th>ID</th><th>Entitas data</th><th>Komponen logis</th><th>Komponen fisik (penyimpanan)</th><th>Pemilik</th><th>Klasifikasi</th><th>Dipakai oleh</th><th></th>";
    html += "</tr></thead><tbody id='tabelEntitas'></tbody></table></div>";
  } else {
    html += "<div class='kepala-artefak'><div class='kepala-artefak-kiri'>" + ikon3D("katalog-app", 64) + "<div>";
    html += "<h3>Application Portfolio Catalog <span class='badge-wajib'>Wajib</span></h3>";
    html += "<p class='kecil'>Katalog ini mencatat aplikasi yang dipakai, layanan yang diberikan, serta fungsi bisnis yang didukung (TOGAF 9.2, 31.6.5).</p>";
    html += "</div></div><button class='tombol' id='btnTambahAplikasi' onclick='bukaFormAplikasi(null)'>+ Tambah aplikasi</button></div>";
    html += "<div class='info-artefak'><span><b>Cara pakai:</b> klik + Tambah, atau Ubah / Hapus di tiap baris</span><span><b>Simpan:</b> otomatis di browser</span><span><b>Terhubung ke:</b> fungsi bisnis F1 - F8 (Phase B) dan paket kerja (Phase F)</span></div>";
    html += "<p class='ringkas-status' id='ringkasStatus'></p>";
    html += "<div class='scroll-tabel'><table class='tabel'><thead><tr>";
    html += "<th>ID</th><th>Aplikasi</th><th>Layanan sistem informasi</th><th>Fungsi bisnis</th><th>Data</th><th>Status</th><th></th>";
    html += "</tr></thead><tbody id='tabelAplikasi'></tbody></table></div>";
  }
  html += "</div>";
  html += "<p class='kecil catatan-simpan'>Perubahan tersimpan otomatis di browser ini. <button class='link-reset' onclick='resetData()'>Kembalikan data contoh</button></p>";

  document.getElementById("isiTab").innerHTML = html;
  if (katalogAktif === "data") tampilkanTabelEntitas();
  else tampilkanTabelAplikasi();
}

// ================= DATA ENTITY =================

function aplikasiPemakai(idEntitas) {
  var hasil = [];
  for (var j = 0; j < daftarAplikasi.length; j++) {
    if (daftarAplikasi[j].data && daftarAplikasi[j].data.indexOf(idEntitas) !== -1) hasil.push(daftarAplikasi[j].id);
  }
  return hasil;
}

function tampilkanTabelEntitas() {
  var el = document.getElementById("tabelEntitas");
  if (!el) return;
  var isi = "";
  if (daftarEntitas.length === 0) {
    isi = "<tr><td colspan='8' class='kosong'>Belum ada entitas data. Klik \"+ Tambah entitas\".</td></tr>";
  }
  for (var i = 0; i < daftarEntitas.length; i++) {
    var d = daftarEntitas[i];
    var dipakai = aplikasiPemakai(d.id);
    isi += "<tr>";
    isi += "<td class='kode'>" + esc(d.id) + "</td>";
    isi += "<td><b>" + esc(d.nama) + "</b><br><span class='kecil'>" + esc(d.deskripsi) + "</span></td>";
    isi += "<td>" + esc(d.logis) + "</td>";
    isi += "<td>" + esc(d.fisik) + "</td>";
    isi += "<td>" + esc(d.pemilik) + "</td>";
    isi += "<td><span class='label label-" + esc(d.klasifikasi).replace(" ", "-").toLowerCase() + "'>" + esc(d.klasifikasi) + "</span></td>";
    isi += "<td class='kecil'>" + (dipakai.length ? dipakai.join(", ") : "-") + "</td>";
    isi += "<td class='aksi'><button class='btn-kecil' onclick=\"bukaFormEntitas('" + d.id + "')\">Ubah</button>";
    isi += "<button class='btn-kecil btn-hapus' onclick=\"hapusEntitas('" + d.id + "')\">Hapus</button></td>";
    isi += "</tr>";
  }
  el.innerHTML = isi;
}

function bukaFormEntitas(id) {
  idEditEntitas = id;
  var d = { nama: "", deskripsi: "", logis: "", fisik: "", pemilik: "", klasifikasi: "Internal" };
  for (var i = 0; i < daftarEntitas.length; i++) {
    if (daftarEntitas[i].id === id) d = daftarEntitas[i];
  }
  var f = "";
  f += "<label>Nama entitas data *<input id='deNama' value='" + esc(d.nama) + "' placeholder='contoh: Mahasiswa'></label>";
  f += "<label>Deskripsi<textarea id='deDeskripsi' rows='2' placeholder='Data apa saja yang dicatat?'>" + esc(d.deskripsi) + "</textarea></label>";
  f += "<div class='dua'>";
  f += "<label>Komponen data logis<input id='deLogis' value='" + esc(d.logis) + "' placeholder='contoh: Data Induk Mahasiswa'></label>";
  f += "<label>Komponen data fisik<input id='deFisik' value='" + esc(d.fisik) + "' placeholder='contoh: PostgreSQL Portal Beasiswa'></label>";
  f += "<label>Pemilik data<input id='dePemilik' value='" + esc(d.pemilik) + "' placeholder='contoh: Subdit Beasiswa'></label>";
  f += "<label>Klasifikasi keamanan<select id='deKlasifikasi'>" + buatOpsi(pilihanKlasifikasi, d.klasifikasi) + "</select></label>";
  f += "</div>";
  f += "<p class='pesan' id='pesanEntitas'></p>";
  f += "<div class='modal-tombol'><button class='tombol tombol-garis' onclick='tutupModal()'>Batal</button>";
  f += "<button class='tombol' id='btnSimpanEntitas' onclick='simpanEntitas()'>Simpan</button></div>";
  bukaModal(id === null ? "Tambah entitas data" : "Ubah " + id, f);
}

function simpanEntitas() {
  var nama = document.getElementById("deNama").value.trim();
  if (nama === "") {
    tampilPesan("pesanEntitas", "Isi nama entitas data dulu.", true);
    return;
  }
  var data = {
    nama: nama,
    deskripsi: document.getElementById("deDeskripsi").value.trim(),
    logis: document.getElementById("deLogis").value.trim(),
    fisik: document.getElementById("deFisik").value.trim(),
    pemilik: document.getElementById("dePemilik").value.trim(),
    klasifikasi: document.getElementById("deKlasifikasi").value
  };

  var teks = "";
  if (idEditEntitas === null) {
    data.id = buatIdBaru(daftarEntitas, "DE-");
    daftarEntitas.push(data);
    teks = "Entitas " + data.id + " ditambahkan.";
  } else {
    for (var i = 0; i < daftarEntitas.length; i++) {
      if (daftarEntitas[i].id === idEditEntitas) {
        data.id = idEditEntitas;
        daftarEntitas[i] = data;
      }
    }
    teks = "Perubahan " + idEditEntitas + " disimpan.";
  }

  simpanKeStorage(KUNCI_DATA, daftarEntitas);
  idEditEntitas = null;
  tutupModal();
  tampilkanStudioC();
  tampilNotif(teks);
}

function hapusEntitas(id) {
  var dipakai = aplikasiPemakai(id);
  var pesan = "Hapus entitas " + id + "?";
  if (dipakai.length > 0) pesan += "\nEntitas ini dipakai oleh " + dipakai.join(", ") + " dan akan dilepas dari aplikasi tersebut.";
  if (!confirm(pesan)) return;

  daftarEntitas = daftarEntitas.filter(function (d) { return d.id !== id; });
  for (var k = 0; k < daftarAplikasi.length; k++) {
    if (daftarAplikasi[k].data) {
      daftarAplikasi[k].data = daftarAplikasi[k].data.filter(function (x) { return x !== id; });
    }
  }
  simpanKeStorage(KUNCI_DATA, daftarEntitas);
  simpanKeStorage(KUNCI_APLIKASI, daftarAplikasi);
  tampilkanStudioC();
  tampilNotif("Entitas " + id + " dihapus.");
}

// ================= APLIKASI =================

function tampilkanTabelAplikasi() {
  var el = document.getElementById("tabelAplikasi");
  if (!el) return;
  var isi = "";
  var hitung = {};
  if (daftarAplikasi.length === 0) {
    isi = "<tr><td colspan='7' class='kosong'>Belum ada aplikasi. Klik \"+ Tambah aplikasi\".</td></tr>";
  }
  for (var i = 0; i < daftarAplikasi.length; i++) {
    var a = daftarAplikasi[i];
    hitung[a.status] = (hitung[a.status] || 0) + 1;

    var fungsiHtml = "";
    for (var j = 0; j < a.fungsi.length; j++) {
      fungsiHtml += "<span class='chip' title='" + esc(a.fungsi[j]) + "'>" + esc(a.fungsi[j]) + "</span>";
    }
    isi += "<tr>";
    isi += "<td class='kode'>" + esc(a.id) + "</td>";
    isi += "<td><b>" + esc(a.nama) + "</b><br><span class='kecil'>" + esc(a.logis) + (a.teknologi ? " (" + esc(a.teknologi) + ")" : "") + "</span></td>";
    isi += "<td>" + esc(a.layanan) + "<br><span class='kecil'>Pemilik: " + esc(a.pemilik || "-") + "</span></td>";
    isi += "<td>" + (fungsiHtml || "-") + "</td>";
    isi += "<td class='kecil'>" + (a.data && a.data.length ? esc(a.data.join(", ")) : "-") + "</td>";
    isi += "<td><span class='label status-" + esc(a.status).toLowerCase() + "'>" + esc(a.status) + "</span></td>";
    isi += "<td class='aksi'><button class='btn-kecil' onclick=\"bukaFormAplikasi('" + a.id + "')\">Ubah</button>";
    isi += "<button class='btn-kecil btn-hapus' onclick=\"hapusAplikasi('" + a.id + "')\">Hapus</button></td>";
    isi += "</tr>";
  }
  el.innerHTML = isi;

  var bagian = [];
  for (var s = 0; s < pilihanStatus.length; s++) {
    if (hitung[pilihanStatus[s]]) bagian.push(hitung[pilihanStatus[s]] + " " + pilihanStatus[s].toLowerCase());
  }
  document.getElementById("ringkasStatus").innerText = bagian.length ? "Status: " + bagian.join(", ") : "";
}

function bukaFormAplikasi(id) {
  idEditAplikasi = id;
  var a = { nama: "", logis: "", layanan: "", fungsi: [], status: "Baru", pemilik: "", teknologi: "", data: [] };
  for (var i = 0; i < daftarAplikasi.length; i++) {
    if (daftarAplikasi[i].id === id) a = daftarAplikasi[i];
  }
  var f = "";
  f += "<div class='dua'>";
  f += "<label>Nama aplikasi (komponen fisik) *<input id='appNama' value='" + esc(a.nama) + "' placeholder='contoh: Portal Beasiswa UCN'></label>";
  f += "<label>Komponen aplikasi logis<input id='appLogis' value='" + esc(a.logis) + "' placeholder='contoh: Aplikasi Manajemen Beasiswa'></label>";
  f += "</div>";
  f += "<label>Layanan sistem informasi<input id='appLayanan' value='" + esc(a.layanan) + "' placeholder='layanan yang diberikan aplikasi'></label>";
  f += "<div class='dua'>";
  f += "<label>Status<select id='appStatus'>" + buatOpsi(pilihanStatus, a.status) + "</select></label>";
  f += "<label>Pemilik<input id='appPemilik' value='" + esc(a.pemilik) + "' placeholder='unit pemilik'></label>";
  f += "</div>";
  f += "<label>Teknologi / platform<input id='appTeknologi' value='" + esc(a.teknologi) + "' placeholder='contoh: Laravel + PostgreSQL'></label>";

  f += "<p class='label-form'>Fungsi bisnis yang didukung * <span class='kecil'>(dari Phase B)</span></p><div id='cekFungsi' class='ceklis'>";
  for (var k = 0; k < fungsiBisnis.length; k++) {
    f += "<label class='cek'><input type='checkbox' value='" + fungsiBisnis[k] + "'" + (a.fungsi.indexOf(fungsiBisnis[k]) !== -1 ? " checked" : "") + "> " + fungsiBisnis[k] + "</label>";
  }
  f += "</div>";

  f += "<p class='label-form'>Entitas data yang dipakai</p><div id='cekData' class='ceklis'>";
  for (var m = 0; m < daftarEntitas.length; m++) {
    var d = daftarEntitas[m];
    f += "<label class='cek'><input type='checkbox' value='" + esc(d.id) + "'" + (a.data && a.data.indexOf(d.id) !== -1 ? " checked" : "") + "> " + esc(d.id) + " " + esc(d.nama) + "</label>";
  }
  if (daftarEntitas.length === 0) f += "<span class='kecil'>Belum ada entitas data.</span>";
  f += "</div>";

  f += "<p class='pesan' id='pesanAplikasi'></p>";
  f += "<div class='modal-tombol'><button class='tombol tombol-garis' onclick='tutupModal()'>Batal</button>";
  f += "<button class='tombol' id='btnSimpanAplikasi' onclick='simpanAplikasi()'>Simpan</button></div>";
  bukaModal(id === null ? "Tambah aplikasi" : "Ubah " + id, f);
}

function simpanAplikasi() {
  var nama = document.getElementById("appNama").value.trim();
  if (nama === "") {
    tampilPesan("pesanAplikasi", "Isi nama aplikasi dulu.", true);
    return;
  }
  var fungsi = ambilCeklis("cekFungsi");
  if (fungsi.length === 0) {
    tampilPesan("pesanAplikasi", "Pilih setidaknya satu fungsi bisnis.", true);
    return;
  }
  var app = {
    nama: nama,
    logis: document.getElementById("appLogis").value.trim(),
    layanan: document.getElementById("appLayanan").value.trim(),
    fungsi: fungsi,
    status: document.getElementById("appStatus").value,
    pemilik: document.getElementById("appPemilik").value.trim(),
    teknologi: document.getElementById("appTeknologi").value.trim(),
    data: ambilCeklis("cekData")
  };

  var teks = "";
  if (idEditAplikasi === null) {
    app.id = buatIdBaru(daftarAplikasi, "APP-");
    daftarAplikasi.push(app);
    teks = "Aplikasi " + app.id + " ditambahkan.";
  } else {
    for (var i = 0; i < daftarAplikasi.length; i++) {
      if (daftarAplikasi[i].id === idEditAplikasi) {
        app.id = idEditAplikasi;
        daftarAplikasi[i] = app;
      }
    }
    teks = "Perubahan " + idEditAplikasi + " disimpan.";
  }

  simpanKeStorage(KUNCI_APLIKASI, daftarAplikasi);
  idEditAplikasi = null;
  tutupModal();
  tampilkanStudioC();
  tampilNotif(teks);
}

function hapusAplikasi(id) {
  // cek apakah dipakai paket kerja di fase F
  var dipakaiWP = [];
  for (var i = 0; i < daftarPaket.length; i++) {
    if (daftarPaket[i].aplikasi === id) dipakaiWP.push(daftarPaket[i].id);
  }
  var pesan = "Hapus aplikasi " + id + "?";
  if (dipakaiWP.length > 0) pesan += "\nAplikasi ini terkait dengan paket kerja " + dipakaiWP.join(", ") + " di Phase F.";
  if (!confirm(pesan)) return;

  daftarAplikasi = daftarAplikasi.filter(function (a) { return a.id !== id; });
  for (var k = 0; k < daftarPaket.length; k++) {
    if (daftarPaket[k].aplikasi === id) daftarPaket[k].aplikasi = "";
  }
  simpanKeStorage(KUNCI_APLIKASI, daftarAplikasi);
  simpanKeStorage(KUNCI_PAKET, daftarPaket);
  tampilkanStudioC();
  tampilNotif("Aplikasi " + id + " dihapus.");
}
