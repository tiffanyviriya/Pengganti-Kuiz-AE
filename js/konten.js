// isi panduan tiap fase ADM
// sumber: TOGAF Standard 9.2, Part II (Bab 5 - 14) dan Part IV (Bab 31 - 32)
// studi kasus: Direktorat Kemahasiswaan Universitas Cendekia Nusantara (UCN) - fiktif

var studiKasus = {
  nama: "Direktorat Kemahasiswaan Universitas Cendekia Nusantara (UCN)",
  singkat: "Sistem Beasiswa UCN",
  latar: "Direktorat Kemahasiswaan UCN mengelola sekitar 60 program beasiswa dari BUMN, perusahaan swasta, yayasan, alumni, dan pemerintah. " +
    "Setiap semester masuk sekitar 4.000 pendaftaran dari tiga kampus (Bandung, Sumedang, Cirebon) dan sekitar 1.800 diterima, dengan dana sekitar Rp45 miliar per tahun. " +
    "Setiap program memakai Google Form sendiri. Staf merekap data di Excel dan menghubungi fakultas serta Direktorat Keuangan lewat email. " +
    "Aplikasi SiBea buatan vendor (2023) hanya dipakai dua program dan sudah tidak dikembangkan.",
  masalah: [
    "Audit internal menemukan 37 mahasiswa menerima dua beasiswa sekaligus karena tidak ada pengecekan silang antarprogram.",
    "Mahasiswa harus mengunggah dokumen yang sama berulang kali untuk setiap program.",
    "Dana rata-rata baru cair 6 minggu setelah pengumuman karena data rekening diketik ulang di Direktorat Keuangan.",
    "Setiap semester, staf perlu sekitar tiga minggu untuk menyusun laporan donor secara manual.",
    "Dokumen berisi data pribadi tersebar di Google Drive pribadi staf, padahal UU No. 27 Tahun 2022 (PDP) sudah berlaku."
  ],
  kendala: "Anggaran Rp750 juta untuk 12 bulan (Januari sampai Desember 2027), DSTI hanya bisa memberi 1 analis dan 2 pengembang paruh waktu, pengadaan perangkat lunak butuh tiga sampai empat bulan, dan API data mahasiswa dari SIAK baru dirilis sekitar Juni 2027."
};

// 8 fungsi bisnis target hasil Fase B (dipakai juga di katalog aplikasi)
var fungsiBisnis = [
  "F1 Kelola Program",
  "F2 Pendaftaran",
  "F3 Verifikasi",
  "F4 Seleksi",
  "F5 Penetapan",
  "F6 Pencairan",
  "F7 Pemantauan",
  "F8 Pelaporan Donor"
];

