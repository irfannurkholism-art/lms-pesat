import { Question, TipeSoal } from "../../types/cbt";

const MAPEL = "Pendidikan Lingkungan Hidup";
const TP1 = "Menjelaskan pentingnya menjaga kelestarian lingkungan.";
const TP2 = "Mengidentifikasi permasalahan lingkungan di sekitar.";
const TP3 = "Menerapkan prinsip 3R dalam pengelolaan sampah.";

export const PLH_EXAM_QUESTIONS: Question[] = [
  // ==================== 10 PILIHAN GANDA (Skor 1) ====================
  {
    id: "plh-q-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Kota Batu dikenal sebagai salah satu penghasil tanaman hias terbesar di Jawa Timur, seperti mawar, krisan, dan anggrek di Desa Sidomulyo. Selain bernilai ekonomi bagi warga, manfaat utama merawat tanaman hias di pekarangan rumah dan sekolah bagi kelestarian lingkungan adalah ....",
    opsiJawaban: [
      "Menambah tumpukan sampah plastik di halaman",
      "Menghasilkan oksigen, menyerap polusi udara, serta memperindah lingkungan",
      "Membuat udara di sekitar rumah menjadi makin panas dan gersang",
      "Mengurangi resapan air hujan ke dalam tanah",
    ],
    kunciJawaban: "Menghasilkan oksigen, menyerap polusi udara, serta memperindah lingkungan",
    rubrik: "Kunci: B (Menghasilkan oksigen dan memperindah lingkungan). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam budidaya anggrek bulan (Phalaenopsis amabilis), tanaman tidak boleh terlalu basah agar akarnya tidak busuk. Seorang petani anggrek di Kota Batu memberikan pupuk semprot cair secara rutin sebanyak 2 kali setiap minggu. Jika satu bulan dihitung 4 minggu, maka jumlah pemupukan anggrek bulan yang dilakukan petani tersebut dalam satu bulan adalah ....",
    opsiJawaban: ["4 kali", "6 kali", "8 kali", "12 kali"],
    kunciJawaban: "8 kali",
    rubrik: "Kunci: C (8 kali). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Anggrek bulan merupakan tanaman epifit yang di alam aslinya hidup menempel pada batang pohon besar dengan sirkulasi udara akar yang baik. Ketika siswa kelas V ingin membudidayakan anggrek bulan di dalam pot di sekolah, media tanam berongga yang paling tepat digunakan sebagai pengganti tanah padat adalah ....",
    opsiJawaban: [
      "Arang kayu, pakis cacah, dan sabut kelapa",
      "Tanah liat basah yang dipadatkan hingga keras",
      "Pasir pantai yang dicampur dengan kerikil aspal",
      "Air tergenang di dalam ember tertutup rapat",
    ],
    kunciJawaban: "Arang kayu, pakis cacah, dan sabut kelapa",
    rubrik: "Kunci: A (Arang kayu, pakis cacah, dan sabut kelapa). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kelompok Raka membudidayakan anggrek bulan di kebun sekolah dengan meletakkan potnya di tengah lapangan terbuka tanpa peneduh. Setelah dua minggu, daun anggrek bulan tampak menguning, keriput, dan terdapat bercak kecokelatan seperti terbakar. Analisis yang tepat mengenai penyebab dan cara mengatasi masalah tersebut adalah ....",
    opsiJawaban: [
      "Anggrek bulan kekurangan sinar matahari sehingga harus dijemur lebih lama di atas atap",
      "Tanaman anggrek bulan harus disiram dengan air mendidih setiap siang hari",
      "Akar anggrek bulan harus dipotong habis agar daunnya kembali berwarna hijau",
      "Anggrek bulan tidak tahan sengatan matahari langsung sehingga harus dipindahkan ke tempat teduh atau dipasang jaring peneduh (paranet)",
    ],
    kunciJawaban:
      "Anggrek bulan tidak tahan sengatan matahari langsung sehingga harus dipindahkan ke tempat teduh atau dipasang jaring peneduh (paranet)",
    rubrik: "Kunci: D (Anggrek bulan tidak tahan sengatan matahari langsung...). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Lingkungan yang kotor dan banyak lalat dapat memicu penyakit saluran pencernaan yang ditandai dengan buang air besar encer berkali-kali hingga tubuh lemas. Penyakit diare tersebut umumnya disebabkan oleh masuknya kuman ke dalam tubuh melalui makanan atau minuman yang tercemar, yaitu bakteri ....",
    opsiJawaban: ["Plasmodium", "Virus Dengue", "Escherichia coli (E. coli)", "Cacing tanah"],
    kunciJawaban: "Escherichia coli (E. coli)",
    rubrik: "Kunci: C (Escherichia coli). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Penderita diare harus segera diberi cairan pengganti (oralit atau larutan gula garam) agar tidak mengalami dehidrasi. Untuk membuat 1 gelas (200 ml) larutan gula garam, dibutuhkan 1 sendok teh gula pasir dan 1/4 sendok teh garam dapur. Jika Ibu membuat 4 gelas larutan gula garam, maka takaran gula dan garam yang dibutuhkan adalah ....",
    opsiJawaban: [
      "2 sendok teh gula pasir dan 1 sendok teh garam dapur",
      "4 sendok teh gula pasir dan 1 sendok teh garam dapur",
      "4 sendok teh gula pasir dan 4 sendok teh garam dapur",
      "8 sendok teh gula pasir dan 2 sendok teh garam dapur",
    ],
    kunciJawaban: "4 sendok teh gula pasir dan 1 sendok teh garam dapur",
    rubrik: "Kunci: B (4 sendok teh gula dan 1 sendok teh garam). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Setelah musim hujan tiba, beberapa warga di sebuah kampung menderita penyakit Demam Berdarah Dengue (DBD). Saat diperiksa oleh Kader Tiwisada dan petugas kesehatan, ditemukan banyak kaleng bekas, botol plastik, dan ban bekas yang berserakan di halaman warga. Analisis yang tepat mengenai hubungan sampah tersebut dengan wabah DBD adalah ....",
    opsiJawaban: [
      "Sampah kaleng dan ban bekas mengeluarkan bau busuk yang langsung menularkan virus DBD lewat udara",
      "Kaleng dan ban bekas menampung genangan air hujan yang jernih sehingga menjadi tempat berkembang biak jentik nyamuk Aedes aegypti",
      "Nyamuk Aedes aegypti hanya mau bertelur di atas tumpukan tanah kering dan debu jalanan",
      "Penyakit DBD disebabkan oleh warga yang sering memakan buah-buahan segar saat musim hujan",
    ],
    kunciJawaban:
      "Kaleng dan ban bekas menampung genangan air hujan yang jernih sehingga menjadi tempat berkembang biak jentik nyamuk Aedes aegypti",
    rubrik: "Kunci: B (Kaleng dan ban bekas menampung genangan air hujan...). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Setiap hari Dinda selalu membawa botol minum (tumbler) dan kotak bekal sendiri dari rumah sehingga ia tidak pernah membeli minuman dalam kemasan gelas plastik sekali pakai di kantin. Tindakan Dinda untuk mencegah timbulnya sampah plastik sejak awal tersebut merupakan penerapan prinsip 3R, yaitu ....",
    opsiJawaban: [
      "Reduce (Mengurangi)",
      "Reuse (Menggunakan kembali)",
      "Recycle (Mendaur ulang)",
      "Replace (Membuang)",
    ],
    kunciJawaban: "Reduce (Mengurangi)",
    rubrik: "Kunci: A (Reduce). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Siswa kelas V menerapkan prinsip Reuse dan Recycle dengan memanfaatkan botol plastik bekas air mineral untuk dirangkai menjadi pot tanaman hias gantung. Jika untuk membuat 1 rangkaian pot gantung dibutuhkan 3 botol plastik bekas, maka untuk membuat 15 rangkaian pot gantung di koridor kelas berhasil memanfaatkan sampah sebanyak ....",
    opsiJawaban: ["18 botol plastik", "30 botol plastik", "45 botol plastik", "60 botol plastik"],
    kunciJawaban: "45 botol plastik",
    rubrik: "Kunci: C (45 botol plastik). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "plh-q-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Setiap hari taman sekolah menghasilkan cukup banyak sampah organik berupa guguran daun kering tanaman hias dan potongan rumput. Penerapan prinsip Recycle (mendaur ulang) yang paling tepat dan bermanfaat bagi kebun sekolah adalah ....",
    opsiJawaban: [
      "Membakar seluruh daun kering di tengah lapangan saat jam pelajaran berlangsung",
      "Membuang daun kering ke dalam selokan air di depan sekolah",
      "Mencampur daun kering dengan pecahan kaca lalu memendamnya di bawah lantai kelas",
      "Mengolah daun kering di dalam komposter menjadi pupuk kompos untuk menyuburkan tanaman hias",
    ],
    kunciJawaban:
      "Mengolah daun kering di dalam komposter menjadi pupuk kompos untuk menyuburkan tanaman hias",
    rubrik: "Kunci: D (Mengolah daun kering di dalam komposter...). Skor Maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 10 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "plh-q-11",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Udara sejuk di Kota Batu sangat cocok untuk pertumbuhan berbagai komoditas tanaman hias. Pilih 2 (dua) jenis tanaman di bawah ini yang termasuk tanaman hias bunga unggulan di Kota Batu:",
    opsiJawaban: [
      "Bunga Anggrek Bulan dan Bunga Mawar",
      "Bunga Krisan dan Bunga Hortensia (Pancawarna)",
      "Pohon Bakau (Mangrove) pantai dan Pohon Kurma gurun",
      "Rumput laut dan Terumbu karang",
    ],
    kunciJawaban: [
      "Bunga Anggrek Bulan dan Bunga Mawar",
      "Bunga Krisan dan Bunga Hortensia (Pancawarna)",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "plh-q-12",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Di rumah kaca (greenhouse) sekolah terdapat 4 rak tanaman hias. Setiap rak diisi dengan 15 pot anggrek bulan dan 10 pot bunga krisan. Pilih 2 (dua) pernyataan yang tepat berdasarkan data tersebut:",
    opsiJawaban: [
      "Jumlah seluruh pot anggrek bulan di keempat rak tersebut adalah 60 pot",
      "Jumlah pot bunga krisan lebih banyak daripada jumlah pot anggrek bulan",
      "Total seluruh pot tanaman hias (anggrek bulan dan krisan) di rumah kaca adalah 100 pot",
      "Setiap rak hanya memuat 20 pot tanaman hias",
    ],
    kunciJawaban: [
      "Jumlah seluruh pot anggrek bulan di keempat rak tersebut adalah 60 pot",
      "Total seluruh pot tanaman hias (anggrek bulan dan krisan) di rumah kaca adalah 100 pot",
    ],
    rubrik: "Kunci: A dan C. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-13",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Agar budidaya anggrek bulan berhasil tumbuh sehat dan menghasilkan bunga yang indah tahan lama, kita harus memperhatikan syarat tumbuhnya. Pilih 2 (dua) tindakan perawatan yang sesuai dengan karakteristik anggrek bulan:",
    opsiJawaban: [
      "Menempatkan anggrek di tempat yang memiliki sirkulasi udara lancar (angin semilir) dan cahaya matahari tidak langsung",
      "Menggunakan pot yang memiliki banyak lubang di bagian bawah dan samping agar air siraman tidak menggenang di akar",
      "Merendam seluruh akar dan daun anggrek di dalam air lumpur selama satu minggu penuh",
      "Menutup rapat pot anggrek menggunakan kantong plastik hitam tanpa udara",
    ],
    kunciJawaban: [
      "Menempatkan anggrek di tempat yang memiliki sirkulasi udara lancar (angin semilir) dan cahaya matahari tidak langsung",
      "Menggunakan pot yang memiliki banyak lubang di bagian bawah dan samping agar air siraman tidak menggenang di akar",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-14",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Penyakit diare sering menyerang anak-anak yang kurang menjaga kebersihan tangan dan makanan. Pilih 2 (dua) gejala dan dampak yang dialami oleh seseorang yang menderita penyakit diare:",
    opsiJawaban: [
      "Perut terasa mulas dan buang air besar berbentuk cair lebih dari tiga kali sehari",
      "Tubuh terasa lemas karena kehilangan banyak cairan dan elektrolit (dehidrasi)",
      "Muncul bintik-bintik merah di kulit akibat gigitan nyamuk pada pagi hari",
      "Tulang kaki terasa bertambah panjang secara tiba-tiba",
    ],
    kunciJawaban: [
      "Perut terasa mulas dan buang air besar berbentuk cair lebih dari tiga kali sehari",
      "Tubuh terasa lemas karena kehilangan banyak cairan dan elektrolit (dehidrasi)",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-15",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Demam Berdarah Dengue (DBD) dan Malaria sama-sama ditularkan melalui gigitan nyamuk, namun memiliki perbedaan jenis nyamuk dan penyebabnya. Pilih 2 (dua) pernyataan perbandingan yang tepat di bawah ini:",
    opsiJawaban: [
      "Penyakit DBD ditularkan oleh nyamuk Aedes aegypti yang membawa virus Dengue dan aktif menggigit pada pagi hingga sore hari",
      "Penyakit Malaria ditularkan oleh lalat hijau yang hinggap di atas makanan manis",
      "Penyakit Malaria ditularkan oleh nyamuk Anopheles betina yang membawa parasit Plasmodium dan umumnya aktif menggigit pada malam hari",
      "Kedua penyakit tersebut dapat disembuhkan hanya dengan membiarkan genangan air kotor di dalam kamar tidur",
    ],
    kunciJawaban: [
      "Penyakit DBD ditularkan oleh nyamuk Aedes aegypti yang membawa virus Dengue dan aktif menggigit pada pagi hingga sore hari",
      "Penyakit Malaria ditularkan oleh nyamuk Anopheles betina yang membawa parasit Plasmodium dan umumnya aktif menggigit pada malam hari",
    ],
    rubrik: "Kunci: A dan C. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-16",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam kegiatan Jumat Bersih, Kader Tiwisada memeriksa 20 tempat penampungan air (bak mandi, tatakan pot bunga, dan ember) di sekolah. Hasilnya, 17 tempat penampungan dinyatakan bersih bebas jentik, sedangkan sisanya ditemukan jentik nyamuk sehingga harus segera dikuras. Pilih 2 (dua) pernyataan yang tepat berdasarkan data tersebut:",
    opsiJawaban: [
      "Jumlah tempat penampungan air yang ditemukan terdapat jentik nyamuk adalah 3 tempat",
      "Persentase tempat penampungan air yang sudah bersih bebas jentik di sekolah tersebut adalah 85% (17 dari 20 tempat)",
      "Separuh dari tempat penampungan air di sekolah penuh dengan jentik nyamuk",
      "Jumlah tempat penampungan yang bebas jentik lebih sedikit daripada yang ada jentiknya",
    ],
    kunciJawaban: [
      "Jumlah tempat penampungan air yang ditemukan terdapat jentik nyamuk adalah 3 tempat",
      "Persentase tempat penampungan air yang sudah bersih bebas jentik di sekolah tersebut adalah 85% (17 dari 20 tempat)",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-17",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Toni sakit perut dan mengalami diare setelah membeli jajanan terbuka yang dihinggapi lalat di pinggir jalan serta langsung memakannya tanpa mencuci tangan usai bermain tanah. Agar siswa terhindar dari penyakit diare seperti yang dialami Toni, pilih 2 (dua) langkah pencegahan yang paling tepat:",
    opsiJawaban: [
      "Membiasakan mencuci tangan pakai sabun (CTPS) dengan air mengalir sebelum makan dan sesudah dari toilet",
      "Membawa bekal makanan sehat dari rumah atau hanya memilih jajanan yang bersih dan tertutup rapat",
      "Meminum air mentah langsung dari keran taman sekolah saat merasa haus",
      "Menguras bak mandi seminggu sekali agar lalat tidak bertelur di makanan",
    ],
    kunciJawaban: [
      "Membiasakan mencuci tangan pakai sabun (CTPS) dengan air mengalir sebelum makan dan sesudah dari toilet",
      "Membawa bekal makanan sehat dari rumah atau hanya memilih jajanan yang bersih dan tertutup rapat",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-18",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dalam pengelolaan sampah, kita harus memilah antara sampah organik (mudah membusuk) dan sampah anorganik (sulit terurai). Pilih 2 (dua) contoh sampah di bawah ini yang termasuk sampah anorganik:",
    opsiJawaban: [
      "Botol plastik bekas minuman dan kantong kresek",
      "Kulit buah pisang dan sisa potongan sayur bayam",
      "Kaleng bekas susu dan pecahan kaca",
      "Guguran daun bunga mawar dan ranting pohon kering",
    ],
    kunciJawaban: [
      "Botol plastik bekas minuman dan kantong kresek",
      "Kaleng bekas susu dan pecahan kaca",
    ],
    rubrik: "Kunci: A dan C. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-19",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Prinsip Reuse dalam 3R berarti menggunakan kembali barang-barang bekas yang masih layak pakai untuk fungsi yang sama atau fungsi lainnya tanpa melalui proses pengolahan pabrik. Pilih 2 (dua) contoh penerapan Reuse di sekolah:",
    opsiJawaban: [
      "Menggunakan kaleng bekas biskuit yang sudah dihias untuk dijadikan tempat menyimpan pensil dan spidol di meja guru",
      "Memanfaatkan sisi halaman belakang kertas bekas ujian yang masih kosong untuk kertas buram menghitung matematika",
      "Membeli tisu sekali pakai sebanyak-banyaknya untuk mengelap meja setiap jam",
      "Membuang sepatu yang hanya putus talinya ke tempat pembuangan akhir",
    ],
    kunciJawaban: [
      "Menggunakan kaleng bekas biskuit yang sudah dihias untuk dijadikan tempat menyimpan pensil dan spidol di meja guru",
      "Memanfaatkan sisi halaman belakang kertas bekas ujian yang masih kosong untuk kertas buram menghitung matematika",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-20",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Sebelum menerapkan program 3R, kantin sekolah menghasilkan rata-rata 80 bungkus sampah plastik setiap hari. Setelah sekolah mewajibkan penggunaan piring makan dan gelas pakai ulang serta membawa tumbler, jumlah sampah plastik turun drastis menjadi hanya 15 bungkus per hari. Pilih 2 (dua) pernyataan evaluasi yang tepat berdasarkan data tersebut:",
    opsiJawaban: [
      "Program 3R di sekolah berhasil mengurangi (Reduce) timbulan sampah plastik sebanyak 65 bungkus setiap harinya",
      "Dalam 5 hari sekolah efektif, lingkungan sekolah berhasil diselamatkan dari 325 bungkus sampah plastik baru",
      "Program membawa tumbler justru membuat jumlah sampah plastik di sekolah makin bertambah banyak",
      "Selisih sampah plastik sebelum dan sesudah program 3R adalah 95 bungkus per hari",
    ],
    kunciJawaban: [
      "Program 3R di sekolah berhasil mengurangi (Reduce) timbulan sampah plastik sebanyak 65 bungkus setiap harinya",
      "Dalam 5 hari sekolah efektif, lingkungan sekolah berhasil diselamatkan dari 325 bungkus sampah plastik baru",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 10 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "plh-q-21",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Tanaman hias bunga dengan nama ilmiah Phalaenopsis amabilis yang memiliki kelopak putih bersih mempesona dan ditetapkan sebagai Puspa Pesona Indonesia adalah bunga ....",
    opsiJawaban: [],
    kunciJawaban: "Anggrek bulan|anggrek bulan|anggrek",
    rubrik: "Kunci: Anggrek bulan. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-22",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Anggrek bulan hidup dengan cara menempel pada kulit batang pohon lain untuk mendapatkan cahaya matahari dan udara, namun tidak menyerap makanan dari pohon yang ditempelinya. Sifat hidup tanaman seperti anggrek tersebut dinamakan tanaman ....",
    opsiJawaban: [],
    kunciJawaban: "Epifit|epifit",
    rubrik: "Kunci: Epifit. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-23",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Salah satu desa di wilayah Kecamatan Batu, Kota Batu, yang sangat terkenal sebagai pusat budidaya dan pasar wisata berbagai jenis tanaman hias bunga adalah Desa ....",
    opsiJawaban: [],
    kunciJawaban: "Sidomulyo|sidomulyo",
    rubrik: "Kunci: Sidomulyo. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-24",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Untuk menghijaukan taman kelas V, dibentuk 6 kelompok kerja. Jika setiap kelompok menanam 4 bibit bunga mawar dan 2 bibit bunga pucuk merah, maka jumlah seluruh tanaman hias yang berhasil ditanam oleh kelas V adalah ... tanaman.",
    opsiJawaban: [],
    kunciJawaban: "36|36 tanaman|tiga puluh enam",
    rubrik: "Kunci: 36 tanaman (6 × (4 + 2) = 36). Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-25",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Pertolongan pertama untuk mencegah bahaya kekurangan cairan tubuh (dehidrasi) pada penderita diare adalah dengan meminumkan larutan campuran air matang, gula, dan garam yang disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Oralit|Larutan Gula Garam|LGG|oralit|larutan gula garam",
    rubrik: "Kunci: Oralit / Larutan Gula Garam (LGG). Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-26",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Cara paling efektif untuk memutus rantai perkembangbiakan nyamuk Aedes aegypti penyebab demam berdarah adalah melalui gerakan 3M Plus, yaitu Menguras tempat penampungan air, Menutup rapat wadah air, dan ... barang bekas yang berpotensi menampung air hujan.",
    opsiJawaban: [],
    kunciJawaban: "Mendaur ulang|memanfaatkan kembali|mengubur",
    rubrik: "Kunci: Mendaur ulang / memanfaatkan kembali. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-27",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di daerah dekat rawa-rawa dan kebun yang rimbun, warga harus berhati-hati pada malam hari terhadap gigitan nyamuk Anopheles yang memiliki ciri khas posisi tubuh menungging (membentuk sudut miring) saat hinggap. Gigitan nyamuk tersebut dapat menularkan parasit Plasmodium yang menyebabkan penyakit ....",
    opsiJawaban: [],
    kunciJawaban: "Malaria|malaria",
    rubrik: "Kunci: Malaria. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-28",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Siswa kelas V mengumpulkan koran dan kertas bekas yang sudah tidak terpakai, lalu merendam dan menghancurkannya menjadi bubur kertas (pulp) untuk dicetak kembali menjadi karya topeng dan kertas daur ulang baru. Kegiatan mengubah sampah menjadi produk baru tersebut merupakan penerapan prinsip 3R yaitu ....",
    opsiJawaban: [],
    kunciJawaban: "Recycle|mendaur ulang|daur ulang",
    rubrik: "Kunci: Recycle / mendaur ulang. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-29",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kelas V menyetorkan sampah botol plastik bersih yang telah dipilah ke Bank Sampah Sekolah seberat 5 kilogram. Jika harga tabungan setiap 1 kilogram botol plastik adalah Rp3.000,00, maka saldo kas kelas V bertambah sebesar Rp....",
    opsiJawaban: [],
    kunciJawaban: "15.000,00|15.000|15000|Rp15.000,00|Rp15.000",
    rubrik: "Kunci: Rp15.000,00 (5 kg × Rp3.000 = Rp15.000). Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "plh-q-30",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Ibu meletakkan beberapa pot tanaman hias di teras rumah dengan alas piring tatakan di bawahnya. Apabila air sisa siraman yang menggenang di piring tatakan pot tersebut tidak pernah dibuang dan dibersihkan selama berminggu-minggu, maka genangan air jernih itu akan berbahaya bagi kesehatan keluarga karena menjadi sarang ....",
    opsiJawaban: [],
    kunciJawaban: "Jentik nyamuk|nyamuk Aedes aegypti|nyamuk DBD|nyamuk",
    rubrik: "Kunci: Jentik nyamuk Aedes aegypti (nyamuk DBD). Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 5 URAIAN (Skor Maksimal 4) ====================
  {
    id: "plh-q-31",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kota Batu memiliki potensi alam yang sangat baik untuk budidaya tanaman hias seperti anggrek bulan. Jelaskan mengapa kita perlu menjaga kelestarian tanaman hias di lingkungan sekitar kita, kemudian tuliskan 3 (tiga) cara merawat tanaman anggrek bulan agar tumbuh subur dan rajin berbunga!",
    opsiJawaban: [],
    kunciJawaban:
      "Alasan melestarikan: menjaga keasrian lingkungan, menghasilkan oksigen, menyerap polusi udara, dan memperindah lingkungan. 3 cara merawat: (1) Menggunakan media tanam berongga seperti arang/pakis/sabut kelapa, (2) Meletakkan di tempat teduh dengan sirkulasi udara baik/tidak terkena matahari langsung, (3) Menyiram secukupnya pada pagi/sore dan memberi pupuk rutin.",
    rubrik:
      "Skor Maksimal 4: Menjelaskan alasan melestarikan tanaman hias (1 poin) dan menuliskan 3 cara merawat anggrek bulan secara tepat (masing-masing 1 poin, total 3 poin).",
    bobotSkor: 4,
  },
  {
    id: "plh-q-32",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kelompok piket taman memiliki 1 ember berisi 4 liter (4.000 ml) air bersih untuk menyiram 20 pot tanaman hias krisan di depan kelas. Setiap 1 pot tanaman krisan membutuhkan sekitar 250 ml air agar media tanamnya lembap merata.\n(a) Hitunglah berapa mililiter (ml) total air yang dibutuhkan untuk menyiram seluruh 20 pot tanaman krisan tersebut!\n(b) Evaluasilah apakah air di dalam ember tersebut mencukupi! Berapa kekurangan atau kelebihan airnya, dan bagaimana cara bijak memanfaatkan air bekas cucian sayur/beras di rumah untuk menyiram tanaman?",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Total air = 20 × 250 ml = 5.000 ml. (b) Air di ember tidak mencukupi karena kurang 1.000 ml (5.000 - 4.000 = 1.000 ml). Cara bijak: menampung air bekas cucian sayur/beras untuk menyiram tanaman agar menghemat air bersih dan memberi nutrisi alami bagi tanah.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung 20 × 250 ml = 5.000 ml tepat (1.5 poin); (b) Menyatakan air kurang 1.000 ml (1.5 poin) dan menjelaskan pemanfaatan air bekas cucian sayur/beras untuk penghematan air (1 poin).",
    bobotSkor: 4,
  },
  {
    id: "plh-q-33",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Lingkungan yang kurang bersih dapat memicu timbulnya penyakit Diare, Demam Berdarah Dengue (DBD), dan Malaria. Jelaskan apa penyebab utama dari ketiga penyakit tersebut, kemudian tuliskan masing-masing 1 (satu) cara efektif untuk mencegahnya!",
    opsiJawaban: [],
    kunciJawaban:
      "Diare: disebabkan bakteri E. coli dari makanan/tangan kotor; pencegahan dengan cuci tangan pakai sabun & makan makanan bersih/tertutup. DBD: disebabkan virus Dengue melalui gigitan nyamuk Aedes aegypti; pencegahan dengan gerakan 3M Plus. Malaria: disebabkan parasit Plasmodium melalui gigitan nyamuk Anopheles; pencegahan dengan memakai kelambu/losion antinyamuk dan membersihkan semak/genangan rawa.",
    rubrik:
      "Skor Maksimal 4: Penjelasan penyebab & pencegahan Diare tepat (1.5 poin), DBD tepat (1.25 poin), dan Malaria tepat (1.25 poin).",
    bobotSkor: 4,
  },
  {
    id: "plh-q-34",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di sudut belakang sebuah gedung terdapat tumpukan sampah sisa makanan yang terbuka hingga dikerubungi banyak lalat, serta selokan air yang tersumbat oleh gelas-gelas plastik bekas sehingga airnya menggenang. Analisislah 2 (dua) ancaman penyakit yang dapat menyerang warga di sekitar tempat tersebut berdasarkan kondisi lingkungannya, serta berikan solusi yang harus segera dilakukan bersama!",
    opsiJawaban: [],
    kunciJawaban:
      "2 ancaman penyakit: (1) Diare akibat lalat yang hinggap di sampah makanan terbuka lalu mencemari makanan warga, (2) DBD/Malaria akibat genangan air di selokan dan gelas plastik menjadi tempat berkembang biak nyamuk. Solusi: kerja bakti membersihkan selokan yang tersumbat, menutup tempat sampah rapat-rapat, serta memilah dan mengolah sampah dengan prinsip 3R.",
    rubrik:
      "Skor Maksimal 4: Mengidentifikasi 2 ancaman penyakit beserta keterkaitan kondisi lingkungannya (2 poin) dan memberikan solusi penanganan bersama yang konkret dan tepat (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "plh-q-35",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Setiap hari, sebuah sekolah menghasilkan rata-rata 2 kg sampah organik (daun gugur dan sisa kulit buah) serta 1 kg sampah botol plastik.\n(a) Hitunglah berapa kilogram total sampah organik dan berapa kilogram sampah botol plastik yang terkumpul selama 6 hari sekolah!\n(b) Rancanglah sebuah program pengelolaan sampah berbasis prinsip 3R (Reduce, Reuse, Recycle) untuk mengolah kedua jenis sampah tersebut agar bermanfaat bagi kegiatan budidaya tanaman hias di sekolah sekaligus mencegah sarang nyamuk!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Organik = 6 × 2 kg = 12 kg; Botol plastik = 6 × 1 kg = 6 kg. (b) Rancangan 3R: Reduce dengan mewajibkan membawa botol minum (tumbler) untuk mengurangi plastik; Reuse dengan memanfaatkan 6 kg botol plastik menjadi pot tanaman hias gantung (dilubangi bawahnya agar air tidak menggenang menjadi sarang nyamuk); Recycle dengan mengolah 12 kg sampah organik menjadi pupuk kompos untuk menyuburkan tanaman hias.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung sampah organik 12 kg dan botol plastik 6 kg tepat (1.5 poin); (b) Merancang program Reduce, Reuse, dan Recycle secara lengkap untuk budidaya tanaman hias dan pencegahan sarang nyamuk (2.5 poin).",
    bobotSkor: 4,
  },
];

export const PLH_PRACTICE_QUESTIONS: Question[] = [
  // ==================== 3 PILIHAN GANDA (Skor 1) ====================
  {
    id: "lat-plh-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Agar akar anggrek bulan tidak membusuk karena terlalu lembap, waktu penyiraman terbaik yang dianjurkan saat cuaca cerah adalah ....",
    opsiJawaban: [
      "Setiap jam sepanjang malam hari",
      "Secukupnya pada pagi atau sore hari saat media mulai agak kering",
      "Tengah malam dengan air es agar segar",
      "Merendam seluruh pot di dalam kolam ikan seharian",
    ],
    kunciJawaban: "Secukupnya pada pagi atau sore hari saat media mulai agak kering",
    rubrik:
      "Kunci: B (Penyiraman anggrek cukup dilakukan saat media agak kering pada pagi/sore hari). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-plh-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kader kesehatan sekolah menemukan 30 wadah penampungan air di lingkungan sekitar sekolah, dan 6 di antaranya positif terdapat jentik nyamuk. Persentase wadah yang masih bebas jentik nyamuk adalah ....",
    opsiJawaban: ["20%", "60%", "75%", "80%"],
    kunciJawaban: "80%",
    rubrik: "Kunci: D (Wadah bebas jentik = 30 - 6 = 24 wadah; 24/30 × 100% = 80%). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-plh-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di ruang keterampilan, banyak siswa menyisakan kain perca dan botol plastik bersih setelah praktik. Tindakan siswa mengolah potongan kain perca menjadi keset kaki dan botol plastik menjadi tempat pensil hias menunjukkan penerapan prinsip ....",
    opsiJawaban: [
      "Reduce saja karena membuang sampah ke tempat lain",
      "Recycle dan Reuse karena mengubah serta memanfaatkan kembali barang bekas menjadi produk berguna",
      "Replace dengan membeli barang plastik baru setiap hari",
      "Burn karena membakar seluruh sisa kain perca di halaman",
    ],
    kunciJawaban:
      "Recycle dan Reuse karena mengubah serta memanfaatkan kembali barang bekas menjadi produk berguna",
    rubrik: "Kunci: B. Skor Maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 3 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "lat-plh-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam merawat kebun tanaman hias sekolah, siswa melakukan berbagai kegiatan pemeliharaan. Pilih 2 (dua) tindakan yang benar untuk menjaga kelestarian tanaman hias:",
    opsiJawaban: [
      "Membersihkan gulma atau rumput liar di sekitar pot agar tidak merebut nutrisi tanaman",
      "Memberikan pupuk organik atau kompos secara teratur sesuai dosis anjuran",
      "Mematahkan batang bunga yang baru tumbuh agar terlihat pendek",
      "Menyiram tanaman dengan sisa air sabun cuci piring setiap hari",
    ],
    kunciJawaban: [
      "Membersihkan gulma atau rumput liar di sekitar pot agar tidak merebut nutrisi tanaman",
      "Memberikan pupuk organik atau kompos secara teratur sesuai dosis anjuran",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-plh-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Setiap hari minggu, warga RW 04 melaksanakan kegiatan pemberantasan sarang nyamuk (PSN). Pilih 2 (dua) pernyataan analisis yang tepat untuk mencegah penyakit DBD dan Malaria:",
    opsiJawaban: [
      "Menguras dan menyikat dinding bak mandi seminggu sekali untuk memutus siklus telur nyamuk Aedes aegypti",
      "Membersihkan semak belukar dan mengalirkan air tergenang di selokan agar nyamuk tidak berkembang biak",
      "Membiarkan ban bekas terisi air hujan di kebun sebagai tempat minum burung",
      "Menimbun sampah plastik bercampur makanan basah di depan pintu rumah",
    ],
    kunciJawaban: [
      "Menguras dan menyikat dinding bak mandi seminggu sekali untuk memutus siklus telur nyamuk Aedes aegypti",
      "Membersihkan semak belukar dan mengalirkan air tergenang di selokan agar nyamuk tidak berkembang biak",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-plh-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Sekolah menyediakan dua jenis tempat sampah terpilah berwarna hijau dan kuning. Pilih 2 (dua) pasangan jenis sampah dan tempat pembuangannya yang benar:",
    opsiJawaban: [
      "Sisa kulit buah apel dan daun kering dimasukkan ke tempat sampah organik (hijau)",
      "Bungkus plastik makanan ringan dan sedotan bekas dimasukkan ke tempat sampah anorganik (kuning)",
      "Botol kaca bekas sirup dimasukkan ke tempat sampah organik bersama daun kering",
      "Sisa nasi dan tulang ikan dicampur ke tempat sampah anorganik untuk didaur ulang",
    ],
    kunciJawaban: [
      "Sisa kulit buah apel dan daun kering dimasukkan ke tempat sampah organik (hijau)",
      "Bungkus plastik makanan ringan dan sedotan bekas dimasukkan ke tempat sampah anorganik (kuning)",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },

  // ==================== 2 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "lat-plh-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kebiasaan baik mencuci tangan memakai sabun dengan air bersih mengalir sebelum makan dan setelah buang air besar dikenal dengan singkatan ....",
    opsiJawaban: [],
    kunciJawaban: "CTPS|Cuci Tangan Pakai Sabun",
    rubrik: "Kunci: CTPS (Cuci Tangan Pakai Sabun). Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-plh-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Siswa kelas V mengumpulkan 8 kg kardus bekas untuk disetorkan ke Bank Sampah Sekolah. Jika harga 1 kg kardus bekas adalah Rp2.500,00, maka uang hasil penjualan yang diterima kelas V adalah sebesar Rp....",
    opsiJawaban: [],
    kunciJawaban: "20.000,00|20.000|20000|Rp20.000,00|Rp20.000",
    rubrik: "Kunci: Rp20.000,00 (8 × Rp2.500 = Rp20.000). Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 2 URAIAN (Skor Maksimal 4) ====================
  {
    id: "lat-plh-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Siswa kelas V menyiapkan 12 pot gantung tanaman hias bunga mawar mini. Setiap pot membutuhkan campuran media tanam berupa 200 gram tanah gembur dan 100 gram pupuk kompos.\n(a) Hitunglah berapa gram total tanah gembur dan berapa gram total pupuk kompos yang dibutuhkan untuk seluruh 12 pot tersebut!\n(b) Mengapa penambahan pupuk kompos alami sangat dianjurkan dalam budidaya tanaman hias?",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Tanah gembur = 12 × 200 g = 2.400 gram; Pupuk kompos = 12 × 100 g = 1.200 gram. (b) Karena pupuk kompos menyuburkan tanah secara alami, memperbaiki struktur tanah agar gembur, aman bagi lingkungan tanpa bahan kimia berbahaya, dan memanfaatkan sampah organik daur ulang.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung tanah gembur 2.400 g dan kompos 1.200 g tepat (2 poin); (b) Menjelaskan manfaat pupuk kompos bagi kesuburan tanah dan kelestarian lingkungan (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "lat-plh-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di kelasmu masih banyak siswa yang membuang sisa kertas lipat, tisu, dan botol air mineral ke dalam satu tempat sampah yang sama hingga penuh meluber. Jelaskan dampak negatif jika sampah tidak dipilah, lalu berikan 3 (tiga) contoh penerapan prinsip 3R (masing-masing 1 untuk Reduce, Reuse, dan Recycle) yang bisa kamu lakukan di kelas!",
    opsiJawaban: [],
    kunciJawaban:
      "Dampak negatif: sampah cepat membusuk dan berbau tidak sedap, mengundang lalat/tikus pembawa penyakit, serta menyulitkan proses daur ulang. Contoh 3R: Reduce (membawa tumbler/tempat makan sendiri), Reuse (menggunakan sisi belakang kertas bekas untuk coretan), Recycle (mengumpulkan botol plastik ke bank sampah/membuat kerajinan atau mengolah sampah organik menjadi kompos).",
    rubrik:
      "Skor Maksimal 4: Menjelaskan dampak negatif sampah tidak terpilah (1 poin) serta menuliskan masing-masing 1 contoh tepat untuk Reduce, Reuse, dan Recycle di lingkungan kelas (masing-masing 1 poin, total 3 poin).",
    bobotSkor: 4,
  },
];
