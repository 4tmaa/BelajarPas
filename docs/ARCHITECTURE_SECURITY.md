# Arsitektur Teknis, Keamanan & Privasi — BelajarPas

## 1. Pilihan Stack Teknologi
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Vanilla CSS + CSS Modules dengan CSS Variables (ringan, deterministik, nol konfigurasi bloat, mudah dipelihara)
- **Font:** `Plus Jakarta Sans` melalui `next/font/google` (self-hosted otomatis oleh Next.js, bebas layout shift)
- **Testing:** Node.js built-in test runner (`node --test`) untuk fungsi murni skoring, tie-breaker, dan validasi form (tanpa dependensi tambahan)
- **Deployment Target:** Vercel (gratis, HTTPS otomatis, URL demo instan)

## 2. Struktur Folder Proyek (Rencana)
```text
BelajarPas/
├── docs/
│   ├── PRD.md
│   ├── LANDING_PAGE_PLAN.md
│   ├── DESIGN.md
│   ├── ARCHITECTURE_SECURITY.md
│   └── PROMPT_LOG.md
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, font, metadata SEO
│   │   ├── globals.css         # Design tokens & reset dasar
│   │   ├── page.tsx            # Route '/' — Landing Page (3B+)
│   │   └── kuis/
│   │       └── page.tsx        # Route '/kuis' — Aplikasi Mini Kuis (3A)
│   ├── components/
│   │   ├── Header.tsx + .module.css
│   │   ├── Footer.tsx + .module.css
│   │   ├── LandingSections.tsx + .module.css
│   │   ├── QuizFlow.tsx + .module.css
│   │   ├── LeadForm.tsx + .module.css
│   │   └── ResultView.tsx + .module.css
│   └── data/
│       ├── quizData.ts         # 8 pertanyaan, profil gaya belajar, logika skoring & tie-breaker
│       └── validation.ts       # Validasi standar input nama & email
├── tests/
│   └── quiz.test.mjs           # Unit test skoring, tie-breaker, dan validasi form
├── next.config.ts              # Konfigurasi HTTP security headers
└── package.json
```

## 3. Arsitektur State & Data
- **100% Client-Side State:** Langkah aktif (`quiz` → `lead-form` → `result`) dan data form dikelola di React state pada komponen `QuizFlow`.
- **Progres Jawaban Sementara di `sessionStorage`:** Hanya array jawaban kuis (8 item bernilai `'visual' | 'auditori' | 'kinestetik'`) dan nomor soal terakhir yang disimpan sementara di `sessionStorage` agar tidak hilang jika pengguna tidak sengaja me-refresh halaman. Data otomatis terhapus saat tab ditutup dan dibersihkan saat pengguna menekan **Ulangi Kuis**.
- **Parsing Defensif:** Pembacaan dari `sessionStorage` selalu dibungkus `try/catch` dan divalidasi tipenya terhadap whitelist (`visual`, `auditori`, `kinestetik`) agar tahan terhadap data korup atau manipulasi manual.
- **Tanpa API & Tanpa Database:** Tidak ada route `/api/*` yang menyimpan data, tidak ada pemanggilan eksternal saat submit form.

## 4. Keamanan & Privasi (Security by Design)

### 4.1 Privasi Data (Zero PII Persistence)
- **Nama dan email TIDAK pernah disimpan** di `sessionStorage`, `localStorage`, cookie, maupun server. Keduanya hanya ada sementara di memori React selama proses validasi form menuju tampilan hasil.
- Sesuai keputusan PRD, UI form ditampilkan seperti produk asli (tanpa label "dummy/simulasi"), sementara sifat non-persisten ini didokumentasikan secara transparan di dokumentasi teknis & laporan tugas.

### 4.2 Validasi & Sanitasi Input (Anti-XSS)
- Semua nilai input pengguna dirender melalui JSX React standar (otomatis HTML-escaped); dilarang menggunakan `dangerouslySetInnerHTML`.
- Validasi ketat di sisi klien (`src/data/validation.ts`):
  - **Nama:** wajib diisi setelah `.trim()`, minimal 2 karakter, maksimal 60 karakter.
  - **Email:** wajib diisi setelah `.trim()`, maksimal 100 karakter, harus cocok dengan pola format email valid (misal `nama@domain.com`).
- Atribut `maxLength` dipasang langsung pada elemen `<input>` untuk mencegah input berlebihan.

### 4.3 HTTP Security Headers (`next.config.ts`)
Menambahkan header keamanan standar ketat pada seluruh route:
- `X-Content-Type-Options: nosniff` — mencegah MIME-type sniffing.
- `X-Frame-Options: DENY` — mencegah clickjacking melalui iframe.
- `Referrer-Policy: strict-origin-when-cross-origin` — membatasi kebocoran informasi referrer.
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` — mematikan akses perangkat keras yang tidak dibutuhkan.
- `Content-Security-Policy` dasar — membatasi sumber aset (`default-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, serta `script-src`/`style-src` yang kompatibel dengan Next.js).

### 4.4 Supply Chain & Kualitas Kode
- Dependensi minimal (hanya Next.js, React, TypeScript, dan ESLint standar Next.js — tanpa library tambahan yang tidak perlu).
- Tidak ada `.env` rahasia, API key, atau kredensial di repositori.
- Tidak ada `console.log` yang mencetak data input pengguna di build produksi.
- Verifikasi wajib sebelum selesai: unit test (`npm test`), lint (`npm run lint`), build produksi (`npm run build`), dan pengecekan visual di desktop serta mobile (360px).
