# Dokumentasi Prompt Utama, Langkah & Tools — BelajarPas

Dokumen ini mencatat seluruh **prompt utama** dari pembuat proyek, langkah pengerjaan secara kronologis, serta tools yang digunakan, untuk memenuhi kebutuhan dokumentasi pada **Deliverable 3A**.

## Tools yang Digunakan
- **AI Coding Assistant:** Antigravity (Google DeepMind)
- **Framework & Bahasa:** Next.js (App Router), React, TypeScript, Vanilla CSS (CSS Modules)
- **Hosting / Demo (Rencana):** Vercel

---

## Log Prompt Utama & Langkah Pengerjaan

### Tahap 1 — Pemahaman Brief & Penentuan Strategi Arsitektur
- **Prompt Utama #1 (Brief Produk):**
  > "Bayangkan tim sudah memutuskan sebuah produk digital fiktif, lalu meminta Anda membuat aplikasi sederhananya, plus merancang landing page-nya. Ide produknya sudah ada. Pakai bantuan AI atau tools vibe coding bila perlu. Produk fiktifnya bernama BelajarPas — Kuis Gaya Belajar. (...) Pengguna menjawab 8 pertanyaan, lalu mendapat hasil gaya belajar: visual, auditori, atau kinestetik, beserta tips singkat. Sebelum hasil itu muncul, pengguna mengisi nama dan email. Isian ini cukup bersifat dummy. Tidak perlu penyimpanan data yang sebenarnya, tidak perlu login, dan tidak perlu basis data. Target penggunanya adalah siswa SMA dan mahasiswa. (...) dipelajari dulu, kemudian ingat untuk mendokumentasikan prompt utama saya nantinya."
- **Prompt Utama #2 (Diskusi Struktur & Stack):**
  > "sebelum menjawab pertanyaan anda. kan ada 2 tugas, sebaiknya dibuat jadi satu website? dan jika iya menggunakan framewrok/bahasa apa?"
- **Keputusan yang Dihasilkan:**
  - Menggabungkan Landing Page (3B+) dan Aplikasi Mini Kuis (3A) menjadi satu website Next.js + TypeScript agar alur pengunjung (`/ -> /kuis`) utuh dalam satu tautan demo.

### Tahap 2 — Penyusunan PRD & Dokumen Turunan (Sebelum Coding)
- **Prompt Utama #3 (Inisiasi Dokumentasi Awal):**
  > "oke karena satu website dan menggunakan next js. buat di folder 'C:\Projek Web\Next JS\BelajarPas' jangan langsung ekskusi dulu. langkah awal kita wajib buat prd dulu, dan anakanya seperti desain, securty, dll"
- **Output yang Dihasilkan:**
  - `docs/PRD.md` — Spesifikasi produk, target pengguna, alur, 8 pertanyaan, logika skoring & tie-breaker.
  - `docs/LANDING_PAGE_PLAN.md` — Rencana lengkap Landing Page (Deliverable 3B).
  - `docs/DESIGN.md` — Design system, palet warna WCAG AA, tipografi, komponen, aksesibilitas.
  - `docs/ARCHITECTURE_SECURITY.md` — Struktur Next.js, state client-side, privasi zero-persistence, validasi input, dan HTTP security headers.
  - `docs/PROMPT_LOG.md` — Catatan prompt utama dan langkah pengerjaan (dokumen ini).

- **Prompt Utama #4 (Penyelarasan PRD):**
  > "saya belum meninjaunya, kita mulai dari prd dulu agar sesuai arahan saya. berikan beberapa pertanyaan yang anda butuhkan secara langkap"
- **Keputusan PRD yang Disepakati:**
  - Tone bahasa: santai & akrab ("kamu", relatable untuk SMA & mahasiswa, tetap rapi).
  - Alur kuis: 1 soal per layar dengan tombol Sebelumnya & Lanjut.
  - Tie-breaker skor seri: pilih 1 gaya dominan (via soal inti) + catatan gaya kombinasi/pendamping.
  - Halaman hasil: fokus pada gaya belajar dominan, rincian/bar distribusi skor 3 kategori, dan tips singkat.
  - Form nama & email: tampil seperti produk asli tanpa label dummy di UI, dengan validasi standar (nama wajib diisi, email format valid).

- **Prompt Utama #5 (Penyelarasan Desain & Rencana Landing Page):**
  > "prd done. lanjut ke selanjutnya"