var dataFase = [
  {
    kode: "prelim",
    nama: "Preliminary Phase",
    sub: "Menyiapkan tim, cara kerja, dan prinsip arsitektur",
    referensi: "TOGAF 9.2 Part II, Bab 5 (hlm. 51-64)",
    coreQuestion: "Siapa yang akan mengurus arsitektur enterprise? Kerangka kerja dan prinsip apa yang akan mereka pakai?",
    tujuan: [
      "Menentukan Architecture Capability yang diinginkan organisasi: meninjau konteks organisasi, menentukan unit organisasi yang terdampak, mengenali kerangka kerja dan proses yang sudah ada, serta menetapkan target kematangan kapabilitas.",
      "Membangun Architecture Capability: membentuk Organizational Model for Enterprise Architecture, menetapkan proses dan sumber daya Architecture Governance, memilih alat bantu pendukung, dan menetapkan Architecture Principles."
    ],
    input: [
      "Referensi eksternal: TOGAF Library dan kerangka kerja arsitektur lain bila diperlukan",
      "Strategi dan rencana bisnis, strategi TI, prinsip, tujuan, dan pendorong bisnis (business drivers)",
      "Kerangka kerja lain yang sudah berjalan (misalnya manajemen proyek/portofolio)",
      "Kerangka kerja tata kelola dan hukum, termasuk strategi Architecture Governance",
      "Perjanjian kemitraan dan kontrak",
      "Organizational Model for EA, kerangka kerja arsitektur, dan Architecture Repository yang sudah ada (jika ada)"
    ],
    aktivitas: [
      "Menentukan cakupan organisasi yang terdampak (5.3.1)",
      "Mengonfirmasi kerangka tata kelola dan dukungan (5.3.2)",
      "Mendefinisikan dan membentuk tim serta organisasi arsitektur enterprise (5.3.3)",
      "Mengidentifikasi dan menetapkan Architecture Principles (5.3.4)",
      "Menyesuaikan (tailoring) TOGAF dan kerangka kerja lain yang dipilih (5.3.5)",
      "Menyusun strategi dan rencana implementasi alat bantu dan teknik arsitektur (5.3.6)"
    ],
    output: [
      "Organizational Model for Enterprise Architecture (cakupan, peran, kendala, anggaran, strategi tata kelola)",
      "Tailored Architecture Framework (metode, konten artefak, Architecture Principles, alat bantu)",
      "Architecture Repository awal",
      "Pernyataan ulang prinsip, tujuan, dan pendorong bisnis",
      "Request for Architecture Work (opsional)",
      "Architecture Governance Framework",
      "Artefak: Principles catalog"
    ],
    contoh: {
      intro: "Proyek beasiswa ini jadi kesempatan pertama UCN untuk menerapkan arsitektur enterprise. Sebelum proyek dimulai, UCN menentukan siapa yang terlibat dan bagaimana tim akan bekerja.",
      poin: [
        "<b>Cakupan organisasi:</b> Direktorat Kemahasiswaan (Subdit Beasiswa), fakultas/sekolah (Wakil Dekan Kemahasiswaan), Direktorat Pendidikan (pemilik SIAK), Direktorat Keuangan, Sekretariat Direktorat, dan DSTI.",
        "<b>Tim arsitektur:</b> Direktur Kemahasiswaan menjadi sponsor proyek. Seorang arsitek DSTI memimpin tim yang beranggotakan Kasubdit Beasiswa serta perwakilan Direktorat Keuangan dan Direktorat Pendidikan.",
        "<b>Tata kelola:</b> Komite TI Universitas mengesahkan keputusan arsitektur. Jika ada usulan perubahan, ajukan lewat tim arsitektur.",
        "<b>Tailoring:</b> UCN menjalankan satu siklus dari Preliminary sampai Fase G. Tim fokus pada katalog dan matriks inti dengan bantuan spreadsheet, draw.io, dan situs ini sebagai tempat menyimpan artefak.",
        "<b>Architecture Principles:</b> (P1) Pakai ulang dulu, lalu beli, baru buat; (P2) Satu login SSO untuk semua pengguna UCN; (P3) Data diambil dari sumbernya dan tidak diketik ulang; (P4) Data pribadi dilindungi sesuai UU PDP; (P5) Layanan mahasiswa nyaman dipakai dari ponsel."
      ]
    },
    hubungan: "Hasil fase ini (tim, prinsip P1 sampai P5, dan Request for Architecture Work dari Direktur Kemahasiswaan) menjadi bahan awal Fase A."
  },
  {
    kode: "a",
    nama: "Phase A: Architecture Vision",
    sub: "Menentukan arah dan cakupan proyek",
    referensi: "TOGAF 9.2 Part II, Bab 6 (hlm. 65-76)",
    coreQuestion: "Masalah apa yang mau diselesaikan, siapa yang perlu dilibatkan, dan sampai mana proyek ini akan berjalan?",
    tujuan: [
      "Mengembangkan visi tingkat tinggi tentang kapabilitas dan nilai bisnis yang akan dihasilkan oleh arsitektur enterprise yang diusulkan.",
      "Mendapatkan persetujuan atas Statement of Architecture Work yang mendefinisikan program kerja untuk mengembangkan dan menerapkan arsitektur sesuai Architecture Vision."
    ],
    input: [
      "Request for Architecture Work",
      "Prinsip, tujuan, dan pendorong bisnis",
      "Organizational Model for Enterprise Architecture",
      "Tailored Architecture Framework (termasuk Architecture Principles)",
      "Architecture Repository yang sudah terisi (building blocks, reference models, standar)"
    ],
    aktivitas: [
      "Membentuk proyek arsitektur (6.3.1)",
      "Mengidentifikasi stakeholder, concern, dan kebutuhan bisnis (6.3.2)",
      "Mengonfirmasi dan menjabarkan tujuan bisnis, pendorong bisnis, dan kendala (6.3.3)",
      "Mengevaluasi kapabilitas (6.3.4)",
      "Menilai kesiapan transformasi bisnis (6.3.5)",
      "Menentukan ruang lingkup (6.3.6)",
      "Mengonfirmasi dan menjabarkan Architecture Principles, termasuk prinsip bisnis (6.3.7)",
      "Mengembangkan Architecture Vision (6.3.8)",
      "Menentukan value proposition dan KPI arsitektur target (6.3.9)",
      "Mengidentifikasi risiko transformasi bisnis dan mitigasinya (6.3.10)",
      "Menyusun Statement of Architecture Work dan mendapatkan persetujuan (6.3.11)"
    ],
    output: [
      "Statement of Architecture Work yang disetujui (deskripsi dan ruang lingkup proyek, ringkasan visi, rencana dan jadwal)",
      "Pernyataan prinsip, tujuan, dan pendorong bisnis yang sudah diperbarui",
      "Architecture Principles dan Capability Assessment",
      "Architecture Vision (deskripsi masalah, ringkasan view, kebutuhan stakeholder utama)",
      "Draft Architecture Definition Document versi 0.1 (baseline dan target untuk bisnis, data, aplikasi, teknologi)",
      "Communications Plan",
      "Artefak: Stakeholder Map matrix, Value Chain diagram, Solution Concept diagram, Business Model diagram"
    ],
    contoh: {
      intro: "Setelah audit menemukan 37 penerima ganda, Direktur Kemahasiswaan mengirim Request for Architecture Work. Tim lalu menetapkan apa yang ingin dicapai lewat proyek ini.",
      poin: [
        "<b>Masalah:</b> Staf harus berpindah antara puluhan formulir, spreadsheet, dan email. Akibatnya, pencairan lama, penerima ganda sulit terdeteksi, dan data pribadi sulit dijaga.",
        "<b>Visi:</b> Lewat \"Satu Pintu Beasiswa UCN\", mahasiswa, staf, fakultas, Direktorat Keuangan, dan donor bisa bekerja lewat aplikasi yang saling terhubung.",
        "<b>KPI target:</b> Cegah penerimaan ganda yang melanggar aturan. Dana harus cair paling lambat 14 hari setelah pengumuman dan laporan donor siap dalam tiga hari kerja. Mahasiswa cukup mengunggah dokumen sekali per semester.",
        "<b>Stakeholder Map:</b> Key players = Direktur Kemahasiswaan, Kasubdit Beasiswa dan staf, Direktorat Keuangan, DSTI. Keep satisfied = Wakil Dekan Kemahasiswaan, donor, SPI dan petugas pelindungan data. Keep informed = mahasiswa pendaftar dan Kabinet KM.",
        "<b>Ruang lingkup:</b> pendaftaran sampai pelaporan donor untuk semua beasiswa non-KIP di tiga kampus. KIP Kuliah tetap memakai sistem pemerintah.",
        "<b>Risiko:</b> API SIAK terlambat (mitigasi: impor CSV sementara), staf kontrak sering berganti (mitigasi: SOP dan pelatihan), pengadaan tiga sampai empat bulan (mitigasi: utamakan pakai ulang dan bangun internal).",
        "<b>Statement of Architecture Work</b> disetujui Direktur: 12 bulan (Januari sampai Desember 2027), anggaran Rp750 juta."
      ]
    },
    hubungan: "Visi, KPI, dan ruang lingkup di atas menjadi acuan Fase B saat merancang proses bisnis target."
  },
  {
    kode: "b",
    nama: "Phase B: Business Architecture",
    sub: "Memetakan proses bisnis sekarang dan yang direncanakan",
    referensi: "TOGAF 9.2 Part II, Bab 7 (hlm. 77-94)",
    coreQuestion: "Bagaimana proses bisnis berjalan sekarang? Apa yang perlu diubah supaya visi di Fase A bisa tercapai?",
    tujuan: [
      "Mengembangkan Target Business Architecture yang menjelaskan bagaimana enterprise perlu beroperasi untuk mencapai tujuan bisnis dan menjawab pendorong strategis dalam Architecture Vision, sesuai Statement of Architecture Work dan hal yang perlu diperhatikan oleh pihak terkait.",
      "Mengidentifikasi kandidat komponen Architecture Roadmap berdasarkan gap antara Baseline dan Target Business Architecture."
    ],
    input: [
      "Request for Architecture Work, Capability Assessment, Communications Plan",
      "Organizational Model for EA dan Tailored Architecture Framework",
      "Statement of Architecture Work yang disetujui",
      "Architecture Principles, termasuk prinsip bisnis",
      "Architecture Vision",
      "Architecture Repository",
      "Draft Architecture Definition Document versi 0.1"
    ],
    aktivitas: [
      "Memilih reference model, viewpoint, dan alat bantu (7.3.1)",
      "Mendokumentasikan kondisi saat ini dalam Baseline Business Architecture (7.3.2)",
      "Menjelaskan rancangan dalam Target Business Architecture (7.3.3)",
      "Membandingkan kondisi saat ini dengan target (7.3.4)",
      "Menentukan kandidat komponen roadmap (7.3.5)",
      "Menangani dampak rancangan terhadap arsitektur yang sudah ada (7.3.6)",
      "Meninjau rancangan secara resmi bersama pihak terkait (7.3.7)",
      "Menyelesaikan Business Architecture (7.3.8)",
      "Menyusun Architecture Definition Document (7.3.9)"
    ],
    output: [
      "Draft Architecture Definition Document: Baseline dan Target Business Architecture versi 1.0 (struktur organisasi, fungsi, layanan, proses, peran, dll.)",
      "Draft Architecture Requirements Specification (hasil gap analysis, kebutuhan teknis, kebutuhan bisnis terbaru)",
      "Komponen Business Architecture untuk Architecture Roadmap",
      "Katalog: Organization/Actor, Role, Business Service/Function, Process/Event/Control/Product, dll.",
      "Matriks: Business Interaction matrix, Actor/Role matrix",
      "Diagram: Business Capability Map, Value Stream Map, Organization Map, Business Footprint, Functional Decomposition, Process Flow"
    ],
    contoh: {
      intro: "Tim melihat dulu bagaimana staf menangani pendaftaran sampai pencairan. Dari situ, tim merancang alur baru dan menentukan aturan yang perlu disiapkan.",
      poin: [
        "<b>Baseline:</b> staf menyalin syarat donor ke Word, membuat Google Form per program, mengunduh jawaban ke Excel, meminta IPK lewat email ke Direktorat Pendidikan, mengirim daftar calon ke fakultas lewat email, mengetik ulang SK di e-Persuratan, dan Direktorat Keuangan mengetik ulang nomor rekening.",
        "<b>Target (8 fungsi bisnis):</b> F1 Kelola Program, F2 Pendaftaran (login SSO), F3 Verifikasi (IPK dan status aktif otomatis dari SIAK), F4 Seleksi oleh fakultas, F5 Penetapan SK dan cek penerima ganda, F6 Pencairan lewat Direktorat Keuangan, F7 Pemantauan IPK tiap semester, F8 Pelaporan donor secara daring.",
        "<b>Gap utama:</b> belum ada aturan bisnis tertulis untuk larangan penerima ganda; belum ada satu proses pendaftaran yang sama untuk semua program; pelaporan donor belum punya format baku.",
        "<b>Kandidat roadmap:</b> SOP pendaftaran tunggal untuk semua program non-KIP, aturan larangan beasiswa ganda dijadikan business rule, format laporan donor baku.",
        "<b>Business Interaction matrix (ringkas):</b> Subdit Beasiswa meminta fakultas menilai calon, lalu fakultas mengirim hasil seleksinya. Subdit meneruskan daftar penerima ke Direktorat Keuangan dan mengirim laporan ke donor."
      ]
    },
    hubungan: "Delapan fungsi bisnis F1 sampai F8 dipakai di Fase C sebagai pilihan \"fungsi bisnis\" pada Application Portfolio Catalog."
  },
  {
    kode: "c",
    nama: "Phase C: Information Systems Architectures",
    sub: "Arsitektur data dan arsitektur aplikasi",
    referensi: "TOGAF 9.2 Part II, Bab 8 - 10 (hlm. 95-118); artefak di Part IV, 31.6.4 dan 31.6.5",
    punyaArtefak: true,
    coreQuestion: "Data apa yang dibutuhkan, di mana data itu disimpan, dan aplikasi mana yang perlu saling terhubung?",
    tujuan: [
      "Data Architecture: mengembangkan Target Data Architecture yang mendukung Business Architecture dan Architecture Vision, serta mengidentifikasi kandidat komponen roadmap dari gap Baseline dan Target Data Architecture.",
      "Application Architecture: mengembangkan Target Application Architecture yang mendukung Business Architecture dan Architecture Vision, serta mengidentifikasi kandidat komponen roadmap dari gap Baseline dan Target Application Architecture."
    ],
    input: [
      "Request for Architecture Work, Capability Assessment, Communications Plan",
      "Statement of Architecture Work, Architecture Vision, Architecture Principles (termasuk prinsip data dan aplikasi)",
      "Architecture Repository dan Tailored Architecture Framework",
      "Draft Architecture Definition Document: Baseline dan Target Business Architecture versi 1.0, Data dan Application Architecture versi 0.1",
      "Draft Architecture Requirements Specification (gap analysis dan kebutuhan dari Fase B)",
      "Komponen Business Architecture pada Architecture Roadmap"
    ],
    aktivitas: [
      "Memilih reference model, viewpoint, dan alat bantu (9.3.1 / 10.3.1)",
      "Mendokumentasikan kondisi saat ini dalam Baseline Data / Application Architecture (9.3.2 / 10.3.2)",
      "Menjelaskan rancangan dalam Target Data / Application Architecture (9.3.3 / 10.3.3)",
      "Membandingkan kondisi saat ini dengan target (9.3.4 / 10.3.4)",
      "Menentukan kandidat komponen roadmap (9.3.5 / 10.3.5)",
      "Menangani dampak rancangan terhadap arsitektur yang sudah ada (9.3.6 / 10.3.6)",
      "Meninjau rancangan secara resmi bersama pihak terkait (9.3.7 / 10.3.7)",
      "Menyelesaikan Data / Application Architecture (9.3.8 / 10.3.8)",
      "Menyusun Architecture Definition Document (9.3.9 / 10.3.9)"
    ],
    output: [
      "Draft Architecture Definition Document: Baseline dan Target Data Architecture versi 1.0, Baseline dan Target Application Architecture versi 1.0",
      "Draft Architecture Requirements Specification: gap analysis, kebutuhan interoperabilitas data dan aplikasi, kendala untuk Technology Architecture",
      "Komponen Data dan Application Architecture untuk Architecture Roadmap",
      "Data: Data Entity/Data Component catalog, Data Entity/Business Function matrix, Application/Data matrix, Conceptual/Logical Data diagram, Data Security diagram, Data Migration diagram",
      "Aplikasi: Application Portfolio catalog, Interface catalog, Application/Function matrix, Application Interaction matrix, Application Communication diagram, Application Use-Case diagram, Application Migration diagram"
    ],
    contoh: {
      intro: "Tim memakai delapan fungsi bisnis dari Fase B untuk menentukan data dan aplikasi yang dibutuhkan. Buka tab <b>Isi artefak</b> untuk melihat atau mengubah katalognya.",
      poin: [
        "<b>Data baseline:</b> data pendaftar ada di jawaban Google Form, dokumen di Google Drive staf, data penerima di Excel masing-masing staf, IPK dikirim lewat CSV dari SIAK.",
        "<b>Data target:</b> 9 entitas data (Mahasiswa, Program Beasiswa, Donor, Pendaftaran, Dokumen, Hasil Seleksi, Penerima, Pencairan, Laporan Donor). Data Mahasiswa tetap milik SIAK (prinsip P3), dokumen disimpan di file storage terenkripsi DSTI (prinsip P4).",
        "<b>Aplikasi baseline:</b> Google Form & Drive, Excel staf, SiBea, SIAK, Sistem Keuangan, e-Persuratan, SSO.",
        "<b>Aplikasi target:</b> Portal Beasiswa UCN dibangun internal oleh DSTI (Laravel + PostgreSQL) karena pengadaan lama dan tim sudah terbiasa (prinsip P1); SIAK, Sistem Keuangan, e-Persuratan, dan SSO dipertahankan dan diintegrasikan.",
        "<b>Gap:</b> Google Form, Excel staf, dan SiBea dihentikan; Portal Beasiswa baru; integrasi SIAK, Keuangan, dan SSO harus dibuat; data SiBea dan Excel lama harus dimigrasi."
      ]
    },
    hubungan: "Aplikasi di Application Portfolio Catalog dipakai di Fase F sebagai \"aplikasi terkait\" setiap paket kerja. Kendala teknologi diteruskan ke Fase D."
  },
  {
    kode: "d",
    nama: "Phase D: Technology Architecture",
    sub: "Platform, infrastruktur, dan standar teknologi",
    referensi: "TOGAF 9.2 Part II, Bab 11 (hlm. 119-130)",
    coreQuestion: "Infrastruktur dan standar apa yang dibutuhkan supaya aplikasi dan datanya bisa berjalan?",
    tujuan: [
      "Mengembangkan Target Technology Architecture yang memungkinkan Architecture Vision serta building block bisnis, data, dan aplikasi target diwujudkan melalui komponen dan layanan teknologi, sesuai Statement of Architecture Work dan hal yang perlu diperhatikan oleh pihak terkait.",
      "Mengidentifikasi kandidat komponen Architecture Roadmap berdasarkan gap antara Baseline dan Target Technology Architecture."
    ],
    input: [
      "Request for Architecture Work, Capability Assessment, Communications Plan",
      "Statement of Architecture Work, Architecture Vision, Architecture Principles (termasuk prinsip teknologi)",
      "Architecture Repository dan Tailored Architecture Framework",
      "Draft Architecture Definition Document: Business, Data, dan Application Architecture versi 1.0, Technology Architecture versi 0.1",
      "Draft Architecture Requirements Specification (termasuk kendala teknologi dari Fase C)",
      "Komponen Business, Data, dan Application Architecture pada Architecture Roadmap"
    ],
    aktivitas: [
      "Memilih reference model, viewpoint, dan alat bantu (11.3.1)",
      "Mendokumentasikan kondisi saat ini dalam Baseline Technology Architecture (11.3.2)",
      "Menjelaskan rancangan dalam Target Technology Architecture (11.3.3)",
      "Membandingkan kondisi saat ini dengan target (11.3.4)",
      "Menentukan kandidat komponen roadmap (11.3.5)",
      "Menangani dampak rancangan terhadap arsitektur yang sudah ada (11.3.6)",
      "Meninjau rancangan secara resmi bersama pihak terkait (11.3.7)",
      "Menyelesaikan Technology Architecture (11.3.8)",
      "Menyusun Architecture Definition Document (11.3.9)"
    ],
    output: [
      "Draft Architecture Definition Document: Baseline dan Target Technology Architecture versi 1.0 (komponen teknologi, platform, lokasi, jaringan, spesifikasi perangkat keras)",
      "Draft Architecture Requirements Specification: gap analysis, kebutuhan teknologi terbaru",
      "Komponen Technology Architecture untuk Architecture Roadmap",
      "Katalog: Technology Standards catalog, Technology Portfolio catalog",
      "Matriks: Application/Technology matrix",
      "Diagram: Environments and Locations, Platform Decomposition, Processing, Networked Computing/Hardware, Network and Communications"
    ],
    contoh: {
      intro: "Tim menentukan tempat Portal Beasiswa akan dijalankan, cara menyimpan dokumen, dan cara bertukar data dengan sistem lain.",
      poin: [
        "<b>Baseline:</b> Google Workspace for Education, pusat data DSTI berbasis mesin virtual, SSO kampus, belum ada API gateway; pertukaran data antarunit berupa file CSV lewat email. Koneksi ke Kampus Cirebon kadang terputus.",
        "<b>Target:</b> 1 VM aplikasi (PHP 8 / Laravel) dan 1 VM basis data (PostgreSQL) di pusat data DSTI, file storage terenkripsi untuk dokumen pendaftar, akses lewat HTTPS dengan login SSO, job terjadwal untuk impor data SIAK, pertukaran file pencairan ke Sistem Keuangan lewat folder SFTP, backup harian.",
        "<b>Technology Standards catalog (ringkas):</b> Laravel 10 + PHP 8.2, PostgreSQL 15, HTTPS/TLS 1.2+, SSO kampus, enkripsi dokumen saat disimpan.",
        "<b>Gap:</b> perlu file storage terenkripsi, endpoint integrasi (impor CSV lalu REST API SIAK), jalur SFTP ke Keuangan, dan mekanisme backup untuk Portal.",
        "<b>Dampak ke lokasi:</b> mahasiswa Kampus Cirebon diarahkan memakai portal via internet (bukan VPN kampus) agar tidak terganggu koneksi antarkampus."
      ]
    },
    hubungan: "Gap teknologi digabung dengan gap bisnis, data, dan aplikasi di Fase E."
  },
  {
    kode: "e",
    nama: "Phase E: Opportunities and Solutions",
    sub: "Mengelompokkan pekerjaan dan menentukan tahap perubahan",
    referensi: "TOGAF 9.2 Part II, Bab 12 (hlm. 131-140)",
    coreQuestion: "Dari perubahan yang sudah ditemukan di Fase B sampai D, mana yang bisa dikerjakan bersama dan mana yang perlu dibagi menjadi beberapa tahap?",
    tujuan: [
      "Menghasilkan versi lengkap awal Architecture Roadmap berdasarkan gap analysis dan kandidat komponen roadmap dari Fase B, C, dan D.",
      "Menentukan apakah diperlukan pendekatan bertahap, dan jika ya, mengidentifikasi Transition Architectures yang memberi nilai bisnis berkelanjutan.",
      "Mendefinisikan Solution Building Blocks (SBB) secara keseluruhan untuk memfinalkan Target Architecture berdasarkan Architecture Building Blocks (ABB)."
    ],
    input: [
      "Referensi arsitektur dan informasi produk",
      "Request for Architecture Work, Capability Assessment, Communications Plan, metodologi perencanaan",
      "Model dan kerangka tata kelola (perencanaan bisnis, EA, portofolio/program/proyek, operasional)",
      "Statement of Architecture Work, Architecture Vision, Architecture Repository",
      "Draft Architecture Definition Document dan Draft Architecture Requirements Specification",
      "Change Request untuk program dan proyek yang sedang berjalan",
      "Kandidat komponen Architecture Roadmap dari Fase B, C, dan D"
    ],
    aktivitas: [
      "Menentukan/mengonfirmasi atribut perubahan utama organisasi (12.3.1)",
      "Menentukan kendala bisnis untuk implementasi (12.3.2)",
      "Meninjau dan mengonsolidasikan hasil gap analysis Fase B sampai D (12.3.3)",
      "Meninjau kebutuhan terkonsolidasi lintas fungsi bisnis (12.3.4)",
      "Mengonsolidasikan dan menyelaraskan kebutuhan interoperabilitas (12.3.5)",
      "Memperbaiki dan memvalidasi dependensi (12.3.6)",
      "Mengonfirmasi kesiapan dan risiko transformasi bisnis (12.3.7)",
      "Merumuskan Implementation and Migration Strategy (12.3.8)",
      "Mengidentifikasi dan mengelompokkan paket kerja utama (12.3.9)",
      "Mengidentifikasi Transition Architectures (12.3.10)",
      "Menyusun Architecture Roadmap dan Implementation and Migration Plan (12.3.11)"
    ],
    output: [
      "Architecture Vision dan Statement of Architecture Work yang diperbarui",
      "Draft Architecture Definition Document termasuk Transition Architectures",
      "Draft Architecture Requirements Specification: Consolidated Gaps, Solutions, and Dependencies Assessment",
      "Capability Assessments (bisnis dan TI)",
      "Architecture Roadmap: portofolio paket kerja, Transition Architectures, rekomendasi implementasi",
      "Implementation and Migration Plan versi 0.1 (termasuk Implementation and Migration Strategy)",
      "Diagram: Project Context diagram, Benefits diagram"
    ],
    contoh: {
      intro: "Tim menggabungkan temuan dari Fase B sampai D. Untuk setiap masalah, tim menentukan solusinya dan apa yang perlu disiapkan lebih dulu.",
      poin: [
        "<b>Pendaftaran.</b> Modul program dan pendaftaran dibuat di Portal Beasiswa setelah VM dan SSO siap.",
        "<b>Pengecekan IPK.</b> Portal mengimpor CSV dari SIAK secara berkala, lalu memakai REST API setelah DSTI merilisnya pada Juni 2027.",
        "<b>Penerima ganda.</b> Modul penetapan bisa mengecek penerima ganda setelah data pendaftaran semua program masuk ke Portal.",
        "<b>Pencairan dana.</b> Setelah daftar penerima ditetapkan, Portal mengirim file pencairan ke Sistem Keuangan lewat SFTP agar staf tidak perlu mengetik ulang nomor rekening.",
        "<b>Kendala bisnis:</b> anggaran Rp750 juta, tim DSTI terbatas, pengadaan tiga sampai empat bulan, penerimaan beasiswa semester ganjil dibuka Juli 2027.",
        "<b>Strategi:</b> bertahap (incremental) dengan tiga arsitektur: TA-1 Pendaftaran Terpusat (bulan 1 sampai 7), TA-2 Seleksi & Pencairan Terintegrasi (bulan 6 sampai 10), Target (bulan 11 dan 12).",
        "<b>Paket kerja:</b> 9 paket kerja (WP-01 sampai WP-09) yang detailnya disusun di Fase F."
      ]
    },
    hubungan: "Paket kerja dan Transition Architectures ini menjadi isi awal Implementation and Migration Plan di Fase F."
  },
  {
    kode: "f",
    nama: "Phase F: Migration Planning",
    sub: "Rencana implementasi dan migrasi",
    referensi: "TOGAF 9.2 Part II, Bab 13 (hlm. 141-148); deliverable di Part IV, 32.2.14",
    punyaArtefak: true,
    coreQuestion: "Pekerjaan mana yang harus didahulukan? Berapa biayanya dan apa manfaatnya?",
    tujuan: [
      "Menyelesaikan Architecture Roadmap dan Implementation and Migration Plan pendukungnya.",
      "Memastikan Implementation and Migration Plan terkoordinasi dengan pendekatan organisasi dalam mengelola dan menerapkan perubahan pada portofolio perubahan secara keseluruhan.",
      "Memastikan nilai bisnis dan biaya paket kerja serta Transition Architectures dipahami oleh stakeholder utama."
    ],
    input: [
      "Request for Architecture Work, Capability Assessment, Communications Plan",
      "Organizational Model for EA dan model tata kelola (perencanaan bisnis, EA, portofolio/proyek, operasional)",
      "Statement of Architecture Work, Architecture Vision, Architecture Repository",
      "Draft Architecture Definition Document (baseline dan target semua domain versi 1.0, Transition Architectures)",
      "Draft Architecture Requirements Specification (gap analysis semua domain)",
      "Change Requests untuk program dan proyek yang sedang berjalan",
      "Architecture Roadmap versi 0.1 dan Implementation and Migration Plan versi 0.1 dari Fase E"
    ],
    aktivitas: [
      "Mengonfirmasi interaksi kerangka manajemen untuk Implementation and Migration Plan (13.3.1)",
      "Menetapkan nilai bisnis untuk setiap paket kerja (13.3.2)",
      "Mengestimasi kebutuhan sumber daya, waktu proyek, dan ketersediaan/delivery vehicle (13.3.3)",
      "Memprioritaskan proyek migrasi melalui penilaian biaya/manfaat dan validasi risiko (13.3.4)",
      "Mengonfirmasi Architecture Roadmap dan memperbarui Architecture Definition Document (13.3.5)",
      "Menyelesaikan Implementation and Migration Plan (13.3.6)",
      "Menyelesaikan siklus pengembangan arsitektur dan mendokumentasikan lessons learned (13.3.7)"
    ],
    output: [
      "Implementation and Migration Plan versi 1.0: Implementation and Migration Strategy, pembagian paket kerja ke proyek dan portofolio, kapabilitas yang dihasilkan, hubungan ke Target dan Transition Architectures, milestone dan jadwal, work breakdown structure",
      "Project charter (opsional): paket kerja terkait, nilai bisnis, risiko/isu/asumsi/dependensi, kebutuhan sumber daya dan biaya",
      "Architecture Definition Document final (termasuk Transition Architectures final)",
      "Architecture Requirements Specification final",
      "Architecture Roadmap final",
      "Re-usable Architecture Building Blocks dan Implementation Governance Model (bila perlu)"
    ],
    contoh: {
      intro: "Tim menjadwalkan paket kerja dengan mempertimbangkan biaya, tenaga yang tersedia, dan urutan pengerjaan. Jadwal lengkapnya ada di tab <b>Isi artefak</b>.",
      poin: [
        "<b>Interaksi kerangka manajemen:</b> rencana dimasukkan ke rencana kerja tahunan Direktorat (perencanaan bisnis), antrean proyek DSTI (portofolio/proyek), dan jadwal operasional layanan DSTI.",
        "<b>Nilai bisnis:</b> paket kerja yang langsung mendukung KPI (cek penerima ganda, pencairan ≤14 hari) diberi nilai Tinggi.",
        "<b>Sumber daya:</b> 1 analis dan 2 pengembang paruh waktu DSTI ditambah 2 mahasiswa magang; total estimasi biaya Rp720 juta dari anggaran Rp750 juta.",
        "<b>Dependensi eksternal:</b> WP-06 bergantung pada rilis API SIAK oleh DSTI (Juni 2027). Jika terlambat, impor CSV dari WP-03 tetap dipakai.",
        "<b>Lessons learned:</b> dicatat di akhir siklus, misalnya pentingnya melibatkan Direktorat Keuangan sejak Fase B."
      ]
    },
    hubungan: "Paket kerja yang sudah disetujui diteruskan ke Fase G sebagai proyek implementasi yang diawasi lewat Architecture Contract."
  },
  {
    kode: "g",
    nama: "Phase G: Implementation Governance",
    sub: "Memeriksa apakah hasil implementasi sesuai rancangan",
    referensi: "TOGAF 9.2 Part II, Bab 14 (hlm. 149-154)",
    coreQuestion: "Bagaimana tim mengecek apakah hasil implementasi sesuai dengan rancangan? Apa yang dilakukan kalau ada permintaan perubahan?",
    tujuan: [
      "Memastikan proyek implementasi sesuai (conform) dengan Target Architecture.",
      "Menjalankan fungsi Architecture Governance yang tepat untuk solusi dan untuk Change Request arsitektur yang muncul dari implementasi."
    ],
    input: [
      "Request for Architecture Work dan Capability Assessment",
      "Organizational Model for EA dan Tailored Architecture Framework",
      "Statement of Architecture Work, Architecture Vision, Architecture Repository",
      "Architecture Definition Document dan Architecture Requirements Specification",
      "Architecture Roadmap",
      "Implementation Governance Model",
      "Architecture Contract (standar)",
      "Request for Architecture Work yang muncul di Fase E dan F",
      "Implementation and Migration Plan"
    ],
    aktivitas: [
      "Mengonfirmasi ruang lingkup dan prioritas deployment dengan manajemen pengembangan (14.3.1)",
      "Mengidentifikasi sumber daya dan keahlian untuk deployment (14.3.2)",
      "Mengarahkan pengembangan solusi deployment (14.3.3)",
      "Melakukan Architecture Compliance Review (14.3.4)",
      "Menerapkan operasional bisnis dan TI (14.3.5)",
      "Melakukan post-implementation review dan menutup implementasi (14.3.6)"
    ],
    output: [
      "Architecture Contract yang ditandatangani",
      "Compliance Assessments",
      "Change Requests",
      "Solusi yang sesuai arsitektur sudah berjalan: sistem terimplementasi, Architecture Repository terisi, rekomendasi kepatuhan dan dispensasi, rekomendasi layanan dan metrik kinerja, SLA",
      "Architecture Vision dan Architecture Definition Document yang diperbarui setelah implementasi",
      "Model operasional bisnis dan TI untuk solusi yang diimplementasikan"
    ],
    contoh: {
      intro: "Saat DSTI membangun Portal Beasiswa, tim arsitektur memeriksa hasilnya di setiap tahap.",
      poin: [
        "<b>Architecture Contract:</b> Tim arsitektur dan pengembang DSTI menandatangani kontrak yang mencakup WP-01 sampai WP-09, prinsip P1 sampai P5, dan jadwal pemeriksaan.",
        "<b>Compliance review</b> dilakukan di akhir TA-1, TA-2, dan Target. Contoh checklist: apakah semua pengguna masuk lewat SSO (P2)? Apakah Portal mengambil IPK langsung dari data SIAK (P3)? Apakah dokumen disimpan di storage terenkripsi (P4)? Apakah halaman pendaftaran bisa dipakai di ponsel (P5)?",
        "<b>Hasil review TA-1 (contoh):</b> Hasilnya sesuai rancangan. Tim mengizinkan staf tetap memakai Excel untuk dua program sampai migrasi data di WP-04 selesai.",
        "<b>Change Request (contoh):</b> fakultas meminta formulir wawancara bisa diisi offline. Dicatat sebagai Change Request dan dibawa ke Fase H (di luar cakupan website ini).",
        "<b>Post-implementation review:</b> mengukur KPI Fase A setelah satu semester berjalan (jumlah penerima ganda, lama pencairan, waktu penyusunan laporan donor)."
      ]
    },
    hubungan: "Perubahan setelah implementasi dikelola di Fase H (Architecture Change Management), yang tidak termasuk cakupan panduan ini."
  }
];
