/* ============================================
   DATA OBAT - 25 Obat UKS
   ============================================ */

var medicines = [
  {
    id: "panadol-merah",
    name: "Panadol Merah",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Paracetamol 500 mg, Kafein 65 mg",
    usedFor: "Sakit kepala, demam, nyeri otot, dan nyeri ringan hingga sedang. Kafein membantu mempercepat efek pereda nyeri.",
    notRecommended: "Gangguan hati berat, alergi paracetamol, penderita insomnia atau gangguan jantung (karena kafein), ibu hamil trimester pertama.",
    howToUse: "1 tablet setiap 4\u20136 jam. Maksimal 8 tablet per hari. Diminum setelah makan.",
    uksNote: "Sering digunakan untuk siswa yang mengeluh sakit kepala atau demam ringan saat di sekolah.",
    color: "#DC2626"
  },
  {
    id: "panadol-hijau",
    name: "Panadol Hijau",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Paracetamol 500 mg",
    usedFor: "Sakit kepala ringan, demam, nyeri ringan. Panadol reguler tanpa kafein.",
    notRecommended: "Gangguan hati berat, alergi paracetamol, konsumsi alkohol berlebihan.",
    howToUse: "1\u20132 tablet setiap 4\u20136 jam. Maksimal 8 tablet per hari. Diminum setelah makan.",
    uksNote: "Pilihan utama untuk demam ringan siswa karena tidak mengandung kafein.",
    color: "#16A34A"
  },
  {
    id: "panadol-biru",
    name: "Panadol Biru",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Paracetamol 500 mg (tablet salut biru)",
    usedFor: "Sakit kepala, demam, sakit gigi, nyeri ringan sampai sedang.",
    notRecommended: "Gangguan hati berat, alergi paracetamol, penggunaan bersamaan dengan obat lain yang mengandung paracetamol.",
    howToUse: "1\u20132 tablet setiap 4\u20136 jam. Maksimal 8 tablet per hari. Diminum setelah makan.",
    uksNote: "Digunakan sebagai alternatif pereda nyeri umum di UKS.",
    color: "#2563EB"
  },
  {
    id: "paracetamol",
    name: "Paracetamol",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Paracetamol 500 mg",
    usedFor: "Demam, sakit kepala, nyeri ringan hingga sedang, nyeri pasca vaksinasi.",
    notRecommended: "Gangguan fungsi hati, alergi paracetamol, defisiensi G6PD.",
    howToUse: "Dewasa: 1\u20132 tablet setiap 4\u20136 jam. Anak: sesuai berat badan. Maksimal 4 g/hari. Diminum setelah makan.",
    uksNote: "Obat paling sering digunakan di UKS untuk mengatasi demam dan nyeri ringan pada siswa.",
    color: "#DC2626"
  },
  {
    id: "sanmol",
    name: "Sanmol",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Paracetamol 500 mg",
    usedFor: "Demam, sakit kepala, sakit gigi, nyeri otot.",
    notRecommended: "Gangguan hati, hipersensitif terhadap paracetamol, penggunaan bersamaan obat paracetamol lain.",
    howToUse: "1 tablet setiap 4\u20136 jam. Jangan melebihi 8 tablet dalam 24 jam. Diminum sesudah makan.",
    uksNote: "Digunakan ketika Panadol tidak tersedia. Sama efektifnya untuk demam siswa.",
    color: "#F59E0B"
  },
  {
    id: "antasida",
    name: "Antasida",
    category: "Lambung & Pencernaan",
    activeIngredient: "Aluminium Hidroksida, Magnesium Hidroksida",
    usedFor: "Maag, kembung, nyeri ulu hati, mual akibat asam lambung berlebih.",
    notRecommended: "Gangguan ginjal berat, penggunaan jangka panjang tanpa pengawasan dokter, anak di bawah 6 tahun.",
    howToUse: "1\u20132 tablet dikunyah, diminum 1 jam sebelum makan atau 2 jam setelah makan dan sebelum tidur.",
    uksNote: "Sering diberikan saat siswa mengeluh mual atau perut perih akibat telat makan.",
    color: "#0EA5E9"
  },
  {
    id: "promag",
    name: "Promag",
    category: "Lambung & Pencernaan",
    activeIngredient: "Hydrotalcite 200 mg, Magnesium Hidroksida 150 mg, Simethicone 50 mg",
    usedFor: "Sakit maag, kembung, mual, nyeri lambung, perut begah.",
    notRecommended: "Gangguan ginjal berat, hipersensitif terhadap komposisi, penggunaan bersamaan antibiotik tertentu.",
    howToUse: "1\u20132 tablet dikunyah, diminum 1\u20132 jam sebelum makan. 3\u20134 kali sehari.",
    uksNote: "Obat maag paling sering diminta siswa. Biasanya diberikan saat siswa mengeluh perut perih karena telat makan.",
    color: "#22C55E"
  },
  {
    id: "omeprazole",
    name: "Omeprazole",
    category: "Lambung & Pencernaan",
    activeIngredient: "Omeprazole 20 mg",
    usedFor: "GERD, tukak lambung, sindrom Zollinger-Ellison, esofagitis erosif.",
    notRecommended: "Hipersensitif terhadap omeprazole, penggunaan bersamaan nelfinavir, ibu hamil & menyusui tanpa anjuran dokter.",
    howToUse: "1 kapsul per hari sebelum makan pagi. Telan utuh, jangan dikunyah. Durasi sesuai anjuran dokter.",
    uksNote: "Hanya diberikan jika sudah ada resep/anjuran dokter. Tidak rutin digunakan di UKS.",
    color: "#7C3AED"
  },
  {
    id: "feminax",
    name: "Feminax",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Paracetamol 500 mg, Ekstrak Hiosiami 9 mg",
    usedFor: "Nyeri haid (dismenore), kram perut saat menstruasi.",
    notRecommended: "Gangguan hati, glaukoma, retensi urin, hipersensitif terhadap komposisi, ibu hamil.",
    howToUse: "1 tablet 3 kali sehari. Diminum saat nyeri muncul. Diminum setelah makan.",
    uksNote: "Sering diminta siswi yang mengalami nyeri haid saat di sekolah. Stok selalu tersedia di UKS.",
    color: "#EC4899"
  },
  {
    id: "diapet",
    name: "Diapet",
    category: "Lambung & Pencernaan",
    activeIngredient: "Attapulgite 600 mg (atau ekstrak herbal pada varian NR)",
    usedFor: "Diare akut, diare non-spesifik, membantu mengurangi frekuensi BAB.",
    notRecommended: "Diare berdarah, demam tinggi bersamaan diare (perlu ke dokter), anak di bawah 6 tahun.",
    howToUse: "2 tablet setelah BAB pertama, lalu 1 tablet setiap setelah BAB berikutnya. Maksimal 12 tablet/hari.",
    uksNote: "Disediakan untuk siswa yang mengalami diare di sekolah. Siswa biasanya disarankan pulang jika diare berlanjut.",
    color: "#F97316"
  },
  {
    id: "mefenamic-acid",
    name: "Mefenamic Acid",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Asam Mefenamat 500 mg",
    usedFor: "Nyeri ringan\u2013sedang: sakit gigi, nyeri haid, nyeri pasca operasi ringan, sakit kepala.",
    notRecommended: "Riwayat tukak lambung, gangguan ginjal/hati, alergi NSAID, ibu hamil trimester ketiga, anak di bawah 14 tahun.",
    howToUse: "1 tablet 3 kali sehari. Diminum setelah makan. Tidak lebih dari 7 hari tanpa anjuran dokter.",
    uksNote: "Digunakan sebagai alternatif untuk nyeri yang tidak membaik dengan paracetamol. Harus diminum setelah makan.",
    color: "#DC2626"
  },
  {
    id: "cataflam",
    name: "Cataflam",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Kalium Diklofenak 25 mg / 50 mg",
    usedFor: "Nyeri pasca trauma, nyeri sendi, nyeri haid, sakit gigi, nyeri setelah operasi ringan.",
    notRecommended: "Riwayat tukak lambung, gagal ginjal, alergi NSAID/aspirin, gangguan jantung berat, ibu hamil & menyusui.",
    howToUse: "1 tablet 2\u20133 kali sehari. Diminum setelah makan. Telan utuh dengan air putih.",
    uksNote: "Jarang digunakan di UKS. Hanya diberikan untuk nyeri yang cukup berat dan biasanya dengan anjuran dokter.",
    color: "#EF4444"
  },
  {
    id: "vitamin-c",
    name: "Vitamin C",
    category: "Vitamin & Suplemen",
    activeIngredient: "Asam Askorbat (Vitamin C) 250\u2013500 mg",
    usedFor: "Menjaga daya tahan tubuh, mencegah sariawan, membantu penyembuhan luka, antioksidan.",
    notRecommended: "Riwayat batu ginjal oksalat (dosis tinggi), gangguan ginjal berat, hemokromatosis.",
    howToUse: "1 tablet per hari. Bisa dikunyah atau ditelan. Sebaiknya diminum pagi hari setelah makan.",
    uksNote: "Rutin disediakan untuk siswa yang lemas atau sariawan. Sering diberikan saat musim pergantian cuaca.",
    color: "#F59E0B"
  },
  {
    id: "vitamin-b12",
    name: "Vitamin B12",
    category: "Vitamin & Suplemen",
    activeIngredient: "Sianokobalamin (Vitamin B12) 50\u2013100 mcg",
    usedFor: "Anemia defisiensi B12, menjaga fungsi saraf, mengurangi kelelahan, membantu pembentukan sel darah merah.",
    notRecommended: "Hipersensitif terhadap kobalamin, penyakit Leber (gangguan mata herediter).",
    howToUse: "1 tablet per hari setelah makan. Telan utuh dengan air putih.",
    uksNote: "Diberikan pada siswa yang terlihat pucat dan lemas. Biasanya dikombinasikan dengan tablet tambah darah.",
    color: "#DC2626"
  },
  {
    id: "sangobion",
    name: "Sangobion",
    category: "Vitamin & Suplemen",
    activeIngredient: "Zat Besi (Fe Glukonat), Asam Folat, Vitamin B12, Vitamin C, Mangan Sulfat, Tembaga Sulfat",
    usedFor: "Anemia defisiensi besi, lemas, pucat, pencegahan anemia saat menstruasi.",
    notRecommended: "Hemokromatosis, talasemia, anemia bukan karena kekurangan zat besi, anak di bawah 12 tahun.",
    howToUse: "1 kapsul per hari. Diminum setelah makan. Hindari minum bersamaan dengan teh/kopi.",
    uksNote: "Sering diberikan untuk siswi yang pucat atau lemas, terutama saat menstruasi.",
    color: "#DC2626"
  },
  {
    id: "incidal-od",
    name: "Incidal OD",
    category: "Alergi & Antihistamin",
    activeIngredient: "Cetirizine HCl 10 mg",
    usedFor: "Rinitis alergi, biduran (urtikaria), gatal-gatal alergi, bersin-bersin.",
    notRecommended: "Gangguan ginjal berat, hipersensitif terhadap cetirizine, ibu hamil & menyusui, anak di bawah 6 tahun.",
    howToUse: "1 tablet sekali sehari. Bisa diminum kapan saja, dengan atau tanpa makan.",
    uksNote: "Diberikan saat siswa mengalami bersin-bersin atau gatal akibat alergi. Dapat menyebabkan kantuk ringan.",
    color: "#6366F1"
  },
  {
    id: "cetirizine",
    name: "Cetirizine",
    category: "Alergi & Antihistamin",
    activeIngredient: "Cetirizine diHCl 10 mg",
    usedFor: "Alergi musiman, rinitis alergi, gatal-gatal kulit, biduran.",
    notRecommended: "Gangguan ginjal/hati berat, hipersensitif terhadap cetirizine, penggunaan bersamaan alkohol, pengemudi kendaraan.",
    howToUse: "1 tablet sekali sehari, sebaiknya malam hari karena efek kantuk. Bisa dengan/tanpa makan.",
    uksNote: "Alternatif antihistamin di UKS. Siswa disarankan istirahat setelah minum karena efek kantuk.",
    color: "#8B5CF6"
  },
  {
    id: "tablet-tambah-darah",
    name: "Tablet Tambah Darah",
    category: "Vitamin & Suplemen",
    activeIngredient: "Ferrous Sulfat (Zat Besi) 200 mg, Asam Folat 0.25 mg",
    usedFor: "Anemia defisiensi besi, suplementasi besi saat menstruasi, pencegahan anemia pada remaja.",
    notRecommended: "Anemia bukan defisiensi besi, hemokromatosis, gangguan penyerapan besi, tukak lambung aktif.",
    howToUse: "1 tablet seminggu sekali untuk pencegahan. 1 tablet per hari untuk pengobatan. Diminum setelah makan.",
    uksNote: "Wajib tersedia di UKS sesuai program pemerintah. Diberikan rutin seminggu sekali kepada siswi.",
    color: "#B91C1C"
  },
  {
    id: "dexaharsen",
    name: "Dexaharsen",
    category: "Lainnya",
    activeIngredient: "Deksametason 0.5 mg",
    usedFor: "Anti-inflamasi, reaksi alergi berat, asma akut, kondisi autoimun (harus dengan resep dokter).",
    notRecommended: "Infeksi jamur sistemik, TBC aktif, penggunaan jangka panjang tanpa pengawasan dokter, ibu hamil.",
    howToUse: "Sesuai anjuran dokter. Umumnya 0.5\u20131 tablet 2\u20133 kali sehari. Diminum setelah makan.",
    uksNote: "TIDAK rutin digunakan di UKS. Hanya untuk kondisi darurat alergi berat sambil menunggu rujukan ke dokter.",
    color: "#059669"
  },
  {
    id: "renovit",
    name: "Renovit",
    category: "Vitamin & Suplemen",
    activeIngredient: "Multivitamin lengkap: Vitamin A, B1, B2, B6, B12, C, D, E, Niasinamid, Kalsium Pantotenat, Asam Folat, Mineral",
    usedFor: "Suplemen harian, memenuhi kebutuhan vitamin dan mineral, pemulihan setelah sakit, meningkatkan stamina.",
    notRecommended: "Hipervitaminosis, hipersensitif terhadap komponen, penggunaan bersamaan suplemen vitamin dosis tinggi lain.",
    howToUse: "1 tablet per hari setelah makan. Telan utuh dengan air.",
    uksNote: "Diberikan pada siswa yang terlihat lemas atau kurang fit. Bagus untuk pemulihan setelah sakit.",
    color: "#EA580C"
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    category: "Pereda Nyeri & Demam",
    activeIngredient: "Ibuprofen 200 mg / 400 mg",
    usedFor: "Nyeri ringan\u2013sedang, demam, nyeri haid, sakit kepala, nyeri sendi, nyeri otot.",
    notRecommended: "Riwayat tukak lambung, alergi NSAID/aspirin, gagal ginjal, gangguan jantung, ibu hamil trimester ketiga.",
    howToUse: "1 tablet (200\u2013400 mg) 3 kali sehari. Diminum setelah makan. Jangan melebihi 1200 mg/hari.",
    uksNote: "Digunakan sebagai alternatif jika paracetamol tidak efektif. Wajib diminum setelah makan untuk melindungi lambung.",
    color: "#0284C7"
  },
  {
    id: "etabion",
    name: "Etabion",
    category: "Vitamin & Suplemen",
    activeIngredient: "Zat Besi, Asam Folat, Vitamin B12, Vitamin C",
    usedFor: "Anemia defisiensi besi, suplementasi zat besi, meningkatkan kadar hemoglobin.",
    notRecommended: "Hemokromatosis, anemia non-defisiensi besi, hipersensitif terhadap komposisi.",
    howToUse: "1 kapsul per hari setelah makan. Hindari bersamaan dengan teh, kopi, atau susu.",
    uksNote: "Alternatif suplemen zat besi di UKS, terutama untuk siswi yang mengalami anemia ringan.",
    color: "#15803D"
  },
  {
    id: "antimo",
    name: "Antimo",
    category: "Lainnya",
    activeIngredient: "Dimenhydrinate 50 mg",
    usedFor: "Mabuk perjalanan, mual, muntah akibat perjalanan, pusing karena gerak (motion sickness).",
    notRecommended: "Anak di bawah 2 tahun, hipersensitif terhadap dimenhydrinate, penggunaan bersamaan obat penenang, epilepsi.",
    howToUse: "1 tablet diminum 30 menit sebelum perjalanan. Bisa diulang setiap 4\u20136 jam. Maksimal 3 tablet/hari.",
    uksNote: "Disediakan khusus saat ada kegiatan study tour atau karyawisata sekolah.",
    color: "#0891B2"
  },
  {
    id: "oralit",
    name: "Oralit",
    category: "Lambung & Pencernaan",
    activeIngredient: "Natrium Klorida, Kalium Klorida, Natrium Sitrat, Glukosa Anhidrat",
    usedFor: "Mengganti cairan dan elektrolit yang hilang akibat diare, muntah, atau dehidrasi ringan\u2013sedang.",
    notRecommended: "Dehidrasi berat (perlu infus), gangguan ginjal berat, ileus (sumbatan usus).",
    howToUse: "Larutkan 1 sachet dalam 200 ml air matang. Minum sedikit-sedikit setelah setiap kali BAB atau muntah.",
    uksNote: "Selalu tersedia di UKS. Diberikan saat siswa mengalami diare atau muntah untuk mencegah dehidrasi.",
    color: "#F59E0B"
  },
  {
    id: "tolak-angin",
    name: "Tolak Angin",
    category: "Lainnya",
    activeIngredient: "Ekstrak Herbal: Jahe, Mint, Adas, Daun Cengkeh, Kayu Ules",
    usedFor: "Masuk angin, perut kembung, mual, pegal-pegal, badan tidak enak.",
    notRecommended: "Hipersensitif terhadap komponen herbal, ibu hamil (konsultasi dokter), anak di bawah 5 tahun.",
    howToUse: "1 sachet diminum langsung. Bisa diminum sebelum atau sesudah makan. Boleh dicampur madu.",
    uksNote: "Obat herbal yang sering diminta siswa saat merasa tidak enak badan atau masuk angin.",
    color: "#166534"
  }
];

