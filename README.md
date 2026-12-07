# JejakFakta Heritage

Platform web literasi digital dan periksa fakta sejarah Nusantara yang berfokus pada **verifikasi etis**: membedakan fakta historis berbasis sumber primer dari misinformasi/hoaks dan konten rekayasa AI, tanpa menghapus nilai cerita rakyat, tradisi lisan, dan memori lokal Nusantara.

## Fitur Utama

- **Beranda Interaktif (`/`)**: Pencarian cepat menuju direktori, 4 kartu klasifikasi status (*Fakta Sejarah*, *Cerita Rakyat / Memori Lokal*, *Misinformasi / Hoaks*, *Konten Rekayasa AI*) lengkap dengan jumlah telaah dinamis dan pintasan filter, serta 4 sorotan telaah terbaru berdasarkan tanggal publikasi.
- **Direktori Periksa Fakta (`/direktori`)**: Pencarian teks, filter status label dengan jumlah artikel, filter kategori, dan pengurutan (`Terbaru`, `Terlama`, `Judul A–Z`) yang tersinkronisasi dua arah dengan URL query parameter.
- **Halaman Detail Telaah (`/klarifikasi/:slug`)**: Menampilkan klaim beredar, kesimpulan telaah, bukti penelusuran bernomor, kotak etis *Konteks Budaya & Menghargai Memori Lokal*, daftar referensi terstruktur (`Arsip`, `Jurnal`, `Buku`, `Lembaga`), tombol **Simpan ke Favorit**, tombol **Salin Klarifikasi Etis** siap bagikan, dan rekomendasi **Telaah Terkait**.
- **Panduan, Glosarium & Simulasi Kuis (`/edukasi`)**: 3 langkah mengenali foto sejarah rekayasa AI, glosarium interaktif istilah sejarah & tradisi lisan, serta mini kuis **Uji Kepekaan** berisi studi kasus Nusantara.
- **Partisipasi Publik & Ruang Memori (`/lapor`)**: Formulir dual-mode (*Ajukan Cek Fakta* & *Bagikan Memori Lokal*) dengan validasi input aman, filter antrean kurasi, dan persistensi lokal di browser (`localStorage`).
- **Favorit (`/favorit`)**: Menyimpan dan mengelola daftar telaah pilihan secara lokal di browser.
- **Ruang Dialog (`/dialog`)**: Ruang refleksi dan draf tanggapan komunitas dengan dukungan login Google via Supabase Auth atau tetap berpartisipasi secara anonim.
- **Stabilitas & Aksesibilitas**: Dilengkapi `ScrollToTop`, `ErrorBoundary`, halaman `404` (`NotFoundPage`), skip-link konten utama, fallback status netral, atribut aksesibilitas ARIA/`htmlFor`, serta panel preferensi aksesibilitas (*Teks lebih besar*, *Kontras tinggi*, *Kurangi animasi*).

## Struktur Folder

```text
jejakfakta-heritage/
├── public/
│   └── favicon.svg
├── src/
│   ├── auth/
│   │   ├── AuthContext.jsx
│   │   └── supabaseClient.js
│   ├── components/
│   │   ├── ArticleCard.jsx
│   │   ├── AuthDialog.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── HeritageQuiz.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── StatusBadge.jsx
│   ├── context/
│   │   └── FavoritesContext.jsx
│   ├── data/
│   │   ├── articles.js
│   │   ├── glossary.js
│   │   ├── heritageData.js
│   │   ├── quizData.js
│   │   └── statusConfig.js
│   ├── pages/
│   │   ├── ArticleDetailPage.jsx
│   │   ├── DialoguePage.jsx
│   │   ├── DirectoryPage.jsx
│   │   ├── EducationPage.jsx
│   │   ├── FavoritesPage.jsx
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
├── package-lock.json
├── package.json
├── postcss.config.js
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
3. *(Opsional, untuk mengaktifkan login Google)* Buat file `.env.local` di dalam `jejakfakta-heritage/`:
   ```env
   VITE_SUPABASE_URL=https://<project-ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<supabase-publishable-or-anon-key>
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka URL lokal yang tampil di terminal (umumnya `http://localhost:5173`).
6. Untuk memverifikasi build produksi:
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

### Environment Variables di Vercel
Vite hanya menyertakan variabel yang diawali `VITE_` ke dalam bundle frontend. Di **Vercel → Project Settings → Environment Variables**, pastikan dua variabel berikut ditambahkan untuk **Production** (dan **Preview** bila diperlukan), lalu lakukan **Redeploy**:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

*(Catatan: integrasi otomatis Supabase di Vercel hanya membuat variabel `SUPABASE_*` dan `NEXT_PUBLIC_SUPABASE_*`, sehingga dua variabel `VITE_*` di atas tetap perlu ditambahkan.)*

File `jejakfakta-heritage/vercel.json` sudah menyertakan konfigurasi rewrite SPA (`/(.*)` → `/index.html`) agar akses langsung dan *refresh* pada route non-root berjalan tanpa 404.

## Google Login via Supabase

1. Pastikan `.env.local` (lokal) atau Environment Variables Vercel (produksi) sudah terisi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (jangan gunakan service-role key di frontend).
2. Di **Supabase Dashboard → Authentication → Providers**, aktifkan **Google** dan masukkan **Client ID** serta **Client Secret** dari Google Cloud Console.
3. Di Google Cloud Console (**Authorized redirect URIs**), masukkan callback URL yang ditampilkan pada halaman provider Google di Supabase (`https://<project-ref>.supabase.co/auth/v1/callback`).
4. Di **Supabase Dashboard → Authentication → URL Configuration**:
   - **Site URL**: isi dengan domain produksi (misalnya `https://projek-pancasila-kel-1.vercel.app`)
   - **Redirect URLs**: tambahkan `https://projek-pancasila-kel-1.vercel.app/**` dan `http://localhost:5173/**`
5. Restart server Vite setelah mengubah `.env.local` di lokal, atau redeploy di Vercel setelah mengubah Environment Variables.

Tombol masuk tersedia dari header dan Ruang Dialog. Pengunjung tetap dapat memilih berpartisipasi secara anonim. Saat ini Ruang Dialog masih membuat draf pribadi di browser; fitur autentikasi tidak otomatis menerbitkan tanggapan.
