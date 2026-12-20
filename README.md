# BelajarPas — Kuis Gaya Belajar

**BelajarPas** adalah aplikasi web mini fiktif berupa landing page dan kuis gaya belajar interaktif untuk siswa SMA dan mahasiswa. Pengguna menjawab 8 pertanyaan situasional, mengisi nama dan email (simulasi tanpa penyimpanan data), lalu langsung mendapatkan hasil gaya belajar dominan (**Visual**, **Auditori**, atau **Kinestetik**), rincian skor, serta 4 tips belajar praktis.

## Fitur Utama

- **Landing Page (`/`)**: Hero dengan ilustrasi 2D, bagian Masalah dengan mockup smartphone interaktif, Manfaat, pratinjau 3 Gaya Belajar dengan ilustrasi 3D, diagram Cara Kerja, dan CTA penutup.
- **Aplikasi Mini Kuis (`/kuis`)**:
  - 8 pertanyaan (1 soal per layar) dengan progress bar serta tombol **Sebelumnya** dan **Lanjut**.
  - Logika skoring deterministik dengan aturan *tie-breaker* berbasis soal inti dan deteksi gaya belajar kombinasi.
  - Form nama dan email dengan validasi format standar di sisi klien.
  - Halaman hasil dengan ilustrasi 3D gaya dominan, bar distribusi skor Visual–Auditori–Kinestetik, dan 4 tips belajar siap pakai.

## Privasi & Keamanan

- **Zero PII Persistence**: Nama dan email tidak pernah dikirim ke server, tidak disimpan ke database, dan tidak ditulis ke `localStorage`, `sessionStorage`, maupun cookie.
- **Progres Sementara**: Hanya jawaban 8 soal yang disimpan sementara di `sessionStorage` dengan validasi whitelist agar tidak hilang saat halaman di-refresh, dan otomatis hilang saat tab ditutup atau saat menekan **Ulangi Kuis**.
- **HTTP Security Headers**: Konfigurasi `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, dan `Content-Security-Policy` di `next.config.ts`.

## Tech Stack

- **Next.js 15 (App Router)** + **React 19** + **TypeScript**
- **Vanilla CSS + CSS Modules** dengan design tokens di `src/app/globals.css`
- **Node.js Built-in Test Runner (`node --test`)** untuk unit test logika skoring, tie-breaker, dan validasi form

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

### Perintah Verifikasi

```bash
npm test
npm run lint
npm run build
```

## Dokumentasi Proyek

- [PRD (`docs/PRD.md`)](docs/PRD.md)
- [Rencana Landing Page (`docs/LANDING_PAGE_PLAN.md`)](docs/LANDING_PAGE_PLAN.md)
- [Design System (`docs/DESIGN.md`)](docs/DESIGN.md)
- [Arsitektur & Keamanan (`docs/ARCHITECTURE_SECURITY.md`)](docs/ARCHITECTURE_SECURITY.md)
- [Dokumentasi Prompt Utama & Proses (`docs/PROMPT_LOG.md`)](docs/PROMPT_LOG.md)