- **Keputusan Desain & Landing Page (3B) yang Disepakati:**
  - Nuansa visual: Edtech cerah & playful (warna hidup & energik untuk SMA/mahasiswa, tetap kontras WCAG AA).
  - Styling: Vanilla CSS + CSS Modules dengan design tokens.
  - Struktur Landing Page: Hero (dengan kartu pratinjau mockup kuis berbasis UI), Masalah, Manfaat, Cara Kerja (3 langkah), dan Pratinjau singkat 3 Gaya Belajar (Visual, Auditori, Kinestetik).
  - Tampilan HP: Navbar ringkas (logo kiri + tombol Mulai Kuis kanan, tanpa burger menu) + tombol CTA full-width ramah jempol.

- **Prompt Utama #6 (Penyelarasan Arsitektur & Keamanan):**
  > "desain sudah, lanjut ke security"
- **Keputusan Arsitektur & Keamanan yang Disepakati:**
  - Progres jawaban 8 soal disimpan sementara di `sessionStorage` dengan validasi whitelist (otomatis hilang saat tab ditutup), sementara **nama & email tidak pernah disimpan** di storage mana pun (zero PII persistence).
  - HTTP Security Headers ketat di `next.config.ts`: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, dan `Content-Security-Policy` dasar.
  - Unit test otomatis ringan menggunakan Node.js test runner bawaan (`node --test`) untuk logika skoring, tie-breaker, dan validasi form.

### Tahap 5 — Eksekusi Landing Page (Multi-Agent Hierarkis)
- **Prompt Utama #7 (Orkestrasi Agent Pembuatan Landing Page):**
  > "sekarang mulai dari pembuatan landing page dulu sampai saya oke baru lanjut ke aplikasi mini nya. di landing page buat satu agent khusus yang memimpin jalanya projek dan membagi ke beberapa agent induk seperti ui, ux, dan lainya. diagent induk dia mendapatkan perintah terperinci dari agent leader dan fungsi indux ini membagi nya menjadi beberapa pecahan task yang dikerjakan oleh agent anakan induknya. masing masing agent dari leader hingga anakanya jangan menggunakan model dan effort yang sama, gunakan model dan effort yang paling pas dan optimal untuk masing masing pekerjaan agentnya. agar bisa menghemat token tentunya"
- **Arsitektur Hierarki Agent & Pemilihan Model:**
  - **Tier 1 — Agent Leader (`landing-leader`)** — `Gemini Neon (High)`: Memimpin proyek Landing Page, membagi instruksi terperinci ke 3 Agent Induk, dan melakukan integrasi + verifikasi akhir.
  - **Tier 2 — Agent Induk:**
    - `arch-security-lead` — `Gemini Carbon (Medium)`: Mengelola scaffold Next.js, konfigurasi security headers, layout & design tokens.
    - `ux-content-lead` — `Gemini Neon (Medium)`: Mengelola copywriting bahasa Indonesia (tone santai & akrab), struktur data konten, serta shell navigasi (Header & Footer).
    - `ui-visual-lead` — `Gemini Carbon (High)`: Mengelola implementasi visual Edtech cerah & playful (Hero mockup kuis, section Masalah/Manfaat/Cara Kerja/Pratinjau 3 Gaya Belajar, dan `src/app/page.tsx`).
  - **Tier 3 — Agent Anakan (`child-worker`):**
    - Scaffold & Config Worker — `Gemini Helium (Low)`
    - Layout & Design Tokens Worker — `Gemini Helium (Medium)`
    - Copywriting Data Worker — `Gemini Hydrogen (Low)`
    - Header & Footer Shell Worker — `Gemini Helium (Low)`
    - Hero & Mockup UI Worker — `Gemini Helium (Medium)`
    - Landing Sections & Page Assembly Worker — `Gemini Helium (Medium)`

- **Prompt Utama #8 (Audit & Polish UI/UX dengan Skill `/antislop` & `/impeccable`):**
  > "saya lupa untukk menggunakan skills /antislop /impeccable. kemudian coba agent ui/ux anda untuk menerapkan semua prinsip dasar dari ui/ux"
- **Aksi yang Dijalankan:**
  - Membaca dan menerapkan seluruh aturan dari skill `antislop` dan `impeccable` pada Landing Page BelajarPas melalui tim agent UI/UX (`ui-visual-lead` + `ux-content-lead` beserta agent anakannya).

