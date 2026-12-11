import type { Article } from '../types/health';

export const ARTICLES: Article[] = [
  {
    slug: 'panduan-isi-piringku-nutrisi-harian',
    title: 'Panduan Gizi Seimbang "Isi Piringku" untuk Energi Harian Optimal',
    excerpt:
      'Memahami proporsi ideal karbohidrat, protein, sayur, dan buah dalam satu porsi makan tanpa perlu menghitung kalori secara rumit.',
    category: 'Nutrisi',
    readingTimeMinutes: 4,
    author: 'Tim Redaksi InfoMedika',
    reviewer: 'dr. Nadia Kusuma (Konsultan Edukasi Gizi)',
    updatedAt: '10 Desember 2026',
    accentColor: 'emerald',
    sources: [
      {
        name: 'Kementerian Kesehatan RI',
        detail: 'Pedoman Gizi Seimbang & Kampanye Isi Piringku',
      },
      {
        name: 'WHO',
        detail: 'Healthy Diet Fact Sheet (Asupan Gula, Garam, Lemak)',
      },
    ],
    sections: [
      {
        heading: 'Mengapa Proporsi Piring Lebih Praktis?',
        paragraphs: [
          'Banyak orang kesulitan mempertahankan pola makan sehat karena merasa harus menimbang setiap gram makanan. Konsep "Isi Piringku" dari Kemenkes RI menyederhanakan gizi seimbang menjadi panduan visual langsung di atas piring makan Anda.',
          'Dengan membagi piring secara visual, Anda tetap mendapatkan makronutrien (karbohidrat, protein, lemak sehat) dan mikronutrien (vitamin, mineral, serat) secara proporsional.',
        ],
      },
      {
        heading: 'Pembagian Ideal dalam Satu Piring',
        bullets: [
          '50% piring diisi sayur-sayuran dan buah-buahan (sekitar dua pertiga bagiannya sayur, sepertiganya buah).',
          '50% sisanya dibagi menjadi makanan pokok sumber karbohidrat (nasi, kentang, ubi, roti gandum) dan lauk-pauk sumber protein.',
          'Utamakan protein beragam: ikan, telur, ayam tanpa kulit, tempe, tahu, atau kacang-kacangan.',
          'Batasi gula maksimal 4 sendok makan, garam 1 sendok teh, dan lemak/minyak 5 sendok makan per hari.',
        ],
        tip: 'Minum air putih sebelum makan dan kunyah makanan perlahan membantu tubuh mengenali sinyal kenyang secara alami sehingga mencegah makan berlebih.',
      },
    ],
    relatedSlugs: [
      'hidrasi-optimal-tanda-tubuh-kurang-cairan',
      'mengenal-bmi-asia-pasifik-dan-risiko-metabolik',
    ],
  },
  {
    slug: 'cara-mengelola-demam-di-rumah-dengan-aman',
    title: 'Cara Mengelola Demam di Rumah dengan Aman dan Kapan Harus ke Dokter',
    excerpt:
      'Langkah perawatan mandiri saat suhu tubuh meningkat, penggunaan kompres yang tepat, serta tanda bahaya demam yang perlu diwaspadai.',
    category: 'Pertolongan Pertama',
    readingTimeMinutes: 5,
    author: 'Tim Redaksi InfoMedika',
    reviewer: 'dr. Hendra Wijaya',
    updatedAt: '08 Desember 2026',
    accentColor: 'rose',
    sources: [
      {
        name: 'Kemenkes RI',
        detail: 'Panduan Penanganan Awal Demam pada Dewasa dan Anak',
      },
      {
        name: 'WHO',
        detail: 'Clinical Care Guidelines for Acute Febrile Illness',
      },
    ],
    sections: [
      {
        heading: 'Apa yang Terjadi Saat Tubuh Demam?',
        paragraphs: [
          'Demam (suhu tubuh ≥ 38°C) sebenarnya adalah respons pertahanan alami tubuh ketika sistem imun sedang melawan infeksi virus atau bakteri. Tidak semua demam harus langsung diturunkan secara agresif jika penderitanya masih nyaman, namun menjaga tubuh tetap terhidrasi sangat krusial.',
        ],
      },
      {
        heading: 'Langkah Perawatan Mandiri yang Dianjurkan',
        bullets: [
          'Perbanyak cairan: air putih, kuah sup hangat, atau oralit bila banyak berkeringat.',
          'Gunakan kompres air hangat suam-suam kuku pada lipatan ketiak, leher, atau dahi. Hindari kompres air es atau alkohol karena dapat memicu menggigil.',
          'Kenakan pakaian tipis berbahan katun dan hindari selimut yang terlalu tebal.',
          'Jika terasa nyeri atau tidak nyaman, obat penurun panas bebas seperti parasetamol dapat digunakan sesuai dosis pada kemasan.',
        ],
        tip: 'Catat suhu tubuh dan waktu pengukuran setiap 4–6 jam. Catatan sederhana ini sangat membantu dokter jika Anda perlu memeriksakan diri.',
      },
      {
        heading: 'Tanda Bahaya (Red Flags) yang Memerlukan Evaluasi Medis',
        bullets: [
          'Demam berlangsung lebih dari 3 hari berturut-turut tanpa perbaikan.',
          'Suhu mencapai ≥ 39,5°C yang tidak turun setelah obat penurun panas.',
          'Disertai sesak napas, leher kaku, ruam merah yang meluas, muntah terus-menerus, atau penurunan kesadaran.',
        ],
      },
    ],
    relatedSlugs: [
      'hidrasi-optimal-tanda-tubuh-kurang-cairan',
      'mengatasi-batuk-pilek-dan-gangguan-lambung-ringan',
    ],
  },
  {
    slug: 'mengenal-bmi-asia-pasifik-dan-risiko-metabolik',
    title: 'Mengenal Standar BMI Asia-Pasifik dan Bedanya dengan Standar WHO',
    excerpt:
      'Mengapa batas berat badan ideal orang Indonesia lebih ketat dibanding standar global? Pahami cara membaca hasil BMI Anda.',
    category: 'Gaya Hidup',
    readingTimeMinutes: 4,
    author: 'Tim Redaksi InfoMedika',
    reviewer: 'dr. Nadia Kusuma',
    updatedAt: '05 Desember 2026',
    accentColor: 'teal',
    sources: [
      {
        name: 'WHO Asia-Pacific Guidelines',
        detail: 'Redefining Obesity and Its Treatment in Asia-Pacific',
      },
      {
        name: 'Kemenkes P2PTM',
        detail: 'Klasifikasi Indeks Massa Tubuh (IMT) Nasional',
      },
    ],
    sections: [
      {
        heading: 'Mengapa Ada Standar Asia-Pasifik?',
        paragraphs: [
          'Penelitian medis menunjukkan bahwa populasi Asia cenderung memiliki persentase lemak tubuh dan lemak viseral (di sekitar organ perut) yang lebih tinggi pada angka BMI yang lebih rendah dibandingkan populasi Kaukasia.',
          'Oleh karena itu, risiko diabetes tipe 2 dan penyakit kardiovaskular mulai meningkat pada BMI 23,0 di kawasan Asia-Pasifik, lebih rendah dari batas 25,0 pada standar WHO global.',
        ],
      },
      {
        heading: 'Keterbatasan BMI yang Perlu Dipahami',
        bullets: [
          'BMI tidak membedakan massa otot dan massa lemak—atlet berotot bisa memiliki BMI tinggi meski kadar lemaknya rendah.',
          'Kombinasikan pengecekan BMI dengan lingkar pinggang (< 90 cm untuk pria Asia, < 80 cm untuk wanita Asia) untuk gambaran risiko yang lebih akurat.',
          'Gunakan hasil BMI sebagai langkah awal untuk menghitung kebutuhan kalori harian (TDEE) Anda.',
        ],
      },
    ],
    relatedSlugs: [
      'panduan-isi-piringku-nutrisi-harian',
      'hidrasi-optimal-tanda-tubuh-kurang-cairan',
    ],
  },
  {
    slug: 'pertolongan-pertama-sakit-kepala-tegang-dan-migrain',
    title: 'Membedakan Sakit Kepala Tegang, Migrain, dan Cara Meredakannya',
    excerpt:
      'Sakit kepala bisa dipicu oleh kurang tidur, stres otot leher, hingga dehidrasi ringan. Kenali ciri khas dan langkah penanganan awalnya.',
    category: 'Penyakit Umum',
    readingTimeMinutes: 4,
    author: 'Tim Redaksi InfoMedika',
    reviewer: 'dr. Hendra Wijaya',
    updatedAt: '03 Desember 2026',
    accentColor: 'sky',
    sources: [
      {
        name: 'WHO',
        detail: 'Headache Disorders Fact Sheet',
      },
      {
        name: 'Kemenkes RI',
        detail: 'Edukasi Penanganan Nyeri Kepala Primer',
      },
    ],
    sections: [
      {
        heading: 'Dua Jenis Sakit Kepala Paling Sering Terjadi',
        bullets: [
          'Sakit Kepala Tegang (Tension-Type): Terasa seperti diikat atau ditekan di kedua sisi kepala, sering muncul setelah menatap layar terlalu lama atau kurang tidur.',
          'Migrain: Nyeri berdenyut umumnya di satu sisi kepala, kerap disertai mual serta sensitif terhadap cahaya terang dan suara bising.',
        ],
      },
      {
        heading: 'Penanganan Awal di Rumah',
        bullets: [
          'Istirahat sejenak di ruangan yang redup dan tenang, jauhkan ponsel selama 20–30 menit.',
          'Minum 1–2 gelas air putih karena dehidrasi ringan sering menjadi pemicu tersembunyi.',
          'Lakukan peregangan leher dan bahu secara perlahan, atau gunakan kompres hangat di tengkuk untuk sakit kepala tegang.',
        ],
        tip: 'Segera cari pertolongan medis darurat jika sakit kepala muncul mendadak sangat hebat ("seperti disambar petir"), disertai gangguan bicara, kelemahan satu sisi tubuh, atau demam tinggi.',
      },
    ],
    relatedSlugs: [
      'hidrasi-optimal-tanda-tubuh-kurang-cairan',
      'cara-mengelola-demam-di-rumah-dengan-aman',
    ],
  },
  {
    slug: 'hidrasi-optimal-tanda-tubuh-kurang-cairan',
    title: 'Hidrasi Optimal: Cara Mudah Mengenali Tanda Tubuh Kekurangan Cairan',
    excerpt:
      'Kebutuhan air setiap orang berbeda tergantung berat badan dan aktivitas. Pelajari cara mengecek status hidrasi lewat warna urine.',
    category: 'Nutrisi',
    readingTimeMinutes: 3,
    author: 'Tim Redaksi InfoMedika',
    reviewer: 'dr. Nadia Kusuma',
    updatedAt: '01 Desember 2026',
    accentColor: 'teal',
    sources: [
      {
        name: 'Kemenkes RI',
        detail: 'Angka Kecukupan Cairan Harian Dewasa',
      },
    ],
    sections: [
      {
        heading: 'Tidak Semua Orang Harus Tepat 8 Gelas',
        paragraphs: [
          'Aturan 8 gelas (2 liter) adalah patokan umum yang mudah diingat, namun kebutuhan aktual dipengaruhi berat badan, suhu lingkungan, dan intensitas olahraga. Estimasi praktisnya adalah sekitar 30–35 ml per kilogram berat badan.',
        ],
      },
      {
        heading: 'Tanda Awal Dehidrasi Ringan',
        bullets: [
          'Warna urine kuning pekat atau kecokelatan (status terhidrasi baik berwarna kuning pucat jernih).',
          'Bibir terasa kering, mudah mengantuk, dan konsentrasi menurun di siang hari.',
          'Sakit kepala ringan setelah beraktivitas di luar ruangan.',
        ],
      },
    ],
    relatedSlugs: [
      'panduan-isi-piringku-nutrisi-harian',
      'pertolongan-pertama-sakit-kepala-tegang-dan-migrain',
    ],
  },
  {
    slug: 'mengatasi-batuk-pilek-dan-gangguan-lambung-ringan',
    title: 'Perawatan Mandiri Batuk Pilek dan Gangguan Lambung Ringan di Rumah',
    excerpt:
      'Panduan praktis meredakan gejala ISPA ringan dan asam lambung naik dengan kebiasaan aman sebelum perlu ke klinik.',
    category: 'Penyakit Umum',
    readingTimeMinutes: 5,
    author: 'Tim Redaksi InfoMedika',
    reviewer: 'dr. Hendra Wijaya',
    updatedAt: '28 November 2026',
    accentColor: 'amber',
    sources: [
      {
        name: 'Kemenkes RI',
        detail: 'Pedoman Pengendalian ISPA & Kesehatan Saluran Cerna',
      },
      {
        name: 'WHO',
        detail: 'Self-Care Interventions for Health',
      },
    ],
    sections: [
      {
        heading: 'Menghadapi Batuk dan Pilek Ringan',
        bullets: [
          'Sebagian besar pilek disebabkan virus yang membaik dalam 5–7 hari dengan istirahat cukup dan hidrasi hangat.',
          'Hirup uap air hangat atau semprotan larutan saline (NaCl) untuk melegakan hidung tersumbat.',
          'Hindari penggunaan antibiotik tanpa resep dokter karena antibiotik tidak membunuh virus.',
        ],
      },
      {
        heading: 'Mengatasi Maag / Asam Lambung Ringan',
        bullets: [
          'Makan dalam porsi kecil namun lebih sering (4–5 kali sehari) agar lambung tidak kosong terlalu lama maupun terlalu penuh.',
          'Hindari langsung berbaring dalam 2–3 jam setelah makan.',
          'Kurangi pemicu sementara seperti kopi pekat, makanan sangat pedas, asam, dan gorengan berlemak.',
        ],
      },
    ],
    relatedSlugs: [
      'cara-mengelola-demam-di-rumah-dengan-aman',
      'panduan-isi-piringku-nutrisi-harian',
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
