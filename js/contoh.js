// data contoh (dipakai pertama kali dan saat tombol Reset ditekan)
// semua mengacu ke studi kasus Sistem Beasiswa UCN

var contohDataEntitas = [
  { id: "DE-01", nama: "Mahasiswa", deskripsi: "NIM, nama, program studi, IPK, SKS, status aktif mahasiswa",
    logis: "Data Induk Mahasiswa", fisik: "Basis data SIAK (dibaca lewat impor CSV, lalu API)", pemilik: "Direktorat Pendidikan", klasifikasi: "Rahasia" },
  { id: "DE-02", nama: "Program Beasiswa", deskripsi: "Nama program, donor, kuota, syarat IPK, periode pendaftaran",
    logis: "Data Program Beasiswa", fisik: "PostgreSQL Portal Beasiswa pada tabel program", pemilik: "Subdit Beasiswa", klasifikasi: "Internal" },
  { id: "DE-03", nama: "Donor dan Perjanjian", deskripsi: "Identitas donor, nilai dana, masa perjanjian, kewajiban laporan",
    logis: "Data Mitra Donor", fisik: "PostgreSQL Portal Beasiswa + arsip PDF perjanjian di file storage DSTI", pemilik: "Subdit Beasiswa", klasifikasi: "Rahasia" },
  { id: "DE-04", nama: "Pendaftaran", deskripsi: "Data isian pendaftar per program, tanggal daftar, status verifikasi",
    logis: "Data Pendaftaran Beasiswa", fisik: "PostgreSQL Portal Beasiswa pada tabel pendaftaran", pemilik: "Subdit Beasiswa", klasifikasi: "Rahasia" },
  { id: "DE-05", nama: "Dokumen Pendukung", deskripsi: "KTM, transkrip, kartu keluarga, slip gaji orang tua, esai (diunggah sekali per semester)",
    logis: "Repositori Dokumen Pendaftar", fisik: "File storage terenkripsi DSTI (sebelumnya Google Drive staf)", pemilik: "Subdit Beasiswa", klasifikasi: "Sangat Rahasia" },
  { id: "DE-06", nama: "Hasil Seleksi", deskripsi: "Nilai berkas dan wawancara dari fakultas, rekomendasi lulus/tidak",
    logis: "Data Seleksi", fisik: "PostgreSQL Portal Beasiswa pada tabel seleksi", pemilik: "Fakultas (Wakil Dekan Kemahasiswaan)", klasifikasi: "Rahasia" },
  { id: "DE-07", nama: "Penerima Beasiswa", deskripsi: "Daftar penerima per program, nomor SK, status aktif penerima",
    logis: "Data Penerima", fisik: "PostgreSQL Portal Beasiswa; dokumen SK di e-Persuratan", pemilik: "Direktur Kemahasiswaan", klasifikasi: "Rahasia" },
  { id: "DE-08", nama: "Pencairan Dana", deskripsi: "Nomor rekening, nominal, tanggal transfer, status pencairan",
    logis: "Data Pembayaran Beasiswa", fisik: "Basis data Sistem Keuangan", pemilik: "Direktorat Keuangan", klasifikasi: "Sangat Rahasia" },
  { id: "DE-09", nama: "Laporan Donor", deskripsi: "Rekap penerima, IPK terbaru, dan penyerapan dana per program",
    logis: "Data Pelaporan", fisik: "View laporan di PostgreSQL Portal Beasiswa (dasbor donor)", pemilik: "Subdit Beasiswa", klasifikasi: "Internal" }
];