- **Prompt Utama #9 (Redesign Visual Landing Page dengan Referensi Dribbble):**
  > "jauh dari kata landing page yang saya ingginkan, terlalu banyak card. hero section seperti paragraf. tidak ada element 3d,2d atau foto yang mendukung. gunakan ini sebagai refrensi https://dribbble.com/shots/24375153-LearnFun-Trivia-Quiz-Landing-Page-V2"
- **Aksi yang Dijalankan:**
  - Mempelajari komposisi, ritme section minim-card, hero visual singkat & punchy, blok warna ekspresif, serta gaya ilustrasi 2D/3D dari referensi Dribbble LearnFun Trivia Quiz Landing Page V2.
  - Menghasilkan aset ilustrasi visual khusus BelajarPas dan merombak total tampilan Landing Page `/`.

- **Prompt Utama #10 (Redesign 6 Bagian Spesifik Berdasarkan Screenshot):**
  > "redesain semua yang saya screenshoot" (melampirkan 6 screenshot: Navbar, Hero CTA/subtext, section `#masalah` + mockup HP, 4 blok `#cara-kerja`, dan Footer).
- **Aksi yang Dijalankan:**
  - Memperhalus palet ungu menjadi violet elegan (`#6D44C6`) tanpa glow neon AI, melengkapi Navbar dengan navigasi tengah desktop & logo geometris khas, merombak tombol Hero CTA & aksi sekunder, mengubah mockup HP menjadi bezel gelap modern dengan UI kuis ringkas + copy Masalah yang lebih singkat, mengganti 4 card besar Cara Kerja menjadi callout ringan berpanah lengkung SVG menuju bola lampu puzzle, serta menata ulang Footer dengan warna ungu gelap `#2E1A57` dan kolom seimbang.

- **Prompt Utama #11 (Bedah Satu-per-Satu — `#cara-kerja` Tanpa Container):**
  > "kita bedah satu satu. saya kurang suka desain ini karena ada containernya. saya inggin desain lebih fresh dan baru. apa ada saran?" → memilih **Floating Typographic Callouts** (angka besar berwarna + teks langsung di kanvas putih mengapit bola lampu puzzle, 0 kotak).

- **Prompt Utama #12 (Penghapusan Header Bar di Landing Page):**
  > "header memang wajib ya?" → "hilangkan" — Header/navbar bar dihapus dari Landing Page agar fokus penuh ke Hero & CTA; diganti wordmark ringan `BelajarPas` menyatu langsung di atas Hero.

- **Prompt Utama #13 (Redesain CTA Non-Pil — Tactile 3D Push Button):**
  > "desain cta selain pil dan card yang booring seperti ini apakah ada?" → memilih **Tactile 3D Push Button** (`border-radius: 14px`, tepian bawah 3D membal saat klik) + tautan teks ringan bergaris bawah tipis untuk Hero, diseragamkan ke Banner `#mulai` dan Footer.

- **Prompt Utama #14 (Revisi Mockup Device Mobile & Daftar Masalah `#masalah`):**
  > "mockupnya dibuat seperti tampilan device mobile dan pratinjau desain kuis kita nantinya. kemudian teks disamping direvisi: 1. deskripsi judul tidak perlu 2. desain iconya murahan. saya inggin dibuat lebih modern tanpa border circle"
  - Mockup ditingkatkan menjadi frame smartphone realistis (status bar `9:41`, Dynamic Island, tombol hardware samping, home indicator, pratinjau UI `/kuis` lengkap dengan header `BelajarPas`, progress bar, 3 opsi interaktif, dan tombol `Sebelumnya`/`Lanjut`). Deskripsi judul dihapus, ikon diganti duotone SVG modern (`28px`) tanpa lingkaran/border.

- **Prompt Utama #15 (Penyederhanaan `#gaya-belajar` — Tanpa Card & Deskripsi Ringkas):**
  > "ini ilustrasinya saya sudah suka, tapi cardnya menggangu, teks deskripsi terlalu banyak. deskripsi judul yang tidak perlu"
  - Deskripsi di bawah judul section dihapus, paragraf 3 baris per gaya dihapus (cukup nama + 1 baris ciri singkat), dan tepian kotak pada 3 ilustrasi 3D dihilangkan dengan *soft radial mask* agar menyatu bebas ke kanvas putih.

- **Prompt Utama #16 (Poles Akhir Banner `#mulai`):**
  > "terakhir mungkin dari desain ini yang bisa sedikit dipoles jadi lebih modern"
  - Banner `#mulai` ditingkatkan dari kotak lavender datar menjadi blok ungu tua berlapis (`#2E1A57` -> `#5832A8`) dengan motif geometris halus senada logo dan tombol Tactile 3D Push Button kuning cerah (`#FACC15`, teks `#1E1138`, kontras >11:1).

