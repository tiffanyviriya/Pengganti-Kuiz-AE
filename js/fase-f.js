// fase-f.js - Studio Artefak Phase F
// Implementation and Migration Plan (TOGAF 9.2 bagian 13.4 dan 32.2.14)

var KUNCI_PAKET = "ucn_paketKerja";
var KUNCI_STRATEGI = "ucn_strategi";
var ANGGARAN = 750; // juta rupiah, dari Statement of Architecture Work (Fase A)

var daftarPaket = [];
var strategi = "";
var idEditPaket = null;

var pilihanTA = ["TA-1", "TA-2", "Target"];
var namaTA = {
  "TA-1": "TA-1 Pendaftaran Terpusat",
  "TA-2": "TA-2 Seleksi & Pencairan Terintegrasi",
  "Target": "Target Architecture"
};
var pilihanNilai = ["Tinggi", "Sedang", "Rendah"];

function muatDataF() {
  daftarPaket = ambilData(KUNCI_PAKET, contohPaketKerja);
  strategi = ambilData(KUNCI_STRATEGI, contohStrategi);
  idEditPaket = null;
}

function cariPaket(id) {
  for (var i = 0; i < daftarPaket.length; i++) {
    if (daftarPaket[i].id === id) return daftarPaket[i];
  }
  return null;
}

function cariAplikasi(id) {
  for (var i = 0; i < daftarAplikasi.length; i++) {
    if (daftarAplikasi[i].id === id) return daftarAplikasi[i];
  }
  return null;
}

// urutkan berdasarkan urutan implementasi, lalu bulan mulai
function paketTerurut() {
  var salinan = daftarPaket.slice();
  salinan.sort(function (a, b) {
    if (a.urutan !== b.urutan) return a.urutan - b.urutan;
    return a.mulai - b.mulai;
  });
  return salinan;
}

function tampilkanStudioF() {
  var html = "";

  html += "<div class='kartu kartu-judul-f'>";
  html += "<div class='kepala-artefak-kiri'>" + ikon3D("kalender", 64) + "<div>";
  html += "<h3>Implementation and Migration Plan <span class='badge-wajib'>Wajib</span></h3>";
  html += "<p class='kecil'>Rencana ini mencatat pekerjaan yang perlu dilakukan, kapan dikerjakan, dan pekerjaan mana yang harus selesai lebih dulu (TOGAF 9.2, 32.2.14).</p>";
  html += "</div></div>";
  html += "<div class='info-artefak'><span><b>Cara pakai:</b> klik + Tambah paket kerja, atau Ubah / Hapus di tiap baris</span><span><b>Simpan:</b> otomatis di browser</span><span><b>Terhubung ke:</b> Application Portfolio Catalog (Phase C)</span></div>";
  html += "</div>";

  // 1. strategi
  html += "<div class='kartu'>";
  html += "<div class='kepala-artefak'><div class='kepala-artefak-kiri'>" + ikon3D("kompas", 46) + "<div><h3>1. Implementation and Migration Strategy</h3>";
  html += "</div></div>";
  html += "<button class='tombol tombol-garis' onclick='bukaFormStrategi()'>Ubah strategi</button></div>";
  html += "<p class='teks-strategi' id='teksStrategiTampil'>" + esc(strategi) + "</p>";
  html += "</div>";

  // 2. paket kerja
  html += "<div class='kartu'>";
  html += "<div class='kepala-artefak'><div class='kepala-artefak-kiri'>" + ikon3D("kotak", 46) + "<div><h3>2. Paket kerja (work packages)</h3>";
  html += "<p class='kecil'>Pilih aplikasi untuk tiap paket kerja dari katalog di Phase C.</p></div></div>";
  html += "<button class='tombol' id='btnTambahPaket' onclick='bukaFormPaket(null)'>+ Tambah paket kerja</button></div>";
  html += "<div class='ringkasan-f'><span id='ringkasanBiaya'></span><span id='peringatan'></span></div>";
  html += "<div class='scroll-tabel'><table class='tabel'><thead><tr>";
  html += "<th>Urutan</th><th>ID</th><th>Paket kerja</th><th>Aplikasi</th><th>TA</th><th>Bulan</th><th>Bergantung pada</th><th>Biaya</th><th></th>";
  html += "</tr></thead><tbody id='tabelPaket'></tbody></table></div>";
  html += "</div>";

  // 3. jadwal
  html += "<div class='kartu'>";
  html += judulIkon("h3", "tangga", "3. Jadwal implementasi");
  html += "<p class='kecil'>Jadwal dimulai pada Januari 2027. ";
  html += "<span class='leg'><i class='ta-1'></i>" + namaTA["TA-1"] + "</span>";
  html += "<span class='leg'><i class='ta-2'></i>" + namaTA["TA-2"] + "</span>";
  html += "<span class='leg'><i class='ta-target'></i>" + namaTA["Target"] + "</span></p>";
  html += "<div id='gantt'></div>";
  html += "</div>";
  html += "<p class='kecil catatan-simpan'>Perubahan tersimpan otomatis di browser ini. <button class='link-reset' onclick='resetData()'>Kembalikan data contoh</button></p>";

  document.getElementById("isiTab").innerHTML = html;
  tampilkanSemuaF();
}

