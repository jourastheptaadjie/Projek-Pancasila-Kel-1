# JejakFakta Heritage

Platform web literasi digital dan periksa fakta sejarah Nusantara yang berfokus pada **verifikasi etis**: membedakan fakta historis berbasis sumber primer dari misinformasi/hoaks dan konten rekayasa AI, tanpa menghapus nilai cerita rakyat, tradisi lisan, dan memori lokal Nusantara.

## Fitur Utama

- **Beranda Interaktif (`/`)**: Pencarian cepat menuju direktori, 4 kartu klasifikasi status (*Fakta Sejarah*, *Cerita Rakyat / Memori Lokal*, *Misinformasi / Hoaks*, *Konten Rekayasa AI*) lengkap dengan jumlah telaah dinamis dan pintasan filter, serta 4 sorotan telaah terbaru berdasarkan tanggal publikasi.
- **Direktori Periksa Fakta (`/direktori`)**: Pencarian teks, filter status label dengan jumlah artikel, filter kategori, dan pengurutan (`Terbaru`, `Terlama`, `Judul Aâ€“Z`) yang tersinkronisasi dua arah dengan URL query parameter.
- **Halaman Detail Telaah (`/klarifikasi/:slug`)**: Menampilkan klaim beredar, kesimpulan telaah, bukti penelusuran bernomor, kotak etis *Konteks Budaya & Menghargai Memori Lokal*, daftar referensi terstruktur (`Arsip`, `Jurnal`, `Buku`, `Lembaga`), tombol **Salin Klarifikasi Etis** siap bagikan, dan rekomendasi **Telaah Terkait**.
- **Panduan, Glosarium & Simulasi Kuis (`/edukasi`)**: 3 langkah mengenali foto sejarah rekayasa AI, glosarium interaktif 8 istilah sejarah & tradisi lisan, serta mini kuis **Uji Kepekaan** berisi 6 studi kasus Nusantara.
- **Partisipasi Publik & Ruang Memori (`/lapor`)**: Formulir dual-mode (*Ajukan Cek Fakta* & *Bagikan Memori Lokal*) dengan validasi input aman, filter antrean kurasi, dan persistensi lokal di browser (`localStorage`).
- **Stabilitas & Aksesibilitas**: Dilengkapi `ScrollToTop`, `ErrorBoundary`, halaman `404` (`NotFoundPage`), fallback status netral, serta atribut aksesibilitas ARIA dan `htmlFor`.

## Struktur Folder

```text
jejakfakta-heritage/
â”œâ”€â”€ public/
â”‚   â””â”€â”€ favicon.svg
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ ArticleCard.jsx
â”‚   â”‚   â”œâ”€â”€ ErrorBoundary.jsx
â”‚   â”‚   â”œâ”€â”€ Footer.jsx
â”‚   â”‚   â”œâ”€â”€ HeritageQuiz.jsx
â”‚   â”‚   â”œâ”€â”€ Navbar.jsx
â”‚   â”‚   â”œâ”€â”€ ScrollToTop.jsx
â”‚   â”‚   â””â”€â”€ StatusBadge.jsx
â”‚   â”œâ”€â”€ data/
â”‚   â”‚   â”œâ”€â”€ articles.js
â”‚   â”‚   â”œâ”€â”€ glossary.js
â”‚   â”‚   â”œâ”€â”€ heritageData.js
â”‚   â”‚   â”œâ”€â”€ quizData.js
â”‚   â”‚   â””â”€â”€ statusConfig.js
â”‚   â”œâ”€â”€ pages/
â”‚   â”‚   â”œâ”€â”€ ArticleDetailPage.jsx
â”‚   â”‚   â”œâ”€â”€ DirectoryPage.jsx
â”‚   â”‚   â”œâ”€â”€ EducationPage.jsx
â”‚   â”‚   â”œâ”€â”€ HomePage.jsx
â”‚   â”‚   â”œâ”€â”€ NotFoundPage.jsx
â”‚   â”‚   â””â”€â”€ ReportPage.jsx
â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â””â”€â”€ submissionService.js
â”‚   â”œâ”€â”€ utils/
â”‚   â”‚   â””â”€â”€ formatDate.js
â”‚   â”œâ”€â”€ App.jsx
â”‚   â”œâ”€â”€ index.css
â”‚   â””â”€â”€ main.jsx
â”œâ”€â”€ index.html
â”œâ”€â”€ package.json
â”œâ”€â”€ tailwind.config.js
â”œâ”€â”€ vercel.json
â””â”€â”€ vite.config.js
```

## Cara Menjalankan Lokal

1. Clone repository dan masuk ke folder aplikasi:
   ```bash
   cd jejakfakta-heritage
   ```
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka URL lokal yang tampil di terminal (umumnya `http://localhost:5173`).
5. Untuk memverifikasi build produksi:
   ```bash
   npm run build
   npm run preview
   ```

## Catatan Deployment Vercel

Karena proyek berada di subfolder repository, gunakan pengaturan berikut di Vercel:

- **Root Directory**: `jejakfakta-heritage`
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

File `jejakfakta-heritage/vercel.json` sudah menyertakan konfigurasi rewrite SPA (`/(.*)` â†’ `/index.html`) agar akses langsung dan *refresh* pada route non-root berjalan tanpa 404.

## Google Login via Supabase

1. Jalankan `npm install` untuk memasang dependency yang sudah ditambahkan.
2. Salin `.env.example` menjadi `.env.local`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari Supabase Project Settings. Jangan gunakan service-role key di frontend.
3. Di Supabase Authentication, aktifkan provider Google dan masukkan Google OAuth Client ID serta Client Secret.
4. Tambahkan alamat localhost dan domain deployment ke Supabase Auth URL Configuration sebagai Site URL / Redirect URLs. Google OAuth Authorized redirect URI harus memakai callback URL yang ditampilkan pada halaman provider Google di Supabase.
5. Restart server Vite setelah mengubah `.env.local`.

Tombol masuk tersedia dari header dan Ruang Dialog. Pengunjung tetap dapat memilih anonim. Saat ini Ruang Dialog masih membuat draf pribadi; fitur autentikasi tidak otomatis menerbitkan tanggapan.