/* ============================================
   KATEGORI
   ============================================ */
var categories = [
  "Semua",
  "Pereda Nyeri & Demam",
  "Lambung & Pencernaan",
  "Vitamin & Suplemen",
  "Alergi & Antihistamin",
  "Lainnya"
];

/* ============================================
   SVG ICONS (inline karena tidak pakai library)
   ============================================ */
var icons = {
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 1.5 3 3-8 8-3-3a4.243 4.243 0 0 1 0-6l.5-.5a4.243 4.243 0 0 1 6 0z"/><path d="m13.5 6.5 3 3-8 8-3-3"/><path d="m10.5 22.5 3-3 8-8-3-3"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/></svg>',
  thumbsUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/></svg>',
  thumbsDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>',
  packageSearch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/><circle cx="18.5" cy="15.5" r="2.5"/><path d="M20.27 17.27 22 19"/></svg>'
};

/* ============================================
   VARIABEL GLOBAL
   ============================================ */
var currentSearch = "";
var currentCategory = "Semua";

/* ============================================
   FUNGSI: Render kartu obat
   ============================================ */
function renderMedicineCards() {
  var grid = document.getElementById("medicineGrid");
  var emptyState = document.getElementById("emptyState");
  var resultsCount = document.getElementById("resultsCount");

  // Filter obat berdasarkan pencarian dan kategori
  var filtered = medicines.filter(function (med) {
    var matchSearch = med.name.toLowerCase().indexOf(currentSearch.toLowerCase()) !== -1;
    var matchCategory = currentCategory === "Semua" || med.category === currentCategory;
    return matchSearch && matchCategory;
  });

  // Update jumlah hasil
  resultsCount.innerHTML = "Menampilkan <strong>" + filtered.length + "</strong> obat";

  // Tampilkan empty state jika tidak ada hasil
  if (filtered.length === 0) {
    grid.style.display = "none";
    emptyState.classList.add("visible");
    return;
  }

  grid.style.display = "";
  emptyState.classList.remove("visible");

  // Buat HTML kartu
  var html = "";
  for (var i = 0; i < filtered.length; i++) {
    var med = filtered[i];
    html += '<button class="medicine-card" onclick="openModal(\'' + med.id + '\')">';
    html += '  <div class="card-icon" style="background-color: ' + med.color + '15;">';
    html += '    <span style="color: ' + med.color + ';">' + icons.pill + '</span>';
    html += '  </div>';
    html += '  <span class="card-name">' + med.name + '</span>';
    html += '  <span class="card-category">' + med.category + '</span>';
    html += '  <span class="card-hint">Lihat Detail</span>';
    html += '</button>';
  }

  grid.innerHTML = html;
}