var contohAplikasi = [
  { id: "APP-01", nama: "SIAK", logis: "Sistem Informasi Akademik", layanan: "Penyediaan data mahasiswa, IPK, dan status aktif",
    fungsi: ["F3 Verifikasi", "F7 Pemantauan"], status: "Dipertahankan", pemilik: "Direktorat Pendidikan",
    teknologi: "Aplikasi web internal; ekspor CSV (API dirilis Juni 2027)", data: ["DE-01"] },
  { id: "APP-02", nama: "Google Form & Google Drive", logis: "Formulir pendaftaran per program", layanan: "Pengumpulan isian dan berkas pendaftar",
    fungsi: ["F2 Pendaftaran"], status: "Dihentikan", pemilik: "Subdit Beasiswa",
    teknologi: "Google Workspace for Education", data: ["DE-04", "DE-05"] },
  { id: "APP-03", nama: "Excel Staf Beasiswa", logis: "Pengolahan data beasiswa manual", layanan: "Rekap pendaftar, seleksi, dan penerima",
    fungsi: ["F1 Kelola Program", "F4 Seleksi", "F5 Penetapan", "F8 Pelaporan Donor"], status: "Dihentikan", pemilik: "Subdit Beasiswa",
    teknologi: "Microsoft Excel / Google Sheets", data: ["DE-02", "DE-06", "DE-07"] },
  { id: "APP-04", nama: "SiBea (2023)", logis: "Aplikasi beasiswa vendor lama", layanan: "Pendaftaran untuk 2 program",
    fungsi: ["F2 Pendaftaran"], status: "Dihentikan", pemilik: "DSTI (hosting)",
    teknologi: "PHP buatan vendor, tanpa SSO, tidak terhubung SIAK", data: ["DE-04", "DE-07"] },
  { id: "APP-05", nama: "Portal Beasiswa UCN", logis: "Aplikasi Manajemen Beasiswa", layanan: "Satu pintu pendaftaran, seleksi, penetapan, pemantauan, dan laporan donor",
    fungsi: ["F1 Kelola Program", "F2 Pendaftaran", "F3 Verifikasi", "F4 Seleksi", "F5 Penetapan", "F7 Pemantauan", "F8 Pelaporan Donor"], status: "Baru", pemilik: "Subdit Beasiswa (dikembangkan DSTI)",
    teknologi: "Laravel 10 + PostgreSQL 15 di VM DSTI", data: ["DE-02", "DE-03", "DE-04", "DE-05", "DE-06", "DE-07", "DE-09"] },
  { id: "APP-06", nama: "Sistem Keuangan", logis: "Sistem Pembayaran", layanan: "Transfer dana beasiswa ke rekening mahasiswa",
    fungsi: ["F6 Pencairan"], status: "Dikembangkan", pemilik: "Direktorat Keuangan",
    teknologi: "Aplikasi keuangan internal + impor file via SFTP", data: ["DE-08"] },
  { id: "APP-07", nama: "e-Persuratan", logis: "Sistem Persuratan Elektronik", layanan: "Penerbitan SK penerima beasiswa",
    fungsi: ["F5 Penetapan"], status: "Dipertahankan", pemilik: "Sekretariat Direktorat",
    teknologi: "Aplikasi web internal", data: ["DE-07"] },
  { id: "APP-08", nama: "SSO UCN", logis: "Layanan Identitas dan Autentikasi", layanan: "Login tunggal untuk mahasiswa, staf, dan fakultas",
    fungsi: ["F2 Pendaftaran", "F4 Seleksi"], status: "Dipertahankan", pemilik: "DSTI",
    teknologi: "SSO kampus", data: [] }
];

var contohStrategi = "Proyek dikerjakan bertahap dari Januari sampai Desember 2027. " +
  "Tim menyiapkan server dan SSO terlebih dahulu, lalu membangun modul pendaftaran agar siap dipakai saat beasiswa semester ganjil dibuka pada Juli 2027. " +
  "Integrasi SIAK dimulai dengan impor CSV terjadwal dan diganti API setelah DSTI merilisnya. " +
  "Staf berhenti memakai Google Form, Excel, dan SiBea setelah data dipindahkan dan pelatihan selesai. " +
  "DSTI membangun Portal bersama mahasiswa magang karena pengadaan butuh tiga sampai empat bulan. Pilihan ini mengikuti prinsip P1.";

