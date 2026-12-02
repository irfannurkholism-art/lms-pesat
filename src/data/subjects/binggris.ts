import { Question, TipeSoal } from "../../types/cbt";

const MAPEL = "Bahasa Inggris";
const TP1 = "Memahami informasi dari teks lisan, tulis, dan visual sederhana.";
const TP2 = "Mengidentifikasi informasi penting dalam berbagai teks sederhana.";
const TP3 = "Menggunakan ungkapan sederhana dalam komunikasi lisan.";

export const BINGGRIS_EXAM_QUESTIONS: Question[] = [
  // ==================== 10 PILIHAN GANDA (Skor 1) ====================
  {
    id: "bing-q-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Ibu membeli sayuran berwarna jingga yang sangat disukai kelinci dan baik untuk kesehatan mata. Dalam bahasa Inggris, kalimat yang tepat untuk menyebutkan sayuran tersebut adalah "My mother buys a fresh orange ...."',
    opsiJawaban: ["Spinach", "Carrot", "Cabbage", "Eggplant"],
    kunciJawaban: "Carrot",
    rubrik: "Kunci: B (Carrot). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Di atas meja makan terdapat 3 sisir pisang matang yang baru dipetik Ayah dari kebun. Ungkapan bahasa Inggris yang tepat untuk menyatakan "3 sisir pisang" (bentuk plural) tersebut adalah ....',
    opsiJawaban: [
      "Three slice of banana",
      "Three head of bananas",
      "Three bunches of bananas",
      "Three piece of banana",
    ],
    kunciJawaban: "Three bunches of bananas",
    rubrik: "Kunci: C (Three bunches of bananas). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan letak benda di dapur berikut!\nKompor (stove) berada tepat di tengah-tengah, yaitu di sebelah kanan wastafel (sink) dan di sebelah kiri kulkas (refrigerator). Kata depan (preposition of place) yang tepat untuk melengkapi kalimat "The stove is ... the sink and the refrigerator" adalah ....',
    opsiJawaban: ["Between", "Behind", "Under", "In front of"],
    kunciJawaban: "Between",
    rubrik: "Kunci: A (Between). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Rina ingin membuat segelas teh hangat (hot tea). Perhatikan langkah-langkah (cooking steps) yang masih acak berikut:\n(1) Pour the hot water into the glass (Tuangkan air panas ke dalam gelas).\n(2) Wash the glass first (Cuci gelas terlebih dahulu).\n(3) Stir it well with a spoon (Aduk rata menggunakan sendok).\n(4) Put a teabag and sugar into the glass (Masukkan kantong teh dan gula ke dalam gelas).\nUrutan langkah membuat teh hangat yang paling logis adalah ....",
    opsiJawaban: ["1 - 2 - 3 - 4", "2 - 1 - 4 - 3", "4 - 1 - 2 - 3", "2 - 4 - 1 - 3"],
    kunciJawaban: "2 - 4 - 1 - 3",
    rubrik: "Kunci: D (2 - 4 - 1 - 3). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Bacalah petunjuk berikut: "Mr. Budi is a doctor. Every day, he examines sick people and gives them medicine." Berdasarkan informasi tersebut, tempat umum (place in our neighborhood) tempat Pak Budi bekerja adalah ....',
    opsiJawaban: ["Post office", "Bakery", "Hospital", "Library"],
    kunciJawaban: "Hospital",
    rubrik: "Kunci: C (Hospital). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bacalah teks berikut!\n"Mrs. Ani goes to the market. She buys a head of cabbage for Rp8.000,00 and two bags of apples. One bag of apples is Rp8.500,00."\nBerdasarkan teks tersebut, total uang yang harus dibayar Bu Ani untuk 1 bonggol kubis dan 2 kantong apel adalah ....',
    opsiJawaban: ["Rp16.500,00", "Rp25.000,00", "Rp26.000,00", "Rp33.000,00"],
    kunciJawaban: "Rp25.000,00",
    rubrik: "Kunci: B (Rp25.000,00). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Perhatikan petunjuk denah berikut!\nDi Jalan Merdeka, Bank berada di sebelah utara Park (taman). Museum berada tepat di seberang (across from) Bank. Sedangkan Police Station berada di belakang Park. Jika Dodi berdiri di depan Bank lalu menyeberang jalan (cross the street), maka tempat yang didatangi Dodi adalah ....",
    opsiJawaban: ["Museum", "Police Station", "Park", "School"],
    kunciJawaban: "Museum",
    rubrik: "Kunci: A (Museum). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Lani ingin menanyakan jumlah buah mangga yang ada di dalam keranjang kepada Siti. Kata tanya yang tepat untuk melengkapi dialog "... mangoes are there in the basket?" adalah ....',
    opsiJawaban: ["How many", "How much", "Where is", "What time"],
    kunciJawaban: "How many",
    rubrik: "Kunci: A (How many). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan dialog di toko buah berikut!\nBuyer: "How much is a basket of strawberries?" (Berapa harga satu keranjang stroberi?)\nSeller: "It is Rp15.000,00."\nJika pembeli membeli 2 keranjang stroberi (two baskets of strawberries), maka penjual akan menyebutkan total harganya dalam bahasa Inggris yaitu ....',
    opsiJawaban: [
      "Fifteen thousand rupiahs",
      "Twenty-five thousand rupiahs",
      "Thirty thousand rupiahs",
      "Forty thousand rupiahs",
    ],
    kunciJawaban: "Thirty thousand rupiahs",
    rubrik: "Kunci: C (Thirty thousand rupiahs). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing-q-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Seorang turis bertanya kepada Bima cara menuju City Landmark (Alun-Alun Kota). Bima ingin mengatakan "Jalan lurus saja, lalu belok kiri di perempatan". Ungkapan giving direction yang harus diucapkan Bima adalah ....',
    opsiJawaban: [
      "Turn right and go back at the T-junction",
      "Go straight and turn left at the crossroads",
      "Go upstairs and turn around",
      "Stop here and cross the bridge",
    ],
    kunciJawaban: "Go straight and turn left at the crossroads",
    rubrik: "Kunci: B (Go straight and turn left at the crossroads). Skor Maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 10 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "bing-q-11",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dalam bahasa Inggris, kita mengenal kosakata fruits (buah-buahan) dan vegetables (sayur-sayuran). Pilih 2 (dua) pasangan kelompok kata yang tepat di bawah ini:",
    opsiJawaban: [
      "Watermelon, pineapple, dan grapes termasuk kelompok fruits (buah-buahan)",
      "Spinach, broccoli, dan cauliflower termasuk kelompok vegetables (sayur-sayuran)",
      "Frying pan, plate, dan spoon termasuk kelompok fruits (buah-buahan)",
      "Cabbage, carrot, dan potato termasuk kelompok kitchen tools (alat dapur)",
    ],
    kunciJawaban: [
      "Watermelon, pineapple, dan grapes termasuk kelompok fruits (buah-buahan)",
      "Spinach, broccoli, dan cauliflower termasuk kelompok vegetables (sayur-sayuran)",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 2 jika benar semua, Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "bing-q-12",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Di meja dapur terdapat: 1 bonggol kubis, 4 potong roti tawar, dan 2 ikat bayam. Pilih 2 (dua) penulisan bahasa Inggris yang tepat untuk daftar bahan makanan tersebut:",
    opsiJawaban: [
      '1 bonggol kubis ditulis "a head of cabbage" (bentuk singular)',
      '4 potong roti tawar ditulis "one bag of bread"',
      '4 potong roti tawar ditulis "four slices of bread" (bentuk plural)',
      '2 ikat bayam ditulis "two basket of apple"',
    ],
    kunciJawaban: [
      '1 bonggol kubis ditulis "a head of cabbage" (bentuk singular)',
      '4 potong roti tawar ditulis "four slices of bread" (bentuk plural)',
    ],
    rubrik: "Kunci: A dan C. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-13",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kakak sedang memasak sup sayur di dapur (kitchen). Ia mengupas kentang, memotong wortel, lalu merebusnya di dalam panci. Pilih 2 (dua) pernyataan analisis hubungan antara kegiatan memasak (cooking steps) dan alat dapur (things in the kitchen) yang tepat:",
    opsiJawaban: [
      'Untuk kegiatan "peel the potato" dan "cut the carrot", Kakak membutuhkan knife (pisau) dan cutting board (talenan)',
      'Untuk kegiatan "boil the soup" dan "stir the soup", Kakak membutuhkan pot/saucepan (panci) dan ladle/spoon (sendok sayur)',
      "Untuk mengupas kentang (peel the potato), Kakak menggunakan broom (sapu)",
      'Kegiatan "fry the fish" artinya mencuci ikan di dalam kulkas',
    ],
    kunciJawaban: [
      'Untuk kegiatan "peel the potato" dan "cut the carrot", Kakak membutuhkan knife (pisau) dan cutting board (talenan)',
      'Untuk kegiatan "boil the soup" dan "stir the soup", Kakak membutuhkan pot/saucepan (panci) dan ladle/spoon (sendok sayur)',
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-14",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Bacalah teks berikut:\n"In my kitchen, the blender is on the table. The trash can is under the table. The plates are on the rack beside the sink."\nPilih 2 (dua) informasi yang sesuai dengan isi teks tersebut:',
    opsiJawaban: [
      "Blender berada di atas meja (on the table)",
      "Tempat sampah berada di bawah meja (under the table)",
      "Piring-piring berada di dalam tempat sampah",
      "Blender berada di bawah wastafel (under the sink)",
    ],
    kunciJawaban: [
      "Blender berada di atas meja (on the table)",
      "Tempat sampah berada di bawah meja (under the table)",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-15",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bacalah teks berikut:\n"In our town, there is a big Apple Monument as a famous landmark. Behind the monument, there is a town square. Across from the monument, there is a post office to send letters."\nPilih 2 (dua) pernyataan yang tepat berdasarkan teks tersebut:',
    opsiJawaban: [
      "Apple Monument adalah penanda lokasi (landmark) yang terkenal di kota tersebut",
      "Post office terletak di belakang (behind) Apple Monument",
      "Tempat untuk mengirim surat (post office) berada di seberang (across from) monumen",
      "Town square adalah tempat untuk memeriksa orang sakit",
    ],
    kunciJawaban: [
      "Apple Monument adalah penanda lokasi (landmark) yang terkenal di kota tersebut",
      "Tempat untuk mengirim surat (post office) berada di seberang (across from) monumen",
    ],
    rubrik: "Kunci: A dan C. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-16",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Untuk membuat 1 mangkuk Fruit Salad, dibutuhkan: 2 apples, 5 strawberries, dan 3 slices of melon. Jika Ibu guru meminta kelompok Siti membuat 3 mangkuk Fruit Salad, pilih 2 (dua) pernyataan yang tepat:",
    opsiJawaban: [
      "Kelompok Siti membutuhkan total 6 apples (6 buah apel)",
      "Jumlah stroberi yang harus dicuci (wash) oleh kelompok Siti adalah 15 strawberries",
      "Jumlah potongan melon (slices of melon) yang dibutuhkan adalah 6 potong",
      "Total seluruh apel dan stroberi untuk 3 mangkuk salad adalah 10 buah",
    ],
    kunciJawaban: [
      "Kelompok Siti membutuhkan total 6 apples (6 buah apel)",
      "Jumlah stroberi yang harus dicuci (wash) oleh kelompok Siti adalah 15 strawberries",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-17",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Bacalah teks resep berikut:\n"First, heat a little oil in the frying pan. Second, put the chopped garlic and egg, then stir them. Third, put a plate of rice and pour some sweet soy sauce. Mix them well until cooked."\nPilih 2 (dua) pernyataan analisis yang tepat berdasarkan teks tersebut:',
    opsiJawaban: [
      "Alat utama yang digunakan untuk memasak pada langkah pertama adalah frying pan (wajan penggorengan)",
      "Kecap manis (sweet soy sauce) dituangkan (pour) pada langkah ketiga setelah nasi dimasukkan",
      "Telur dimasukkan paling akhir setelah kompor dimatikan",
      'Kata "mix them well" berarti membuang nasi ke tempat sampah',
    ],
    kunciJawaban: [
      "Alat utama yang digunakan untuk memasak pada langkah pertama adalah frying pan (wajan penggorengan)",
      "Kecap manis (sweet soy sauce) dituangkan (pour) pada langkah ketiga setelah nasi dimasukkan",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-18",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dalam percakapan bahasa Inggris, How many digunakan untuk menanyakan jumlah benda yang dapat dihitung, sedangkan How much digunakan untuk menanyakan benda tak terhitung atau menanyakan harga. Pilih 2 (dua) kalimat tanya yang penggunaannya tepat:",
    opsiJawaban: [
      '"How many carrots are in the basket?" (Berapa banyak wortel di dalam keranjang?)',
      '"How much is a kilogram of oranges?" (Berapa harga satu kilogram jeruk?)',
      '"How many is the price of this cabbage?"',
      '"How much apples do you have?"',
    ],
    kunciJawaban: [
      '"How many carrots are in the basket?" (Berapa banyak wortel di dalam keranjang?)',
      '"How much is a kilogram of oranges?" (Berapa harga satu kilogram jeruk?)',
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-19",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Doni bertemu siswa baru yang ingin pergi ke Library (perpustakaan). Pilih 2 (dua) ungkapan tanya jawab komunikasi lisan yang sopan dan tepat digunakan:",
    opsiJawaban: [
      'Siswa baru bertanya: "Excuse me, can you tell me the way to the library?"',
      'Doni menjawab: "Peel the banana and pour the water into the library."',
      'Doni memberi petunjuk: "Go straight past the canteen, then turn right. The library is beside the mosque."',
      'Siswa baru bertanya: "How much is a slice of library?"',
    ],
    kunciJawaban: [
      'Siswa baru bertanya: "Excuse me, can you tell me the way to the library?"',
      'Doni memberi petunjuk: "Go straight past the canteen, then turn right. The library is beside the mosque."',
    ],
    rubrik: "Kunci: A dan C. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-20",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Di kantin sekolah: a bowl of vegetable soup harganya Rp10.000,00, a slice of watermelon Rp3.000,00, dan a glass of orange juice Rp5.000,00. Raka membawa uang Rp20.000,00 dan berkata: "I want one bowl of vegetable soup, two slices of watermelon, and one glass of orange juice, please."\nPilih 2 (dua) pernyataan evaluasi yang tepat:',
    opsiJawaban: [
      "Total harga makanan dan minuman yang dipesan Raka adalah Rp21.000,00 sehingga uang Raka kurang Rp1.000,00",
      "Agar uang Rp20.000,00 miliknya cukup, Raka sebaiknya memesan 1 potong semangka saja (one slice of watermelon) sehingga totalnya Rp18.000,00",
      "Uang Raka masih bersisa Rp5.000,00 jika ia membeli seluruh pesanan awalnya",
      "Harga two slices of watermelon adalah Rp9.000,00",
    ],
    kunciJawaban: [
      "Total harga makanan dan minuman yang dipesan Raka adalah Rp21.000,00 sehingga uang Raka kurang Rp1.000,00",
      "Agar uang Rp20.000,00 miliknya cukup, Raka sebaiknya memesan 1 potong semangka saja (one slice of watermelon) sehingga totalnya Rp18.000,00",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 10 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "bing-q-21",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Buah tropis ini memiliki kulit berduri tajam (sharp thorns) dan aroma yang sangat kuat. Dalam bahasa Inggris, kalimat "My father likes to eat ..." dilengkapi dengan nama buah yaitu ....',
    opsiJawaban: [],
    kunciJawaban: "Durian|a durian",
    rubrik: "Kunci: Durian. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-22",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Bentuk tunggal (singular) untuk satu buah tomat adalah one tomato. Jika Ibu membeli 5 buah tomat di pasar, maka bentuk jamaknya (plural) ditulis five ....",
    opsiJawaban: [],
    kunciJawaban: "Tomatoes|tomatoes",
    rubrik: "Kunci: Tomatoes. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-23",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Untuk menyatakan satuan "seikat bayam" dalam bahasa Inggris, kita melengkapi frasa "a ... of spinach" dengan kata ....',
    opsiJawaban: [],
    kunciJawaban: "Bunch|bunch",
    rubrik: "Kunci: Bunch. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-24",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Di rak piring dapur (kitchen rack) terdapat twelve plates (12 piring) dan eight glasses (8 gelas). Jumlah seluruh piring dan gelas di rak tersebut jika ditulis dalam bahasa Inggris adalah ....",
    opsiJawaban: [],
    kunciJawaban: "Twenty|20|twenty",
    rubrik: "Kunci: Twenty / 20. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-25",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Perhatikan kalimat berikut: "Mother wants to fry an egg on the stove." Alat dapur (thing in the kitchen) berbentuk datar dan bertangkai yang digunakan Ibu untuk menggoreng telur tersebut adalah ....',
    opsiJawaban: [],
    kunciJawaban: "Frying pan|pan",
    rubrik: "Kunci: Frying pan / pan. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-26",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Sebelum memotong atau memakan buah pisang dan mangga, kita harus mengupas kulitnya terlebih dahulu. Kata kerja bahasa Inggris untuk "mengupas" pada kalimat "Please ... the banana skin!" adalah ....',
    opsiJawaban: [],
    kunciJawaban: "Peel|peel",
    rubrik: "Kunci: Peel. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-27",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Perhatikan posisi tempat berikut: "The school is in front of the city park." (Sekolah berada di depan taman kota). Itu berarti taman kota berada di belakang sekolah, sehingga dalam bahasa Inggris ditulis: "The city park is ... the school."',
    opsiJawaban: [],
    kunciJawaban: "Behind|behind",
    rubrik: "Kunci: Behind. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-28",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Lengkapilah kalimat tanya pembeli kepada penjual berikut: "... is a bag of sugar?" (Berapa harga sekantong gula pasir?). Kata tanya yang tepat adalah ....',
    opsiJawaban: [],
    kunciJawaban: "How much|how much",
    rubrik: "Kunci: How much. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-29",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Untuk menuju Bakery (toko roti), polisi memberi petunjuk: "Walk straight for three blocks, then turn left and walk for two blocks." Total blok jalan yang harus dilalui pejalan kaki tersebut adalah ... blocks.',
    opsiJawaban: [],
    kunciJawaban: "Five|5|five",
    rubrik: "Kunci: Five / 5. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing-q-30",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Saat melewati pertigaan (T-junction), terdapat papan penunjuk arah menuju Museum Angkut dengan tanda panah mengarah ke sebelah kanan. Ungkapan giving direction dalam bahasa Inggris untuk "belok kanan" adalah ....',
    opsiJawaban: [],
    kunciJawaban: "Turn right|turn right",
    rubrik: "Kunci: Turn right. Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 5 URAIAN (Skor Maksimal 4) ====================
  {
    id: "bing-q-31",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Ibu mencatat daftar belanjaan berikut: (a) 2 ikat bayam, (b) 1 keranjang apel, (c) 3 potong buah melon.\nTuliskan ketiga daftar belanjaan Ibu tersebut ke dalam bahasa Inggris menggunakan satuan benda (a bunch / a basket / a slice) serta bentuk singular/plural yang tepat, lalu hitunglah berapa total ikat, keranjang, dan potong yang dibeli Ibu!",
    opsiJawaban: [],
    kunciJawaban:
      "(1) Two bunches of spinach, (2) One basket of apples, (3) Three slices of melon. Total item satuan = 2 + 1 + 3 = 6.",
    rubrik:
      "Skor Maksimal 4: Ketiga frasa bahasa Inggris beserta satuan singular/plural ditulis benar (masing-masing 1 poin, total 3 poin) dan perhitungan total satuan 2 + 1 + 3 = 6 tepat (1 poin).",
    bobotSkor: 4,
  },
  {
    id: "bing-q-32",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Sebutkan 4 (empat) benda yang ada di dapur (things in the kitchen), kemudian buatlah 4 kalimat sederhana dalam bahasa Inggris untuk menjelaskan letak benda-benda tersebut menggunakan kata depan (on, in, under, beside, atau between)!",
    opsiJawaban: [],
    kunciJawaban:
      "Menuliskan 4 kalimat benar menggunakan kosakata things in the kitchen dan preposition of place (misal: The plate is on the table, The stove is beside the sink, The spoon is in the glass, The trash can is under the table).",
    rubrik:
      "Skor Maksimal 4: Setiap kalimat sederhana berbahasa Inggris yang benar menggunakan kosakata benda dapur dan preposition of place (on, in, under, beside, between) mendapat 1 poin (total 4 poin).",
    bobotSkor: 4,
  },
  {
    id: "bing-q-33",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Perhatikan daftar harga di Fresh Market berikut!\nA bag of potatoes = Rp12.000,00\nA bunch of bananas = Rp10.000,00\nA kilogram of grapes = Rp25.000,00\nSinta membawa uang Rp50.000,00. Ia membeli one bag of potatoes dan two bunches of bananas.\n(a) Hitunglah total belanjaan Sinta dan sisa uang kembaliannya! Apakah sisa uang Sinta cukup untuk membeli one kilogram of grapes? Jelaskan!\n(b) Tuliskan kalimat tanya dalam bahasa Inggris menggunakan "How much..." untuk menanyakan harga sekilo anggur!',
    opsiJawaban: [],
    kunciJawaban:
      '(a) Total belanja = Rp12.000 + (2 × Rp10.000) = Rp32.000. Kembalian = Rp50.000 - Rp32.000 = Rp18.000. Sisa uang Rp18.000 tidak cukup untuk membeli anggur seharga Rp25.000 (kurang Rp7.000). (b) Kalimat tanya: "How much is a kilogram of grapes?"',
    rubrik:
      "Skor Maksimal 4: (a) Menghitung total belanja Rp32.000 & kembalian Rp18.000 (1.5 poin) serta menjelaskan uang tidak cukup/kurang Rp7.000 (1.5 poin); (b) Kalimat tanya 'How much is a kilogram of grapes?' tepat (1 poin).",
    bobotSkor: 4,
  },
  {
    id: "bing-q-34",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kamu ingin menjelaskan cara membuat jus mangga (Mango Juice) kepada temanmu. Susunlah 4 (empat) kalimat perintah langkah pembuatannya (cooking steps) secara berurutan dalam bahasa Inggris dengan memanfaatkan kata kerja berikut: wash (cuci), peel and cut (kupas dan potong), put and pour (masukkan dan tuangkan), serta blend (haluskan dengan blender)!",
    opsiJawaban: [],
    kunciJawaban:
      "1. Wash the mangoes. 2. Peel and cut the mangoes into small pieces. 3. Put the mangoes and pour water/sugar into the blender. 4. Blend them well and serve.",
    rubrik:
      "Skor Maksimal 4: Menyusun 4 langkah berurutan dalam bahasa Inggris dengan struktur kalimat perintah yang logis menggunakan kata kerja wash, peel/cut, put/pour, dan blend (masing-masing langkah bernilai 1 poin).",
    bobotSkor: 4,
  },
  {
    id: "bing-q-35",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Bayangkan sekolahmu berada di Jalan Kartini. Untuk pergi ke Alun-Alun Kota Batu (City Square), seseorang harus berjalan lurus melewati Bank, lalu belok kanan di perempatan, dan Alun-Alun berada di sebelah kiri di seberang Masjid Agung. Buatlah sebuah dialog singkat (antara Tourist dan You) dalam bahasa Inggris untuk menanyakan dan memberikan petunjuk arah menuju City Square tersebut!",
    opsiJawaban: [],
    kunciJawaban:
      'Tourist: "Excuse me, can you tell me the way to the City Square?" You: "Sure! Go straight past the bank, then turn right at the crossroads. The City Square is on the left, across from the Grand Mosque (Masjid Agung)."',
    rubrik:
      "Skor Maksimal 4: Dialog memuat ungkapan sopan bertanya arah dari Tourist (1.5 poin) dan petunjuk arah dari You secara akurat sesuai rute (go straight, turn right at the crossroads, on the left/across from) dalam bahasa Inggris (2.5 poin).",
    bobotSkor: 4,
  },
];

export const BINGGRIS_PRACTICE_QUESTIONS: Question[] = [
  // ==================== 3 PILIHAN GANDA (Skor 1) ====================
  {
    id: "lat-bing-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Buah ini berbentuk bulat kecil berwarna ungu atau hijau, tumbuh bergerombol dalam satu tangkai, dan rasanya manis segar. Dalam bahasa Inggris, kalimat "Siti eats a bunch of ..." dilengkapi dengan nama buah yaitu ....',
    opsiJawaban: ["Papaya", "Grapes", "Pineapple", "Avocado"],
    kunciJawaban: "Grapes",
    rubrik: "Kunci: B (Grapes / anggur). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-bing-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bacalah teks berikut!\n"Beni buys two loaves of bread and a bottle of milk at the supermarket. One loaf of bread is Rp12.000,00 and a bottle of milk is Rp9.000,00."\nTotal uang yang harus dibayar Beni adalah ....',
    opsiJawaban: ["Rp21.000,00", "Rp30.000,00", "Rp33.000,00", "Rp36.000,00"],
    kunciJawaban: "Rp33.000,00",
    rubrik: "Kunci: C (2 × Rp12.000 + Rp9.000 = Rp33.000,00). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-bing-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Seseorang ingin membeli 2 kilogram gula pasir di toko dan bertanya kepada penjual tentang harganya. Kalimat tanya yang paling tepat dalam bahasa Inggris adalah ....',
    opsiJawaban: [
      "How many is two kilos of sugar?",
      "How much are two kilograms of sugar?",
      "Where is the sugar going?",
      "How many sugar do you drink?",
    ],
    kunciJawaban: "How much are two kilograms of sugar?",
    rubrik:
      "Kunci: B (Untuk menanyakan harga barang jamak digunakan 'How much are...'). Skor Maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 3 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "lat-bing-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Perhatikan daftar bahan makanan dan satuannya di dapur Ibu. Pilih 2 (dua) penulisan frasa bahasa Inggris yang benar:",
    opsiJawaban: [
      "Dua botol minyak goreng ditulis: two bottles of cooking oil",
      "Satu ikat kangkung ditulis: a bunch of water spinach",
      "Tiga gelas susu ditulis: three slices of milk",
      "Lima buah kentang ditulis: five potato",
    ],
    kunciJawaban: [
      "Dua botol minyak goreng ditulis: two bottles of cooking oil",
      "Satu ikat kangkung ditulis: a bunch of water spinach",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-bing-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Bacalah teks berikut!\n"Next to the elementary school, there is a cozy library. Across from the library, there is a big mosque. Behind the school, there is a green park."\nPilih 2 (dua) informasi yang sesuai dengan teks tersebut:',
    opsiJawaban: [
      "Perpustakaan (library) terletak di sebelah sekolah dasar",
      "Masjid besar (mosque) berada tepat di seberang perpustakaan",
      "Taman hijau (park) terletak di depan masjid",
      "Sekolah dasar berada di seberang taman hijau",
    ],
    kunciJawaban: [
      "Perpustakaan (library) terletak di sebelah sekolah dasar",
      "Masjid besar (mosque) berada tepat di seberang perpustakaan",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-bing-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Ketika ada tamu atau wisatawan tersesat dan menanyakan jalan menuju Museum, pilih 2 (dua) ungkapan bahasa Inggris yang tepat untuk diucapkan:",
    opsiJawaban: [
      'Bertanya sopan: "Excuse me, could you show me the way to the museum?"',
      'Memberi arah: "Go straight ahead, then turn left at the T-junction."',
      'Bertanya harga: "How much is the museum?"',
      'Memasak: "Boil the water and stir it well."',
    ],
    kunciJawaban: [
      'Bertanya sopan: "Excuse me, could you show me the way to the museum?"',
      'Memberi arah: "Go straight ahead, then turn left at the T-junction."',
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },

  // ==================== 2 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "lat-bing-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Alat dapur yang digunakan untuk memotong sayuran di atas talenan (cutting board) dalam bahasa Inggris disebut ....',
    opsiJawaban: [],
    kunciJawaban: "Knife|knife|a knife",
    rubrik: "Kunci: Knife. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-bing-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Di dalam kulkas terdapat seven apples (7 apel) dan nine oranges (9 jeruk). Jumlah seluruh buah tersebut jika ditulis dalam bahasa Inggris adalah ....',
    opsiJawaban: [],
    kunciJawaban: "Sixteen|16|sixteen",
    rubrik: "Kunci: Sixteen / 16 (7 + 9 = 16). Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 2 URAIAN (Skor Maksimal 4) ====================
  {
    id: "lat-bing-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Perhatikan daftar harga di kantin sekolah berikut:\n- A plate of fried rice = Rp12.000,00\n- A glass of iced tea = Rp4.000,00\n- A piece of fried banana = Rp2.000,00\nDina membawa uang Rp25.000,00 dan membeli 1 plate of fried rice, 2 glasses of iced tea, serta 2 pieces of fried banana.\n(a) Hitunglah total belanjaan Dina dan sisa uang kembaliannya!\n(b) Tuliskan pesanan makanan dan minuman Dina tersebut dalam satu kalimat bahasa Inggris yang sopan!",
    opsiJawaban: [],
    kunciJawaban:
      '(a) Total = Rp12.000 + (2 × Rp4.000) + (2 × Rp2.000) = Rp12.000 + Rp8.000 + Rp4.000 = Rp24.000. Sisa uang = Rp25.000 - Rp24.000 = Rp1.000. (b) "I want one plate of fried rice, two glasses of iced tea, and two pieces of fried banana, please."',
    rubrik:
      "Skor Maksimal 4: (a) Total belanja Rp24.000 dan kembalian Rp1.000 benar (2 poin); (b) Kalimat pemesanan dalam bahasa Inggris dengan bentuk singular/plural tepat dan sopan (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "lat-bing-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Susunlah 4 (empat) langkah cara membuat sandwich (roti lapis telur) secara berurutan dalam bahasa Inggris menggunakan kata kerja perintah: prepare (siapkan), fry (goreng), put (letakkan), dan cover/serve (tutup/sajikan)!",
    opsiJawaban: [],
    kunciJawaban:
      "1. Prepare two slices of bread and an egg. 2. Fry the egg in the frying pan. 3. Put the fried egg on a slice of bread. 4. Cover with another slice of bread and serve it.",
    rubrik:
      "Skor Maksimal 4: Menyusun 4 langkah berurutan dalam bahasa Inggris yang logis menggunakan keempat kata kerja yang diminta (masing-masing langkah bernilai 1 poin).",
    bobotSkor: 4,
  },
];
