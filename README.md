# Axporto Next – Portofolio Ketiga

Axporto Next adalah versi ketiga dari portofolio pribadi saya, dibangun dengan **Next.js 16 (App Router)**,
**TypeScript**, dan **Tailwind CSS 4**. Proyek ini berfungsi sebagai etalase profesional untuk menampilkan
profil, keahlian, dan kumpulan proyek yang pernah saya kerjakan.

Selain fokus pada tampilan, Axporto Next juga dirancang dengan perhatian pada **performansi**,
**internasionalisasi (i18n)**, dan **SEO** melalui konfigurasi sitemap dan robots bawaan Next.js.

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur Utama](#fitur-utama)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Proyek](#struktur-proyek)
- [Prasyarat](#prasyarat)
- [Cara Menjalankan Proyek](#cara-menjalankan-proyek)
- [Konfigurasi Environment](#konfigurasi-environment)
- [Internasionalisasi (i18n)](#internasionalisasi-i18n)
- [Kualitas Kode & Tooling](#kualitas-kode--tooling)
- [Catatan Deployment](#catatan-deployment)
- [Portofolio Lain & Kontak](#portofolio-lain--kontak)

---

## Tentang Proyek

Axporto Next adalah **portofolio ketiga** saya yang berfokus pada:

- Menyajikan profil profesional dan ringkasan diri.
- Menampilkan keahlian teknis dan teknologi yang saya gunakan sehari-hari.
- Mengumpulkan proyek-proyek penting dalam satu tempat yang rapi.
- Memberikan testimoni/referensi dari klien atau rekan kerja.

Halaman utama terdiri dari beberapa bagian utama:

- **Home** – Hero section / pengenalan singkat dan CTA.
- **About** – Deskripsi singkat tentang diri dan pengalaman.
- **Skill** – Daftar kemampuan teknis dan mungkin tools/framework favorit.
- **Portfolio** – Kumpulan proyek pilihan dengan deskripsi singkat.
- **Testimony** – Testimoni atau feedback dari klien/rekan.

Semua bagian ini dirender melalui `src/features/home/sections` dan dilokalisasi dengan **next-intl**.

---

## Fitur Utama

- **Next.js 16 App Router** dengan struktur modern di `src/app`.
- **Multi-bahasa** menggunakan `next-intl` dengan prefix locale (`/[locale]`).
- **Static export** (`output: 'export'`) sehingga dapat di-deploy ke static hosting.
- **TypeScript strict** dengan pengaturan ketat seperti `noImplicitAny`, `noUnusedLocals`, dll.
- **Tailwind CSS 4** untuk styling yang cepat dan konsisten.
- **Komponen UI modern** berbasis Radix UI & utilitas seperti `class-variance-authority`, `clsx`,
  `lucide-react`, dan `sonner` untuk notifikasi.
- **SEO dasar** melalui `robots.ts` dan `sitemap.ts` dengan dukungan multi-locale.

---

## Teknologi yang Digunakan

- **Framework**: Next.js 16 (App Router, `src/app`)
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS 4, `tw-animate-css`
- **UI & Aksesibilitas**: Shadcn UI
- **Ikon**: `lucide-react`, `@iconify/react`
- **Internasionalisasi**: `next-intl`
- **Tema & Notifikasi**: `next-themes`, `sonner`
- **Lainnya**: `react-fast-marquee`, `tailwind-merge`

Dev tooling:

- ESLint 9 + `eslint-config-next`
- TypeScript 5
- PostCSS (melalui `@tailwindcss/postcss`)

---

## Struktur Proyek

Struktur direktori tingkat tinggi:

- `src/app` – Routing App Router Next.js, termasuk:
  - `page.tsx` – Redirect root ke locale default (`/en`).
  - `[locale]/layout.tsx` – Layout utama per bahasa (NavBar, Footer, Toaster, NextIntlClientProvider).
  - `[locale]/page.tsx` – Halaman home yang merender section Home, About, Skill, Portfolio, Testimony.
  - `robots.ts` – Konfigurasi robots.txt dinamis.
  - `sitemap.ts` – Pembangkit sitemap per locale.
- `src/components` – Komponen UI dan layout reusable (misal `NavBar`, `Footer`, komponen UI lainnya).
- `src/features` – Fitur tingkat halaman/section, misalnya `home/sections` untuk blok konten utama.
- `src/i18n` – Konfigurasi i18n (misalnya `request.ts`, `routing.ts`).
- `src/messages` – Berkas JSON pesan per locale yang di-load secara dinamis.
- `src/lib` – Helper, utilitas, dan fungsi pendukung umum.
- `src/hooks` – Custom hooks.
- `src/data` – Data statis atau konfigurasi yang digunakan di UI.
- `src/types` – Tipe TypeScript bersama (termasuk definisi `Locale` dan daftar `locales`).

Untuk detail struktur, buka masing-masing folder di atas sesuai kebutuhan.

---

## Prasyarat

Proyek ini membutuhkan:

- **Node.js**: `>= 20.0.0`
- **npm**: `>= 7.0.0`

---

## Cara Menjalankan Proyek

1. **Clone repository** (atau salin proyek ke mesin lokal).
2. **Install dependensi**:

   ```bash
   npm install
   ```

3. **Menjalankan mode pengembangan** (hot reload):

   ```bash
   npm run dev
   ```

   Secara default, aplikasi akan berjalan di `http://localhost:3000`.

4. **Build untuk produksi**:

   ```bash
   npm run build
   ```

5. **Static export & serve**:

   Konfigurasi `next.config.ts` menggunakan `output: 'export'`, dan script di `package.json`:

   - `npm run export` – Saat ini diarahkan ke `next build` untuk menghasilkan output.
   - `npm run start` – Menjalankan `npx serve@latest out` untuk menyajikan direktori `out`.

   Workflow umum static hosting:

   ```bash
   npm run export   # build/export static site
   npm run start    # serve folder out
   ```

Silakan sesuaikan dengan platform hosting yang digunakan (misalnya Vercel, Netlify, Cloudflare Pages,
atau static hosting lainnya).

---

## Konfigurasi Environment

Beberapa konfigurasi penting dibaca dari environment variables:

- `NEXT_PUBLIC_SITE_URL`
  - Digunakan di `robots.ts` dan `sitemap.ts` sebagai base URL.
  - Contoh nilai: `https://axporto.example.com`.
- `NEXT_PUBLIC_ENV`
  - Mengatur perilaku `robots.ts`.
  - Jika **bukan** `"production"`, semua route akan di-*disallow* untuk bot (berguna di staging/dev).

---

## Internasionalisasi (i18n)

Proyek ini menggunakan **next-intl** untuk mendukung beberapa bahasa dengan pola routing `/[locale]`.

Ringkasan alur:

- `src/i18n/request.ts`:
  - Menggunakan `getRequestConfig` dari `next-intl/server`.
  - Menentukan `locale` dari request; jika tidak valid, fallback ke `routing.defaultLocale`.
  - Membaca semua berkas `<locale>.json` di dalam `src/messages/**` secara rekursif.
  - Menggabungkan isi JSON menjadi satu objek `messages` per locale dan menyimpannya dalam cache.
- `src/app/[locale]/layout.tsx`:
  - Memastikan `locale` termasuk dalam daftar `locales` yang valid.
  - Memanggil `setRequestLocale(locale)`.
  - Meneruskan `messages` ke `NextIntlClientProvider` agar bisa digunakan oleh komponen children.

Untuk menambah bahasa baru:

1. Tambahkan kode locale baru ke konfigurasi `routing.locales` dan tipe `Locale`.
2. Tambahkan berkas JSON baru di `src/messages/**/<locale>.json`.
3. Sesuaikan teks di UI agar membaca dari message key yang sesuai.

---

## Kualitas Kode & Tooling

Beberapa script penting di `package.json`:

- `npm run lint` – Menjalankan ESLint pada seluruh kode.
- `npm run lint:fix` – Menjalankan ESLint dan mencoba memperbaiki masalah secara otomatis.
- `npm run type-check` – Menjalankan TypeScript type checker tanpa menghasilkan build.
- `npm run validate` – Menjalankan `type-check` dan `lint` sekaligus.

Pengaturan TypeScript di `tsconfig.json` cukup ketat (`strict: true`, `noImplicitAny: true`,
`noUnusedLocals: true`, dll.), sehingga mendorong kualitas kode yang lebih baik dan mengurangi bug.

Disarankan untuk selalu menjalankan:

```bash
npm run validate
```

sebelum melakukan commit atau deployment.

---

## Catatan Deployment

- Proyek ini dikonfigurasi untuk **static export** dengan `output: 'export'`.
- Gambar dikonfigurasi `unoptimized: true` di `next.config.ts`, sehingga tidak menggunakan image
  optimization server-side bawaan Next.js (memudahkan untuk static hosting murni).
- Sitemap akan menghasilkan URL untuk setiap kombinasi `locale` dan route dasar yang dikonfigurasi di
  `sitemap.ts`.
- `robots.ts` akan men-*disallow* semua route jika environment **bukan** production untuk menghindari
  indexing yang tidak diinginkan saat development/staging.

---

## Portofolio Lain & Kontak

Axporto Next adalah **portofolio ketiga** saya. Dua portofolio sebelumnya memfokuskan pada iterasi
desain dan eksperimen teknologi yang berbeda. Versi ini berfokus pada:

- Struktur proyek yang lebih rapi dan scalable.
- Penggunaan App Router dan i18n yang lebih modern.
- Kualitas kode yang lebih tinggi dengan TypeScript strict dan linting.

Untuk informasi lebih lanjut atau kerja sama, silakan hubungi saya melalui kanal yang tercantum di
bagian kontak pada website ini (misalnya email, LinkedIn, GitHub, atau platform lain yang ditampilkan
di halaman profil).

---

**Date**: jul 24, 2025