function tampilkanSemuaF() {
  tampilkanTabelPaket();
  cekDependensi();
  tampilkanGantt();
}

// ---------- strategi ----------
function bukaFormStrategi() {
  var f = "<label>Strategi implementasi dan migrasi<textarea id='teksStrategi' rows='7'>" + esc(strategi) + "</textarea></label>";
  f += "<div class='modal-tombol'><button class='tombol tombol-garis' onclick='tutupModal()'>Batal</button>";
  f += "<button class='tombol' onclick='simpanStrategi()'>Simpan</button></div>";
  bukaModal("Ubah Implementation and Migration Strategy", f);
}

function simpanStrategi() {
  strategi = document.getElementById("teksStrategi").value;
  simpanKeStorage(KUNCI_STRATEGI, strategi);
  tutupModal();
  document.getElementById("teksStrategiTampil").innerText = strategi;
  tampilNotif("Strategi disimpan.");
}

// ---------- tabel ----------
function tampilkanTabelPaket() {
  var urut = paketTerurut();
  var isi = "";
  var total = 0;
  if (urut.length === 0) {
    isi = "<tr><td colspan='9' class='kosong'>Belum ada paket kerja. Klik \"+ Tambah paket kerja\".</td></tr>";
  }
  for (var i = 0; i < urut.length; i++) {
    var p = urut[i];
    total += Number(p.biaya) || 0;
    var app = cariAplikasi(p.aplikasi);
    isi += "<tr>";
    isi += "<td class='tengah'>" + esc(p.urutan) + "</td>";
    isi += "<td class='kode'>" + esc(p.id) + "</td>";
    isi += "<td><b>" + esc(p.nama) + "</b><br><span class='kecil'>" + esc(p.deskripsi) + "</span>";
    isi += "<br><span class='kecil'>Nilai bisnis: " + esc(p.nilai) + (p.pic ? ", penanggung jawab: " + esc(p.pic) : "") + (p.risiko ? ", risiko: " + esc(p.risiko) : "") + "</span></td>";
    isi += "<td class='kecil'>" + (app ? esc(app.id) + "<br>" + esc(app.nama) : "-") + "</td>";
    isi += "<td><span class='label label-" + esc(p.ta).toLowerCase() + "'>" + esc(p.ta) + "</span></td>";
    isi += "<td class='nowrap'>" + esc(p.mulai) + (p.selesai !== p.mulai ? " - " + esc(p.selesai) : "") + "</td>";
    isi += "<td class='kecil'>" + (p.dependensi.length ? esc(p.dependensi.join(", ")) : "-") + "</td>";
    isi += "<td class='nowrap'>Rp" + esc(p.biaya) + " jt</td>";
    isi += "<td class='aksi'><button class='btn-kecil' onclick=\"bukaFormPaket('" + p.id + "')\">Ubah</button>";
    isi += "<button class='btn-kecil btn-hapus' onclick=\"hapusPaket('" + p.id + "')\">Hapus</button></td>";
    isi += "</tr>";
  }
  document.getElementById("tabelPaket").innerHTML = isi;

  var sisa = ANGGARAN - total;
  var teks = ikon3D("koin", 30) + " Total biaya <b>Rp" + total + " jt</b> dari anggaran Rp" + ANGGARAN + " jt";
  if (sisa < 0) teks += " <span class='merah'>(lebih Rp" + (-sisa) + " jt)</span>";
  document.getElementById("ringkasanBiaya").innerHTML = teks;
}

// cek dependensi: paket kerja harus mulai setelah paket yang ditunggu selesai
function cekDependensi() {
  var daftarMasalah = [];
  for (var i = 0; i < daftarPaket.length; i++) {
    var p = daftarPaket[i];
    for (var j = 0; j < p.dependensi.length; j++) {
      var dep = cariPaket(p.dependensi[j]);
      if (!dep) continue;
      if (p.mulai <= dep.selesai) {
        daftarMasalah.push(p.id + " mulai bulan " + p.mulai + ", padahal " + dep.id + " baru selesai bulan " + dep.selesai + ".");
      }
      if (p.urutan < dep.urutan) {
        daftarMasalah.push(p.id + " (urutan " + p.urutan + ") bergantung pada " + dep.id + " yang urutannya lebih belakang (" + dep.urutan + ").");
      }
    }
  }
  var el = document.getElementById("peringatan");
  if (daftarMasalah.length === 0) {
    el.innerHTML = "<span class='ok'>" + ikon3D("cek", 26) + " Dependensi aman</span>";
  } else {
    el.innerHTML = "<span class='warning'>" + ikon3D("peringatan", 26) + " Ada " + daftarMasalah.length + " masalah dependensi</span>" +
      "<div class='kotak-warning'>" + buatList(daftarMasalah.map(esc)) + "</div>";
  }
}

