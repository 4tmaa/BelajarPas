# PRD — BelajarPas (Kuis Gaya Belajar)

## 1. Ringkasan Produk
**BelajarPas** adalah aplikasi web mini fiktif berupa kuis interaktif untuk membantu siswa SMA dan mahasiswa mengenali gaya belajar dominan mereka (**Visual**, **Auditori**, atau **Kinestetik**) dalam waktu singkat, lengkap dengan tips belajar praktis.

Produk ini dirancang sebagai satu website terpadu yang menggabungkan:
- **Landing Page (`/`)** untuk memperkenalkan masalah, manfaat, dan cara kerja produk (Deliverable **3B+**).
- **Aplikasi Mini Kuis (`/kuis`)** berisi 8 pertanyaan, formulir nama & email dummy, serta halaman hasil + tips (Deliverable **3A**).

## 2. Tujuan & Prinsip Pengembangan
- Menyajikan pengalaman pengguna yang jelas, ringan, cepat, dan ramah perangkat seluler (*mobile-first*).
- Memenuhi seluruh kebutuhan brief tanpa over-engineering: **tanpa login, tanpa database, tanpa backend penyimpanan data**.
- Mendokumentasikan proses perancangan, penggunaan AI, serta prompt utama secara rapi untuk kebutuhan evaluasi.

## 3. Target Pengguna & Gaya Bahasa
- **Segmen utama:** Siswa SMA (kelas 10–12) dan mahasiswa (S1/D3/D4) di Indonesia.
- **Konteks penggunaan:** Mayoritas mengakses melalui smartphone saat mencari cara belajar yang lebih efektif menjelang ujian, tugas besar, atau semester baru.
- **Kebutuhan utama:** Kuis yang cepat (di bawah 2 menit), bahasa yang santai dan mudah dipahami, serta tips yang langsung bisa dipraktikkan hari itu juga.
- **Gaya bahasa (Tone):** Santai dan akrab menggunakan sapaan **"kamu"**, relatable dengan keseharian siswa SMA dan mahasiswa, namun tetap rapi dan jelas (tidak berlebihan/alay).

## 4. Ruang Lingkup (Scope)

### In-Scope
1. **Landing Page (`/`)**: Hero dengan judul & CTA, bagian masalah, manfaat, cara kerja 3 langkah, pratinjau 3 gaya belajar, dan CTA penutup.
2. **Kuis 8 Pertanyaan (`/kuis`)**:
   - Satu pertanyaan per layar agar fokus di HP.
   - Progress indicator (misal: `Pertanyaan 3 dari 8` + progress bar).
   - 3 pilihan jawaban per soal (masing-masing memetakan ke Visual, Auditori, atau Kinestetik; urutan opsi diacak secara deterministik agar tidak mudah ditebak).
   - Tombol **Sebelumnya** dan **Lanjut** (pada soal ke-8 menjadi **Lanjut ke Hasil**) agar pengguna mudah mengecek atau mengubah jawaban.
3. **Formulir Nama & Email (Dummy — Tampil seperti Produk Asli)**:
   - Muncul setelah pertanyaan ke-8 dijawab, tepat sebelum hasil ditampilkan.
   - Input **Nama** dan **Email** dengan validasi standar di sisi klien (nama wajib diisi, email wajib sesuai format valid seperti `nama@domain.com`).
   - Di antarmuka (UI), form ditampilkan layaknya produk sungguhan **tanpa label "dummy" atau "simulasi"**; penjelasan bahwa tidak ada penyimpanan data cukup tercantum di dokumentasi proyek.
4. **Halaman Hasil & Tips Singkat**:
   - Menampilkan gaya belajar dominan (**Visual**, **Auditori**, atau **Kinestetik**) beserta ringkasan karakter belajarnya.
   - Menampilkan **rincian/bar distribusi skor** untuk ketiga gaya belajar (Visual, Auditori, dan Kinestetik).
   - Jika terjadi skor seri, tetap menampilkan 1 gaya belajar dominan (berdasarkan soal inti) disertai catatan gaya belajar kombinasi/pendamping.
   - Menampilkan 4 tips belajar singkat yang langsung bisa dipraktikkan.
   - Menyediakan tautan/tombol kembali ke beranda atau mengerjakan ulang kuis jika diperlukan.

