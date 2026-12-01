# TOGAF ADM Navigator

Tugas Pengganti Kuis - Arsitektur Enterprise

Website panduan TOGAF ADM (Preliminary sampai Phase G) berdasarkan TOGAF Standard 9.2,
dengan studio artefak interaktif untuk:

- Phase C - Data Entity / Data Component Catalog
- Phase C - Application Portfolio Catalog
- Phase F - Implementation and Migration Plan

Studi kasus: Sistem Beasiswa, Direktorat Kemahasiswaan Universitas Cendekia Nusantara (UCN) - fiktif.

## Cara menjalankan

Buka `index.html` di browser. Tidak perlu install apa-apa.
Data artefak disimpan di localStorage browser. Tombol "Reset data ke contoh" mengembalikan data contoh.

## Struktur file

- `index.html` - halaman utama (sidebar + konten)
- `style.css` - tampilan
- `js/konten.js` - isi panduan tiap fase dan studi kasus
- `js/contoh.js` - data contoh artefak
- `js/fase-c.js` - tambah/ubah/hapus katalog data dan aplikasi
- `js/fase-f.js` - tambah/ubah/hapus paket kerja, cek dependensi, jadwal
- `js/visual.js` - ikon 3D dan diagram tiap fase (SVG)
- `js/animasi.js` - animasi pembuka: siklus ADM yang berputar
- `img/logo-itb.png` - logo ITB
- `js/app.js` - navigasi fase dan fungsi umum