- **Prompt Utama #17 (Penambahan Section Manfaat & Penyelarasan Hirarki Alur Pengunjung):**
  > "ada satu section yang dimantion oleh hrd yang belum ada, yaitu manfaat. berkaca dari isi dan desain landing page yang sudah sekarang. tambahkan section manfaat dengan desain yang pas dengan section yang lain. kemudian sesuaikan hirarki landing page agar alur pengunjung mudah memahami dan inggin melanjutkan scroll atau bahkan memulai kuis nya"
  - Menambahkan section `#manfaat` terbuka tanpa card (3 kolom + 3 ikon duotone SVG modern) tepat setelah `#masalah`, serta menata ulang urutan persuasi penuh: Hero → Masalah → Manfaat → 3 Gaya Belajar → Cara Kerja → Banner CTA Penutup → Footer.

- **Prompt Utama #18 (Optimasi Mobile View & Posisi Ilustrasi di HP):**
  > "di mobile view semua menjorok kebawah, optimalkan. sekalian untuk tampilan mobile ilustrasinya taruh di posisi yang pas"
  - Hero mobile: ilustrasi 2D dinaikkan ke atas judul (`max-width: 260px`), tata letak terpusat ringkas agar pas di layar pertama, dan underline `"Lihat Cara Kerja"` mengikuti lebar teks.
  - `#masalah` mobile: teks masalah naik ke atas sebelum mockup HP.
  - `#manfaat` & `#gaya-belajar` mobile: diubah menjadi baris horizontal kompak (*ikon/ilustrasi 3D di kiri, teks di kanan*) sehingga tinggi scroll di HP terpangkas >50% sementara desktop tetap 3 kolom penuh.

- **Prompt Utama #19 (Footer Bersih Tanpa CTA):**
  > "perbarui desain footer tanpa ada cta" — Tombol CTA di Footer dihapus (karena sudah ada Banner CTA `#mulai` tepat di atasnya) dan tautan `#manfaat` ditambahkan ke kolom Jelajahi.

- **Prompt Utama #20 (Modernisasi Footer & Sinkronisasi Logo):**
  > "desainya juga di modernisasi, logo juga belum uodate" — Footer diubah ke gaya light editorial (`#FAF9FC`, garis pemisah tipis `#ECE8F6`) agar kontras bersih dengan Banner `#mulai` di atasnya, dan logo mark disinkronkan 100% dengan logo 4-keping di Hero.

---

### Tahap 6 — Eksekusi Aplikasi Mini Kuis (`/kuis`) & Unit Test
- **Prompt Utama #21 (Mulai Pembuatan Aplikasi Mini Kuis):**
  > "oke lanjut ke aplikasi mini kuisnya"
- **Aksi yang Dijalankan:**
  - Membangun data 8 pertanyaan, logika skoring + tie-breaker (`src/data/quizData.ts`), validasi standar nama & email (`src/data/validation.ts`), dan unit test bawaan Node.js (`tests/quiz.test.mjs`).
  - Membangun antarmuka `/kuis` (`QuizFlow`, `LeadForm`, `ResultView`) dengan 1 soal per layar, penyimpanan progres jawaban di `sessionStorage` (zero PII persistence untuk nama & email), serta tampilan hasil dengan ilustrasi 3D, bar distribusi skor, catatan kombinasi jika seri, dan 4 tips belajar praktis.
- **Prompt Utama #22 (Proporsi Smartphone Asli pada Mockup `#masalah`):**
  > "cocok, tapi saya ada revisi sedikit diberanda. saya inggin dimensi mockupnya jangan nanggung. mobile / tab pilih salah satu di section masalah"
  - Memperbarui proporsi mockup `#masalah` menjadi dimensi smartphone sejati (`max-width: 288px`, `min-height: 560px`, rasio ramping ~`1:1.95`) agar konsisten dengan pengalaman mobile-first.
- **Prompt Utama #23 (Pembuatan Favicon Web sebelum Deploy Vercel):**
  > "buatkan ico untuk web nya dulu sebelum saya deploy di vercel"
  - Membuat `src/app/favicon.ico` (multi-size 16×16 & 32×32), `src/app/icon.svg`, dan `src/app/apple-icon.png` (180×180) dengan mark geometris 4-keping BelajarPas, lalu diproses melalui branch `feat/add-web-favicon` → Pull Request → squash-merge ke `main`.
