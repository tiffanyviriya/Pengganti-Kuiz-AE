// referensi.js - daftar referensi dari materi yang dipakai menyusun website ini
// file materi kuliah tidak diunggah (hak cipta dosen / The Open Group), hanya dicantumkan
// fase: kode fase yang paling terkait (dipakai untuk filter)

var daftarReferensi = [
  {
    grup: "Standar utama",
    item: [
      { judul: "The TOGAF Standard, Version 9.2", oleh: "The Open Group, 2018 (Document No. C182)", jenis: "Standar",
        ket: "Acuan utama seluruh website: tujuan, input, langkah, dan output tiap fase (Part II, Bab 5 - 14), katalog/matriks/diagram (Part IV, Bab 31), dan deliverable seperti Implementation and Migration Plan (32.2.14).",
        fase: ["prelim", "a", "b", "c", "d", "e", "f", "g"],
        link: "https://pubs.opengroup.org/architecture/togaf9-doc/arch/toc.html", labelLink: "Baca versi online resmi",
        catatan: "PDF tidak diunggah karena lisensinya melarang distribusi ulang." }
    ]
  },
  {
    grup: "Regulasi",
    item: [
      { judul: "Peraturan Presiden No. 95 Tahun 2018 tentang Sistem Pemerintahan Berbasis Elektronik (SPBE)", oleh: "Pemerintah Republik Indonesia", jenis: "Regulasi",
        ket: "Dasar arsitektur SPBE: domain arsitektur, aplikasi umum dan khusus, serta keamanan SPBE (kerahasiaan, keutuhan, ketersediaan, keaslian, nirsangkal).",
        fase: ["prelim", "c", "d"],
        file: "dokumen/Perpres-95-2018-SPBE.pdf", link: "https://peraturan.bpk.go.id/Details/96913/", labelLink: "JDIH BPK" },
      { judul: "Peraturan Presiden No. 132 Tahun 2022 tentang Arsitektur SPBE Nasional", oleh: "Pemerintah Republik Indonesia", jenis: "Regulasi",
        ket: "Dirujuk dalam materi Arsitektur Keamanan: referensi dan domain arsitektur SPBE, serta kewajiban pemerintah daerah menetapkan Arsitektur SPBE.",
        fase: ["prelim", "c"],
        link: "https://peraturan.go.id/files/Salinan+Perpres+Nomor+132+Tahun+2022.pdf", labelLink: "peraturan.go.id" },
      { judul: "Peraturan BSSN No. 4 Tahun 2021 tentang Pedoman Manajemen Keamanan Informasi SPBE dan Standar Teknis dan Prosedur Keamanan SPBE", oleh: "Badan Siber dan Sandi Negara", jenis: "Regulasi",
        ket: "Dirujuk dalam materi Arsitektur Keamanan: standar teknis keamanan aplikasi berbasis web dan manajemen keamanan informasi SPBE.",
        fase: ["d", "g"],
        link: "https://peraturan.go.id/files/bn541-2021.pdf", labelLink: "peraturan.go.id" }
    ]
  },
  {
    grup: "Materi kuliah II3220 Arsitektur Enterprise",
    item: [
      { judul: "Introduction to Enterprise Architecture", oleh: "Kridanto Surendro", jenis: "Slide (PDF)",
        ket: "Definisi enterprise dan arsitektur, siklus hidup deskripsi arsitektur, serta pendorong internal dan eksternal EA.", fase: ["prelim"] },
      { judul: "TOGAF Framework", oleh: "II3220 Arsitektur Enterprise", jenis: "Slide (PDF)",
        ket: "Ringkasan fase ADM, Architecture Content Framework (deliverable, artifact, building block), Enterprise Continuum, dan Architecture Repository.", fase: ["prelim", "a"] },
      { judul: "Arsitektur Bisnis", oleh: "II3220 Arsitektur Enterprise", jenis: "Slide (PDF)",
        ket: "Value stream dan value chain, BPMN, ArchiMate, serta contoh katalog, matriks, dan diagram arsitektur bisnis.", fase: ["a", "b"] },
      { judul: "Arsitektur Data", oleh: "II3220 Arsitektur Enterprise", jenis: "Slide (PDF)",
        ket: "Entitas data, referensi arsitektur data, Data Entity/Business Function matrix, dan Logical Data diagram.", fase: ["c"] },
      { judul: "Arsitektur Aplikasi", oleh: "II3220 Arsitektur Enterprise", jenis: "Slide (PDF)",
        ket: "Application Portfolio Catalog, application landscape, domain aplikasi SPBE, dan referensi arsitektur aplikasi perguruan tinggi.", fase: ["c"] },
      { judul: "Modul 3: Design an Enterprise Architecture Strategy", oleh: "InfoSys Research Group", jenis: "Modul (PDF)",
        ket: "EA value proposition, visi dan misi EA, tujuan dan sasaran, ruang lingkup EA, serta prinsip arsitektur (misalnya reuse > buy > build).", fase: ["prelim", "a"] },
      { judul: "Define Your Digital Business Strategy (Phases 1 - 4)", oleh: "InfoSys Research Group", jenis: "Modul (PDF)",
        ket: "Value stream dan value chain, horizon scanning, stakeholder journey map, dan roadmap transformasi digital.", fase: ["a", "b", "e"] },
      { judul: "Module 8.2 Technology Architecture: Inputs, Catalogs, Matrices, Diagrams", oleh: "Farrell Yodihartomo", jenis: "Slide (PPTX)",
        ket: "Input, langkah, katalog, matriks, dan diagram Phase D.", fase: ["d"] },
      { judul: "Module 9.1 Phase E: Opportunities and Solutions", oleh: "Farrell Yodihartomo", jenis: "Slide (PPTX)",
        ket: "Langkah Phase E, konsolidasi gap, work package, dan transition architecture.", fase: ["e"] },
      { judul: "Module 9.1 Phase F: Migration Planning", oleh: "Farrell Yodihartomo", jenis: "Slide (PPTX)",
        ket: "Langkah Phase F, business value assessment, Architecture Definition Increments Table, dan Transition Architecture State Evolution Table.", fase: ["f"] },
      { judul: "Module 9.1 Phase G: Implementation Governance", oleh: "Farrell Yodihartomo", jenis: "Slide (PPTX)",
        ket: "Langkah Phase G, Architecture Contract, dan compliance review.", fase: ["g"] },
      { judul: "Module 9.1 Phase H: Change Management", oleh: "Farrell Yodihartomo", jenis: "Slide (PPTX)",
        ket: "Tujuan dan langkah Phase H (di luar cakupan website, dipakai untuk konteks setelah Phase G).", fase: ["g"] }
    ]
  },
  {
    grup: "Materi kuliah II3130 Arsitektur Enterprise",
    item: [
      { judul: "Arsitektur Keamanan (Security Architecture)", oleh: "Lenny Putri Yulianti", jenis: "Slide (PPTX)",
        ket: "Karakteristik dan area perhatian arsitektur keamanan, artefak keamanan, klasifikasi data, keamanan SPBE, dan peran BSSN.", fase: ["c", "d"] },
      { judul: "Migration Planning", oleh: "Lenny Putri Yulianti", jenis: "Slide (PPTX)",
        ket: "Phase F: tujuan, langkah, dan teknik perencanaan migrasi.", fase: ["f"] },
      { judul: "ADM Requirements Management", oleh: "Lenny Putri Yulianti", jenis: "Slide (PPTX)",
        ket: "Pengelolaan kebutuhan arsitektur sepanjang siklus ADM.", fase: ["a", "b", "c", "d"] },
      { judul: "Implementation Governance", oleh: "Lenny Putri Yulianti", jenis: "Slide (PPTX)",
        ket: "Phase G: tata kelola implementasi dan Architecture Contract.", fase: ["g"] },
      { judul: "Change Management", oleh: "Lenny Putri Yulianti", jenis: "Slide (PPTX)",
        ket: "Phase H: pengelolaan perubahan arsitektur setelah implementasi.", fase: ["g"] }
    ]
  },
  {
    grup: "Contoh dan studi kasus",
    item: [
      { judul: "Workshop TOGAF Fase C: Membangun Arsitektur Aplikasi", oleh: "Materi workshop Arsitektur Enterprise", jenis: "Slide (PPTX)",
        ket: "Sembilan langkah Fase C (TOGAF Bab 10) dan studi kasus beasiswa kampus. Studi kasus Sistem Beasiswa UCN di website ini diadaptasi dari workshop ini.", fase: ["a", "b", "c"] },
      { judul: "Contoh Artefak Application Architecture", oleh: "Materi Arsitektur Enterprise", jenis: "Contoh (PDF)",
        ket: "Delapan contoh diagram arsitektur aplikasi untuk sistem perpustakaan kampus (Application Communication, Use-Case, Migration, dll.).", fase: ["c"] },
      { judul: "Fase E: Opportunities & Solutions", oleh: "Presentasi kelas", jenis: "Slide (PDF)",
        ket: "Dari gap arsitektur ke Architecture Roadmap: work package, Solution Building Blocks, dan transition architecture.", fase: ["e"] },
      { judul: "Buku 6: Arsitektur Keamanan SPBE Kabupaten Probolinggo 2023 - 2027", oleh: "Pemerintah Kabupaten Probolinggo", jenis: "Dokumen (PDF)",
        ket: "Contoh nyata dokumen arsitektur keamanan SPBE pemerintah daerah.", fase: ["d", "g"] }
    ]
  }
];

