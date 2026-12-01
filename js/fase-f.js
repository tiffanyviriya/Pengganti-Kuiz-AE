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
  html += "<p class='info-studio'>Paket kerja berasal dari Phase E. Di sini paket kerja diberi urutan, jadwal, dependensi, nilai bisnis, dan biaya. " +
          "Pilihan aplikasi diambil dari Application Portfolio Catalog di Phase C.</p>";

  // strategi
  html += "<div class='kartu'>";
  html += "<div class='judul-dengan-ikon'>" + ikonFase("f", 58) + "<div>";
  html += "<p class='label-kecil'>Phase F - Implementation and Migration Plan</p>";
  html += "<h3>1. Implementation and Migration Strategy</h3>";
  html += "<p class='sub'>Arah implementasi dan pendekatan urutan (sequencing approach).</p>";
  html += "</div></div>";
  html += "<textarea id='teksStrategi' rows='4'>" + esc(strategi) + "</textarea>";
  html += "<div class='aksi-form'><button class='tombol' onclick='simpanStrategi()'>Simpan Strategi</button><span class='pesan' id='pesanStrategi'></span></div>";
  html += "<div class='daftar-ta'>";
  html += "<div><span class='warna-ta ta-1'></span><b>TA-1</b> Pendaftaran Terpusat: Portal sudah dipakai untuk pendaftaran, data mahasiswa dari impor CSV.</div>";
  html += "<div><span class='warna-ta ta-2'></span><b>TA-2</b> Seleksi & Pencairan Terintegrasi: seleksi fakultas, cek penerima ganda, API SIAK, integrasi Keuangan.</div>";
  html += "<div><span class='warna-ta ta-target'></span><b>Target</b>: laporan donor daring dan aplikasi lama dimatikan.</div>";
  html += "</div>";
  html += "</div>";

  // form paket kerja
  html += "<div class='kartu'>";
  html += "<div class='judul-artefak'><div class='judul-dengan-ikon'>" + ikonFase("prelim", 58) + "<div><h3>2. Paket Kerja (Work Packages)</h3>";
  html += "<p class='sub'>Tambah, ubah, atau hapus paket kerja beserta urutan dan dependensinya.</p></div></div>";
  html += "<span class='jumlah' id='jumlahPaket'></span></div>";

  html += "<div class='form-artefak' id='formPaket'>";
  html += "<div class='grid-form'>";
  html += "<label class='lebar'>Nama Paket Kerja *<input id='wpNama' placeholder='contoh: Modul pendaftaran'></label>";
  html += "<label class='lebar'>Deskripsi<textarea id='wpDeskripsi' rows='2'></textarea></label>";
  html += "<label>Aplikasi terkait (Phase C)<select id='wpAplikasi'></select></label>";
  html += "<label>Transition Architecture<select id='wpTA'>" + buatOpsi(pilihanTA, "TA-1") + "</select></label>";
  html += "<label>Urutan implementasi *<input id='wpUrutan' type='number' min='1'></label>";
  html += "<label>Bulan mulai *<input id='wpMulai' type='number' min='1' max='24' value='1'></label>";
  html += "<label>Bulan selesai *<input id='wpSelesai' type='number' min='1' max='24' value='1'></label>";
  html += "<label>Nilai bisnis<select id='wpNilai'>" + buatOpsi(pilihanNilai, "Sedang") + "</select></label>";
  html += "<label>Estimasi biaya (juta Rp)<input id='wpBiaya' type='number' min='0' value='0'></label>";
  html += "<label>Penanggung jawab<input id='wpPic' placeholder='contoh: DSTI'></label>";
  html += "<label class='lebar'>Risiko<input id='wpRisiko' placeholder='risiko utama paket kerja'></label>";
  html += "</div>";
  html += "<p class='label-cek'>Bergantung pada (harus selesai dulu)</p><div id='cekDependensi' class='baris-cek'></div>";
  html += "<div class='aksi-form'>";
  html += "<button class='tombol' id='btnSimpanPaket' onclick='simpanPaket()'>+ Tambah Paket Kerja</button> ";
  html += "<button class='tombol tombol-abu' id='btnBatalPaket' onclick='batalEditPaket()' style='display:none'>Batal</button>";
  html += "<span class='pesan' id='pesanPaket'></span>";
  html += "</div></div>";

  html += "<div class='ringkasan' id='ringkasanBiaya'></div>";
  html += "<div id='peringatan'></div>";

  html += "<div class='scroll-tabel'><table class='tabel'><thead><tr>";
  html += "<th>Urutan</th><th>ID</th><th>Paket Kerja</th><th>Aplikasi</th><th>TA</th><th>Jadwal</th><th>Dependensi</th><th>Nilai</th><th>Biaya</th><th>PIC / Risiko</th><th>Aksi</th>";
  html += "</tr></thead><tbody id='tabelPaket'></tbody></table></div>";
  html += "</div>";

  // gantt
  html += "<div class='kartu'>";
  html += "<div class='judul-dengan-ikon'>" + ikonFase("e", 58) + "<div><h3>3. Jadwal Implementasi (Roadmap)</h3>";
  html += "<p class='sub'>Bulan 1 = Januari 2027. Warna batang menunjukkan Transition Architecture.</p></div></div>";
  html += "<div id='gantt'></div>";
  html += "</div>";

  document.getElementById("isiTab").innerHTML = html;
  isiPilihanAplikasi("");
  isiCeklisDependensi([]);
  document.getElementById("wpUrutan").value = daftarPaket.length + 1;
  tampilkanSemuaF();
}