/* ============================================
   FUNGSI: Render tombol kategori
   ============================================ */
function renderCategories() {
  var container = document.getElementById("categoryFilter");
  var html = "";

  for (var i = 0; i < categories.length; i++) {
    var cat = categories[i];
    var activeClass = cat === currentCategory ? " active" : "";
    html += '<button class="category-btn' + activeClass + '" onclick="setCategory(\'' + cat + '\')">';
    html += cat;
    html += '</button>';
  }

  container.innerHTML = html;
}

/* ============================================
   FUNGSI: Set kategori aktif
   ============================================ */
function setCategory(category) {
  currentCategory = category;
  renderCategories();
  renderMedicineCards();
}

/* ============================================
   FUNGSI: Pencarian obat
   ============================================ */
function handleSearch() {
  var input = document.getElementById("searchInput");
  var clearBtn = document.getElementById("searchClear");

  currentSearch = input.value;

  // Tampilkan/sembunyikan tombol clear
  if (currentSearch.length > 0) {
    clearBtn.classList.add("visible");
  } else {
    clearBtn.classList.remove("visible");
  }

  renderMedicineCards();
}

function clearSearch() {
  var input = document.getElementById("searchInput");
  input.value = "";
  currentSearch = "";
  document.getElementById("searchClear").classList.remove("visible");
  renderMedicineCards();
}