var filterReferensi = "semua";

function tampilkanReferensi() {
  var html = "";
  html += "<div class='kepala-fase'>";
  html += hiasan3d();
  html += ikon3D("dokumen", 72);
  html += "<div>";
  html += "<p class='label-kecil'>Daftar pustaka</p>";
  html += "<h1>Referensi</h1>";
  html += "<p class='core'><span>Tentang halaman ini</span>Semua materi yang dipakai untuk menyusun panduan dan studi kasus. " +
          "Materi kuliah tidak diunggah ulang di sini karena hak ciptanya milik pengajar; regulasi bisa dibuka atau diunduh.</p>";
  html += "</div></div>";

  html += "<div class='filter-ref'><label>Tampilkan referensi untuk " +
          "<select id='pilihFilterRef' onchange='gantiFilterReferensi(this.value)'>" +
          "<option value='semua'>Semua fase</option>";
  for (var i = 0; i < dataFase.length; i++) {
    html += "<option value='" + dataFase[i].kode + "'" + (filterReferensi === dataFase[i].kode ? " selected" : "") + ">" + dataFase[i].nama + "</option>";
  }
  html += "</select></label><span class='kecil' id='jumlahRef'></span></div>";

  var total = 0;
  for (var g = 0; g < daftarReferensi.length; g++) {
    var grup = daftarReferensi[g];
    var isi = "";
    for (var k = 0; k < grup.item.length; k++) {
      var r = grup.item[k];
      if (filterReferensi !== "semua" && r.fase.indexOf(filterReferensi) === -1) continue;
      total++;
      isi += kartuReferensi(r);
    }
    if (isi === "") continue;
    html += judulIkon("h2", ikonGrup(grup.grup), grup.grup, "judul-seksi");
    html += "<div class='ref-daftar'>" + isi + "</div>";
  }

  document.getElementById("konten").innerHTML = html;
  document.getElementById("jumlahRef").innerText = total + " referensi";
}

