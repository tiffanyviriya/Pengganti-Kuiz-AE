// fase-c.js - Studio Artefak Phase C
// 1) Data Entity/Data Component Catalog (TOGAF 9.2 bagian 31.6.4)
// 2) Application Portfolio Catalog (TOGAF 9.2 bagian 31.6.5)

var KUNCI_DATA = "ucn_dataEntitas";
var KUNCI_APLIKASI = "ucn_aplikasi";

var daftarEntitas = [];
var daftarAplikasi = [];
var idEditEntitas = null;   // null = mode tambah
var idEditAplikasi = null;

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

function tampilkanStudioC() {
  var html = "";
  html += "<p class='info-studio'>Studio ini dipakai untuk mengisi artefak wajib Phase C. Data tersimpan otomatis di browser kamu. " +
          "Entitas data (DE) dipakai oleh katalog aplikasi, dan aplikasi (APP) dipakai oleh paket kerja di Phase F.</p>";

  // ---- katalog data ----
  html += "<div class='kartu'>";
  html += "<div class='judul-artefak'><div class='judul-dengan-ikon'>" + ikonFase("c", 58) + "<div><p class='label-kecil'>Phase C - Data Architecture</p>";
  html += "<h3>Data Entity / Data Component Catalog</h3>";
  html += "<p class='sub'>Daftar entitas data beserta komponen data logis dan fisik tempat data disimpan (TOGAF 9.2, 31.6.4).</p></div></div>";
  html += "<span class='jumlah' id='jumlahEntitas'></span></div>";

  html += "<div class='form-artefak' id='formEntitas'>";
  html += "<div class='grid-form'>";
  html += "<label>Nama Entitas Data *<input id='deNama' placeholder='contoh: Mahasiswa'></label>";
  html += "<label>Komponen Data Logis<input id='deLogis' placeholder='contoh: Data Induk Mahasiswa'></label>";
  html += "<label>Komponen Data Fisik (penyimpanan)<input id='deFisik' placeholder='contoh: PostgreSQL Portal Beasiswa'></label>";
  html += "<label>Pemilik Data<input id='dePemilik' placeholder='contoh: Subdit Beasiswa'></label>";
  html += "<label>Klasifikasi Keamanan<select id='deKlasifikasi'>" + buatOpsi(pilihanKlasifikasi, "Internal") + "</select></label>";
  html += "<label class='lebar'>Deskripsi<textarea id='deDeskripsi' rows='2' placeholder='atribut utama / isi data'></textarea></label>";
  html += "</div>";
  html += "<div class='aksi-form'>";
  html += "<button class='tombol' id='btnSimpanEntitas' onclick='simpanEntitas()'>+ Tambah Entitas</button> ";
  html += "<button class='tombol tombol-abu' id='btnBatalEntitas' onclick='batalEditEntitas()' style='display:none'>Batal</button>";
  html += "<span class='pesan' id='pesanEntitas'></span>";
  html += "</div></div>";

  html += "<div class='scroll-tabel'><table class='tabel'><thead><tr>";
  html += "<th>ID</th><th>Entitas Data</th><th>Deskripsi</th><th>Komponen Logis</th><th>Komponen Fisik</th><th>Pemilik</th><th>Klasifikasi</th><th>Dipakai oleh</th><th>Aksi</th>";
  html += "</tr></thead><tbody id='tabelEntitas'></tbody></table></div>";
  html += "</div>";

  // ---- katalog aplikasi ----
  html += "<div class='kartu'>";
  html += "<div class='judul-artefak'><div class='judul-dengan-ikon'>" + ikonFase("b", 58) + "<div><p class='label-kecil'>Phase C - Application Architecture</p>";
  html += "<h3>Application Portfolio Catalog</h3>";
  html += "<p class='sub'>Daftar aplikasi (komponen aplikasi logis dan fisik), layanan sistem informasi, fungsi bisnis yang didukung, dan statusnya (TOGAF 9.2, 31.6.5).</p></div></div>";
  html += "<span class='jumlah' id='jumlahAplikasi'></span></div>";

  html += "<div class='form-artefak'>";
  html += "<div class='grid-form'>";
  html += "<label>Nama Aplikasi (komponen fisik) *<input id='appNama' placeholder='contoh: Portal Beasiswa UCN'></label>";
  html += "<label>Komponen Aplikasi Logis<input id='appLogis' placeholder='contoh: Aplikasi Manajemen Beasiswa'></label>";
  html += "<label>Layanan Sistem Informasi<input id='appLayanan' placeholder='layanan yang diberikan'></label>";
  html += "<label>Status<select id='appStatus'>" + buatOpsi(pilihanStatus, "Baru") + "</select></label>";
  html += "<label>Pemilik<input id='appPemilik' placeholder='unit pemilik'></label>";
  html += "<label>Teknologi / Platform<input id='appTeknologi' placeholder='contoh: Laravel + PostgreSQL'></label>";
  html += "</div>";
  html += "<div class='grid-cek'>";
  html += "<div><p class='label-cek'>Fungsi bisnis yang didukung (dari Phase B)</p><div id='cekFungsi'></div></div>";
  html += "<div><p class='label-cek'>Entitas data yang dipakai (dari katalog di atas)</p><div id='cekData'></div></div>";
  html += "</div>";
  html += "<div class='aksi-form'>";
  html += "<button class='tombol' id='btnSimpanAplikasi' onclick='simpanAplikasi()'>+ Tambah Aplikasi</button> ";
  html += "<button class='tombol tombol-abu' id='btnBatalAplikasi' onclick='batalEditAplikasi()' style='display:none'>Batal</button>";
  html += "<span class='pesan' id='pesanAplikasi'></span>";
  html += "</div></div>";

  html += "<div class='ringkas-status' id='ringkasStatus'></div>";
  html += "<div class='scroll-tabel'><table class='tabel'><thead><tr>";
  html += "<th>ID</th><th>Aplikasi</th><th>Layanan SI</th><th>Fungsi Bisnis</th><th>Status</th><th>Data</th><th>Pemilik / Teknologi</th><th>Aksi</th>";
  html += "</tr></thead><tbody id='tabelAplikasi'></tbody></table></div>";
  html += "</div>";

  document.getElementById("isiTab").innerHTML = html;
  isiCeklisFungsi([]);
  isiCeklisData([]);
  tampilkanTabelEntitas();
  tampilkanTabelAplikasi();
}