/* ============================================
   FUNGSI: Modal detail obat
   ============================================ */
function openModal(medicineId) {
  // Cari obat berdasarkan ID
  var med = null;
  for (var i = 0; i < medicines.length; i++) {
    if (medicines[i].id === medicineId) {
      med = medicines[i];
      break;
    }
  }

  if (!med) return;

  // Isi konten modal
  var modal = document.getElementById("modalOverlay");
  var content = document.getElementById("modalInner");

  // Bangun HTML modal
  var sections = [
    { icon: icons.flask,      label: "Kandungan Aktif",         value: med.activeIngredient, color: "#0EA5E9" },
    { icon: icons.thumbsUp,   label: "Digunakan Saat",          value: med.usedFor,          color: "#22C55E" },
    { icon: icons.thumbsDown, label: "Tidak Disarankan Saat",   value: med.notRecommended,   color: "#EF4444" },
    { icon: icons.book,       label: "Cara Pakai Umum",         value: med.howToUse,          color: "#8B5CF6" },
    { icon: icons.clipboard,  label: "Catatan UKS",             value: med.uksNote,           color: "#F59E0B" }
  ];

  var html = '';

  // Header
  html += '<div class="modal-header">';
  html += '  <div class="modal-medicine-icon" style="background-color: ' + med.color + '15;">';
  html += '    <span style="color: ' + med.color + ';">' + icons.pill + '</span>';
  html += '  </div>';
  html += '  <div class="modal-title-group">';
  html += '    <div class="modal-medicine-name">' + med.name + '</div>';
  html += '    <span class="modal-medicine-category" style="background-color: ' + med.color + ';">' + med.category + '</span>';
  html += '  </div>';
  html += '  <button class="modal-close-btn" onclick="closeModal()" aria-label="Tutup">';
  html += '    <span>' + icons.x + '</span>';
  html += '  </button>';
  html += '</div>';

  // Body
  html += '<div class="modal-body">';
  for (var i = 0; i < sections.length; i++) {
    var s = sections[i];
    html += '<div class="info-row">';
    html += '  <div class="info-icon" style="background-color: ' + s.color + '15;">';
    html += '    <span style="color: ' + s.color + ';">' + s.icon + '</span>';
    html += '  </div>';
    html += '  <div class="info-text">';
    html += '    <div class="info-label">' + s.label + '</div>';
    html += '    <div class="info-value">' + s.value + '</div>';
    html += '  </div>';
    html += '</div>';
  }
  html += '</div>';

  // Footer
  html += '<div class="modal-footer">';
  html += '  <p class="modal-disclaimer">Informasi ini bersifat umum dan bukan pengganti konsultasi medis profesional. Selalu konsultasikan dengan dokter atau tenaga kesehatan.</p>';
  html += '</div>';

  content.innerHTML = html;

  // Tampilkan modal
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  var modal = document.getElementById("modalOverlay");
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

/* ============================================
   INISIALISASI saat halaman selesai dimuat
   ============================================ */
document.addEventListener("DOMContentLoaded", function () {
  renderCategories();
  renderMedicineCards();

  // Event listener pencarian
  document.getElementById("searchInput").addEventListener("input", handleSearch);

  // Tutup modal ketika klik backdrop
  document.getElementById("modalBackdrop").addEventListener("click", closeModal);

  // Tutup modal dengan tombol Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
  });
});