function ikonGrup(nama) {
  if (nama.indexOf("Standar") === 0) return "bintang";
  if (nama.indexOf("Regulasi") === 0) return "cek";
  if (nama.indexOf("Contoh") === 0) return "target";
  return "dokumen";
}

function kartuReferensi(r) {
  var h = "<div class='ref-kartu'>";
  h += "<div class='ref-ikon'>" + ikon3D(r.jenis === "Regulasi" ? "cek" : (r.jenis === "Standar" ? "bintang" : "dokumen"), 44) + "</div>";
  h += "<div class='ref-isi'>";
  h += "<span class='ref-jenis'>" + r.jenis + "</span>";
  h += "<b>" + r.judul + "</b>";
  h += "<p class='kecil'>" + r.oleh + "</p>";
  h += "<p>" + r.ket + "</p>";
  h += "<div class='ref-fase'>";
  for (var i = 0; i < r.fase.length; i++) {
    var f = cariFase(r.fase[i]);
    if (f) h += "<a class='chip' href='#" + f.kode + "'>" + f.nama.split(":")[0] + "</a>";
  }
  h += "</div>";
  if (r.catatan) h += "<p class='ref-catatan'>" + r.catatan + "</p>";
  h += "</div>";

  h += "<div class='ref-aksi'>";
  if (r.file) h += "<a class='tombol' href='" + r.file + "' target='_blank' rel='noopener'>Unduh PDF</a>";
  if (r.link) h += "<a class='tombol tombol-garis' href='" + r.link + "' target='_blank' rel='noopener'>" + r.labelLink + " &#8599;</a>";
  if (!r.file && !r.link) h += "<span class='ref-lokal'>Materi kuliah<br>(tidak diunggah)</span>";
  h += "</div>";
  h += "</div>";
  return h;
}

function gantiFilterReferensi(nilai) {
  filterReferensi = nilai;
  tampilkanReferensi();
}