// ================= DATA ENTITY =================

function tampilkanTabelEntitas() {
  var isi = "";
  if (daftarEntitas.length === 0) {
    isi = "<tr><td colspan='9' class='kosong'>Belum ada entitas data. Isi form di atas lalu klik Tambah.</td></tr>";
  }
  for (var i = 0; i < daftarEntitas.length; i++) {
    var d = daftarEntitas[i];
    // cari aplikasi yang memakai entitas ini
    var dipakai = [];
    for (var j = 0; j < daftarAplikasi.length; j++) {
      if (daftarAplikasi[j].data && daftarAplikasi[j].data.indexOf(d.id) !== -1) dipakai.push(daftarAplikasi[j].id);
    }
    isi += "<tr>";
    isi += "<td class='kode'>" + esc(d.id) + "</td>";
    isi += "<td><b>" + esc(d.nama) + "</b></td>";
    isi += "<td>" + esc(d.deskripsi) + "</td>";
    isi += "<td>" + esc(d.logis) + "</td>";
    isi += "<td>" + esc(d.fisik) + "</td>";
    isi += "<td>" + esc(d.pemilik) + "</td>";
    isi += "<td><span class='label label-" + esc(d.klasifikasi).replace(" ", "-").toLowerCase() + "'>" + esc(d.klasifikasi) + "</span></td>";
    isi += "<td class='kecil'>" + (dipakai.length ? dipakai.join(", ") : "-") + "</td>";
    isi += "<td class='aksi'><button class='btn-kecil' onclick=\"ubahEntitas('" + d.id + "')\">Ubah</button>";
    isi += "<button class='btn-kecil btn-hapus' onclick=\"hapusEntitas('" + d.id + "')\">Hapus</button></td>";
    isi += "</tr>";
  }
  document.getElementById("tabelEntitas").innerHTML = isi;
  document.getElementById("jumlahEntitas").innerText = daftarEntitas.length + " entitas";
}

