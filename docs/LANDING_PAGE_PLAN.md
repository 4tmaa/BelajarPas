# Rencana Landing Page — BelajarPas (Deliverable 3B)

Dokumen ini merancang struktur, pesan, alur pengunjung, dan panduan tampilan mobile untuk landing page **BelajarPas — Kuis Gaya Belajar** sebelum masuk ke tahap implementasi.

## 1. Judul (Headline & Subheadline)
- **Headline Utama:** *Belajar Lebih Masuk, Bukan Sekadar Lebih Lama.*
- **Subheadline:** *Cari tahu apakah kamu tipe Visual, Auditori, atau Kinestetik lewat 8 pertanyaan singkat—gratis, tanpa daftar akun, langsung dapat tips belajar yang pas buat anak SMA dan mahasiswa.*
- **Teks Pendukung Singkat (Micro-copy):** *±2 menit selesai • 8 soal santai • Langsung keluar hasil*

## 2. Masalah (Pain Points)
Menyentuh pengalaman sehari-hari siswa SMA dan mahasiswa:
1. **Sudah belajar berjam-jam tapi cepat lupa** — membaca catatan berulang kali ternyata tidak selalu cocok untuk semua orang.
2. **Ikut-ikutan cara belajar teman tapi malah makin bingung** — teman cocok pakai mind map, belum tentu kamu cocok dengan cara yang sama.
3. **Kewalahan menjelang UTS/UAS atau UTBK** — waktu mepet, tapi belum tahu metode belajar mana yang paling efisien.

## 3. Manfaat (Value Proposition)
Apa yang langsung didapat pengunjung setelah mengikuti kuis BelajarPas:
1. **Kenali gaya belajarmu dengan jelas:** Tahu kecenderungan dominanmu—Visual, Auditori, atau Kinestetik—beserta rincian skornya.
2. **Tips praktis siap pakai:** Bukan teori panjang, melainkan 4 langkah konkret yang bisa langsung dipakai saat belajar malam ini.
3. **Cepat dan tanpa ribet:** Hanya 8 pertanyaan situasional, tanpa perlu membuat akun atau login.

## 4. Cara Kerja (3 Langkah)
1. **Jawab 8 Pertanyaan Singkat** — Pilih jawaban yang paling menggambarkan kebiasaan belajarmu sehari-hari.
2. **Isi Nama & Email** — Masukkan nama dan email kamu untuk membuka hasil kuis gaya belajarmu.
3. **Terima Hasil & Tips Belajar** — Lihat gaya belajar dominanmu, rincian skor, dan tips ringkas yang langsung bisa dipakai belajar.

## 5. Tombol ke Kuis (CTA Strategy)
- **Label CTA Utama:** `Mulai Kuis Sekarang` (mengarah langsung ke `/kuis`).
- **Penempatan CTA:**
  1. **Navbar atas (kanan):** Tombol ringkas `Mulai Kuis` agar selalu mudah dijangkau tanpa menu burger.
  2. **Hero Section (Above the Fold):** Tombol primer besar full-width di HP (berdampingan dengan kartu pratinjau mockup kuis di desktop).
  3. **Bawah Pratinjau 3 Gaya Belajar:** Tombol penutup `Mulai Kuis Sekarang` agar pengunjung yang sudah membaca seluruh halaman bisa langsung masuk ke kuis tanpa harus scroll balik ke atas.

## 6. Alur Pengunjung (Visitor Flow)
1. **Hero (`/`)** → Pengunjung melihat wordmark **BelajarPas** tanpa navbar berat, headline singkat *"Temukan Cara Belajarmu!"*, tombol 3D taktil `Mulai Kuis Sekarang`, tautan `Lihat Cara Kerja`, serta ilustrasi 2D pelajar.
2. **Masalah (`#masalah`)** → Pengunjung merasa relate dengan 3 kendala belajar harian sekaligus dapat langsung mencoba mockup HP interaktif yang menampilkan pratinjau desain `/kuis`.
3. **Manfaat (`#manfaat`)** → Pengunjung melihat 3 nilai utama yang langsung didapat (Peta Skor Lengkap, 4 Tips Siap Pakai, Cepat Tanpa Login) dalam tata letak editorial terbuka tanpa card.
4. **Pratinjau 3 Gaya Belajar (`#gaya-belajar`)** → Pengunjung mengenal wujud 3 hasil gaya belajar (Visual, Auditori, Kinestetik) melalui ilustrasi 3D melayang dengan 1 baris ciri singkat.
5. **Cara Kerja (`#cara-kerja`)** → Pengunjung melihat 4 langkah sederhana dalam callout tipografi tanpa kotak yang mengapit ilustrasi bola lampu puzzle.
6. **Banner CTA Penutup (`#mulai`) → Kuis (`/kuis`)** → Pengunjung yang sudah membaca seluruh alur langsung terdorong menekan tombol kuning 3D `Mulai Kuis Sekarang` untuk memulai 8 soal, mengisi nama & email, dan menerima hasil + tips.

## 7. Catatan Tampilan di HP (Mobile Experience Notes)
Karena mayoritas siswa SMA dan mahasiswa membuka tautan dari smartphone, desain mengutamakan **mobile-first (360px–430px)**:
- **Above the fold yang fokus:** Pada layar HP, judul utama, subjudul singkat, dan tombol `Mulai Kuis Sekarang` harus langsung terlihat tanpa perlu scroll.
- **Layout satu kolom penuh:** Seluruh kartu masalah, manfaat, dan langkah cara kerja disusun vertikal 1 kolom dengan jarak antar elemen lega agar nyaman dibaca sambil menggulir dengan satu tangan.
- **Target sentuh ramah jempol:** Semua tombol CTA dan kartu pilihan jawaban kuis memiliki tinggi minimal `48px` (di atas standar minimum `44px`) dengan lebar penuh (`width: 100%`) di layar mobile.
- **Tipografi nyaman dibaca:** Ukuran teks isi minimal `16px` untuk menghindari auto-zoom pada input di iOS Safari dan menjaga keterbacaan.
- **Navbar ringkas:** Hanya menampilkan logo **BelajarPas** di kiri dan 1 tombol `Mulai Kuis` di kanan (tanpa hamburger menu yang tidak perlu) agar layar tetap bersih.
- **Tanpa horizontal scroll:** Semua kontainer menggunakan lebar fleksibel (`max-width`, `padding` konsisten) sehingga tidak ada elemen yang meluber di layar 360px.
