# ComicLingo v2

ComicLingo v2 adalah versi perbaikan dari proyek statis ComicLingo. Proyek ini tetap ringan (HTML/CSS/JS murni, tanpa framework) dengan fokus pada perapihan UI, kejelasan konten, dan alur demo yang bisa dicoba langsung di browser.

## Isi proyek

- `index.html` - halaman utama (beranda)
- `pricing.html` - halaman harga
- `guides.html` - halaman panduan
- `docs.html` - halaman dokumentasi
- `login.html` - halaman masuk (simulasi)
- `workspace.html` - dashboard workspace (simulasi, perlu login)
- `editor.html` - halaman editor kanvas (simulasi, perlu login)
- `cara-penggunaan.html` - halaman langkah penggunaan ComicLingo
- `style.css` - gaya global bersama
- `script.js` - interaksi global bersama
- `README.md` - dokumentasi proyek

## Yang diperbaiki di v2

- **Navbar dirapikan**: struktur lebih konsisten (logo, menu, tombol aksi), perilaku mobile lebih stabil, dan state aktif halaman lebih jelas.
- **Hierarki section diperjelas**: spacing, heading, dan layout dibuat lebih rapi agar halaman utama lebih mudah dipindai.
- **Konten lebih tajam**: copywriting utama difokuskan pada masalah nyata scanlation (terjemahan, pembersihan, typeset, QA).
- **Halaman harga lebih mudah dipahami**: pemilihan paket Comic PRO dibuat interaktif, harga utama ikut berubah, dan label paket lebih jelas.
- **Dokumentasi & panduan disederhanakan**: struktur informasi lebih ringkas dan konsisten.
- **Simulasi login & workspace**: alur demo ringan tanpa backend untuk menunjukkan pengalaman masuk ke dashboard.
- **Halaman editor (simulasi)**: kanvas editor dengan sidebar halaman, toolbar aksi, dan panel properti/lapisan/penyembuh/stiker yang bisa diinteraksikan.
- **Halaman cara penggunaan**: panduan 6 langkah dari impor chapter sampai ekspor.

## Alur demo

1. Buka `index.html`.
2. Klik **Coba Gratis** atau **Masuk**.
3. Di `login.html`, masukkan email apa pun (format email valid), lalu klik **Masuk**.
4. Anda diarahkan ke `workspace.html` (simulasi dashboard).
5. Di `workspace.html`, klik **Buka Editor** pada salah satu proyek untuk membuka `editor.html`.
6. Di `editor.html`, coba klik halaman di sidebar, ganti tab panel kanan, dan klik tombol toolbar (aksi menampilkan notifikasi simulasi).
7. Buka `cara-penggunaan.html` dari menu atau tombol untuk melihat langkah lengkap.
8. Klik **Logout** untuk keluar. Setelah logout, akses `workspace.html`/`editor.html` akan diarahkan kembali ke `login.html`.

> Catatan: ini hanya simulasi front-end. Tidak ada autentikasi atau backend nyata. Status login disimpan di `localStorage` browser dengan key `comiclingo_user`. Halaman editor adalah simulasi UI (tombol toolbar menampilkan toast, bukan memproses gambar).

## Cara menjalankan

Tidak perlu instalasi.

1. Pastikan semua file berada dalam satu folder yang sama.
2. Buka `index.html` langsung di browser (double-click), atau gunakan Live Server/localhost sederhana.

## Daftar perubahan v2

- Menambah `login.html`, `workspace.html`, `editor.html`, dan `cara-penggunaan.html`.
- Menambah sistem simulasi login berbasis `localStorage` (tanpa backend).
- Memperbaiki navbar (desktop & mobile) dan konsistensi tautan antar halaman.
- Merapikan section hero, fitur, cara kerja, perbandingan, testimoni, FAQ, dan CTA.
- Memperbaiki interaksi pricing (selector paket + update harga tampil).
- Menambah toast/notifikasi ringan untuk tombol placeholder.
- Merapikan gaya form, card workspace, editor, langkah penggunaan, footer, dan responsivitas.
- Menjaga struktur statis agar mudah diedit dan di-host di mana saja.

## Catatan

- Proyek ini front-end statis (demo). Fitur seperti login nyata, impor file, editor kanvas, terjemahan, inpainting, dan ekspor belum terhubung ke backend.
- Tombol/fitur yang belum aktif menampilkan notifikasi "Fitur dalam pengembangan" atau pesan simulasi.
- Terjemahan pada produk ditujukan melalui API cloud (Gemini, OpenAI, OpenRouter, OpenCode Go, DeepL).
- Aset visual editor di halaman beranda/editor adalah mockup CSS/SVG sederhana, bukan screenshot produk nyata.
