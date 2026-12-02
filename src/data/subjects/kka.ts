import { Question, TipeSoal } from "../../types/cbt";

const MAPEL = "Koding dan Kecerdasan Artifisial";
const TP1 = "Menjelaskan konsep berpikir komputasional.";
const TP2 = "Menerapkan berpikir komputasional untuk menyelesaikan masalah.";
const TP3 = "Membedakan mesin cerdas dan mesin noncerdas.";

export const KKA_EXAM_QUESTIONS: Question[] = [
  // ==================== 10 PILIHAN GANDA (Skor 1) ====================
  {
    id: "kka-q-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Sebelum membersihkan seluruh ruang kelas V, ketua kelas membagi tugas besar tersebut menjadi beberapa bagian kecil, seperti bagian menyapu lantai, merapikan rak buku, membersihkan kaca jendela, dan membuang sampah. Dalam konsep berpikir komputasional, cara memecah masalah besar menjadi bagian-bagian yang lebih kecil dan mudah dikerjakan disebut ....",
    opsiJawaban: ["Dekomposisi", "Abstraksi", "Algoritma", "Pengenalan pola"],
    kunciJawaban: "Dekomposisi",
    rubrik: "Kunci: A (Dekomposisi). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dani mencatat tanggal penyiraman pupuk tanaman di kebun sekolah secara berurutan yaitu pada tanggal 2, 5, 8, dan 11 November. Dani melihat adanya keteraturan selisih 3 hari pada catatan tersebut sehingga ia tahu jadwal berikutnya. Kemampuan melihat keteraturan data dan tanggal penyiraman berikutnya secara berturut-turut adalah ....",
    opsiJawaban: [
      "Dekomposisi, tanggal 13",
      "Abstraksi, tanggal 14",
      "Pengenalan pola, tanggal 14",
      "Algoritma, tanggal 15",
    ],
    kunciJawaban: "Pengenalan pola, tanggal 14",
    rubrik: "Kunci: C (Pengenalan pola, tanggal 14). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Siti ingin menuliskan panduan membuat jus jambu untuk temannya. Di dapur terdapat blender putih, jambu biji matang, air matang, gula pasir, gelas bergambar kartun, dan taplak meja berwarna biru. Jika Siti menggunakan konsep abstraksi dalam berpikir komputasional, tindakan yang paling tepat dilakukan adalah ....",
    opsiJawaban: [
      "Mencatat seluruh warna perabotan dapur secara rinci di buku resep",
      "Fokus menyiapkan takaran jambu, air, gula, dan blender serta mengabaikan warna taplak meja maupun gambar pada gelas",
      "Membeli gelas baru yang memiliki gambar kartun sama persis sebelum membuat jus",
      "Mengacak urutan pembuatan jus agar lebih cepat selesai",
    ],
    kunciJawaban:
      "Fokus menyiapkan takaran jambu, air, gula, dan blender serta mengabaikan warna taplak meja maupun gambar pada gelas",
    rubrik: "Kunci: B. Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      'Sebuah mainan robot berdiri di petak nomor 1 pada lantai berpetak lurus. Robot tersebut diberi perintah algoritma berurutan: "Maju 4 petak, lalu mundur 1 petak, kemudian maju 2 petak". Posisi petak tempat robot berhenti di akhir perintah adalah ....',
    opsiJawaban: ["Petak nomor 4", "Petak nomor 5", "Petak nomor 6", "Petak nomor 7"],
    kunciJawaban: "Petak nomor 6",
    rubrik: "Kunci: C (Petak nomor 6). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Perhatikan langkah-langkah mencuci tangan yang masih acak berikut!\n(1) Gosok telapak dan punggung tangan menggunakan sabun.\n(2) Keringkan tangan dengan handuk bersih atau tisu.\n(3) Basahi tangan dengan air bersih yang mengalir.\n(4) Bilas tangan dengan air mengalir hingga busa hilang.\nUrutan algoritma mencuci tangan yang logis dan benar adalah ....",
    opsiJawaban: ["1 - 3 - 4 - 2", "3 - 1 - 4 - 2", "3 - 4 - 1 - 2", "4 - 3 - 1 - 2"],
    kunciJawaban: "3 - 1 - 4 - 2",
    rubrik: "Kunci: B (3 - 1 - 4 - 2). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Petugas perpustakaan ingin merapikan 45 buku cerita dan 27 buku ensiklopedia ke dalam beberapa kardus secara merata. Jika setiap kardus hanya mampu memuat maksimal 9 buku, maka jumlah kardus minimal yang harus disiapkan petugas perpustakaan adalah ....",
    opsiJawaban: ["6 kardus", "7 kardus", "8 kardus", "9 kardus"],
    kunciJawaban: "8 kardus",
    rubrik: "Kunci: C (8 kardus). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Rendi sering terburu-buru di pagi hari karena harus menyiapkan buku pelajaran, mencari kaus kaki, dan menyetrika seragam sekaligus sebelum berangkat sekolah. Penerapan berpikir komputasional yang paling efektif agar Rendi tidak terlambat lagi adalah ....",
    opsiJawaban: [
      "Memecah tugas persiapan dengan menyusun jadwal buku dan menyiapkan seragam sejak malam hari",
      "Meminta orang tua mengerjakan seluruh tugas sekolah setiap pagi",
      "Berangkat ke sekolah tanpa membawa buku pelajaran agar tas terasa ringan",
      "Mengurangi waktu sarapan dan mandi pagi",
    ],
    kunciJawaban:
      "Memecah tugas persiapan dengan menyusun jadwal buku dan menyiapkan seragam sejak malam hari",
    rubrik: "Kunci: A. Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Di sekitar kita terdapat berbagai perangkat yang membantu pekerjaan manusia, baik berupa mesin cerdas maupun mesin noncerdas. Contoh perangkat di bawah ini yang termasuk kategori mesin noncerdas adalah ....",
    opsiJawaban: [
      "Kipas angin manual yang hanya berputar sesuai tombol angka yang ditekan",
      "Asisten suara pintar di ponsel yang dapat menjawab berbagai pertanyaan pengguna",
      "Mobil tanpa awak (otonom) yang dapat mengenali pejalan kaki dan rambu jalan",
      "Kamera ponsel pintar yang otomatis mengenali wajah dan senyuman saat memotret",
    ],
    kunciJawaban: "Kipas angin manual yang hanya berputar sesuai tombol angka yang ditekan",
    rubrik: "Kunci: A. Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kelompok belajar Rina mendata 12 perangkat teknologi di sekolah dan rumah. Sebanyak 4 perangkat merupakan mesin cerdas berbasis kecerdasan artifisial (seperti aplikasi penerjemah suara dan robot pembersih berpemetaan kamera), sedangkan sisanya adalah mesin noncerdas (seperti kalkulator saku, jam dinding, dan gunting kuku). Selisih jumlah mesin noncerdas dan mesin cerdas yang didata kelompok Rina adalah ....",
    opsiJawaban: ["2 perangkat", "4 perangkat", "6 perangkat", "8 perangkat"],
    kunciJawaban: "4 perangkat",
    rubrik: "Kunci: B (4 perangkat). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "kka-q-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      'Alat penyedot debu A bekerja saat didorong oleh manusia dan hanya menyedot debu ketika tombol "ON" ditekan. Sementara itu, robot penyedot debu B memiliki sensor kamera yang mampu memetakan letak kursi, menghindari kucing peliharaan, serta mempelajari jalur tercepat membersihkan ruangan setiap hari. Alasan utama robot penyedot debu B dikategori sebagai mesin cerdas adalah ....',
    opsiJawaban: [
      "Menggunakan daya baterai yang lebih besar dibandingkan alat penyedot debu A",
      "Memiliki bentuk bundar dan warna yang lebih modern",
      "Mampu mengenali perubahan lingkungan sekitar dan belajar menentukan jalur terbaik secara mandiri",
      "Hanya dapat bergerak apabila dikendalikan terus-menerus menggunakan remot oleh manusia",
    ],
    kunciJawaban:
      "Mampu mengenali perubahan lingkungan sekitar dan belajar menentukan jalur terbaik secara mandiri",
    rubrik: "Kunci: C. Skor maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 10 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "kka-q-11",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Berpikir komputasional memiliki empat fondasi atau pilar utama untuk memahami dan menyelesaikan persoalan. Pilih 2 (dua) jawaban benar yang termasuk pilar berpikir komputasional:",
    opsiJawaban: [
      "Dekomposisi (memecah masalah besar menjadi bagian kecil)",
      "Menghafal seluruh kode angka komputer",
      "Algoritma (menyusun langkah penyelesaian secara berurutan)",
      "Menebak jawaban tanpa melihat data",
    ],
    kunciJawaban: [
      "Dekomposisi (memecah masalah besar menjadi bagian kecil)",
      "Algoritma (menyusun langkah penyelesaian secara berurutan)",
    ],
    rubrik: "Kunci: A dan C. Skor maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "kka-q-12",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Pengenalan pola membantu kita menemukan kesamaan atau keteraturan dari suatu masalah. Pilih 2 (dua) contoh kegiatan siswa kelas V yang menerapkan konsep pengenalan pola:",
    opsiJawaban: [
      "Mengelompokkan daun di taman sekolah berdasarkan kesamaan bentuk tulang daunnya",
      "Menebak warna manik-manik berikutnya pada gelang yang disusun berulang merah-putih-biru",
      "Membagi tugas piket kelas menjadi menyapu, mengepel, dan menghapus papan tulis",
      "Membuang seluruh catatan pelajaran yang sudah tidak terpakai",
    ],
    kunciJawaban: [
      "Mengelompokkan daun di taman sekolah berdasarkan kesamaan bentuk tulang daunnya",
      "Menebak warna manik-manik berikutnya pada gelang yang disusun berulang merah-putih-biru",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-13",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Bima ingin memilih rute bersepeda paling cepat ke sekolah. Rute A melewati 5 toko roti dengan waktu tempuh 15 menit. Rute B melewati 3 pohon beringin dengan waktu tempuh 10 menit. Rute C melewati 8 tiang lampu warna-warni dengan waktu tempuh 18 menit. Jika Bima menggunakan konsep berpikir komputasional, pilih 2 (dua) pernyataan analisis yang tepat:",
    opsiJawaban: [
      "Berdasarkan konsep abstraksi, informasi jumlah toko roti, pohon beringin, dan warna tiang lampu dapat diabaikan karena tidak memengaruhi tujuan mencari waktu tercepat",
      "Rute B adalah pilihan paling efisien karena menghemat waktu 5 menit dibandingkan Rute A",
      "Rute C harus dipilih karena memiliki jumlah tiang lampu paling banyak",
      "Selisih waktu tempuh antara Rute C dan Rute B adalah 12 menit",
    ],
    kunciJawaban: [
      "Berdasarkan konsep abstraksi, informasi jumlah toko roti, pohon beringin, dan warna tiang lampu dapat diabaikan karena tidak memengaruhi tujuan mencari waktu tercepat",
      "Rute B adalah pilihan paling efisien karena menghemat waktu 5 menit dibandingkan Rute A",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-14",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Kelas V akan mengadakan pameran karya seni akhir semester. Agar persiapan berjalan lancar menggunakan teknik dekomposisi, pilih 2 (dua) langkah pembagian tugas yang tepat:",
    opsiJawaban: [
      "Membagi kepanitiaan menjadi tim dekorasi meja, tim penerima tamu, dan tim kebersihan",
      "Mengelompokkan karya siswa berdasarkan jenisnya, seperti kelompok lukisan dan kelompok kerajinan tangan",
      "Membiarkan satu orang siswa mengurus seluruh persiapan pameran sendirian",
      "Menunda seluruh persiapan hingga satu jam sebelum pameran dimulai",
    ],
    kunciJawaban: [
      "Membagi kepanitiaan menjadi tim dekorasi meja, tim penerima tamu, dan tim kebersihan",
      "Mengelompokkan karya siswa berdasarkan jenisnya, seperti kelompok lukisan dan kelompok kerajinan tangan",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-15",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dodi menyusun kelereng ke dalam 5 kotak secara berpola. Kotak ke-1 berisi 4 kelereng, kotak ke-2 berisi 8 kelereng, dan kotak ke-3 berisi 12 kelereng. Jika pola penambahan kelereng pada setiap kotak berikutnya selalu tetap, pilih 2 (dua) pernyataan yang benar:",
    opsiJawaban: [
      "Setiap kotak berikutnya selalu bertambah sebanyak 4 butir kelereng",
      "Kotak ke-4 berisi 15 butir kelereng",
      "Kotak ke-5 berisi 20 butir kelereng",
      "Jumlah seluruh kelereng pada kotak ke-1 dan ke-2 adalah 14 butir",
    ],
    kunciJawaban: [
      "Setiap kotak berikutnya selalu bertambah sebanyak 4 butir kelereng",
      "Kotak ke-5 berisi 20 butir kelereng",
    ],
    rubrik: "Kunci: A dan C. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-16",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Siswa kelas V sering kesulitan mencari buku bacaan di pojok baca karena semua buku ditumpuk secara acak. Pilih 2 (dua) solusi berbasis berpikir komputasional yang dapat diterapkan agar pencarian buku menjadi cepat:",
    opsiJawaban: [
      "Memberi label warna berbeda pada punggung buku sesuai kategori mata pelajaran atau jenis cerita",
      "Menyusun buku secara berurutan berdasarkan abjad judul atau nomor kode buku pada rak",
      "Menyembunyikan buku di dalam laci meja guru agar tidak disentuh siswa",
      "Mencampur seluruh buku cerita, kamus, dan majalah dalam satu kardus tertutup",
    ],
    kunciJawaban: [
      "Memberi label warna berbeda pada punggung buku sesuai kategori mata pelajaran atau jenis cerita",
      "Menyusun buku secara berurutan berdasarkan abjad judul atau nomor kode buku pada rak",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-17",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam permainan koding tanpa komputer (unplugged coding), kartu Hijau bernilai +5 poin, kartu Kuning bernilai +2 poin, dan kartu Merah bernilai -1 poin. Jika kelompok Adi mendapatkan 3 kartu Hijau, 2 kartu Kuning, dan 1 kartu Merah, pilih 2 (dua) pernyataan yang tepat:",
    opsiJawaban: [
      "Total nilai dari 3 kartu Hijau yang diperoleh kelompok Adi adalah 15 poin",
      "Skor akhir kelompok Adi setelah seluruh kartu dihitung adalah 18 poin",
      "Kartu Merah menambah poin kelompok Adi sebanyak 1 poin",
      "Skor akhir kelompok Adi adalah 20 poin",
    ],
    kunciJawaban: [
      "Total nilai dari 3 kartu Hijau yang diperoleh kelompok Adi adalah 15 poin",
      "Skor akhir kelompok Adi setelah seluruh kartu dihitung adalah 18 poin",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-18",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Mesin cerdas dilengkapi kecerdasan artifisial sehingga mampu mengenali pola suara, gambar, atau kebiasaan penggunanya. Pilih 2 (dua) contoh penggunaan mesin cerdas dalam kehidupan sehari-hari:",
    opsiJawaban: [
      "Fitur rekomendasi video di aplikasi tontonan yang menyesuaikan dengan topik video yang sering kita tonton",
      "Kunci layar ponsel yang dapat terbuka otomatis dengan mengenali wajah pemiliknya (Face Unlock)",
      "Sakelar lampu dinding yang menyala ketika ditekan menggunakan jari",
      "Termos air panas yang menjaga suhu air menggunakan tabung kaca kedap udara",
    ],
    kunciJawaban: [
      "Fitur rekomendasi video di aplikasi tontonan yang menyesuaikan dengan topik video yang sering kita tonton",
      "Kunci layar ponsel yang dapat terbuka otomatis dengan mengenali wajah pemiliknya (Face Unlock)",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-19",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Mesin cuci satu tabung biasa dan pemanggang roti otomatis termasuk contoh mesin noncerdas. Pilih 2 (dua) ciri utama dari cara kerja mesin noncerdas tersebut:",
    opsiJawaban: [
      "Hanya bekerja menjalankan instruksi tetap sesuai pengaturan waktu atau tombol yang dipilih manusia",
      "Tidak dapat belajar sendiri atau mengubah cara kerjanya apabila kondisi bahan berubah",
      "Mampu mengenali jenis kain pakaian sendiri menggunakan kamera pintar tanpa diatur manusia",
      "Dapat mengajak pengguna mengobrol dan memberikan saran resep masakan baru",
    ],
    kunciJawaban: [
      "Hanya bekerja menjalankan instruksi tetap sesuai pengaturan waktu atau tombol yang dipilih manusia",
      "Tidak dapat belajar sendiri atau mengubah cara kerjanya apabila kondisi bahan berubah",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-20",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Sekolah menguji dua jenis lampu taman. Lampu A (mesin noncerdas dengan pengatur waktu tetap) selalu menyala 12 jam sehari dari pukul 18.00 hingga 06.00. Lampu B (mesin cerdas bersensor cahaya dan gerak) hanya menyala penuh saat gelap dan ada orang lewat sehingga rata-rata menyala efektif 7 jam sehari. Pilih 2 (dua) pernyataan evaluasi yang tepat berdasarkan data tersebut:",
    opsiJawaban: [
      "Dalam satu hari, Lampu B menghemat waktu nyala listrik selama 5 jam dibandingkan Lampu A",
      "Selama 6 hari pemakaian, Lampu B mampu menghemat total waktu nyala hingga 30 jam karena mampu beradaptasi dengan kondisi lingkungan",
      "Lampu A lebih hemat energi karena menyala terus-menerus tanpa memperhatikan cuaca dan keberadaan orang",
      "Kedua lampu tersebut menghabiskan waktu nyala yang sama persis setiap minggunya",
    ],
    kunciJawaban: [
      "Dalam satu hari, Lampu B menghemat waktu nyala listrik selama 5 jam dibandingkan Lampu A",
      "Selama 6 hari pemakaian, Lampu B mampu menghemat total waktu nyala hingga 30 jam karena mampu beradaptasi dengan kondisi lingkungan",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 10 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "kka-q-21",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Urutan langkah-langkah logis dan sistematis yang disusun secara bertahap untuk menyelesaikan suatu masalah dalam berpikir komputasional disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Algoritma|algoritma",
    rubrik: "Kunci: Algoritma. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-22",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Ketika membaca soal cerita matematika, Lani hanya mencatat angka-angka yang diketahui dan pertanyaan inti soal, serta mengabaikan cerita warna baju tokoh dalam soal tersebut. Cara berpikir Lani yang fokus pada informasi penting dan mengabaikan hal yang tidak relevan disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Abstraksi|abstraksi",
    rubrik: "Kunci: Abstraksi. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-23",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Raka menyusun algoritma petunjuk jalan menuju ruang UKS untuk siswa baru, namun ia terbalik menuliskan urutan belok kiri dan belok kanan pada langkah kedua. Akibat kesalahan urutan instruksi algoritma tersebut, maka siswa baru yang mengikuti petunjuk Raka akan ....",
    opsiJawaban: [],
    kunciJawaban: "Tidak sampai tujuan|tersesat|gagal|salah jalan|tidak sampai ke UKS",
    rubrik: "Kunci: Tidak sampai tujuan / tersesat / gagal. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-24",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Kursi penonton di aula sekolah diberi label kode berpola: A2, A4, A6, ..., A10. Berdasarkan pengenalan pola bilangan genap tersebut, kode kursi yang tepat untuk mengisi bagian yang kosong adalah ....",
    opsiJawaban: [],
    kunciJawaban: "A8|a8",
    rubrik: "Kunci: A8. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-25",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Perhatikan algoritma membuat teh manis hangat berikut:\n(1) Siapkan gelas, kantong teh, dan gula pasir\n(2) Masukkan kantong teh dan gula pasir ke dalam gelas\n(3) ...\n(4) Aduk hingga gula larut dan teh siap disajikan.\nLangkah yang tepat untuk melengkapi nomor (3) adalah ....",
    opsiJawaban: [],
    kunciJawaban:
      "Menuangkan air panas ke dalam gelas|Tuangkan air panas ke dalam gelas|Menuangkan air panas|Tuang air panas",
    rubrik: "Kunci: Menuangkan air panas ke dalam gelas. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-26",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Mesin pencetak (printer) di ruang komputer bekerja berdasarkan antrean berurutan. Jika mencetak 1 tugas poster siswa membutuhkan waktu 3 menit, maka waktu yang dibutuhkan untuk menyelesaikan antrean 4 tugas poster siswa secara berurutan adalah ... menit.",
    opsiJawaban: [],
    kunciJawaban: "12|12 menit|dua belas",
    rubrik: "Kunci: 12 menit. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-27",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Agar mudah mengambil pakaian setiap hari, Doni menata lemarinya dengan memisahkan tumpukan baju seragam sekolah, baju bermain, dan pakaian olahraga pada rak yang berbeda. Doni telah menerapkan berpikir komputasional dengan mengelompokkan pakaian berdasarkan kesamaan ....",
    opsiJawaban: [],
    kunciJawaban: "Jenis pakaian|fungsinya|jenis|fungsi|kegunaannya",
    rubrik: "Kunci: Jenis pakaian / fungsinya. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-28",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Teknologi pada mesin cerdas yang memungkinkan komputer atau robot belajar dari data, mengenali suara maupun gambar, serta mengambil keputusan layaknya manusia disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Kecerdasan Artifisial|Artificial Intelligence|AI|Kecerdasan Buatan",
    rubrik: "Kunci: Kecerdasan Artifisial / Artificial Intelligence (AI). Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-29",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Sebuah aplikasi kamera cerdas pemilah sampah organik dan anorganik awalnya dilatih menggunakan 90 foto sampah. Agar makin pintar dan akurat mengenali botol plastik, siswa menambahkan 60 foto sampah lagi ke dalam sistem. Jumlah seluruh data foto yang telah dipelajari oleh mesin cerdas tersebut adalah ... foto.",
    opsiJawaban: [],
    kunciJawaban: "150|150 foto|seratus lima puluh",
    rubrik: "Kunci: 150 foto. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "kka-q-30",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Pintu geser di sebuah toko akan selalu terbuka setiap kali ada benda berat yang menginjak keset sensor di depannya, baik itu manusia, kucing, maupun kardus barang, tanpa bisa membedakan objeknya. Berdasarkan cara kerjanya yang hanya merespons pemicu tetap tanpa kemampuan belajar, pintu geser tersebut termasuk jenis mesin ....",
    opsiJawaban: [],
    kunciJawaban: "Mesin noncerdas|noncerdas|non cerdas|otomatis biasa",
    rubrik: "Kunci: Mesin noncerdas (otomatis biasa). Skor maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 5 URAIAN (Skor Maksimal 4) ====================
  {
    id: "kka-q-31",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Berpikir komputasional terdiri atas empat komponen utama, yaitu dekomposisi, pengenalan pola, abstraksi, dan algoritma. Jelaskan secara singkat pengertian dari keempat komponen tersebut dan berikan 1 (satu) contoh penerapannya saat kamu melaksanakan kegiatan piket kebersihan kelas!",
    opsiJawaban: [],
    kunciJawaban:
      "Dekomposisi: memecah tugas besar menjadi bagian kecil (misal membagi tugas menyapu, mengelap kaca, dan membuang sampah). Pengenalan pola: menemukan kesamaan/keteraturan (misal jadwal piket berulang tiap minggu). Abstraksi: fokus pada hal penting dan mengabaikan yang tidak relevan (fokus pada kebersihan kelas bukan warna sapu). Algoritma: urutan langkah sistematis (1. sapu kolong meja, 2. kumpulkan debu ke pengki, 3. buang ke tempat sampah).",
    rubrik:
      "Skor Maksimal 4: Menjelaskan keempat komponen (Dekomposisi, Pengenalan Pola, Abstraksi, Algoritma) dengan tepat (3 poin) disertai contoh konkret pada kegiatan piket kelas (1 poin).",
    bobotSkor: 4,
  },
  {
    id: "kka-q-32",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Sepulang sekolah pukul 15.00 hingga pukul 17.00 (tersedia waktu 120 menit), Bayu memiliki daftar kegiatan: mengerjakan PR (45 menit), mandi dan makan sore (30 menit), menyiapkan buku pelajaran untuk besok (15 menit), serta menonton acara televisi (60 menit). Gunakan konsep berpikir komputasional untuk menentukan kegiatan mana saja yang wajib diprioritaskan Bayu, hitunglah berapa menit total waktu kegiatan wajib tersebut, serta berikan solusi agar seluruh kegiatan selesai sebelum pukul 17.00!",
    opsiJawaban: [],
    kunciJawaban:
      "Kegiatan wajib yang diprioritaskan: mengerjakan PR (45 menit), mandi dan makan sore (30 menit), dan menyiapkan buku (15 menit). Total waktu kegiatan wajib = 45 + 30 + 15 = 90 menit. Sisa waktu tersedia = 120 - 90 = 30 menit, sehingga solusi agar selesai sebelum pukul 17.00 adalah mengurangi durasi menonton TV menjadi maksimal 30 menit atau menundanya ke malam hari (abstraksi prioritas).",
    rubrik:
      "Skor Maksimal 4: Memilih 3 kegiatan wajib secara tepat (1 poin), menghitung total waktu wajib 90 menit dan sisa waktu 30 menit (1.5 poin), serta memberi solusi realistis mengurangi/menunda TV (1.5 poin).",
    bobotSkor: 4,
  },
  {
    id: "kka-q-33",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Saat bel istirahat berbunyi, kantin sekolah menjadi sangat penuh dan tidak teratur karena pembeli makanan, pembeli minuman, dan siswa yang hendak membayar bercampur di satu pintu. Rancanglah solusi untuk mengatasi masalah tersebut menggunakan:\na. Dekomposisi (cara membagi area atau tugas pelayanan kantin), dan\nb. Algoritma (4 langkah berurutan yang harus dipatuhi siswa saat membeli jajanan di kantin)!",
    opsiJawaban: [],
    kunciJawaban:
      "a. Dekomposisi: memisahkan area antrean makanan, antrean minuman, dan meja kasir pembayaran serta jalur masuk-keluar. b. Algoritma: 1. Masuk melalui jalur antrean yang sesuai, 2. Pilih dan ambil makanan/minuman, 3. Membayar di kasir, 4. Keluar melalui pintu keluar terpisah.",
    rubrik:
      "Skor Maksimal 4: (a) Rancangan dekomposisi membagi area/layanan kantin secara efektif (2 poin); (b) Menyusun 4 langkah algoritma berurutan yang logis dan tertib (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "kka-q-34",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Di rumah dan sekolah terdapat peralatan yang termasuk mesin cerdas maupun mesin noncerdas. Jelaskan 2 (dua) perbedaan mendasar antara cara kerja mesin cerdas dan mesin noncerdas, kemudian tuliskan masing-masing 2 (dua) contoh alatnya!",
    opsiJawaban: [],
    kunciJawaban:
      "Perbedaan: (1) Mesin cerdas mampu belajar dari data/pengalaman, sedangkan mesin noncerdas tidak dapat belajar sendiri; (2) Mesin cerdas dapat beradaptasi dengan kondisi sekitar, sedangkan mesin noncerdas hanya mengikuti instruksi tetap sesuai tombol/pengaturan manusia. Contoh mesin cerdas: asisten suara AI, kamera pengenal wajah (Face Unlock) / robot penyedot debu bersensor. Contoh mesin noncerdas: kipas angin manual, blender / kalkulator biasa.",
    rubrik:
      "Skor Maksimal 4: Menjelaskan 2 perbedaan mendasar cara kerja mesin cerdas dan noncerdas (2 poin) serta menuliskan masing-masing 2 contoh alat yang benar (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "kka-q-35",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Seorang petani di Kota Batu menggunakan mesin cerdas berkamera untuk menyortir 40 buah apel matang secara otomatis. Dari 40 buah apel tersebut, mesin berhasil mengenali 32 buah apel matang dengan tepat, sedangkan 8 buah apel matang lainnya salah dikenali sebagai apel mentah karena kulitnya tertutup bayangan daun. Hitunglah berapa persen tingkat keberhasilan mesin cerdas tersebut, mengapa kesalahan itu bisa terjadi, dan apa yang harus dilakukan petani agar mesin cerdasnya menjadi lebih akurat?",
    opsiJawaban: [],
    kunciJawaban:
      "Tingkat keberhasilan = (32 / 40) × 100% = 80%. Penyebab kesalahan: kamera mesin cerdas belum cukup terlatih mengenali foto apel dalam kondisi tertutup bayangan daun. Solusi: melatih ulang mesin cerdas dengan menambahkan lebih banyak data foto apel matang dalam berbagai kondisi pencahayaan dan bayangan.",
    rubrik:
      "Skor Maksimal 4: Menghitung persentase keberhasilan (32/40 × 100% = 80%) benar (1.5 poin), menjelaskan penyebab kekurangan data latih kondisi bayangan (1 poin), dan memberikan solusi menambah variasi data latih foto (1.5 poin).",
    bobotSkor: 4,
  },
];

export const KKA_PRACTICE_QUESTIONS: Question[] = [
  // ==================== 3 PILIHAN GANDA (Skor 1) ====================
  {
    id: "lat-kka-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Saat membaca jadwal piket dan kalender sekolah, Adi memperhatikan bahwa setiap hari Senin pagi selalu diadakan upacara bendera. Kemampuan melihat kesamaan kejadian yang berulang secara teratur tersebut termasuk pilar berpikir komputasional yaitu ....",
    opsiJawaban: ["Dekomposisi", "Pengenalan pola", "Abstraksi", "Algoritma"],
    kunciJawaban: "Pengenalan pola",
    rubrik: "Kunci: B (Pengenalan pola). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-kka-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      'Sebuah robot pengantar barang berada di petak nomor 10. Robot menjalankan algoritma: "Mundur 3 petak, lalu maju 5 petak, kemudian mundur 4 petak". Di petak nomor berapa robot tersebut berhenti?',
    opsiJawaban: ["Petak nomor 6", "Petak nomor 8", "Petak nomor 10", "Petak nomor 12"],
    kunciJawaban: "Petak nomor 8",
    rubrik: "Kunci: B (10 - 3 + 5 - 4 = 8). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-kka-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Aplikasi peta digital di ponsel dapat menyarankan jalur alternatif baru secara otomatis ketika mendeteksi kemacetan lalu lintas di depan. Kemampuan ini membuat aplikasi peta digital termasuk sistem cerdas karena ....",
    opsiJawaban: [
      "Hanya menampilkan satu gambar peta kertas statis tanpa jaringan internet",
      "Mampu membaca data kondisi jalan secara nyata dan mengambil keputusan rute terbaik",
      "Hanya bekerja apabila pengguna menekan tombol kipas pendingin",
      "Tidak pernah berubah meskipun jalan raya ditutup total",
    ],
    kunciJawaban:
      "Mampu membaca data kondisi jalan secara nyata dan mengambil keputusan rute terbaik",
    rubrik: "Kunci: B. Skor Maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 3 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "lat-kka-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Ibu ingin membuat kue bolu untuk acara arisan dan menerapkan konsep abstraksi agar resep lebih ringkas dan mudah diikuti. Pilih 2 (dua) informasi penting yang harus dipertahankan (tidak diabaikan) dalam resep tersebut:",
    opsiJawaban: [
      "Takaran tepung terigu, telur, dan gula pasir",
      "Suhu dan lama waktu memanggang kue di dalam oven",
      "Warna baju yang dipakai Ibu saat mengaduk adonan",
      "Merek jam dinding yang tergantung di ruang tamu",
    ],
    kunciJawaban: [
      "Takaran tepung terigu, telur, dan gula pasir",
      "Suhu dan lama waktu memanggang kue di dalam oven",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-kka-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Panitia lomba cerdas cermat kelas V perlu mendistribusikan 60 soal menjadi 3 babak sama banyak. Pilih 2 (dua) pernyataan berpikir komputasional yang tepat:",
    opsiJawaban: [
      "Setiap babak memperoleh 20 butir soal agar pembagian tugas adil dan terstruktur (dekomposisi)",
      "Jika setiap soal diberi waktu jawab 30 detik, maka 1 babak membutuhkan waktu efektif 10 menit",
      "Seluruh 60 soal harus dibacakan sekaligus dalam waktu 1 menit agar cepat selesai",
      "Satu babak hanya berisi 10 soal sehingga tersisa 30 soal yang dibuang",
    ],
    kunciJawaban: [
      "Setiap babak memperoleh 20 butir soal agar pembagian tugas adil dan terstruktur (dekomposisi)",
      "Jika setiap soal diberi waktu jawab 30 detik, maka 1 babak membutuhkan waktu efektif 10 menit",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-kka-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Pilih 2 (dua) perangkat teknologi di bawah ini yang termasuk mesin noncerdas karena bekerja berdasarkan instruksi manual/mekanik tetap tanpa kemampuan belajar dari data:",
    opsiJawaban: [
      "Setrika listrik pengatur suhu putar manual",
      "Dispenser air panas dan dingin dengan tombol keran tekan",
      "Penerjemah suara otomatis yang memahami berbagai bahasa manusia",
      "Kamera pintar yang mengenali jenis tumbuhan saat difoto",
    ],
    kunciJawaban: [
      "Setrika listrik pengatur suhu putar manual",
      "Dispenser air panas dan dingin dengan tombol keran tekan",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },

  // ==================== 2 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "lat-kka-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Perhatikan pola kode loker siswa di laboratorium komputer berikut: B3, B6, B9, ..., B15. Kode loker yang tepat untuk mengisi bagian yang kosong adalah ....",
    opsiJawaban: [],
    kunciJawaban: "B12|b12",
    rubrik: "Kunci: B12 (pola kelipatan 3). Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-kka-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Sebuah kamera cerdas dilatih mengenali buah jeruk menggunakan 75 foto jeruk matang dan 45 foto jeruk mentah. Jumlah seluruh foto data latih yang dipelajari mesin cerdas tersebut adalah ... foto.",
    opsiJawaban: [],
    kunciJawaban: "120|120 foto|seratus dua puluh",
    rubrik: "Kunci: 120 foto (75 + 45 = 120). Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 2 URAIAN (Skor Maksimal 4) ====================
  {
    id: "lat-kka-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Siswa kelas V ingin mengadakan kegiatan menanam 36 bibit bunga di 4 sudut taman sekolah dengan jumlah bibit sama banyak setiap sudutnya.\n(a) Gunakan konsep dekomposisi untuk menentukan berapa bibit bunga yang ditanam pada masing-masing sudut taman!\n(b) Tuliskan algoritma (4 langkah berurutan) mulai dari menggali tanah hingga menyiram bibit agar tanaman tumbuh baik!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Dekomposisi: 36 bibit : 4 sudut taman = 9 bibit bunga per sudut. (b) Algoritma: 1. Siapkan sekop kecil, bibit, dan air; 2. Gali lubang tanam secukupnya; 3. Masukkan bibit dan tutup kembali dengan tanah gembur; 4. Siram bibit bunga secukupnya.",
    rubrik:
      "Skor Maksimal 4: (a) Pembagian 36 : 4 = 9 bibit per sudut tepat (1.5 poin); (b) Menyusun 4 langkah algoritma menanam bunga secara logis dan berurutan (2.5 poin).",
    bobotSkor: 4,
  },
  {
    id: "lat-kka-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Sebuah sekolah menguji mesin cerdas pemilah sampah botol plastik dan kertas bekas sebanyak 50 barang. Mesin berhasil memilah 45 barang dengan benar, sedangkan 5 botol plastik gepeng salah masuk ke wadah kertas.\n(a) Hitunglah persentase keberhasilan mesin cerdas tersebut!\n(b) Jelaskan bagaimana cara melatih mesin cerdas tersebut agar ke depannya bisa mengenali botol plastik gepeng dengan akurat!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Persentase keberhasilan = (45 / 50) × 100% = 90%. (b) Cara melatih mesin: menambahkan lebih banyak contoh foto botol plastik dalam kondisi terlipat/gepeng dari berbagai sudut ke dalam data pelatihan sistem AI.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung (45/50) × 100% = 90% dengan benar (2 poin); (b) Memberikan solusi penambahan variasi data latih botol gepeng agar akurasi AI meningkat (2 poin).",
    bobotSkor: 4,
  },
];
