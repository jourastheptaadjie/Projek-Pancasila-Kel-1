Seluruh tugas Fase 2 pada perintah.md telah selesai dikerjakan di branch imam-upgrade (tanpa mengubah main maupun fix/phase-1-critical-bugs, tanpa menambah dependency di         
  package.json, dan tanpa melakukan git commit/git push).
  ──────
  Ringkasan File Dibuat & Diubah
  
  File Baru (7 file)
  
  • jejakfakta-heritage/src/data/statusConfig.js — Ekspor STATUS_CONFIG (4 status klasifikasi).                                                                                     
  • jejakfakta-heritage/src/data/articles.js — Ekspor ARTICLES (8 artikel dengan publishedAt ISO YYYY-MM-DD, category konsisten, dan references terstruktur) serta                  
  ARTICLE_CATEGORIES.
  • jejakfakta-heritage/src/data/glossary.js — Ekspor GLOSSARY_ITEMS diperkaya menjadi 8 istilah (termasuk Tradisi Lisan, Anakronisme, dan Deepfake / Rekayasa AI).                 
  • jejakfakta-heritage/src/data/quizData.js — Ekspor QUIZ_QUESTIONS (6 studi kasus Nusantara).                                                                                     
  • jejakfakta-heritage/src/utils/formatDate.js — Helper formatTanggalIndonesia(isoDate) bebas pergeseran zona waktu.                                                               
  • jejakfakta-heritage/src/components/HeritageQuiz.jsx — Komponen mini kuis interaktif 6 soal dengan progress bar, umpan balik langsung + StatusBadge, layar hasil skor & predikat,
  dan tombol Ulangi Simulasi.
  • jejakfakta-heritage/src/services/submissionService.js — Abstraksi penyimpanan localStorage (jejakfakta_submissions_v1) dengan getSubmissions(), addSubmission(),                
  deleteSubmission(), resetSubmissions(), fallback aman try/catch, dan 2 entri demo awal (isDemo: true, createdAt).                                                                 
                                                                                                                                                                                    
  File Diubah (8 file)
  
  • jejakfakta-heritage/src/data/heritageData.js — Dijadikan barrel export (export * from ...) agar kompatibel dengan import lama.                                                  
  • jejakfakta-heritage/src/components/ArticleCard.jsx — Menambahkan tag halus article.category, format tanggal formatTanggalIndonesia, dan aria-hidden="true" pada ikon.           
  • jejakfakta-heritage/src/pages/HomePage.jsx — Menampilkan jumlah telaah dinamis di 4 kartu status, mengarahkan klik kartu ke /direktori?status=<key>, dan mengurutkan sorotan    
  terbaru berdasarkan publishedAt descending.                                                                                                                                       
  • jejakfakta-heritage/src/pages/DirectoryPage.jsx — Sinkronisasi dua arah q, status, category, dan sort (terbaru | terlama | judul) dengan useSearchParams ({ replace: true }),   
  jumlah artikel pada tiap tombol status, dropdown Kategori & Urutkan aksesibel, serta reset menyeluruh.                                                                            
  • jejakfakta-heritage/src/pages/ArticleDetailPage.jsx — Menampilkan category, tanggal terformat, daftar referensi terstruktur dengan badge tipe (Arsip, Jurnal, Buku, Lembaga),   
  fitur Salin Klarifikasi Etis (clipboard + fallback aman + useRef timer cleanup + aria-live), dan bagian Telaah Terkait (maks. 2 artikel).                                         
  • jejakfakta-heritage/src/pages/EducationPage.jsx — Memperbarui import glosarium (8 istilah) dan menambahkan bagian kuis "Uji Kepekaan: Fakta, Memori Lokal, Hoaks, atau AI?".    
  • jejakfakta-heritage/src/pages/ReportPage.jsx — Terhubung ke submissionService (localStorage), menambahkan filter antrean (Semua, Cek Fakta, Memori Lokal) dengan aria-pressed,  
  tombol hapus hanya untuk kiriman pengguna (!item.isDemo), serta catatan penyimpanan lokal di browser (seluruh validasi & aksesibilitas Fase 1 tetap terjaga).
  • jejakfakta-heritage/README.md — Menghapus instruksi lama .zip, mendokumentasikan konsep, fitur terbaru, struktur folder, cara menjalankan lokal, dan panduan deployment Vercel  
  (Root Directory: jejakfakta-heritage).
  
  │ Keputusan @types/react & @types/react-dom: Keduanya dibiarkan tetap di devDependencies pada jejakfakta-heritage/package.json agar dukungan IntelliSense/autocompletion JSX di   
  │ editor (seperti VS Code) tetap berfungsi optimal sekaligus menjaga package.json dan package-lock.json tetap bersih tanpa perubahan dependensi.
  ──────
  Daftar 8 Artikel & Sebaran Status
  
   No │ Judul Artikel                                               │ Status                                  │ Kategori           │ Wilayah                     │ Tanggal
  ────┼─────────────────────────────────────────────────────────────┼─────────────────────────────────────────┼────────────────────┼─────────────────────────────┼──────────────────
   1  │ Video Viral "Rekaman Asli Armada Kapal Kerajaan Sriwijaya   │ ai (Konten Rekayasa AI)                 │ Visual & Media     │ Sumatera Selatan            │ 22 November 2026
      │ di Sungai Musi Abad ke-8"                                   │                                         │                    │                             │
   2  │ Sistem Irigasi Subak Bali Sudah Terdokumentasi Sejak Abad   │ fakta (Fakta Sejarah)                   │ Kearifan Lokal     │ Bali                        │ 19 November 2026
      │ ke-11 dan Diakui UNESCO                                     │                                         │                    │                             │
   3  │ Klaim Ditemukan Ruang Harta Karun Berlapis Emas dan         │ hoaks (Misinformasi / Hoaks)            │ Arsitektur & Situs │ Jawa Barat                  │ 16 November 2026
      │ Teknologi Alien di Bawah Situs Gunung Padang                │                                         │                    │                             │
   4  │ Beredar Foto Asli Suasana Pasar Era Kerajaan Majapahit      │ ai (Konten Rekayasa AI)                 │ Visual & Media     │ Jawa Timur                  │ 14 November 2026
      │ Tahun 1350 M                                                │                                         │                    │                             │
   5  │ Asal-Usul Danau Toba Berasal dari Sumpah Putri Ikan yang    │ folklore (Cerita Rakyat / Memori Lokal) │ Tradisi Lisan      │ Sumatera Utara              │ 12 November 2026
      │ Dilanggar                                                   │                                         │                    │                             │
   6  │ Candi Prambanan Dibangun dalam Satu Malam oleh Bandung      │ folklore (Cerita Rakyat / Memori Lokal) │ Tradisi Lisan      │ DI Yogyakarta & Jawa Tengah │ 10 November 2026
      │ Bondowoso                                                   │                                         │                    │                             │
   7  │ Penemuan Terowongan Rahasia yang Menghubungkan Candi        │ hoaks (Misinformasi / Hoaks)            │ Arsitektur & Situs │ Jawa Tengah                 │ 2 November 2026
      │ Borobudur ke Laut Selatan                                   │                                         │                    │                             │
   8  │ Praktik Hukum Adat Sasi di Maluku sebagai Konservasi        │ fakta (Fakta Sejarah)                   │ Kearifan Lokal     │ Maluku & Papua              │ 28 Oktober 2026
      │ Lingkungan Berkelanjutan                                    │                                         │                    │                             │
  
  Sebaran Status: fakta: 2 · folklore: 2 · hoaks: 2 · ai: 2 (Total: 8 artikel).
  ──────
  Hasil Verifikasi
  
  1. npm run build (di jejakfakta-heritage/)
  
  Berhasil tanpa error maupun warning:
  
    vite v5.4.21 building for production...
    ✓ 1594 modules transformed.
    dist/index.html                   0.54 kB │ gzip:  0.36 kB
    dist/assets/index-Bu9t8rLK.css   22.13 kB │ gzip:  4.72 kB
    dist/assets/index-DQnS2JWP.js   245.60 kB │ gzip: 75.79 kB
    ✓ built in 2.77s 
  
  2. git status & git diff --stat 
  
  • Branch aktif: imam-upgrade 
  • Tracked modified (8 files): 701 insertions(+), 320 deletions(-)
      • jejakfakta-heritage/README.md, ArticleCard.jsx, heritageData.js, ArticleDetailPage.jsx, DirectoryPage.jsx, EducationPage.jsx, HomePage.jsx, ReportPage.jsx 
  • Untracked new files (7 files): 
      • src/components/HeritageQuiz.jsx, src/data/articles.js, src/data/glossary.js, src/data/quizData.js, src/data/statusConfig.js, src/services/submissionService.js,            
      src/utils/formatDate.js
  
  
  Perubahan siap direview di working tree pada branch imam-upgrade.