function tampilkanGantt() {
  var urut = paketTerurut();
  var jumlahBulan = 12;
  for (var i = 0; i < urut.length; i++) {
    if (urut[i].selesai > jumlahBulan) jumlahBulan = urut[i].selesai;
  }
  var gaya = "grid-template-columns: 200px repeat(" + jumlahBulan + ", 1fr);";
  var html = "<div class='gantt' style='" + gaya + "'>";
  html += "<div class='gantt-kepala'>Paket kerja</div>";
  for (var b = 1; b <= jumlahBulan; b++) {
    html += "<div class='gantt-kepala tengah'>" + b + "</div>";
  }
  for (var k = 0; k < urut.length; k++) {
    var p = urut[k];
    var baris = k + 2;
    html += "<div class='gantt-nama' style='grid-row:" + baris + "; grid-column:1' title='" + esc(p.nama) + "'>" + esc(p.id) + " " + esc(p.nama) + "</div>";
    for (var m = 1; m <= jumlahBulan; m++) {
      html += "<div class='gantt-sel' style='grid-row:" + baris + "; grid-column:" + (m + 1) + "'></div>";
    }
    var kelasTA = p.ta === "Target" ? "ta-target" : (p.ta === "TA-2" ? "ta-2" : "ta-1");
    html += "<div class='gantt-bar " + kelasTA + "' style='grid-row:" + baris + "; grid-column:" + (Number(p.mulai) + 1) + " / " + (Number(p.selesai) + 2) + "' title='" +
            esc(p.id) + ": bulan " + esc(p.mulai) + " - " + esc(p.selesai) + "'>" + esc(p.id) + "</div>";
  }
  html += "</div>";
  if (urut.length === 0) html = "<p class='kosong'>Belum ada paket kerja untuk ditampilkan.</p>";
  document.getElementById("gantt").innerHTML = html;
}

// ---------- form tambah / ubah ----------
function bukaFormPaket(id) {
  idEditPaket = id;
  var p = { nama: "", deskripsi: "", aplikasi: "", ta: "TA-1", urutan: daftarPaket.length + 1, mulai: 1, selesai: 1,
            dependensi: [], nilai: "Sedang", risiko: "", biaya: 0, pic: "" };
  var ada = cariPaket(id);
  if (ada) p = ada;

  var opsiApp = "<option value=''>- tidak ada -</option>";
  for (var i = 0; i < daftarAplikasi.length; i++) {
    var a = daftarAplikasi[i];
    opsiApp += "<option value='" + esc(a.id) + "'" + (a.id === p.aplikasi ? " selected" : "") + ">" + esc(a.id) + " " + esc(a.nama) + "</option>";
  }

  var f = "";
  f += "<label>Nama paket kerja *<input id='wpNama' value='" + esc(p.nama) + "' placeholder='contoh: Modul pendaftaran'></label>";
  f += "<label>Deskripsi<textarea id='wpDeskripsi' rows='2'>" + esc(p.deskripsi) + "</textarea></label>";
  f += "<div class='dua'>";
  f += "<label>Aplikasi terkait (Phase C)<select id='wpAplikasi'>" + opsiApp + "</select></label>";
  f += "<label>Transition Architecture<select id='wpTA'>" + buatOpsi(pilihanTA, p.ta) + "</select></label>";
  f += "</div>";
  f += "<div class='tiga'>";
  f += "<label>Urutan *<input id='wpUrutan' type='number' min='1' value='" + esc(p.urutan) + "'></label>";
  f += "<label>Bulan mulai *<input id='wpMulai' type='number' min='1' max='24' value='" + esc(p.mulai) + "'></label>";
  f += "<label>Bulan selesai *<input id='wpSelesai' type='number' min='1' max='24' value='" + esc(p.selesai) + "'></label>";
  f += "</div>";

  f += "<p class='label-form'>Paket yang harus selesai lebih dulu</p><div id='cekDependensi' class='ceklis'>";
  var urut = paketTerurut();
  var adaPilihan = false;
  for (var k = 0; k < urut.length; k++) {
    if (urut[k].id === id) continue;
    adaPilihan = true;
    f += "<label class='cek'><input type='checkbox' value='" + esc(urut[k].id) + "'" + (p.dependensi.indexOf(urut[k].id) !== -1 ? " checked" : "") + "> " + esc(urut[k].id) + "</label>";
  }
  if (!adaPilihan) f += "<span class='kecil'>Belum ada paket kerja lain.</span>";
  f += "</div>";

  f += "<div class='tiga'>";
  f += "<label>Nilai bisnis<select id='wpNilai'>" + buatOpsi(pilihanNilai, p.nilai) + "</select></label>";
  f += "<label>Biaya (juta Rp)<input id='wpBiaya' type='number' min='0' value='" + esc(p.biaya) + "'></label>";
  f += "<label>Penanggung jawab<input id='wpPic' value='" + esc(p.pic) + "' placeholder='contoh: DSTI'></label>";
  f += "</div>";
  f += "<label>Risiko<input id='wpRisiko' value='" + esc(p.risiko) + "' placeholder='risiko utama paket kerja'></label>";

  f += "<p class='pesan' id='pesanPaket'></p>";
  f += "<div class='modal-tombol'><button class='tombol tombol-garis' onclick='tutupModal()'>Batal</button>";
  f += "<button class='tombol' id='btnSimpanPaket' onclick='simpanPaket()'>Simpan</button></div>";
  bukaModal(id === null ? "Tambah paket kerja" : "Ubah " + id, f);
}

