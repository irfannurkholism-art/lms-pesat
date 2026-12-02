import { Question, TipeSoal } from "../../types/cbt";

const MAPEL = "Pendidikan Pancasila dan Kewarganegaraan";
const TP1 = "Menjelaskan kedudukan Pancasila sebagai dasar negara.";
const TP2 = "Menerapkan nilai-nilai Pancasila dalam kehidupan sehari-hari.";
const TP3 = "Menjelaskan hak, kewajiban, dan tanggung jawab sebagai warga negara.";

export const PKN_EXAM_QUESTIONS: Question[] = [
  // 10 Pilihan Ganda (Skor 1)
  {
    id: "pkn-q-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Pada tanggal 1 Juni 1945, dalam sidang BPUPKI, terdapat seorang tokoh bangsa yang menyampaikan pidato usulan dasar negara dan menamakannya "Pancasila". Tokoh tersebut adalah ....',
    opsiJawaban: [
      "Mr. Muhammad Yamin",
      "Prof. Dr. Soepomo",
      "Ir. Soekarno",
      "Drs. Moh. Hatta",
    ],
    kunciJawaban: "Ir. Soekarno",
    rubrik: "Kunci: C (Ir. Soekarno). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Pancasila berkedudukan sebagai dasar negara Indonesia. Makna dari kedudukan tersebut adalah ....",
    opsiJawaban: [
      "Pancasila hanya digunakan sebagai hiasan dinding di kelas",
      "Pancasila menjadi dasar dan pedoman dalam mengatur penyelenggaraan ketatanegaraan",
      "Pancasila bebas diubah sesuai keinginan pemimpin daerah",
      "Pancasila merupakan dongeng sejarah masa lalu",
    ],
    kunciJawaban:
      "Pancasila menjadi dasar dan pedoman dalam mengatur penyelenggaraan ketatanegaraan",
    rubrik: "Kunci: B. Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Untuk menyempurnakan rumusan dasar negara, dibentuklah panitia kecil yang dipimpin oleh Ir. Soekarno. Panitia ini beranggotakan 4 tokoh golongan Islam dan beberapa tokoh golongan kebangsaan. Jika total seluruh anggotanya dikurangi 3 orang yang tidak hadir dalam satu rapat, dan yang tersisa 6 orang, maka jumlah asli anggota panitia kecil tersebut adalah ....",
    opsiJawaban: ["7 orang", "8 orang", "9 orang", "10 orang"],
    kunciJawaban: "9 orang",
    rubrik: "Kunci: C (9 orang / Panitia Sembilan). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Menjelang pengesahan UUD 1945, terjadi keberatan dari rakyat Indonesia bagian timur terhadap tujuh kata pada sila pertama Piagam Jakarta. Para tokoh Islam dengan berjiwa besar akhirnya sepakat menghapus tujuh kata tersebut menjadi "Ketuhanan Yang Maha Esa". Sikap teladan yang ditunjukkan oleh para tokoh bangsa tersebut adalah ....',
    opsiJawaban: [
      "Mengutamakan kepentingan golongan sendiri",
      "Memaksakan kehendak agar disetujui pihak lain",
      "Mengutamakan persatuan dan kesatuan bangsa di atas kepentingan pribadi/golongan",
      "Mengabaikan pendapat rakyat dari wilayah timur",
    ],
    kunciJawaban:
      "Mengutamakan persatuan dan kesatuan bangsa di atas kepentingan pribadi/golongan",
    rubrik: "Kunci: C. Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Saat jam istirahat sekolah, Edo yang beragama Kristen sedang berdoa sebelum makan bekalnya. Bima yang beragama Islam duduk di sebelahnya dan menunggu Edo selesai berdoa tanpa mengganggu. Sikap Bima menunjukkan penerapan nilai Pancasila sila ....",
    opsiJawaban: ["Pertama", "Kedua", "Ketiga", "Keempat"],
    kunciJawaban: "Pertama",
    rubrik: "Kunci: A (Pertama). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Siswa kelas V mengumpulkan dana sebesar Rp500.000,00 untuk disumbangkan kepada panti asuhan. Jika uang tersebut dibelikan 25 paket buku tulis dengan harga merata, maka harga satu paket buku tulis yang merupakan wujud pengamalan sila kedua Pancasila tersebut adalah ....",
    opsiJawaban: ["Rp10.000,00", "Rp15.000,00", "Rp20.000,00", "Rp25.000,00"],
    kunciJawaban: "Rp20.000,00",
    rubrik: "Kunci: C (Rp20.000,00). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Raka ditunjuk sebagai ketua kelompok piket kebersihan kelas. Namun, Raka hanya menyuruh anggota kelompoknya bekerja, sementara ia sendiri asyik bermain HP dan tidak ikut menyapu kelas. Tindakan Raka tersebut sangat bertentangan dengan nilai Pancasila, terutama asas keadilan pada sila ....",
    opsiJawaban: ["Kedua", "Ketiga", "Keempat", "Kelima"],
    kunciJawaban: "Kelima",
    rubrik: "Kunci: D (Kelima). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Aturan atau kaidah yang berisi perintah dan larangan untuk mengatur tingkah laku manusia dalam kehidupan bermasyarakat agar tercipta ketertiban disebut ....",
    opsiJawaban: ["Hak", "Kewajiban", "Norma", "Sanksi"],
    kunciJawaban: "Norma",
    rubrik: "Kunci: C (Norma). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Di rumah, Lani berkewajiban merapikan tempat tidurnya sendiri setiap pagi. Hubungan yang tepat antara kewajiban tersebut dengan hak yang akan diperoleh Lani adalah ....",
    opsiJawaban: [
      "Lani berhak menuntut uang saku lebih besar dari ibu",
      "Lani berhak mendapatkan suasana kamar yang bersih, rapi, dan nyaman untuk beristirahat",
      "Lani berhak menyuruh adiknya membersihkan seluruh rumah",
      "Lani bebas untuk bolos sekolah",
    ],
    kunciJawaban:
      "Lani berhak mendapatkan suasana kamar yang bersih, rapi, dan nyaman untuk beristirahat",
    rubrik: "Kunci: B. Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "pkn-q-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Budi memiliki waktu luang sepulang sekolah sebanyak 6 jam. Jika ia menghabiskan 4 jam untuk bermain game online dan hanya 2 jam untuk mengerjakan PR (kewajiban belajarnya), maka persentase waktu yang dihabiskan Budi untuk melaksanakan kewajiban belajar adalah ....",
    opsiJawaban: ["25%", "33,3%", "50%", "66,7%"],
    kunciJawaban: "33,3%",
    rubrik: "Kunci: B (33,3%). Skor: 1",
    bobotSkor: 1,
  },

  // 10 Pilihan Ganda Kompleks (Skor 2)
  {
    id: "pkn-q-11",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Pada masa perumusan dasar negara dalam sidang BPUPKI, terdapat tiga tokoh utama yang memberikan gagasan dasar negara. Pilih 2 (dua) jawaban yang benar:",
    opsiJawaban: [
      "Mr. Muhammad Yamin",
      "Ki Hajar Dewantara",
      "Prof. Dr. Soepomo",
      "Pangeran Diponegoro",
    ],
    kunciJawaban: ["Mr. Muhammad Yamin", "Prof. Dr. Soepomo"],
    rubrik: "Kunci: A dan C. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-12",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Para perumus Pancasila memiliki semangat kebangsaan yang tinggi. Pilih 2 (dua) sikap teladan yang patut kita contoh dalam kehidupan sehari-hari:",
    opsiJawaban: [
      "Mengutamakan semangat persatuan dan kesatuan bangsa",
      "Memiliki sikap pantang menyerah dan rela berkorban",
      "Memaksa orang lain untuk menyetujui pendapat kita",
      "Menghindari musyawarah karena membuang waktu",
    ],
    kunciJawaban: [
      "Mengutamakan semangat persatuan dan kesatuan bangsa",
      "Memiliki sikap pantang menyerah dan rela berkorban",
    ],
    rubrik: "Kunci: A dan B. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-13",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Ir. Soekarno mengusulkan nama "Pancasila" pada tanggal 1 Juni 1945, sedangkan pengesahan Pancasila sebagai dasar negara oleh PPKI dilakukan pada tanggal 18 Agustus 1945. Pilih 2 (dua) pernyataan analisis historis yang benar:',
    opsiJawaban: [
      "Jarak waktu antara usulan nama Pancasila hingga disahkan sebagai dasar negara adalah lebih dari 2 bulan penuh",
      "Pengesahan Pancasila sebagai dasar negara dilakukan tepat 1 hari setelah Proklamasi Kemerdekaan RI",
      "Sidang usulan nama Pancasila (1 Juni 1945) terjadi 78 hari sebelum hari Kemerdekaan RI (17 Agustus 1945)",
      "Pancasila disahkan pada tahun 1946",
    ],
    kunciJawaban: [
      "Pengesahan Pancasila sebagai dasar negara dilakukan tepat 1 hari setelah Proklamasi Kemerdekaan RI",
      "Sidang usulan nama Pancasila (1 Juni 1945) terjadi 78 hari sebelum hari Kemerdekaan RI (17 Agustus 1945)",
    ],
    rubrik: "Kunci: B dan C. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-14",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Sila ketiga Pancasila berbunyi "Persatuan Indonesia". Pilih 2 (dua) contoh penerapan nilai sila ketiga dalam kehidupan sehari-hari di sekolah:',
    opsiJawaban: [
      "Rela berkorban untuk mengikuti upacara bendera dengan khidmat",
      "Memilih-milih teman hanya dari suku yang sama",
      "Bangga memakai baju batik produksi dalam negeri",
      "Memaksakan agama kepada teman sebangku",
    ],
    kunciJawaban: [
      "Rela berkorban untuk mengikuti upacara bendera dengan khidmat",
      "Bangga memakai baju batik produksi dalam negeri",
    ],
    rubrik: "Kunci: A dan C. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-15",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Saat memilih ketua kelas V, guru mengadakan musyawarah bersama siswa. Pilih 2 (dua) tindakan yang mencerminkan pengamalan sila keempat Pancasila:",
    opsiJawaban: [
      "Mendengarkan pendapat teman dengan baik tanpa menyela",
      "Mengambil keputusan secara sepihak agar cepat selesai",
      "Menerima dan melaksanakan hasil musyawarah dengan lapang dada",
      "Marah-marah jika usulannya tidak dipilih",
    ],
    kunciJawaban: [
      "Mendengarkan pendapat teman dengan baik tanpa menyela",
      "Menerima dan melaksanakan hasil musyawarah dengan lapang dada",
    ],
    rubrik: "Kunci: A dan C. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-16",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di kelas ada seorang siswa baru pindahan dari daerah lain yang memiliki aksen bicara berbeda. Beberapa anak mengejek dan meniru-niru aksennya hingga siswa baru tersebut menangis. Pilih 2 (dua) pernyataan analisis pelanggaran nilai Pancasila yang tepat:",
    opsiJawaban: [
      "Sikap mengejek teman sangat bertentangan dengan nilai kemanusiaan pada sila kedua",
      "Perbuatan tersebut dapat merusak persatuan kelas sehingga melanggar sila ketiga",
      "Mengejek teman baru adalah hak setiap anak di sekolah",
      "Siswa baru tersebut harus mengubah logatnya agar tidak diejek",
    ],
    kunciJawaban: [
      "Sikap mengejek teman sangat bertentangan dengan nilai kemanusiaan pada sila kedua",
      "Perbuatan tersebut dapat merusak persatuan kelas sehingga melanggar sila ketiga",
    ],
    rubrik: "Kunci: A dan B. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-17",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Norma kesopanan bersumber dari pergaulan atau kebiasaan masyarakat. Pilih 2 (dua) contoh perilaku yang sesuai dengan norma kesopanan:",
    opsiJawaban: [
      "Mengetuk pintu dan mengucapkan salam sebelum masuk rumah orang",
      "Memakai helm pelindung saat mengendarai sepeda motor",
      "Menghormati orang yang lebih tua dengan berbicara menggunakan bahasa yang santun",
      "Menjalankan ibadah sesuai agama masing-masing",
    ],
    kunciJawaban: [
      "Mengetuk pintu dan mengucapkan salam sebelum masuk rumah orang",
      "Menghormati orang yang lebih tua dengan berbicara menggunakan bahasa yang santun",
    ],
    rubrik: "Kunci: A dan C. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-18",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kelas V memiliki 25 siswa. Jika jadwal piket kebersihan kelas dibagi rata dari hari Senin sampai Jumat, dan setiap anak hanya piket satu kali dalam seminggu, pilih 2 (dua) pernyataan yang tepat:",
    opsiJawaban: [
      "Setiap hari terdapat 5 orang siswa yang wajib melaksanakan piket kebersihan",
      "Jika hari Jumat ada 1 anak yang sakit, maka yang melaksanakan kewajiban piket pada hari tersebut tinggal 4 anak",
      "Setiap hari terdapat 6 orang siswa yang melaksanakan piket",
      "Jumlah anak yang tidak piket dalam seminggu adalah 5 anak",
    ],
    kunciJawaban: [
      "Setiap hari terdapat 5 orang siswa yang wajib melaksanakan piket kebersihan",
      "Jika hari Jumat ada 1 anak yang sakit, maka yang melaksanakan kewajiban piket pada hari tersebut tinggal 4 anak",
    ],
    rubrik: "Kunci: A dan B. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-19",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Setiap norma memiliki sanksi bagi pelanggarnya agar tercipta ketertiban. Pilih 2 (dua) hubungan antara jenis norma dan sanksinya yang benar:",
    opsiJawaban: [
      "Pelanggaran norma hukum akan dikenakan sanksi denda atau penjara",
      "Pelanggaran norma agama akan mendapatkan sanksi dosa dan siksaan di akhirat kelak",
      "Pelanggaran norma kesusilaan akan dikenakan sanksi penjara seumur hidup",
      "Pelanggaran norma kesopanan akan mendapatkan sanksi dosa",
    ],
    kunciJawaban: [
      "Pelanggaran norma hukum akan dikenakan sanksi denda atau penjara",
      "Pelanggaran norma agama akan mendapatkan sanksi dosa dan siksaan di akhirat kelak",
    ],
    rubrik: "Kunci: A dan B. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-20",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Data pelanggaran tata tertib kelas V dalam sebulan: 8 kali datang terlambat, 2 kali membuang sampah sembarangan, dan 10 kali tidak mengerjakan PR. Berdasarkan data tersebut, pilih 2 (dua) pernyataan evaluasi yang tepat mengenai tanggung jawab siswa:",
    opsiJawaban: [
      "Pelanggaran kewajiban akademik (tidak mengerjakan PR) adalah yang paling sering terjadi dan harus segera diperbaiki",
      "Total pelanggaran tata tertib yang terjadi selama sebulan mencapai 20 kasus",
      "Kewajiban membuang sampah pada tempatnya sudah dilanggar sebanyak 10 kali",
      "Kedisiplinan waktu datang ke sekolah adalah pelanggaran yang paling tinggi",
    ],
    kunciJawaban: [
      "Pelanggaran kewajiban akademik (tidak mengerjakan PR) adalah yang paling sering terjadi dan harus segera diperbaiki",
      "Total pelanggaran tata tertib yang terjadi selama sebulan mencapai 20 kasus",
    ],
    rubrik: "Kunci: A dan B. Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },

  // 10 Isian Singkat (Skor 2)
  {
    id: "pkn-q-21",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dokumen hasil sidang Panitia Sembilan tanggal 22 Juni 1945 yang memuat rumusan awal Pancasila dan menjadi cikal bakal Pembukaan UUD 1945 dikenal dengan nama Piagam ....",
    opsiJawaban: [],
    kunciJawaban: "Jakarta|Piagam Jakarta",
    rubrik: "Kunci: Jakarta. Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-22",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Pancasila tidak hanya sebagai dasar negara, tetapi juga berfungsi sebagai pedoman, petunjuk, dan arahan bagi tingkah laku masyarakat Indonesia sehari-hari, yang disebut Pancasila sebagai ... hidup bangsa.",
    opsiJawaban: [],
    kunciJawaban: "Pandangan|pandangan hidup",
    rubrik: "Kunci: Pandangan. Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-23",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Istilah Pancasila pertama kali diusulkan oleh Ir. Soekarno pada tanggal 1 Juni 1945. Jika sekarang adalah tahun 2026, maka bangsa Indonesia memperingati Hari Lahir Pancasila yang ke-... tahun.",
    opsiJawaban: [],
    kunciJawaban: "81|81 tahun",
    rubrik: "Kunci: 81 (2026 - 1945 = 81). Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-24",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Sila kelima Pancasila yang memiliki nilai kesejahteraan, kemakmuran, dan keadilan sosial bagi seluruh rakyat disimbolkan dengan lambang ....",
    opsiJawaban: [],
    kunciJawaban: "Padi dan kapas",
    rubrik: "Kunci: Padi dan kapas. Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-25",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Andi mengumpulkan baju layak pakai miliknya untuk disumbangkan kepada anak-anak korban gempa bumi karena ia merasa kasihan dan ingin membantu sesama manusia. Sikap Andi merupakan wujud penerapan Pancasila sila ke-....",
    opsiJawaban: [],
    kunciJawaban: "2|Dua|ke-2|kedua",
    rubrik: "Kunci: 2 (Dua). Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-26",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Rina selalu memuji lukisan teman-temannya di kelas dan tidak pernah mencela karya orang lain meskipun lukisan itu kurang bagus. Menghargai hasil karya orang lain merupakan pengamalan Pancasila, khususnya sila yang berbunyi Keadilan Sosial bagi Seluruh Rakyat ....",
    opsiJawaban: [],
    kunciJawaban: "Indonesia",
    rubrik: "Kunci: Indonesia. Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-27",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Segala sesuatu yang mutlak menjadi milik seseorang dan penggunaannya bergantung kepada orang yang bersangkutan (misalnya kebebasan memeluk agama) disebut sebagai ....",
    opsiJawaban: [],
    kunciJawaban: "Hak",
    rubrik: "Kunci: Hak. Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-28",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Sifat jujur tidak menyontek saat ujian merupakan kepatuhan terhadap norma kesusilaan, yaitu norma yang bersumber dari ... sanubari manusia.",
    opsiJawaban: [],
    kunciJawaban: "Hati|Hati nurani|nurani",
    rubrik: "Kunci: Hati (nurani). Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-29",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Ayah mengadakan musyawarah keluarga yang melibatkan Ayah, Ibu, Kakek, Nenek, dan 3 orang anak. Jika Nenek berhalangan hadir karena sakit, maka total jumlah anggota keluarga yang mengikuti musyawarah (melaksanakan kewajibannya) adalah ... orang.",
    opsiJawaban: [],
    kunciJawaban: "6|enam",
    rubrik: "Kunci: 6 (7 - 1 = 6 orang). Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "pkn-q-30",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Budi selalu menuntut haknya untuk dibelikan mainan oleh orang tuanya, tetapi ia selalu menolak saat disuruh belajar dan membantu membersihkan rumah. Jika kewajiban tidak dilaksanakan namun hak terus dituntut, maka akan terjadi ketidakseimbangan yang dapat memicu pertengkaran atau hubungan yang tidak ....",
    opsiJawaban: [],
    kunciJawaban: "Harmonis|rukun|harmonis / rukun|baik",
    rubrik: "Kunci: Harmonis / rukun. Skor: 2",
    bobotSkor: 2,
  },

  // 5 Uraian (Skor Maksimal 4)
  {
    id: "pkn-q-31",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam sidang BPUPKI tanggal 29 Mei hingga 1 Juni 1945, terdapat tiga tokoh pahlawan perumus dasar negara yang menyampaikan gagasannya. Tuliskan 3 (tiga) nama tokoh bangsa pengusul dasar negara tersebut!",
    opsiJawaban: [],
    kunciJawaban:
      "(1) Mr. Muhammad Yamin, (2) Prof. Dr. Soepomo, (3) Ir. Soekarno.",
    rubrik:
      "Skor Maksimal 4: Menyebutkan 3 tokoh dengan tepat (Mr. Muhammad Yamin, Prof. Dr. Soepomo, Ir. Soekarno) mendapat skor 4. Menyebutkan 2 tokoh benar mendapat skor 3.",
    bobotSkor: 4,
  },
  {
    id: "pkn-q-32",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kelas V yang berjumlah 30 anak mengadakan iuran sukarela untuk membantu panti asuhan. Total dana yang terkumpul adalah Rp600.000,00. Jika dana tersebut dibagi rata kepada 4 anak yatim di panti asuhan, (a) hitunglah berapa rupiah bagian yang diterima oleh masing-masing anak yatim! (b) Apakah pembagian dana secara merata ini sesuai dengan nilai keadilan pada sila kelima Pancasila? Jelaskan alasanmu!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Rp600.000 : 4 = Rp150.000 per anak yatim. (b) Sesuai, karena mencerminkan sikap adil terhadap sesama dan suka memberi pertolongan secara proporsional.",
    rubrik:
      "Skor Maksimal 4: (a) Rp150.000 per anak yatim (2 poin). (b) Sesuai disertai alasan adil dan tolong-menolong sesuai sila kelima (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "pkn-q-33",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam kehidupan bermasyarakat terdapat berbagai aturan atau norma agar tercipta kerukunan. Sebutkan 3 (tiga) macam norma yang berlaku di masyarakat, dan berikan masing-masing 1 (satu) contoh penerapannya!",
    opsiJawaban: [],
    kunciJawaban:
      "Norma agama (berdoa/beribadah), norma kesusilaan (jujur/tidak berbohong), norma kesopanan (salim/santun pada orang tua), norma hukum (memakai helm/menaati rambu lalu lintas).",
    rubrik:
      "Skor Maksimal 4: Menyebutkan 3 macam norma beserta masing-masing 1 contoh tepat mendapat skor 4.",
    bobotSkor: 4,
  },
  {
    id: "pkn-q-34",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Sepulang sekolah, Andi langsung bermain game online di kamarnya hingga malam hari tanpa mengganti seragam, tidak mengerjakan PR, dan mengabaikan panggilan Ibunya untuk makan malam. Saat ditegur, Andi beralasan bahwa bermain adalah haknya sebagai anak. Analisislah mengapa sikap Andi tersebut keliru, dan berikan 2 (dua) saran perbaikan agar pelaksanaan hak dan kewajibannya seimbang!",
    opsiJawaban: [],
    kunciJawaban:
      "Keliru karena Andi hanya menuntut hak bermain tetapi melalaikan kewajiban utamanya (belajar/membantu orang tua). Saran: Mengganti seragam dulu, membatasi waktu bermain game, mengerjakan PR, dan menghormati panggilan Ibu.",
    rubrik:
      "Skor Maksimal 4: Penjelasan kekeliruan hak vs kewajiban (2 poin); 2 saran perbaikan konkret (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "pkn-q-35",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Karena musyawarah mufakat belum tercapai, kelas V yang berisi 28 siswa mengadakan voting (pemungutan suara) untuk memilih ketua kelas. Hasilnya: Calon A mendapat 14 suara, Calon B mendapat 10 suara, dan suara tidak sah/batal ada 4 suara. (a) Hitunglah selisih suara antara Calon A dan Calon B! (b) Siapakah yang berhak menjadi ketua kelas, dan bagaimana rumusan sikap yang harus ditunjukkan oleh Calon B beserta pendukungnya sesuai dengan nilai sila keempat Pancasila?",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Selisih = 14 - 10 = 4 suara. (b) Calon A menjadi ketua kelas. Sikap Calon B dan pendukungnya: Menerima hasil voting dengan lapang dada, menghormati keputusan bersama, dan tetap mendukung ketua kelas terpilih.",
    rubrik:
      "Skor Maksimal 4: (a) Selisih 4 suara (1 poin); (b) Calon A ketua kelas (1 poin) dan sikap lapang dada/menghormati keputusan bersama (2 poin).",
    bobotSkor: 4,
  },
];

export const PKN_PRACTICE_QUESTIONS: Question[] = [
  {
    id: "lat-pkn-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Rumusan resmi Pancasila sebagai dasar negara yang sah dan berlaku hingga sekarang tercantum di dalam dokumen negara, tepatnya pada ....",
    opsiJawaban: [
      "Teks Proklamasi Kemerdekaan 17 Agustus 1945",
      "Pembukaan UUD Negara Republik Indonesia Tahun 1945 alinea keempat",
      "Piagam Jakarta tanggal 22 Juni 1945",
      "Keputusan Sidang BPUPKI tanggal 29 Mei 1945",
    ],
    kunciJawaban: "Pembukaan UUD Negara Republik Indonesia Tahun 1945 alinea keempat",
    rubrik:
      "Kunci: B (Pembukaan UUD NRI Tahun 1945 alinea keempat memuat rumusan resmi Pancasila yang disahkan PPKI pada 18 Agustus 1945). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-pkn-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam kegiatan bakti sosial sekolah, terkumpul 48 dus air mineral untuk warga terdampak banjir di 6 RT yang jumlah pengungsinya sama banyak. Jika setiap RT menerima bagian yang sama rata sebagai wujud pengamalan sila kelima Pancasila, maka setiap RT menerima ....",
    opsiJawaban: ["6 dus", "7 dus", "8 dus", "9 dus"],
    kunciJawaban: "8 dus",
    rubrik:
      "Kunci: C (48 dus : 6 RT = 8 dus per RT). Pembagian secara adil sesuai sila kelima Pancasila. Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-pkn-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Perpustakaan sekolah menyediakan berbagai buku cerita dan ensiklopedia yang boleh dibaca gratis oleh siswa. Namun, beberapa siswa sering melipat halaman buku dan berbicara keras sehingga mengganggu teman lain. Tindakan paling tepat untuk menyeimbangkan hak dan kewajiban di perpustakaan adalah ....",
    opsiJawaban: [
      "Menuntut petugas perpustakaan menambah buku baru tanpa menjaga buku yang ada",
      "Membaca buku dengan tenang dan merawat buku agar tetap bersih sebelum mengembalikannya",
      "Membawa pulang buku perpustakaan tanpa mencatat di kartu pinjaman",
      "Melarang siswa kelas lain masuk ke ruang perpustakaan",
    ],
    kunciJawaban:
      "Membaca buku dengan tenang dan merawat buku agar tetap bersih sebelum mengembalikannya",
    rubrik:
      "Kunci: B (Siswa memperoleh hak membaca buku setelah melaksanakan kewajiban menjaga ketenangan dan merawat fasilitas perpustakaan). Skor: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-pkn-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Pancasila memiliki kedudukan yang sangat penting bagi kehidupan berbangsa dan bernegara. Pilih 2 (dua) pernyataan yang benar mengenai kedudukan Pancasila:",
    opsiJawaban: [
      "Sebagai dasar negara yang menjadi sumber dari segala sumber hukum di Indonesia",
      "Sebagai pandangan hidup bangsa yang menjadi pedoman perilaku masyarakat sehari-hari",
      "Sebagai peraturan daerah yang hanya berlaku di ibu kota negara",
      "Sebagai dokumen sejarah yang boleh diganti setiap lima tahun sekali",
    ],
    kunciJawaban: [
      "Sebagai dasar negara yang menjadi sumber dari segala sumber hukum di Indonesia",
      "Sebagai pandangan hidup bangsa yang menjadi pedoman perilaku masyarakat sehari-hari",
    ],
    rubrik:
      "Kunci: A dan B. Skor: 2 (Skor 1 jika hanya memilih satu jawaban benar tanpa pilihan salah).",
    bobotSkor: 2,
  },
  {
    id: "lat-pkn-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Dalam musyawarah pemilihan lomba kebersihan atau olahraga antar kelas V yang dihadiri 24 siswa, tercatat 15 siswa memilih Lomba Estafet Air, 6 siswa memilih Lomba Menghias Kelas, dan 3 siswa tidak memberikan suara. Pilih 2 (dua) kesimpulan yang sesuai dengan nilai sila keempat Pancasila:",
    opsiJawaban: [
      "Lomba Estafet Air disepakati menjadi pilihan utama karena memperoleh suara terbanyak secara sah",
      "Selisih suara antara Lomba Estafet Air dan Lomba Menghias Kelas adalah 9 suara",
      "Siswa yang memilih Lomba Menghias Kelas berhak menolak ikut kegiatan karena pilihannya kalah",
      "Jumlah seluruh siswa yang menggunakan hak suaranya dalam musyawarah adalah 24 orang",
    ],
    kunciJawaban: [
      "Lomba Estafet Air disepakati menjadi pilihan utama karena memperoleh suara terbanyak secara sah",
      "Selisih suara antara Lomba Estafet Air dan Lomba Menghias Kelas adalah 9 suara",
    ],
    rubrik:
      "Kunci: A dan B (15 - 6 = 9 suara; hasil keputusan musyawarah wajib diterima bersama). Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "lat-pkn-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Berikut ini merupakan beberapa contoh perilaku siswa dalam kehidupan sehari-hari. Pilih 2 (dua) perilaku yang mencerminkan kepatuhan terhadap norma hukum dan norma kesusilaan:",
    opsiJawaban: [
      "Mengakui kesalahan dan meminta maaf dengan jujur saat memecahkan vas bunga kelas",
      "Menyeberang jalan melalui zebra cross saat lampu lalu lintas berwarna merah untuk kendaraan",
      "Menyontek catatan teman agar mendapat nilai ulangan yang tinggi",
      "Mengendarai sepeda di jalur cepat tanpa memperhatikan rambu lalu lintas",
    ],
    kunciJawaban: [
      "Mengakui kesalahan dan meminta maaf dengan jujur saat memecahkan vas bunga kelas",
      "Menyeberang jalan melalui zebra cross saat lampu lalu lintas berwarna merah untuk kendaraan",
    ],
    rubrik:
      "Kunci: A (norma kesusilaan/kejujuran) dan B (norma hukum/lalu lintas). Skor: 2 (1 jika benar satu).",
    bobotSkor: 2,
  },
  {
    id: "lat-pkn-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Badan yang dibentuk untuk menyelidiki dan mempersiapkan usaha kemerdekaan Indonesia, tempat Ir. Soekarno, Prof. Dr. Soepomo, dan Mr. Muhammad Yamin menyampaikan gagasan dasar negara, disingkat dengan nama ....",
    opsiJawaban: [],
    kunciJawaban: "BPUPKI|Dokuritsu Junbi Cosakai",
    rubrik: "Kunci: BPUPKI (atau Dokuritsu Junbi Cosakai). Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-pkn-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Warga RT 02 berjumlah 32 kepala keluarga melaksanakan kerja bakti membersihkan selokan pada hari Minggu. Jika 4 warga izin sakit dan sisanya hadir melaksanakan kewajiban kerja bakti dalam 4 kelompok sama banyak, maka jumlah warga pada setiap kelompok adalah ... orang.",
    opsiJawaban: [],
    kunciJawaban: "7|tujuh",
    rubrik: "Kunci: 7 ((32 - 4) : 4 = 28 : 4 = 7 orang). Skor: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-pkn-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di sebuah kelas V yang terdiri dari siswa berbagai suku dan agama, terjadi perbedaan pendapat saat menentukan jadwal latihan pentas seni. Sebagian siswa menginginkan hari Sabtu pagi, sedangkan sebagian lainnya beribadah pada waktu tersebut. Bagaimana langkah penyelesaian yang mencerminkan nilai sila pertama, ketiga, dan keempat Pancasila?",
    opsiJawaban: [],
    kunciJawaban:
      "Mengadakan musyawarah dengan tenang untuk mencari jadwal alternatif (misal Sabtu siang atau sore) yang tidak mengganggu waktu ibadah teman, sehingga persatuan kelas tetap terjaga dan semua siswa bisa ikut serta.",
    rubrik:
      "Skor Maksimal 4: Menyebutkan musyawarah mufakat sila ke-4 (1.5 poin); menghormati waktu beribadah sila ke-1 (1.5 poin); menjaga kerukunan/persatuan kelas sila ke-3 (1 poin).",
    bobotSkor: 4,
  },
  {
    id: "lat-pkn-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Setiap hari kelas V menghasilkan rata-rata 12 botol plastik bekas minuman di laci meja karena banyak siswa lupa membuang sampah pada tempatnya. (a) Hitunglah berapa banyak botol plastik yang menumpuk selama 5 hari sekolah jika hal itu dibiarkan! (b) Jelaskan mengapa kebiasaan membuang sampah di laci melanggar kewajiban siswa, dan berikan 2 (dua) cara nyata agar siswa terbiasa menjaga hak atas lingkungan kelas yang bersih!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) 12 × 5 = 60 botol plastik. (b) Melanggar kewajiban menjaga kebersihan kelas sehingga merugikan hak bersama atas ruang belajar yang nyaman. Cara: membawa botol minum isi ulang (tumbler) dan membuat jadwal pengawasan piket harian untuk memilah sampah.",
    rubrik:
      "Skor Maksimal 4: (a) 60 botol plastik (1 poin); (b) pelanggaran kewajiban kebersihan (1 poin) dan 2 solusi konkret (2 poin).",
    bobotSkor: 4,
  },
];
