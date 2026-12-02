import { Question, TipeSoal } from "../../types/cbt";

const MAPEL = "Bahasa Inggris";
const TP1 = "Memahami informasi dari teks lisan, tulis, dan visual sederhana.";
const TP2 = "Menafsirkan informasi dan makna dalam berbagai teks sederhana.";
const TP3 = "Menyampaikan informasi dan pengalaman secara lisan.";

export const BINGGRIS_VI_EXAM_QUESTIONS: Question[] = [
  // 10 Pilihan Ganda (Skor 1)
  {
    id: "bing6-q-1",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Ibu membeli sayuran hijau yang berdaun keriting dan rasanya sedikit pahit, biasanya sering disajikan dalam menu pecel lele. Dalam bahasa Inggris, deskripsi sayuran tersebut adalah "It is green, curly, and slightly bitter." Sayuran yang dimaksud adalah ....',
    opsiJawaban: ["Carrot", "Cabbage", "Spinach", "Lettuce"],
    kunciJawaban: "Lettuce",
    rubrik: "Kunci: D (Lettuce). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-2",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan dialog antara Rina dan Dodi berikut!\nRina: "I love eating purple and round vegetables. They are healthy."\nDodi: "Oh, you mean eggplant!"\nBerdasarkan dialog tersebut, ciri warna dan bentuk sayuran "eggplant" yang dimaksud Rina adalah ....',
    opsiJawaban: [
      "Ungu dan berbentuk lonjong/bulat (purple and round/oval)",
      "Hijau dan berbentuk panjang tipis",
      "Putih dan berakar banyak",
      "Kuning dan berasa manis",
    ],
    kunciJawaban: "Ungu dan berbentuk lonjong/bulat (purple and round/oval)",
    rubrik: "Kunci: A (Ungu dan berbentuk lonjong/bulat). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-3",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan kalimat aktivitas Bima berikut!\n"Bima always washes his hands before eating, usually takes a bath twice a day, and sometimes cleans his bedroom."\nBerdasarkan urutan kata keterangan frekuensi (frequency hygiene habit), kebiasaan yang paling sering dilakukan Bima setiap hari tanpa pernah terlewat adalah ....',
    opsiJawaban: [
      "Membersihkan kamar tidur",
      "Mencuci tangan sebelum makan",
      "Menyiram tanaman di kebun",
      "Berolahraga di lapangan",
    ],
    kunciJawaban: "Mencuci tangan sebelum makan",
    rubrik: "Kunci: B (Mencuci tangan sebelum makan). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-4",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Bacalah teks prosedur singkat berikut!\n"First, dig a small hole in the soil. Next, put the tomato seed into the hole and cover it with soil. Finally, water the seed every morning."\nAnalisis urutan kegiatan (order activities) yang benar pada teks tersebut adalah ....',
    opsiJawaban: [
      "Menyiram tanaman terlebih dahulu, lalu menggali lubang, kemudian memasukkan biji",
      "Menggali lubang terlebih dahulu, lalu memasukkan biji tomat dan menutupnya, kemudian menyiraminya setiap pagi",
      "Menutup lubang terlebih dahulu, lalu menyiram, kemudian menggali tanah",
      "Memasukkan biji ke dalam air, lalu menjemurnya di bawah atap",
    ],
    kunciJawaban:
      "Menggali lubang terlebih dahulu, lalu memasukkan biji tomat dan menutupnya, kemudian menyiraminya setiap pagi",
    rubrik:
      "Kunci: B (Menggali lubang terlebih dahulu, lalu memasukkan biji tomat dan menutupnya, kemudian menyiraminya setiap pagi). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-5",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Kemarin hari Minggu, Sinta membantu ibunya memasak di dapur. Dalam bentuk past tense sederhana menggunakan regular verb, kalimat "Yesterday, Sinta ... vegetables in the kitchen" dilengkapi dengan kata kerja ....',
    opsiJawaban: ["wash", "washes", "washed", "washing"],
    kunciJawaban: "washed",
    rubrik: "Kunci: C (washed). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-6",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan kalimat berikut!\n"Last week, my family ... to the traditional market to buy fresh vegetables."\nKata kerja bentuk pertama (present) dari kata kerja lampau (irregular verb) yang dimaksud pada kalimat tersebut (went) adalah ....',
    opsiJawaban: ["go", "goes", "going", "gone"],
    kunciJawaban: "go",
    rubrik: "Kunci: A (go). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-7",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Bacalah paragraf pengalaman berikut!\n"Yesterday afternoon, I helped my mother in the kitchen. First, I washed the fresh carrots. Next, I peeled the skin. Finally, I blended them into a glass of healthy juice."\nAnalisis informasi penting mengenai urutan kegiatan yang dilakukan penulis kemarin sore adalah ....',
    opsiJawaban: [
      "Penulis langsung memblender wortel tanpa mencucinya terlebih dahulu",
      "Penulis mencuci wortel terlebih dahulu, lalu mengupas kulitnya, dan terakhir memblender menjadi jus sehat",
      "Penulis menggoreng wortel di atas wajan panas",
      "Penulis membuang wortel ke tempat sampah",
    ],
    kunciJawaban:
      "Penulis mencuci wortel terlebih dahulu, lalu mengupas kulitnya, dan terakhir memblender menjadi jus sehat",
    rubrik:
      "Kunci: B (Penulis mencuci wortel terlebih dahulu, lalu mengupas kulitnya, dan terakhir memblender menjadi jus sehat). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-8",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Toni ingin menyampaikan kepada teman-temannya bahwa ia sangat menyukai sayur bayam hijau yang sehat (expressing like). Ungkapan lisan yang paling tepat diucapkan Toni adalah ....",
    opsiJawaban: [
      '"I don\'t like spinach at all."',
      '"I really love eating fresh green spinach."',
      '"Spinach is bitter and bad for health."',
      '"Do you hate spinach?"',
    ],
    kunciJawaban: '"I really love eating fresh green spinach."',
    rubrik: 'Kunci: B ("I really love eating fresh green spinach."). Skor Maksimal: 1',
    bobotSkor: 1,
  },
  {
    id: "bing6-q-9",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan dialog berikut!\nIbu: "Do you want some bitter gourd (pare) for lunch, Bayu?"\nBayu: "I\'m sorry, Mom. I ... eating bitter gourd because it tastes bitter."\nUngkapan expressing dislike yang tepat untuk melengkapi dialog tersebut adalah ....',
    opsiJawaban: ["love", "really like", "dislike", "enjoy"],
    kunciJawaban: "dislike",
    rubrik: "Kunci: C (dislike). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "bing6-q-10",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Doni diminta menceritakan pengalaman kegiatan membersihkan kebun sekolah kemarin bersama kelompoknya. Kalimat laporan lisan menggunakan past tense sederhana yang paling tepat diucapkan Doni adalah ....",
    opsiJawaban: [
      '"Yesterday, my group cleaned the school garden and planted new vegetables."',
      '"Tomorrow, we will clean the garden."',
      '"Every day, I am cleaning the school."',
      '"I usually clean my room."',
    ],
    kunciJawaban:
      '"Yesterday, my group cleaned the school garden and planted new vegetables."',
    rubrik:
      'Kunci: A ("Yesterday, my group cleaned the school garden and planted new vegetables."). Skor Maksimal: 1',
    bobotSkor: 1,
  },

  // 10 Pilihan Ganda Kompleks (Skor 2)
  {
    id: "bing6-q-11",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dalam materi describing vegetables, kita mempelajari ciri fisik sayuran seperti warna, bentuk, dan rasanya. Pilih 2 jawaban benar yang merupakan deskripsi sayuran yang tepat:",
    opsiJawaban: [
      "Broccoli is green and shaped like a small tree",
      "Carrot is orange and long, rich in vitamin A",
      "Chili pepper is sweet like honey and purple",
      "Potato is liquid and blue",
    ],
    kunciJawaban: [
      "Broccoli is green and shaped like a small tree",
      "Carrot is orange and long, rich in vitamin A",
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-12",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Data kebiasaan hidup bersih (frequency hygiene habit) Siti selama seminggu menunjukkan: Siti always menyikat gigi dua kali sehari, usually mandi pagi tepat waktu, dan sometimes memotong kuku panjang. Pilih 2 pernyataan yang benar berdasarkan data tersebut:",
    opsiJawaban: [
      "Siti menyikat gigi dua kali sehari tanpa pernah terlewat (always)",
      "Siti menyikat gigi setahun sekali",
      "Siti mencuci rambutnya setiap detik",
      "Siti memotong kuku panjang secara berkala dengan frekuensi kadang-kadang (sometimes)",
    ],
    kunciJawaban: [
      "Siti menyikat gigi dua kali sehari tanpa pernah terlewat (always)",
      "Siti memotong kuku panjang secara berkala dengan frekuensi kadang-kadang (sometimes)",
    ],
    rubrik:
      "Kunci: A dan D. Skor 2: Jika menjawab benar 2 pilihan (A & D); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-13",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Dalam teks prosedur membuat sup sayur, terdapat tahapan order activities. Pilih 2 pernyataan analisis urutan kegiatan yang logis:",
    opsiJawaban: [
      'Kata "First" digunakan pada awal tahapan, yaitu mencuci dan memotong sayuran',
      'Kata "Finally" digunakan pada tahap akhir, yaitu menyajikan sup sayur yang sudah matang di mangkuk',
      'Kata "Finally" diletakkan pada langkah pertama sebelum sayuran dicuci',
      'Kata "First" digunakan saat mematikan kompor di akhir memasak',
    ],
    kunciJawaban: [
      'Kata "First" digunakan pada awal tahapan, yaitu mencuci dan memotong sayuran',
      'Kata "Finally" digunakan pada tahap akhir, yaitu menyajikan sup sayur yang sudah matang di mangkuk',
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-14",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Past tense sederhana menggunakan kata kerja lampau beraturan (regular verb) dengan tambahan akhiran -ed/-d. Pilih 2 jawaban benar berupa kalimat yang menggunakan regular verb:",
    opsiJawaban: [
      "Yesterday, Mother sliced (mengiris) the cucumbers in the kitchen",
      "Last week, the students cleaned (membersihkan) the school garden",
      "Tomorrow, we will go to Batu",
      "Right now, I am eating an apple",
    ],
    kunciJawaban: [
      "Yesterday, Mother sliced (mengiris) the cucumbers in the kitchen",
      "Last week, the students cleaned (membersihkan) the school garden",
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-15",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam bentuk past tense sederhana, terdapat kata kerja tak beraturan (irregular verb) yang berubah bentuk. Pilih 2 pernyataan yang benar berupa kalimat cerita liburan yang menggunakan irregular verb:",
    opsiJawaban: [
      "Last holiday, Andi ate (eat) fresh strawberries in Selecta",
      "Yesterday, Raka bought (buy) a bunch of spinach at the market",
      "Tomorrow, Sinta will buy a book",
      "Every morning, Budi drinks milk",
    ],
    kunciJawaban: [
      "Last holiday, Andi ate (eat) fresh strawberries in Selecta",
      "Yesterday, Raka bought (buy) a bunch of spinach at the market",
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-16",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Perhatikan ungkapan expressing like dan dislike berikut! Pilih 2 jawaban benar yang menunjukkan rasa suka (like) atau tidak suka (dislike) terhadap sayuran dengan tepat:",
    opsiJawaban: [
      '"I love crunchy cucumber in my salad." (Menyatakan suka)',
      '"I really dislike eating bitter melon." (Menyatakan tidak suka)',
      '"I hate healthy vegetables because they make me strong."',
      '"I love rotten food."',
    ],
    kunciJawaban: [
      '"I love crunchy cucumber in my salad." (Menyatakan suka)',
      '"I really dislike eating bitter melon." (Menyatakan tidak suka)',
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-17",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Bacalah teks berikut!\n"Last Sunday, our class had a hygiene project. First, we swept the classroom floor. Next, we wiped the windows. Finally, we washed our hands with soap."\nPilih 2 pernyataan analisis informasi penting yang tepat dari teks tersebut:',
    opsiJawaban: [
      "Kegiatan tersebut dilakukan pada hari Minggu lalu (last Sunday)",
      "Urutan kegiatan diakhiri dengan mencuci tangan pakai sabun",
      "Siswa tidak melakukan apa-apa dan tidur seharian di kelas",
      "Kegiatan dimulai dengan mencuci tangan sebelum menyapu lantai",
    ],
    kunciJawaban: [
      "Kegiatan tersebut dilakukan pada hari Minggu lalu (last Sunday)",
      "Urutan kegiatan diakhiri dengan mencuci tangan pakai sabun",
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-18",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Ungkapan lisan expressing like (menyatakan kesukaan) digunakan saat membicarakan makanan atau sayuran sehat favorit. Pilih 2 jawaban benar berupa kalimat expressing like yang tepat:",
    opsiJawaban: [
      '"My favorite vegetable is sweet corn because it is delicious."',
      '"I really enjoy eating fresh tomatoes every day."',
      '"I am very angry with all vegetables."',
      '"Vegetables taste like stones."',
    ],
    kunciJawaban: [
      '"My favorite vegetable is sweet corn because it is delicious."',
      '"I really enjoy eating fresh tomatoes every day."',
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-19",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Saat melaporkan pengalaman kebiasaan hidup bersih secara lisan, penggunaan kata keterangan frekuensi (frequency hygiene habit) sangat penting. Pilih 2 jawaban benar berupa kalimat laporan lisan yang tepat:",
    opsiJawaban: [
      '"I always take a bath twice a day to keep my body clean."',
      '"I usually brush my teeth before going to bed."',
      '"I never wash my hands in my entire life."',
      '"I sleep for a week without waking up."',
    ],
    kunciJawaban: [
      '"I always take a bath twice a day to keep my body clean."',
      '"I usually brush my teeth before going to bed."',
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-20",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Dari 40 siswa kelas VI, sebanyak 30 siswa menyukai sayuran hijau (always eat vegetables), 8 siswa kadang-kadang (sometimes), dan 2 siswa tidak suka (never). Ketua kelas akan melaporkan hasil survei ini secara lisan. Pilih 2 pernyataan evaluasi laporan yang tepat:",
    opsiJawaban: [
      "Sebanyak 75% siswa kelas VI (30 dari 40 siswa) memiliki kebiasaan rutin menyukai dan mengonsumsi sayuran hijau",
      "Ketua kelas dapat menyampaikan laporan lisan menggunakan bahasa yang santun, jelas, dan memuat data past tense survei kemarin",
      "Seluruh siswa kelas VI membenci semua jenis sayuran",
      "Mengonsumsi sayuran hijau berbahaya bagi kesehatan gigi",
    ],
    kunciJawaban: [
      "Sebanyak 75% siswa kelas VI (30 dari 40 siswa) memiliki kebiasaan rutin menyukai dan mengonsumsi sayuran hijau",
      "Ketua kelas dapat menyampaikan laporan lisan menggunakan bahasa yang santun, jelas, dan memuat data past tense survei kemarin",
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Jika menjawab benar 2 pilihan (A & B); Skor 1: Jika menjawab benar 1 pilihan; Skor 0: Jika salah semua.",
    bobotSkor: 2,
  },

  // 10 Isian Singkat (Skor 2)
  {
    id: "bing6-q-21",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      '"A carrot is a healthy vegetable. It has a long shape and a bright ... color." (Wortel berwarna jingga/oranye). Tuliskan warna wortel dalam bahasa Inggris!',
    opsiJawaban: [],
    kunciJawaban: "Orange|Oranye",
    rubrik: "Kunci: Orange / Oranye. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-22",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Dalam menyusun langkah kegiatan (order activities), setelah kata pertama (first), langkah berikutnya biasanya menggunakan kata "Next" atau "....".',
    opsiJawaban: [],
    kunciJawaban: "Then|Finally|After that",
    rubrik: "Kunci: Then / Finally. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-23",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      '"Budi wants to have healthy teeth, so he ... brushes his teeth every morning and before sleeping." (Kata keterangan frekuensi yang berarti \'selalu\').',
    opsiJawaban: [],
    kunciJawaban: "Always",
    rubrik: "Kunci: Always. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-24",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Bentuk lampau (past tense) dari kata kerja beraturan (regular verb) cook (memasak) apabila ditambah akhiran -ed menjadi ....",
    opsiJawaban: [],
    kunciJawaban: "Cooked",
    rubrik: "Kunci: Cooked. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-25",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Bentuk lampau (past tense) tak beraturan (irregular verb) dari kata kerja go (pergi) dalam kalimat lampau adalah ....",
    opsiJawaban: [],
    kunciJawaban: "Went",
    rubrik: "Kunci: Went. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-26",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Sinta berkata: "I ... eating fresh broccoli because it is very healthy." (Ungkapan expressing like yang bermakna \'sangat suka\').',
    opsiJawaban: [],
    kunciJawaban: "Love|Really like",
    rubrik: "Kunci: Love / Really like. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-27",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Bacalah kalimat berikut: "Last Saturday morning, the students planted tomatoes." Berdasarkan kalimat tersebut, kegiatan menanam tomat dilakukan pada hari ... minggu lalu.',
    opsiJawaban: [],
    kunciJawaban: "Sabtu|Saturday",
    rubrik: "Kunci: Sabtu / Saturday. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-28",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bayu tidak suka makan sayur pare karena rasanya pahit. Kalimat lisan Bayu: "I ... eating bitter melon."',
    opsiJawaban: [],
    kunciJawaban: "Dislike|Hate|Don't like",
    rubrik: "Kunci: Dislike / Hate. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-29",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      '"Siti ... washes her hands with soap before eating." (Kata keterangan frekuensi yang menunjukkan kebiasaan selalu dilakukan).',
    opsiJawaban: [],
    kunciJawaban: "Always",
    rubrik: "Kunci: Always. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "bing6-q-30",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Saat menceritakan pengalaman membersihkan kebun kemarin secara lisan, Raka berkata: "We ... (membersihkan) the garden yesterday." (Bentuk past tense dari clean).',
    opsiJawaban: [],
    kunciJawaban: "Cleaned",
    rubrik: "Kunci: Cleaned. Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // 5 Uraian (Skor 4)
  {
    id: "bing6-q-31",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bacalah teks singkat berikut!\n"Broccoli is a green vegetable that looks like a small tree. Spinach is also a green vegetable with soft leaves."\nJelaskan 2 (dua) perbedaan ciri fisik antara brokoli dan bayam berdasarkan teks tersebut dalam bahasa Inggris atau campuran bahasa Indonesia!',
    opsiJawaban: [],
    kunciJawaban:
      "Brokoli berwarna hijau berbentuk seperti pohon kecil (looks like a small tree), sedangkan bayam memiliki daun yang lembut (soft leaves).",
    rubrik:
      "Rubrik Skor: Skor 4: Menyebutkan 2 perbedaan secara tepat dan jelas; Skor 2: Menyebutkan 1 perbedaan dengan benar; Skor 1: Jawaban kurang tepat tetapi ada upaya merespons; Skor 0: Tidak menjawab.",
    bobotSkor: 4,
  },
  {
    id: "bing6-q-32",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Perhatikan daftar kegiatan kelas VI kemarin:\n(1) Menyapu lantai (sweep -> swept)\n(2) Mencuci tangan (wash -> washed)\n(3) Membeli bunga (buy -> bought)\n(4) Membersihkan kaca (clean -> cleaned)\nBuatlah 4 (empat) kalimat sederhana dalam bentuk past tense sederhana menggunakan kata kerja di atas!",
    opsiJawaban: [],
    kunciJawaban:
      "1. Yesterday, we swept the floor.\n2. We washed our hands.\n3. We bought flowers.\n4. We cleaned the windows.",
    rubrik:
      "Rubrik Skor: Skor 4: 4 kalimat benar secara tata bahasa; Skor 3: 3 kalimat benar; Skor 2: 2 kalimat benar; Skor 1: 1 kalimat benar; Skor 0: Salah semua/tidak menjawab.",
    bobotSkor: 4,
  },
  {
    id: "bing6-q-33",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Bayangkan kamu dan ibumu berada di pasar tradisional untuk membeli sayuran. Buatlah dialog singkat (2-3 kalimat) dalam bahasa Inggris (campuran Indonesia) antara kamu dan Ibu yang memuat ungkapan expressing like terhadap wortel dan alasannya!",
    opsiJawaban: [],
    kunciJawaban:
      'Memuat kalimat tanya/pernyataan suka pada wortel (misal: "Mom, I love carrots because they are sweet and good for my eyes.") beserta respons Ibu (misal: "Great! Let\'s buy a kilogram of fresh carrots.").',
    rubrik:
      "Rubrik Skor: Skor 4: Dialog runtut, memuat expressing like dan alasan yang tepat; Skor 2-3: Dialog memuat expressing like namun alasan kurang jelas; Skor 1: Hanya 1 kalimat sederhana; Skor 0: Tidak relevan/tidak menjawab.",
    bobotSkor: 4,
  },
  {
    id: "bing6-q-34",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kamu ingin menceritakan cara membuat jus tomat kepada temanmu secara lisan. Rancanglah 3 (tiga) kalimat langkah-langkah pembuatannya secara berurutan menggunakan kata First, Next, dan Finally!",
    opsiJawaban: [],
    kunciJawaban:
      "1. First, wash the fresh tomatoes.\n2. Next, cut them into pieces.\n3. Finally, blend them into a glass of juice.",
    rubrik:
      "Rubrik Skor: Skor 4: 3 langkah berurutan tepat menggunakan First, Next, Finally; Skor 2-3: 2 langkah tepat; Skor 1: Hanya 1 langkah tepat; Skor 0: Tidak menjawab.",
    bobotSkor: 4,
  },
  {
    id: "bing6-q-35",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Selama minggu lalu, kelompokmu melakukan proyek kebersihan di sekolah. Rancanglah sebuah teks laporan lisan singkat (3-4 kalimat) dalam bahasa Inggris (campuran Indonesia) untuk disampaikan di depan kelas yang memuat:\n(a) Kapan kegiatan dilakukan (past tense)\n(b) Kebiasaan kebersihan yang dilakukan (frequency adverb: always/usually)\n(c) Perasaan kelompokmu!",
    opsiJawaban: [],
    kunciJawaban:
      '"Last week, our group cleaned the school garden. We always washed our hands after work. We felt very happy and proud."',
    rubrik:
      "Rubrik Skor: Skor 4: Memuat poin a, b, dan c secara lengkap dan tepat; Skor 3: Memuat 2 poin dengan baik; Skor 2: Memuat 1 poin dengan baik; Skor 1: Terdapat susunan kalimat namun kurang sesuai; Skor 0: Tidak menjawab.",
    bobotSkor: 4,
  },
];

// 10 Butir Soal Latihan Mandiri Baru (Selaras TP 1, TP 2, TP 3 & 4 Tipe Soal)
export const BINGGRIS_VI_PRACTICE_QUESTIONS: Question[] = [
  {
    id: "lat-bing6-1",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Dalam teks deskripsi sayuran, Rina membaca kalimat: "This vegetable is round, white or green in layers, and crunchy when eaten in soto or capcay." Sayuran yang dimaksud adalah ....',
    opsiJawaban: ["Eggplant", "Cabbage", "Spinach", "Bitter gourd"],
    kunciJawaban: "Cabbage",
    rubrik: "Kunci: B (Cabbage / kubis berbentuk bulat berlapis dan renyah). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-bing6-2",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bacalah kalimat cerita kemarin berikut!\n"Yesterday morning, Dina ... a glass of carrot juice after jogging." Kata kerja lampau tak beraturan (irregular verb) dari drink yang tepat adalah ....',
    opsiJawaban: ["drink", "drinks", "drank", "drinking"],
    kunciJawaban: "drank",
    rubrik: "Kunci: C (drank adalah bentuk past tense dari drink). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-bing6-3",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Perhatikan dialog di kantin sekolah!\nLani: "Do you want to try this spicy chili sauce, Edo?"\nEdo: "No, thank you, Lani. ...."\nKalimat lisan penolakan yang santun (expressing dislike) beserta alasan yang paling tepat diucapkan Edo adalah ....',
    opsiJawaban: [
      '"I dislike spicy chili because it makes my stomach hurt."',
      '"I really love eating spicy chili every day."',
      '"Throw the chili sauce away right now!"',
      '"Yes, give me five bowls of chili sauce."',
    ],
    kunciJawaban: '"I dislike spicy chili because it makes my stomach hurt."',
    rubrik:
      'Kunci: A ("I dislike spicy chili because it makes my stomach hurt." santun dan sesuai konteks). Skor Maksimal: 1',
    bobotSkor: 1,
  },
  {
    id: "lat-bing6-4",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Perhatikan catatan kebiasaan hidup bersih Edo selama 7 hari: Edo always mencuci tangan sebelum makan (7 hari), usually berolahraga pagi (5 hari), dan sometimes memotong kuku (2 hari). Pilih 2 pernyataan yang benar:',
    opsiJawaban: [
      "Edo mencuci tangan sebelum makan setiap hari tanpa terlewat (always)",
      "Frekuensi kegiatan olahraga pagi Edo (5 dari 7 hari) digambarkan dengan kata usually",
      "Edo tidak pernah mencuci tangan sebelum makan (never)",
      "Edo memotong kuku setiap jam sekali sepanjang hari",
    ],
    kunciJawaban: [
      "Edo mencuci tangan sebelum makan setiap hari tanpa terlewat (always)",
      "Frekuensi kegiatan olahraga pagi Edo (5 dari 7 hari) digambarkan dengan kata usually",
    ],
    rubrik:
      "Kunci: A dan B. Skor 2: Benar 2 pilihan; Skor 1: Benar 1 pilihan; Skor 0: Salah semua.",
    bobotSkor: 2,
  },
  {
    id: "lat-bing6-5",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Berikut ini adalah kalimat tentang kegiatan sehari-hari dan kegiatan masa lampau. Pilih 2 kalimat yang menggunakan bentuk past tense (lampau) dengan tepat:",
    opsiJawaban: [
      "Last Sunday, we watered the tomato plants in the garden.",
      "Yesterday afternoon, my mother cooked vegetable soup.",
      "Tomorrow morning, I will wash my shoes.",
      "Every afternoon, Budi eats a banana.",
    ],
    kunciJawaban: [
      "Last Sunday, we watered the tomato plants in the garden.",
      "Yesterday afternoon, my mother cooked vegetable soup.",
    ],
    rubrik:
      "Kunci: A dan B (menggunakan penanda waktu lampau last Sunday/yesterday dan verb-ed). Skor 2: Benar 2; Skor 1: Benar 1.",
    bobotSkor: 2,
  },
  {
    id: "lat-bing6-6",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Dari 30 siswa kelas VI yang ditanya tentang sayuran favorit, 15 siswa memilih wortel (carrot), 9 siswa memilih bayam (spinach), dan sisanya memilih brokoli (broccoli). Pilih 2 pernyataan yang tepat untuk laporan lisan hasil survei:',
    opsiJawaban: [
      "Sebanyak 6 siswa kelas VI memilih brokoli sebagai sayuran favorit mereka.",
      'Setengah dari jumlah seluruh siswa (50%) menyukai wortel ("Half of the students love carrots").',
      "Tidak ada satu pun siswa yang menyukai wortel.",
      "Jumlah siswa yang memilih bayam lebih banyak daripada yang memilih wortel.",
    ],
    kunciJawaban: [
      "Sebanyak 6 siswa kelas VI memilih brokoli sebagai sayuran favorit mereka.",
      'Setengah dari jumlah seluruh siswa (50%) menyukai wortel ("Half of the students love carrots").',
    ],
    rubrik:
      "Kunci: A (30 - 15 - 9 = 6 siswa) dan B (15/30 = 50%). Skor 2: Benar 2; Skor 1: Benar 1.",
    bobotSkor: 2,
  },
  {
    id: "lat-bing6-7",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Dalam urutan kegiatan (order activities) membuat salad sayur, kata penghubung yang biasa diletakkan paling akhir untuk menandai langkah penutup adalah "...." (Akhirnya).',
    opsiJawaban: [],
    kunciJawaban: "Finally",
    rubrik: "Kunci: Finally. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-bing6-8",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Bentuk lampau tak beraturan (irregular verb) dari kata kerja eat (makan) untuk melengkapi kalimat "Yesterday, I ... spinach soup for dinner" adalah ....',
    opsiJawaban: [],
    kunciJawaban: "Ate",
    rubrik: "Kunci: Ate. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-bing6-9",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Tuliskan 2 (dua) kalimat sederhana dalam bahasa Inggris:\n(a) Satu kalimat menyatakan kesukaanmu (expressing like) terhadap salah satu sayuran sehat beserta alasannya.\n(b) Satu kalimat menceritakan kegiatan kebersihan yang kamu lakukan kemarin (past tense)!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) I love eating carrots because they are sweet and healthy for my eyes.\n(b) Yesterday, I swept the classroom floor with my friends.",
    rubrik:
      "Rubrik Skor: Skor 4: Kedua kalimat benar tata bahasa dan maknanya; Skor 2: Satu kalimat benar sempurna; Skor 1: Terdapat upaya menulis kalimat namun kurang tepat.",
    bobotSkor: 4,
  },
  {
    id: "lat-bing6-10",
    mataPelajaran: MAPEL,
    kelas: "Kelas VI",
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kamu diminta menjelaskan secara lisan cara mencuci tangan yang benar (hand washing order activities) kepada adik kelas. Tuliskan 3 (tiga) kalimat langkah berurutan dalam bahasa Inggris menggunakan kata First, Next, dan Finally!",
    opsiJawaban: [],
    kunciJawaban:
      "1. First, wet your hands with clean water and apply soap.\n2. Next, rub your palms, fingers, and nails for 20 seconds.\n3. Finally, rinse with clean water and dry your hands with a towel.",
    rubrik:
      "Rubrik Skor: Skor 4: 3 langkah logis dan urut memakai First, Next, Finally; Skor 2-3: 2 langkah tepat; Skor 1: 1 langkah tepat.",
    bobotSkor: 4,
  },
];