function tampilkanSemuaF() {
  tampilkanTabelPaket();
  cekDependensi();
  tampilkanGantt();
}

function simpanStrategi() {
  strategi = document.getElementById("teksStrategi").value;
  simpanKeStorage(KUNCI_STRATEGI, strategi);
  tampilPesan("pesanStrategi", "Strategi disimpan.", false);
}

function isiPilihanAplikasi(terpilih) {
  var html = "<option value=''>- tidak ada -</option>";
  for (var i = 0; i < daftarAplikasi.length; i++) {
    var a = daftarAplikasi[i];
    html += "<option value='" + esc(a.id) + "'" + (a.id === terpilih ? " selected" : "") + ">" + esc(a.id) + " " + esc(a.nama) + "</option>";
  }
  document.getElementById("wpAplikasi").innerHTML = html;
}

function isiCeklisDependensi(terpilih) {
  var html = "";
  var urut = paketTerurut();
  for (var i = 0; i < urut.length; i++) {
    var p = urut[i];
    if (p.id === idEditPaket) continue; // tidak bisa bergantung pada diri sendiri
    var cek = terpilih.indexOf(p.id) !== -1 ? " checked" : "";
    html += "<label class='cek'><input type='checkbox' value='" + esc(p.id) + "'" + cek + "> " + esc(p.id) + "</label>";
  }
  if (html === "") html = "<span class='kecil'>Belum ada paket kerja lain.</span>";
  document.getElementById("cekDependensi").innerHTML = html;
}

function tampilkanTabelPaket() {
  var urut = paketTerurut();
  var isi = "";
  var total = 0;
  if (urut.length === 0) {
    isi = "<tr><td colspan='11' class='kosong'>Belum ada paket kerja.</td></tr>";
  }
  for (var i = 0; i < urut.length; i++) {
    var p = urut[i];
    total += Number(p.biaya) || 0;
    var app = cariAplikasi(p.aplikasi);
    isi += "<tr>";
    isi += "<td class='tengah'>" + esc(p.urutan) + "</td>";
    isi += "<td class='kode'>" + esc(p.id) + "</td>";
    isi += "<td><b>" + esc(p.nama) + "</b><br><span class='kecil'>" + esc(p.deskripsi) + "</span></td>";
    isi += "<td class='kecil'>" + (app ? esc(app.id) + "<br>" + esc(app.nama) : "-") + "</td>";
    isi += "<td><span class='label label-" + esc(p.ta).toLowerCase() + "'>" + esc(p.ta) + "</span></td>";
    isi += "<td class='kecil nowrap'>Bln " + esc(p.mulai) + (p.selesai !== p.mulai ? " - " + esc(p.selesai) : "") + "</td>";
    isi += "<td class='kecil'>" + (p.dependensi.length ? esc(p.dependensi.join(", ")) : "-") + "</td>";
    isi += "<td>" + esc(p.nilai) + "</td>";
    isi += "<td class='kecil nowrap'>Rp" + esc(p.biaya) + " jt</td>";
    isi += "<td class='kecil'>" + esc(p.pic) + "<br><i>" + esc(p.risiko) + "</i></td>";
    isi += "<td class='aksi'><button class='btn-kecil' onclick=\"ubahPaket('" + p.id + "')\">Ubah</button>";
    isi += "<button class='btn-kecil btn-hapus' onclick=\"hapusPaket('" + p.id + "')\">Hapus</button></td>";
    isi += "</tr>";
  }
  document.getElementById("tabelPaket").innerHTML = isi;
  document.getElementById("jumlahPaket").innerText = urut.length + " paket kerja";

  var sisa = ANGGARAN - total;
  var teks = "Total estimasi biaya: <b>Rp" + total + " juta</b> dari anggaran Rp" + ANGGARAN + " juta ";
  if (sisa >= 0) {
    teks += "(sisa Rp" + sisa + " juta untuk cadangan).";
  } else {
    teks += "<span class='merah'>(melebihi anggaran Rp" + (-sisa) + " juta!)</span>";
  }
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
    el.innerHTML = "<div class='kotak-ok'>Pengecekan dependensi: semua paket kerja dimulai setelah paket yang ditunggunya selesai.</div>";
  } else {
    el.innerHTML = "<div class='kotak-warning'><b>Peringatan dependensi:</b>" + buatList(daftarMasalah.map(esc)) + "</div>";
  }
}