function simpanPaket() {
  var nama = document.getElementById("wpNama").value.trim();
  var urutan = parseInt(document.getElementById("wpUrutan").value, 10);
  var mulai = parseInt(document.getElementById("wpMulai").value, 10);
  var selesai = parseInt(document.getElementById("wpSelesai").value, 10);

  if (nama === "") {
    tampilPesan("pesanPaket", "Isi nama paket kerja dulu.", true);
    return;
  }
  if (isNaN(urutan) || urutan < 1) {
    tampilPesan("pesanPaket", "Masukkan angka 1 atau lebih untuk urutan.", true);
    return;
  }
  if (isNaN(mulai) || isNaN(selesai) || mulai < 1 || selesai < mulai || selesai > 24) {
    tampilPesan("pesanPaket", "Pilih bulan 1 sampai 24. Bulan selesai harus sama dengan atau setelah bulan mulai.", true);
    return;
  }

  var paket = {
    nama: nama,
    deskripsi: document.getElementById("wpDeskripsi").value.trim(),
    aplikasi: document.getElementById("wpAplikasi").value,
    ta: document.getElementById("wpTA").value,
    urutan: urutan,
    mulai: mulai,
    selesai: selesai,
    dependensi: ambilCeklis("cekDependensi"),
    nilai: document.getElementById("wpNilai").value,
    risiko: document.getElementById("wpRisiko").value.trim(),
    biaya: parseInt(document.getElementById("wpBiaya").value, 10) || 0,
    pic: document.getElementById("wpPic").value.trim()
  };

  var teks = "";
  if (idEditPaket === null) {
    paket.id = buatIdBaru(daftarPaket, "WP-");
    daftarPaket.push(paket);
    teks = "Paket kerja " + paket.id + " ditambahkan.";
  } else {
    for (var i = 0; i < daftarPaket.length; i++) {
      if (daftarPaket[i].id === idEditPaket) {
        paket.id = idEditPaket;
        daftarPaket[i] = paket;
      }
    }
    teks = "Perubahan " + idEditPaket + " disimpan.";
  }

  simpanKeStorage(KUNCI_PAKET, daftarPaket);
  idEditPaket = null;
  tutupModal();
  tampilkanSemuaF();
  tampilNotif(teks);
}

function hapusPaket(id) {
  var ditunggu = [];
  for (var i = 0; i < daftarPaket.length; i++) {
    if (daftarPaket[i].dependensi.indexOf(id) !== -1) ditunggu.push(daftarPaket[i].id);
  }
  var pesan = "Hapus paket kerja " + id + "?";
  if (ditunggu.length > 0) pesan += "\n" + ditunggu.join(", ") + " bergantung pada paket ini. Dependensinya akan dihapus.";
  if (!confirm(pesan)) return;

  daftarPaket = daftarPaket.filter(function (p) { return p.id !== id; });
  for (var k = 0; k < daftarPaket.length; k++) {
    daftarPaket[k].dependensi = daftarPaket[k].dependensi.filter(function (x) { return x !== id; });
  }
  simpanKeStorage(KUNCI_PAKET, daftarPaket);
  tampilkanSemuaF();
  tampilNotif("Paket kerja " + id + " dihapus.");
}