var contohPaketKerja = [
  { id: "WP-01", nama: "Fondasi platform dan SSO", deskripsi: "Siapkan VM aplikasi dan basis data, file storage terenkripsi, dan login SSO untuk Portal",
    aplikasi: "APP-05", ta: "TA-1", urutan: 1, mulai: 1, selesai: 2, dependensi: [], nilai: "Tinggi", risiko: "Antrean DSTI penuh", biaya: 60, pic: "DSTI" },
  { id: "WP-02", nama: "Modul kelola program dan pendaftaran", deskripsi: "Staf mencatat program sesuai perjanjian donor. Mahasiswa mendaftar dan cukup mengunggah dokumen sekali per semester.",
    aplikasi: "APP-05", ta: "TA-1", urutan: 2, mulai: 3, selesai: 5, dependensi: ["WP-01"], nilai: "Tinggi", risiko: "Syarat tiap donor berbeda-beda", biaya: 180, pic: "DSTI + Subdit Beasiswa" },
  { id: "WP-03", nama: "Impor data mahasiswa dari SIAK (CSV)", deskripsi: "Job terjadwal mengimpor IPK dan status aktif dari file CSV SIAK (solusi sementara)",
    aplikasi: "APP-01", ta: "TA-1", urutan: 3, mulai: 3, selesai: 4, dependensi: ["WP-01"], nilai: "Sedang", risiko: "Format CSV berubah", biaya: 40, pic: "DSTI + Direktorat Pendidikan" },
  { id: "WP-04", nama: "Migrasi data SiBea dan Excel lama", deskripsi: "Pindahkan data penerima lama dari SiBea dan Excel staf ke Portal",
    aplikasi: "APP-04", ta: "TA-1", urutan: 4, mulai: 6, selesai: 7, dependensi: ["WP-02"], nilai: "Sedang", risiko: "Data lama tidak lengkap / NIM salah ketik", biaya: 50, pic: "Subdit Beasiswa + magang" },
  { id: "WP-05", nama: "Modul seleksi, penetapan, dan cek penerima ganda", deskripsi: "Fakultas menilai calon di Portal. Sistem menolak penerima ganda sebelum SK diterbitkan.",
    aplikasi: "APP-05", ta: "TA-2", urutan: 5, mulai: 6, selesai: 8, dependensi: ["WP-02", "WP-03"], nilai: "Tinggi", risiko: "Fakultas belum terbiasa", biaya: 150, pic: "DSTI + Wakil Dekan Kemahasiswaan" },
  { id: "WP-06", nama: "Integrasi API SIAK", deskripsi: "Ganti impor CSV dengan REST API data mahasiswa (dependensi eksternal: rilis API SIAK oleh DSTI, Juni 2027)",
    aplikasi: "APP-01", ta: "TA-2", urutan: 6, mulai: 7, selesai: 8, dependensi: ["WP-03"], nilai: "Sedang", risiko: "API SIAK terlambat rilis", biaya: 50, pic: "DSTI" },
  { id: "WP-07", nama: "Integrasi Sistem Keuangan", deskripsi: "Portal mengirim file pencairan ke Sistem Keuangan lewat SFTP, rekening tidak diketik ulang",
    aplikasi: "APP-06", ta: "TA-2", urutan: 7, mulai: 9, selesai: 10, dependensi: ["WP-05"], nilai: "Tinggi", risiko: "Aturan keamanan Direktorat Keuangan", biaya: 80, pic: "DSTI + Direktorat Keuangan" },
  { id: "WP-08", nama: "Dasbor dan laporan donor daring", deskripsi: "Donor melihat laporan penerima dan penyerapan dana programnya sendiri",
    aplikasi: "APP-05", ta: "Target", urutan: 8, mulai: 11, selesai: 11, dependensi: ["WP-07"], nilai: "Sedang", risiko: "Hak akses donor harus dibatasi (UU PDP)", biaya: 70, pic: "DSTI + Subdit Beasiswa" },
  { id: "WP-09", nama: "Pelatihan dan penghentian aplikasi lama", deskripsi: "Latih staf dan fakultas, lalu hentikan penggunaan Google Form, Excel staf, dan server SiBea.",
    aplikasi: "APP-02", ta: "Target", urutan: 9, mulai: 12, selesai: 12, dependensi: ["WP-04", "WP-08"], nilai: "Sedang", risiko: "Staf kembali ke cara lama", biaya: 40, pic: "Subdit Beasiswa + DSTI" }
];