function simpanEntitas() {
  var nama = document.getElementById("deNama").value.trim();
  if (nama === "") {
    tampilPesan("pesanEntitas", "Nama entitas data wajib diisi.", true);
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

  if (idEditEntitas === null) {
    data.id = buatIdBaru(daftarEntitas, "DE-");
    daftarEntitas.push(data);
    tampilPesan("pesanEntitas", "Entitas " + data.id + " ditambahkan dan disimpan.", false);
  } else {
    for (var i = 0; i < daftarEntitas.length; i++) {
      if (daftarEntitas[i].id === idEditEntitas) {
        data.id = idEditEntitas;
        daftarEntitas[i] = data;
      }
    }
    tampilPesan("pesanEntitas", "Perubahan " + idEditEntitas + " disimpan.", false);
  }

  simpanKeStorage(KUNCI_DATA, daftarEntitas);
  kosongkanFormEntitas();
  tampilkanTabelEntitas();
  isiCeklisData(ambilCeklis("cekData"));  // daftar pilihan data di form aplikasi ikut berubah
}

function ubahEntitas(id) {
  var d = null;
  for (var i = 0; i < daftarEntitas.length; i++) {
    if (daftarEntitas[i].id === id) d = daftarEntitas[i];
  }
  if (!d) return;
  idEditEntitas = id;
  document.getElementById("deNama").value = d.nama;
  document.getElementById("deDeskripsi").value = d.deskripsi;
  document.getElementById("deLogis").value = d.logis;
  document.getElementById("deFisik").value = d.fisik;
  document.getElementById("dePemilik").value = d.pemilik;
  document.getElementById("deKlasifikasi").value = d.klasifikasi;
  document.getElementById("btnSimpanEntitas").innerText = "Simpan Perubahan " + id;
  document.getElementById("btnBatalEntitas").style.display = "inline-block";
  tampilPesan("pesanEntitas", "Sedang mengubah " + id, false);
  document.getElementById("formEntitas").scrollIntoView({ behavior: "smooth", block: "center" });
}

function batalEditEntitas() {
  kosongkanFormEntitas();
  tampilPesan("pesanEntitas", "", false);
}

function kosongkanFormEntitas() {
  idEditEntitas = null;
  document.getElementById("deNama").value = "";
  document.getElementById("deDeskripsi").value = "";
  document.getElementById("deLogis").value = "";
  document.getElementById("deFisik").value = "";
  document.getElementById("dePemilik").value = "";
  document.getElementById("deKlasifikasi").value = "Internal";
  document.getElementById("btnSimpanEntitas").innerText = "+ Tambah Entitas";
  document.getElementById("btnBatalEntitas").style.display = "none";
}

function hapusEntitas(id) {
  var dipakai = [];
  for (var j = 0; j < daftarAplikasi.length; j++) {
    if (daftarAplikasi[j].data && daftarAplikasi[j].data.indexOf(id) !== -1) dipakai.push(daftarAplikasi[j].id);
  }
  var pesan = "Hapus entitas " + id + "?";
  if (dipakai.length > 0) pesan += "\nEntitas ini dipakai oleh " + dipakai.join(", ") + " dan akan dilepas dari aplikasi tersebut.";
  if (!confirm(pesan)) return;

  daftarEntitas = daftarEntitas.filter(function (d) { return d.id !== id; });
  // lepas dari aplikasi
  for (var k = 0; k < daftarAplikasi.length; k++) {
    if (daftarAplikasi[k].data) {
      daftarAplikasi[k].data = daftarAplikasi[k].data.filter(function (x) { return x !== id; });
    }
  }
  simpanKeStorage(KUNCI_DATA, daftarEntitas);
  simpanKeStorage(KUNCI_APLIKASI, daftarAplikasi);
  if (idEditEntitas === id) kosongkanFormEntitas();
  tampilkanTabelEntitas();
  tampilkanTabelAplikasi();
  isiCeklisData(ambilCeklis("cekData"));
  tampilPesan("pesanEntitas", "Entitas " + id + " dihapus.", false);
}

// ================= APLIKASI =================

function isiCeklisFungsi(terpilih) {
  var html = "";
  for (var i = 0; i < fungsiBisnis.length; i++) {
    var cek = terpilih.indexOf(fungsiBisnis[i]) !== -1 ? " checked" : "";
    html += "<label class='cek'><input type='checkbox' value='" + fungsiBisnis[i] + "'" + cek + "> " + fungsiBisnis[i] + "</label>";
  }
  document.getElementById("cekFungsi").innerHTML = html;
}

function isiCeklisData(terpilih) {
  var el = document.getElementById("cekData");
  if (!el) return;
  var html = "";
  for (var i = 0; i < daftarEntitas.length; i++) {
    var d = daftarEntitas[i];
    var cek = terpilih.indexOf(d.id) !== -1 ? " checked" : "";
    html += "<label class='cek'><input type='checkbox' value='" + esc(d.id) + "'" + cek + "> " + esc(d.id) + " " + esc(d.nama) + "</label>";
  }
  if (daftarEntitas.length === 0) html = "<p class='kecil'>Belum ada entitas data.</p>";
  el.innerHTML = html;
}

function ambilCeklis(idWadah) {
  var hasil = [];
  var kotak = document.querySelectorAll("#" + idWadah + " input:checked");
  for (var i = 0; i < kotak.length; i++) hasil.push(kotak[i].value);
  return hasil;
}

function tampilkanTabelAplikasi() {
  var isi = "";
  var hitung = {};
  if (daftarAplikasi.length === 0) {
    isi = "<tr><td colspan='8' class='kosong'>Belum ada aplikasi. Isi form di atas lalu klik Tambah.</td></tr>";
  }
  for (var i = 0; i < daftarAplikasi.length; i++) {
    var a = daftarAplikasi[i];
    hitung[a.status] = (hitung[a.status] || 0) + 1;

    var fungsiHtml = "";
    for (var j = 0; j < a.fungsi.length; j++) {
      fungsiHtml += "<span class='chip'>" + esc(a.fungsi[j].split(" ")[0]) + "</span>";
    }
    isi += "<tr>";
    isi += "<td class='kode'>" + esc(a.id) + "</td>";
    isi += "<td><b>" + esc(a.nama) + "</b><br><span class='kecil'>" + esc(a.logis) + "</span></td>";
    isi += "<td>" + esc(a.layanan) + "</td>";
    isi += "<td>" + (fungsiHtml || "-") + "</td>";
    isi += "<td><span class='label status-" + esc(a.status).toLowerCase() + "'>" + esc(a.status) + "</span></td>";
    isi += "<td class='kecil'>" + (a.data && a.data.length ? esc(a.data.join(", ")) : "-") + "</td>";
    isi += "<td class='kecil'>" + esc(a.pemilik) + "<br>" + esc(a.teknologi) + "</td>";
    isi += "<td class='aksi'><button class='btn-kecil' onclick=\"ubahAplikasi('" + a.id + "')\">Ubah</button>";
    isi += "<button class='btn-kecil btn-hapus' onclick=\"hapusAplikasi('" + a.id + "')\">Hapus</button></td>";
    isi += "</tr>";
  }
  document.getElementById("tabelAplikasi").innerHTML = isi;
  document.getElementById("jumlahAplikasi").innerText = daftarAplikasi.length + " aplikasi";

  // ringkasan status (baseline -> target)
  var teks = "Ringkasan status: ";
  var bagian = [];
  for (var s = 0; s < pilihanStatus.length; s++) {
    if (hitung[pilihanStatus[s]]) bagian.push(pilihanStatus[s] + " " + hitung[pilihanStatus[s]]);
  }
  document.getElementById("ringkasStatus").innerText = bagian.length ? teks + bagian.join(" · ") : "";
}

function simpanAplikasi() {
  var nama = document.getElementById("appNama").value.trim();
  if (nama === "") {
    tampilPesan("pesanAplikasi", "Nama aplikasi wajib diisi.", true);
    return;
  }
  var fungsi = ambilCeklis("cekFungsi");
  if (fungsi.length === 0) {
    tampilPesan("pesanAplikasi", "Pilih minimal satu fungsi bisnis yang didukung.", true);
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

  if (idEditAplikasi === null) {
    app.id = buatIdBaru(daftarAplikasi, "APP-");
    daftarAplikasi.push(app);
    tampilPesan("pesanAplikasi", "Aplikasi " + app.id + " ditambahkan dan disimpan.", false);
  } else {
    for (var i = 0; i < daftarAplikasi.length; i++) {
      if (daftarAplikasi[i].id === idEditAplikasi) {
        app.id = idEditAplikasi;
        daftarAplikasi[i] = app;
      }
    }
    tampilPesan("pesanAplikasi", "Perubahan " + idEditAplikasi + " disimpan.", false);
  }

  simpanKeStorage(KUNCI_APLIKASI, daftarAplikasi);
  kosongkanFormAplikasi();
  tampilkanTabelAplikasi();
  tampilkanTabelEntitas(); // kolom "dipakai oleh" ikut berubah
}

function ubahAplikasi(id) {
  var a = null;
  for (var i = 0; i < daftarAplikasi.length; i++) {
    if (daftarAplikasi[i].id === id) a = daftarAplikasi[i];
  }
  if (!a) return;
  idEditAplikasi = id;
  document.getElementById("appNama").value = a.nama;
  document.getElementById("appLogis").value = a.logis;
  document.getElementById("appLayanan").value = a.layanan;
  document.getElementById("appStatus").value = a.status;
  document.getElementById("appPemilik").value = a.pemilik;
  document.getElementById("appTeknologi").value = a.teknologi;
  isiCeklisFungsi(a.fungsi);
  isiCeklisData(a.data || []);
  document.getElementById("btnSimpanAplikasi").innerText = "Simpan Perubahan " + id;
  document.getElementById("btnBatalAplikasi").style.display = "inline-block";
  tampilPesan("pesanAplikasi", "Sedang mengubah " + id, false);
  document.getElementById("appNama").scrollIntoView({ behavior: "smooth", block: "center" });
}

function batalEditAplikasi() {
  kosongkanFormAplikasi();
  tampilPesan("pesanAplikasi", "", false);
}

function kosongkanFormAplikasi() {
  idEditAplikasi = null;
  document.getElementById("appNama").value = "";
  document.getElementById("appLogis").value = "";
  document.getElementById("appLayanan").value = "";
  document.getElementById("appStatus").value = "Baru";
  document.getElementById("appPemilik").value = "";
  document.getElementById("appTeknologi").value = "";
  isiCeklisFungsi([]);
  isiCeklisData([]);
  document.getElementById("btnSimpanAplikasi").innerText = "+ Tambah Aplikasi";
  document.getElementById("btnBatalAplikasi").style.display = "none";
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
  if (idEditAplikasi === id) kosongkanFormAplikasi();
  tampilkanTabelAplikasi();
  tampilkanTabelEntitas();
  tampilPesan("pesanAplikasi", "Aplikasi " + id + " dihapus.", false);
}

function tampilPesan(idEl, teks, error) {
  var el = document.getElementById(idEl);
  if (!el) return;
  el.innerText = teks;
  el.className = error ? "pesan pesan-error" : "pesan";
}