### Out-of-Scope
- Autentikasi / akun pengguna / login.
- Database, API backend, atau pengiriman email sungguhan.
- Analitik pelacakan pihak ketiga yang menyimpan data pribadi.
- Fitur berbayar atau dashboard admin.

## 5. Alur Pengguna (User Flow)
```mermaid
flowchart LR
    A["Landing Page (/)"] -->|"Klik Mulai Kuis"| B["Kuis: Soal 1 s.d. 8 (/kuis)"]
    B -->|"Selesai Soal 8"| C["Form Dummy: Nama & Email"]
    C -->|"Submit Valid"| D["Hasil Gaya Belajar + Tips"]
    D -->|"Ulangi Kuis"| B
    D -->|"Kembali ke Beranda"| A
```

## 6. Spesifikasi Kuis & Logika Skoring

### Struktur 8 Pertanyaan
Setiap pertanyaan menggambarkan situasi belajar nyata bagi siswa SMA dan mahasiswa:
1. Cara paling cepat memahami materi baru di kelas/kuliah.
2. Kebiasaan saat mencatat materi penting.
3. Cara mempersiapkan diri menjelang ujian.
4. Respons saat kesulitan memahami konsep yang rumit.
5. Lingkungan belajar yang paling membuat fokus.
6. Cara mengingat istilah, rumus, atau definisi baru.
7. Preferensi saat belajar kelompok atau mengerjakan tugas.
8. Cara paling efektif mengulang materi sebelum presentasi/kuis.

### Aturan Skoring
- Setiap jawaban menambah `+1` pada kategori terkait (`visual`, `auditori`, atau `kinestetik`).
- Total skor selalu berjumlah `8`.
- **Penentuan hasil utama:** Kategori dengan skor tertinggi.
- **Aturan seri (tie-breaker):** Karena total soal 8, kombinasi seri yang mungkin terjadi adalah `4-4-0` atau `3-3-2`. Jika terjadi seri, sistem menentukan pemenang utama berdasarkan bobot jawaban pada soal inti (Soal #1: memahami materi baru dan Soal #3: persiapan ujian), sekaligus menampilkan catatan bahwa pengguna memiliki **gaya belajar kombinasi** dengan kategori kedua yang nilainya sama.

## 7. Pemetaan Deliverable Tugas
| Deliverable | Sifat | Bukti Output |
|---|---|---|
| **3A. Aplikasi Mini** | Tugas utama | Route `/kuis` (8 soal, form dummy nama/email, hasil + tips), tautan demo live, 2–3 tangkapan layar, serta `docs/PROMPT_LOG.md`. |
| **3B. Rencana Landing Page** | Tugas utama | Dokumen `docs/LANDING_PAGE_PLAN.md` (judul, masalah, manfaat, cara kerja, tombol ke kuis, alur pengunjung, catatan tampilan HP). |
| **3B+. Landing Page Aktif** | Opsional (Nilai plus) | Route `/` pada website Next.js yang sama, terhubung langsung ke `/kuis`. |

## 8. Kriteria Keberhasilan (Acceptance Criteria)
- Pengunjung dapat menyelesaikan alur lengkap dari `/` sampai halaman hasil tanpa error di desktop maupun mobile (lebar 360px).
- Tidak ada horizontal overflow pada layar 360px.
- Form nama & email memvalidasi input kosong/format email tidak valid dan menampilkan pesan error yang ramah.
- Hasil selalu konsisten dengan jawaban yang dipilih, termasuk saat terjadi skor seri.
- Build produksi Next.js (`npm run build`) dan linting (`npm run lint`) lulus tanpa error.
