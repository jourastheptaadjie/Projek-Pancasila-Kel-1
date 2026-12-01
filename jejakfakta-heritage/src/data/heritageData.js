export const STATUS_CONFIG = {
  fakta: {
    label: 'Fakta Sejarah',
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    dot: 'bg-emerald-600',
    description: 'Terverifikasi melalui arsip, prasasti, dan kajian akademis.'
  },
  folklore: {
    label: 'Cerita Rakyat / Memori Lokal',
    bg: 'bg-indigo-100',
    text: 'text-indigo-800',
    border: 'border-indigo-200',
    dot: 'bg-indigo-600',
    description: 'Tradisi lisan masyarakat yang sah sebagai warisan budaya takbenda.'
  },
  hoaks: {
    label: 'Misinformasi / Hoaks',
    bg: 'bg-rose-100',
    text: 'text-rose-800',
    border: 'border-rose-200',
    dot: 'bg-rose-600',
    description: 'Klaim keliru tanpa dasar sumber sejarah maupun tradisi lokal.'
  },
  ai: {
    label: 'Konten Rekayasa AI',
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-600',
    description: 'Visual atau narasi sejarah palsu hasil generatif kecerdasan buatan.'
  }
};

export const ARTICLES = [
  {
    id: 'foto-majapahit-ai',
    title: 'Beredar Foto Asli Suasana Pasar Era Kerajaan Majapahit Tahun 1350 M',
    status: 'ai',
    category: 'Visual & Media',
    region: 'Jawa Timur',
    date: '14 November 2026',
    claimSource: 'Unggahan viral di media sosial dengan narasi "Foto langka dokumentasi pedagang Majapahit abad ke-14".',
    summary: 'Gambar tersebut merupakan ilustrasi generatif AI, bukan foto dokumentasi asli karena teknologi fotografi belum ditemukan pada abad ke-14.',
    investigation: [
      'Kamera fotografi pertama kali ditemukan oleh Joseph Nicéphore Niépce pada tahun 1826, hampir lima abad setelah era kejayaan Majapahit.',
      'Analisis visual menunjukkan distorsi pada bentuk jari tangan figur latar belakang serta tekstur tulisan aksara pada spanduk yang tidak membentuk huruf Jawa Kuno yang valid.',
      'Metadata unggahan awal berasal dari akun kreator seni digital berbasis Midjourney.'
    ],
    culturalContext: 'Ketertarikan masyarakat terhadap visualisasi kehidupan sehari-hari masa lampau sangat tinggi. Penggambaran ulang secara artistik diperbolehkan selama diberi label ilustrasi rekonstruksi agar tidak menyesatkan publik sebagai bukti fotografis.',
    references: [
      'Arsip Nasional Republik Indonesia (ANRI) - Sejarah Fotografi Nusantara',
      'Kajian Arkeologi Permukiman Trowulan, Balai Pelestarian Kebudayaan Wilayah XI'
    ]
  },
  {
    id: 'legenda-rara-jonggrang-prambanan',
    title: 'Candi Prambanan Dibangun dalam Satu Malam oleh Bandung Bondowoso',
    status: 'folklore',
    category: 'Tradisi Lisan',
    region: 'DI Yogyakarta & Jawa Tengah',
    date: '10 November 2026',
    claimSource: 'Perdebatan warganet mengenai apakah kisah Rara Jonggrang adalah fakta sejarah pembangunan candi.',
    summary: 'Secara arkeologis Prambanan dibangun bertahap oleh Wangsa Sanjaya pada abad ke-9 M, namun kisah Rara Jonggrang tetap diakui sebagai memori kolektif dan sastra lisan bernilai tinggi.',
    investigation: [
      'Prasasti Siwagrha (856 M) mencatat bahwa kompleks candi Hindu ini mulai dibangun pada masa pemerintahan Rakai Pikatan dan dilanjutkan oleh raja-raja Medang berikutnya.',
      'Proses pembangunan kompleks seluas ini membutuhkan perencanaan arsitektur, tenaga ahli pahat batu, serta waktu puluhan tahun.'
    ],
    culturalContext: 'Melabeli kisah Rara Jonggrang sebagai "hoaks" adalah pendekatan yang keliru secara kultural. Dalam kajian folklor, legenda ini berfungsi menjelaskan kemegahan arsitektur candi sekaligus memuat pesan moral masyarakat Jawa tentang kejujuran dan menepati janji.',
    references: [
      'Prasasti Siwagrha (856 M) - Koleksi Museum Nasional Indonesia',
      'Danandjaja, J. (2002). Folklor Indonesia: Ilmu Gosip, Dongeng, dan Lain-lain.'
    ]
  },
  {
    id: 'terowongan-bawah-laut-borobudur',
    title: 'Penemuan Terowongan Rahasia yang Menghubungkan Candi Borobudur ke Laut Selatan',
    status: 'hoaks',
    category: 'Arkeologi',
    region: 'Jawa Tengah',
    date: '2 November 2026',
    claimSource: 'Video pendek berdurasi 45 detik yang mengklaim tim peneliti menemukan lorong bawah tanah sepanjang 40 km di bawah stupa induk.',
    summary: 'Tidak ada bukti geologis maupun arkeologis mengenai keberadaan terowongan bawah tanah di bawah struktur Candi Borobudur.',
    investigation: [
      'Candi Borobudur dibangun di atas bukit alami dengan sistem susunan batu andesit tanpa perekat (interlocking) dan sistem drainase permukaan (jaladwara).',
      'Pemindaian georadar oleh Balai Konservasi Borobudur dan peneliti internasional mengonfirmasi struktur di bawah candi adalah tanah urugan dan batuan bukit alami, bukan rongga terowongan.',
      'Cuplikan video lorong yang digunakan dalam unggahan ternyata diambil dari gua tambang tua di luar negeri.'
    ],
    culturalContext: 'Narasi misteri terowongan kerap muncul karena kekaguman terhadap teknologi bangunan masa lalu. Penting untuk membedakan spekulasi sensasional demi trafik konten dengan hasil penelitian konservasi resmi.',
    references: [
      'Laporan Pemantauan Struktur & Georadar, Museum dan Cagar Budaya Unit Borobudur',
      'Soekmono, R. (1976). Chandi Borobudur: A Monument of Mankind. UNESCO Press.'
    ]
  },
  {
    id: 'tradisi-sasi-maluku',
    title: 'Praktik Hukum Adat Sasi di Maluku sebagai Konservasi Lingkungan Berkelanjutan',
    status: 'fakta',
    category: 'Warisan Takbenda',
    region: 'Maluku & Papua',
    date: '28 Oktober 2026',
    claimSource: 'Unggahan infografis mengenai larangan memanen hasil laut dan darat dalam kurun waktu tertentu oleh masyarakat adat Maluku.',
    summary: 'Informasi akurat. Sasi merupakan kearifan lokal yang telah terdokumentasi secara historis dan diakui sebagai Warisan Budaya Takbenda Indonesia.',
    investigation: [
      'Catatan sejarah kolonial maupun etnografi lokal mencatat praktik Sasi (seperti Sasi Lompa di Haruku) telah dijalankan turun-temurun untuk menjaga regenerasi ekosistem.',
      'Pelaksanaan Sasi diawasi oleh lembaga adat setempat (Kewang) dengan sanksi sosial dan adat yang jelas.'
    ],
    culturalContext: 'Sasi menunjukkan bagaimana memori kolektif dan aturan adat berfungsi efektif sebagai sistem manajemen sumber daya alam jauh sebelum konsep konservasi modern dirumuskan.',
    references: [
      'Kementerian Pendidikan dan Kebudayaan - Penetapan Warisan Budaya Takbenda Indonesia',
      'Kissya, E. (1993). Sasi Aman Haru-ukui: Tradisi Kelola Sumberdaya Alam Lestari di Haruku.'
    ]
  }
];