function tampilkanGantt() {
  var urut = paketTerurut();
  var jumlahBulan = 12;
  for (var i = 0; i < urut.length; i++) {
    if (urut[i].selesai > jumlahBulan) jumlahBulan = urut[i].selesai;
  }
  var gaya = "grid-template-columns: 190px repeat(" + jumlahBulan + ", 1fr);";
  var html = "<div class='gantt' style='" + gaya + "'>";
  html += "<div class='gantt-kepala'>Paket kerja</div>";
  for (var b = 1; b <= jumlahBulan; b++) {
    html += "<div class='gantt-kepala tengah'>" + b + "</div>";
  }
  for (var k = 0; k < urut.length; k++) {
    var p = urut[k];
    var baris = k + 2;
    html += "<div class='gantt-nama' style='grid-row:" + baris + "; grid-column:1'>" + esc(p.id) + " " + esc(p.nama) + "</div>";
    // garis latar per bulan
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

function simpanPaket() {
  var nama = document.getElementById("wpNama").value.trim();
  var urutan = parseInt(document.getElementById("wpUrutan").value, 10);
  var mulai = parseInt(document.getElementById("wpMulai").value, 10);
  var selesai = parseInt(document.getElementById("wpSelesai").value, 10);

  if (nama === "") {
    tampilPesan("pesanPaket", "Nama paket kerja wajib diisi.", true);
    return;
  }
  if (isNaN(urutan) || urutan < 1) {
    tampilPesan("pesanPaket", "Urutan harus angka 1 atau lebih.", true);
    return;
  }
  if (isNaN(mulai) || isNaN(selesai) || mulai < 1 || selesai < mulai || selesai > 24) {
    tampilPesan("pesanPaket", "Bulan tidak valid (1 - 24, dan bulan selesai tidak boleh sebelum bulan mulai).", true);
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

  if (idEditPaket === null) {
    paket.id = buatIdBaru(daftarPaket, "WP-");
    daftarPaket.push(paket);
    tampilPesan("pesanPaket", "Paket kerja " + paket.id + " ditambahkan dan disimpan.", false);
  } else {
    for (var i = 0; i < daftarPaket.length; i++) {
      if (daftarPaket[i].id === idEditPaket) {
        paket.id = idEditPaket;
        daftarPaket[i] = paket;
      }
    }
    tampilPesan("pesanPaket", "Perubahan " + idEditPaket + " disimpan.", false);
  }

  simpanKeStorage(KUNCI_PAKET, daftarPaket);
  kosongkanFormPaket();
  tampilkanSemuaF();
}

function ubahPaket(id) {
  var p = cariPaket(id);
  if (!p) return;
  idEditPaket = id;
  document.getElementById("wpNama").value = p.nama;
  document.getElementById("wpDeskripsi").value = p.deskripsi;
  isiPilihanAplikasi(p.aplikasi);
  document.getElementById("wpTA").value = p.ta;
  document.getElementById("wpUrutan").value = p.urutan;
  document.getElementById("wpMulai").value = p.mulai;
  document.getElementById("wpSelesai").value = p.selesai;
  document.getElementById("wpNilai").value = p.nilai;
  document.getElementById("wpRisiko").value = p.risiko;
  document.getElementById("wpBiaya").value = p.biaya;
  document.getElementById("wpPic").value = p.pic;
  isiCeklisDependensi(p.dependensi);
  document.getElementById("btnSimpanPaket").innerText = "Simpan Perubahan " + id;
  document.getElementById("btnBatalPaket").style.display = "inline-block";
  tampilPesan("pesanPaket", "Sedang mengubah " + id, false);
  document.getElementById("formPaket").scrollIntoView({ behavior: "smooth", block: "center" });
}

function batalEditPaket() {
  kosongkanFormPaket();
  tampilPesan("pesanPaket", "", false);
}

function kosongkanFormPaket() {
  idEditPaket = null;
  document.getElementById("wpNama").value = "";
  document.getElementById("wpDeskripsi").value = "";
  isiPilihanAplikasi("");
  document.getElementById("wpTA").value = "TA-1";
  document.getElementById("wpUrutan").value = daftarPaket.length + 1;
  document.getElementById("wpMulai").value = 1;
  document.getElementById("wpSelesai").value = 1;
  document.getElementById("wpNilai").value = "Sedang";
  document.getElementById("wpRisiko").value = "";
  document.getElementById("wpBiaya").value = 0;
  document.getElementById("wpPic").value = "";
  isiCeklisDependensi([]);
  document.getElementById("btnSimpanPaket").innerText = "+ Tambah Paket Kerja";
  document.getElementById("btnBatalPaket").style.display = "none";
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
  if (idEditPaket === id) {
    kosongkanFormPaket();
  } else {
    isiCeklisDependensi(ambilCeklis("cekDependensi"));
  }
  tampilkanSemuaF();
  tampilPesan("pesanPaket", "Paket kerja " + id + " dihapus.", false);
}
