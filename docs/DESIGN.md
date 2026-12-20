# BelajarPas Design System

Dokumen ini mendefinisikan arah visual, palet warna, tipografi, struktur halaman, dan aturan komponen untuk BelajarPas. Arah desain terinspirasi dari Dribbble LearnFun Trivia Quiz Landing Page V2 yang bersih, cerah, ramah, dan fokus pada keterbacaan bagi siswa SMA dan mahasiswa Indonesia.

## 1. Prinsip Visual

- **Kanvas Bersih & Terang:** Latar utama menggunakan putih bersih (`#FFFFFF`) dengan aksen ungu cerah dan kuning hangat agar terasa energik namun tetap nyaman dibaca.
- **Ramah & Terstruktur:** Setiap section memiliki satu fokus yang jelas, jarak napas yang lega, dan hierarki informasi yang mudah dipindai dalam hitungan detik.
- **Kontras WCAG AA:** Semua kombinasi teks dan latar belakang pada kartu, tombol, dan node diagram wajib memenuhi rasio kontras minimal 4.5:1 untuk teks normal.
- **Tanpa Hiasan Berlebihan:** Hindari teks fiktif, angka statistik tanpa sumber, dan kata kunci AI generik.

## 2. Palet Warna

### Warna Utama
- **Canvas Putih:** `#FFFFFF` (latar belakang halaman utama dan header)
- **Ungu Utama (Primary Accent):** `#7C3AED` (tombol CTA utama, aksen aktif, dan latar footer penuh)
- **Ungu Hover:** `#6D28D9` (status hover untuk tombol dan tautan ungu)
- **Lavender Pastel:** `#F5EEFC` (latar lembut untuk section sorotan atau kartu sekunder)
- **Kuning Cerah:** `#FACC15` (aksen sorotan, lencana, atau tombol kontras di atas ungu)

### Warna Pastel Kartu & Node Diagram (4 Nada)
Digunakan pada kartu gaya belajar, node diagram cara kerja, dan elemen kategori dengan pasangan latar dan teks berstandar WCAG AA:
- **Blue:** Latar `#E0F2FE`, Teks `#0C4A6E`
- **Purple:** Latar `#EDE9FE`, Teks `#4C1D95`
- **Mint:** Latar `#D1FAE5`, Teks `#064E3B`
- **Yellow:** Latar `#FEF3C7`, Teks `#78350F`

## 3. Tipografi

- **Font Utama:** `Plus Jakarta Sans` (Google Fonts) untuk seluruh heading, subheading, body, dan label tombol.
- **Hierarki:**
  - Headline Hero: tebal (`700`), ringkas, maksimal 1 baris pendek pada desktop.
  - Subheadline Hero: reguler (`400`), maksimal 2 baris pendek (sekitar 12-14 kata).
  - Judul Section: `700`, jelas dan langsung ke inti.
  - Body Copy: `400` atau `500`, ukuran nyaman dibaca (`16px` ke atas) dengan tinggi baris lega.

## 4. Struktur Halaman Landing

1. **Header Putih Bersih:**
   - Logo/brand `BelajarPas` di kiri, tombol CTA `Mulai Kuis` di kanan.
   - Tidak ada menu navigasi yang padat agar fokus pengguna tetap mengarah ke kuis.
2. **Hero 2 Kolom:**
   - Kolom kiri: Headline singkat, subheadline maksimal 2 baris, tombol primer (`Mulai Kuis`), dan tautan sekunder (`Lihat 3 Gaya Belajar`).
   - Kolom kanan: Ilustrasi pelajar SMA/mahasiswa yang semangat belajar (`/images/hero-students.jpg`, 1152x864).
3. **Section Masalah + Phone Mockup Interaktif (`#masalah`):**
   - Kolom kiri: 3 poin kendala belajar yang dekat dengan keseharian siswa SMA dan mahasiswa.
   - Kolom kanan: Mockup ponsel interaktif berisi pratinjau soal kuis (`Soal 3 dari 8`) dengan 3 opsi (`Visual`, `Auditori`, `Kinestetik`) yang menampilkan umpan balik singkat saat dipilih.
4. **Section 3 Gaya Belajar (`#gaya-belajar`):**
   - Menampilkan 3 kartu sejajar untuk `Visual`, `Auditori`, dan `Kinestetik`.
   - Setiap kartu menampilkan ilustrasi 3D (`/images/style-visual-3d.jpg`, `/images/style-auditori-3d.jpg`, `/images/style-kinestetik-3d.jpg` berukuran 1024x1024), nama gaya, tagline singkat, dan ringkasan 1-2 kalimat.
5. **Banner CTA:**
   - Blok ajakan singkat dengan latar lembut/kontras untuk mengarahkan pengguna ke `/kuis`.
6. **Section Cara Kerja (`#cara-kerja`):**
   - Diagram 4 node bernomor (`1` sampai `4`) dengan 4 warna pastel (`blue`, `purple`, `mint`, `yellow`) yang mengelilingi ilustrasi tengah (`/images/lightbulb-puzzle.jpg`, 1024x1024).
7. **Footer Ungu Penuh (Full-Bleed):**
   - Latar penuh `#7C3AED` dengan teks putih kontras tinggi.
   - Memuat nama brand, deskripsi 1 kalimat, 3 tautan anchor (`Masalah`, `Gaya Belajar`, `Cara Kerja`), tombol CTA, dan hak cipta.

## 5. Aturan Penulisan Copy

- Gunakan sapaan **kamu** yang santai, akrab, dan natural.
- Dilarang menggunakan em dash (`—`). Gunakan koma, titik, atau tanda hubung biasa jika diperlukan.
- Dilarang menulis angka statistik atau klaim fiktif.
