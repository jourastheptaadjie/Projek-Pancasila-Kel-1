# JejakFakta Heritage

Platform web literasi digital dan periksa fakta sejarah Nusantara yang berfokus pada **verifikasi etis**: membedakan fakta historis berbasis sumber primer dari misinformasi/hoaks dan konten rekayasa AI, tanpa menghapus nilai cerita rakyat, tradisi lisan, dan memori lokal Nusantara.

## Fitur Utama

- **Beranda Interaktif (`/`)**: Pencarian cepat menuju direktori, 4 kartu klasifikasi status (*Fakta Sejarah*, *Cerita Rakyat / Memori Lokal*, *Misinformasi / Hoaks*, *Konten Rekayasa AI*) lengkap dengan jumlah telaah dinamis dan pintasan filter, serta 4 sorotan telaah terbaru berdasarkan tanggal publikasi.
- **Direktori Periksa Fakta (`/direktori`)**: Pencarian teks, filter status label dengan jumlah artikel, filter kategori, dan pengurutan (`Terbaru`, `Terlama`, `Judul A–Z`) yang tersinkronisasi dua arah dengan URL query parameter.
- **Halaman Detail Telaah (`/klarifikasi/:slug`)**: Menampilkan klaim beredar, kesimpulan telaah, bukti penelusuran bernomor, kotak etis *Konteks Budaya & Menghargai Memori Lokal*, daftar referensi terstruktur (`Arsip`, `Jurnal`, `Buku`, `Lembaga`), tombol **Salin Klarifikasi Etis** siap bagikan, dan rekomendasi **Telaah Terkait**.
- **Panduan, Glosarium & Simulasi Kuis (`/edukasi`)**: 3 langkah mengenali foto sejarah rekayasa AI, glosarium interaktif 8 istilah sejarah & tradisi lisan, serta mini kuis **Uji Kepekaan** berisi 6 studi kasus Nusantara.
- **Partisipasi Publik & Ruang Memori (`/lapor`)**: Formulir dual-mode (*Ajukan Cek Fakta* & *Bagikan Memori Lokal*) dengan validasi input aman, filter antrean kurasi, dan persistensi lokal di browser (`localStorage`).
- **Stabilitas & Aksesibilitas**: Dilengkapi `ScrollToTop`, `ErrorBoundary`, halaman `404` (`NotFoundPage`), fallback status netral, serta atribut aksesibilitas ARIA dan `htmlFor`.

## Struktur Folder

```text
jejakfakta-heritage/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ArticleCard.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── HeritageQuiz.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── StatusBadge.jsx
│   ├── data/
│   │   ├── articles.js
│   │   ├── glossary.js
│   │   ├── heritageData.js
│   │   ├── quizData.js
│   │   └── statusConfig.js
│   ├── pages/
│   │   ├── ArticleDetailPage.jsx
│   │   ├── DirectoryPage.jsx
│   │   ├── EducationPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── ReportPage.jsx
│   ├── services/
│   │   └── submissionService.js
│   ├── utils/
│   │   └── formatDate.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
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

File `jejakfakta-heritage/vercel.json` sudah menyertakan konfigurasi rewrite SPA (`/(.*)` → `/index.html`) agar akses langsung dan *refresh* pada route non-root berjalan tanpa 404.