export const GLOSSARY_ITEMS = [
  {
    term: 'Fakta Sejarah',
    definition: 'Peristiwa atau kondisi masa lalu yang keberadaannya dapat dibuktikan melalui metodologi sejarah serta sumber primer/sekunder yang valid (prasasti, naskah, artefak, arsip).'
  },
  {
    term: 'Folklore (Cerita Rakyat)',
    definition: 'Sebagian kebudayaan suatu kolektif yang tersebar dan diwariskan secara turun-temurun secara lisan atau melalui contoh gerak isyarat. Tidak diukur dari benar-salah historis, melainkan nilai budayanya.'
  },
  {
    term: 'Legenda',
    definition: 'Prosa rakyat yang dianggap oleh pemilik cerita sebagai kejadian yang sungguh-sungguh pernah terjadi, sering kali berkaitan dengan asal-usul nama tempat atau tokoh lokal.'
  },
  {
    term: 'Mitos (Mite)',
    definition: 'Cerita prosa rakyat yang dianggap benar-benar terjadi serta dianggap suci oleh yang empunya cerita, biasanya ditokohi oleh dewa atau makhluk setengah dewa.'
  },
  {
    term: 'Hoaks / Disinformasi',
    definition: 'Informasi palsu yang sengaja dibuat atau disebarkan untuk menyesatkan publik, memanipulasi sejarah, atau sekadar mengejar sensasi/viralitas tanpa dasar fakta maupun tradisi.'
  }
];
