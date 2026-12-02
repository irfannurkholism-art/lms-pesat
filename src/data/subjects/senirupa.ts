import { Question, TipeSoal } from "../../types/cbt";

const MAPEL = "Seni Rupa";
const TP1 = "Mengidentifikasi unsur dan prinsip seni rupa pada karya seni.";
const TP2 = "Mengeksplorasi media, alat, bahan, dan teknik berkarya seni rupa.";
const TP3 = "Membuat karya seni rupa dua atau tiga dimensi sesuai tujuan berkarya.";

export const SENIRUPA_EXAM_QUESTIONS: Question[] = [
  // ==================== 10 PILIHAN GANDA (Skor 1) ====================
  {
    id: "sr-q-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Saat mulai menggambar objek di kertas, kita menarik goresan pensil yang menghubungkan titik satu ke titik lainnya sehingga membentuk batas tepi sebuah gambar. Unsur seni rupa yang terbentuk dari deretan titik yang memanjang dan memiliki arah tersebut adalah ....",
    opsiJawaban: ["Titik", "Garis", "Tekstur", "Gelap terang"],
    kunciJawaban: "Garis",
    rubrik: "Kunci: B (Garis). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Rina menghias tepi buku gambarnya menggunakan prinsip ritme bergantian (alternasi) dengan pola berulang: 1 lingkaran, 2 segitiga, 1 lingkaran, 2 segitiga, dan seterusnya tanpa sela. Jika Rina membuat pola pengulangan tersebut sebanyak 5 kali putaran penuh, maka jumlah bangun segitiga yang digambar Rina seluruhnya adalah ....",
    opsiJawaban: ["5 segitiga", "8 segitiga", "10 segitiga", "15 segitiga"],
    kunciJawaban: "10 segitiga",
    rubrik: "Kunci: C (10 segitiga). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Bima menggambar gedung sekolah dilihat dari arah depan. Di sebelah kiri pintu utama ia menggambar 2 jendela dan 1 pohon cemara, sedangkan di sebelah kanan pintu utama ia juga menggambar 2 jendela dan 1 pohon cemara dengan ukuran serta jarak yang sama persis. Prinsip seni rupa yang diterapkan Bima pada komposisi gambarnya adalah ....",
    opsiJawaban: [
      "Keseimbangan simetris",
      "Keseimbangan asimetris",
      "Ritme mengalir",
      "Tekstur semu",
    ],
    kunciJawaban: "Keseimbangan simetris",
    rubrik: "Kunci: A (Keseimbangan simetris). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Dodi menggambar objek benda di atas meja makan yang terdiri atas sebuah teko air dan sebuah cangkir kopi. Namun pada hasil gambarnya, ukuran cangkir kopi tampak tiga kali lebih besar daripada teko air sehingga terlihat janggal dan tidak wajar. Berdasarkan hasil pengamatan tersebut, prinsip seni rupa yang belum diterapkan dengan tepat oleh Dodi adalah ....",
    opsiJawaban: [
      "Irama (ritme)",
      "Kesatuan warna",
      "Tekstur nyata",
      "Proporsi (perbandingan ukuran)",
    ],
    kunciJawaban: "Proporsi (perbandingan ukuran)",
    rubrik: "Kunci: D (Proporsi). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dalam mewarnai gambar objek visual di sekitar kita, terdapat teknik kering yang tidak membutuhkan pengencer air maupun minyak cat. Alat dan bahan pewarna di bawah ini yang digunakan dengan teknik kering adalah ....",
    opsiJawaban: [
      "Cat air dan kuas",
      "Pensil warna dan krayon (oil pastel)",
      "Cat poster dan palet",
      "Tinta bak dan pena",
    ],
    kunciJawaban: "Pensil warna dan krayon (oil pastel)",
    rubrik: "Kunci: B (Pensil warna dan krayon). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Untuk menghasilkan warna hijau daun yang cerah saat melukis pohon, Lani mencampurkan cat air dengan perbandingan 1 tetes warna biru dan 2 tetes warna kuning di atas palet. Jika Lani menuangkan 3 tetes cat warna biru agar catnya cukup untuk mewarnai seluruh kanvas, maka jumlah cat warna kuning yang harus dicampurkan adalah ....",
    opsiJawaban: ["3 tetes", "4 tetes", "6 tetes", "9 tetes"],
    kunciJawaban: "6 tetes",
    rubrik: "Kunci: C (6 tetes). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Saat menggambar objek buah apel menggunakan pensil grafit, Sinta menggoreskan garis-garis arsir yang sangat rapat dan tebal pada bagian bawah apel yang membelakangi cahaya, serta memberikan arsiran tipis pada bagian atas yang terkena cahaya. Analisis yang tepat mengenai tujuan Sinta menerapkan teknik arsir tersebut adalah ....",
    opsiJawaban: [
      "Agar kertas gambar menjadi cepat penuh dan kotor oleh goresan pensil",
      "Menghilangkan batas bentuk buah apel supaya menyatu dengan meja",
      "Menciptakan unsur gelap terang sehingga gambar buah apel tampak bervolume (tiga dimensi)",
      "Mengubah permukaan kertas gambar menjadi kasar seperti kulit kayu asli",
    ],
    kunciJawaban:
      "Menciptakan unsur gelap terang sehingga gambar buah apel tampak bervolume (tiga dimensi)",
    rubrik: "Kunci: C (Menciptakan unsur gelap terang...). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Ketika mulai menggambar objek tanaman hias di teras kelas, Pak Guru menyarankan siswa membuat sketsa awal menggunakan pensil secara tipis-tipis terlebih dahulu sebelum ditebalkan. Tujuan utama membuat garis sketsa secara tipis pada tahap awal berkarya adalah ....",
    opsiJawaban: [
      "Agar mudah dihapus dan diperbaiki apabila terdapat kesalahan bentuk atau proporsi",
      "Supaya gambar tidak bisa dilihat oleh teman yang duduk di sebelah kita",
      "Menghemat penggunaan penghapus karet hingga akhir tahun ajaran",
      "Agar warna krayon tidak bisa menempel di atas permukaan kertas gambar",
    ],
    kunciJawaban: "Agar mudah dihapus dan diperbaiki apabila terdapat kesalahan bentuk atau proporsi",
    rubrik: "Kunci: A (Agar mudah dihapus...). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Toni menyiapkan kertas gambar berukuran panjang 30 cm untuk membuat karya gambar dekoratif bermotif ritme. Sebelum menggambar, ia membuat garis tepi (bingkai) selebar 2 cm di sisi kiri dan 2 cm di sisi kanan kertas. Panjang bidang gambar bersih di bagian tengah yang dapat digambari Toni adalah ....",
    opsiJawaban: ["24 cm", "26 cm", "28 cm", "34 cm"],
    kunciJawaban: "26 cm",
    rubrik: "Kunci: B (26 cm). Skor maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "sr-q-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Putri ingin menggambar suasana kebun apel di Kota Batu yang memuat objek keranjang apel di dekatnya, deretan pohon apel di bagian tengah, dan Gunung Arjuno di kejauhan. Agar komposisi dan perspektif gambar tampak wajar serta indah, cara penataan objek yang tepat adalah ....",
    opsiJawaban: [
      "Menggambar gunung lebih kecil di bagian paling bawah kertas dan keranjang apel melayang di langit",
      "Menggambar seluruh objek bertumpuk di pojok kiri bawah kertas sedangkan bagian lainnya dibiarkan kosong",
      "Menggambar ukuran buah apel di dalam keranjang lebih besar daripada ukuran pohon apel",
      "Menggambar keranjang apel di bagian depan (bawah) dengan ukuran jelas, pohon apel di tengah, dan gunung di bagian belakang (atas)",
    ],
    kunciJawaban:
      "Menggambar keranjang apel di bagian depan (bawah) dengan ukuran jelas, pohon apel di tengah, dan gunung di bagian belakang (atas)",
    rubrik: "Kunci: D (Menggambar keranjang apel...). Skor maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 10 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "sr-q-11",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Sebuah karya seni rupa tersusun atas berbagai unsur visual dasar. Pilih 2 (dua) pernyataan yang tepat mengenai unsur-unsur seni rupa:",
    opsiJawaban: [
      "Titik, garis, bidang, bentuk, warna, tekstur, dan gelap terang merupakan unsur-unsur seni rupa",
      "Merah, kuning, dan biru merupakan kelompok warna primer (warna dasar) yang tidak berasal dari campuran warna lain",
      "Hijau, ungu, dan jingga merupakan kelompok warna primer",
      "Pensil, penghapus, dan penggaris merupakan unsur visual di dalam lukisan",
    ],
    kunciJawaban: [
      "Titik, garis, bidang, bentuk, warna, tekstur, dan gelap terang merupakan unsur-unsur seni rupa",
      "Merah, kuning, dan biru merupakan kelompok warna primer (warna dasar) yang tidak berasal dari campuran warna lain",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "sr-q-12",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Andi menggambar deretan pagar tanaman menggunakan prinsip ritme progresif (perubahan ukuran bertahap dari kecil ke besar). Tinggi tanaman ke-1 adalah 2 cm, tanaman ke-2 adalah 4 cm, dan tanaman ke-3 adalah 6 cm. Jika pola pertambahan tinggi tanaman tersebut tetap hingga tanaman ke-5, pilih 2 (dua) pernyataan yang benar:",
    opsiJawaban: [
      "Setiap tanaman berikutnya digambar lebih tinggi 2 cm dari tanaman sebelumnya",
      "Tinggi tanaman ke-4 pada gambar Andi adalah 7 cm",
      "Tinggi tanaman ke-5 pada gambar Andi adalah 10 cm",
      "Selisih tinggi antara tanaman ke-5 dan tanaman ke-1 adalah 6 cm",
    ],
    kunciJawaban: [
      "Setiap tanaman berikutnya digambar lebih tinggi 2 cm dari tanaman sebelumnya",
      "Tinggi tanaman ke-5 pada gambar Andi adalah 10 cm",
    ],
    rubrik: "Kunci: A dan C. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-13",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Prinsip ritme (irama) dalam menggambar dapat diciptakan melalui beberapa cara pengulangan unsur visual. Pilih 2 (dua) pernyataan analisis yang tepat mengenai jenis-jenis prinsip ritme di bawah ini:",
    opsiJawaban: [
      "Menggambar deretan pohon cemara dengan bentuk, warna, dan ukuran yang sama persis secara berulang disebut ritme repetisi (pengulangan murni)",
      "Menggambar motif bunga merah dan daun hijau secara berselang-seling bergantian disebut ritme alternasi (pergantian)",
      "Menggambar satu titik kecil di tengah kertas kosong sudah cukup untuk menampilkan ritme progresif",
      "Prinsip ritme bertujuan membuat gambar tampak kacau dan tidak memiliki keteraturan",
    ],
    kunciJawaban: [
      "Menggambar deretan pohon cemara dengan bentuk, warna, dan ukuran yang sama persis secara berulang disebut ritme repetisi (pengulangan murni)",
      "Menggambar motif bunga merah dan daun hijau secara berselang-seling bergantian disebut ritme alternasi (pergantian)",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-14",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Dalam mengeksplorasi alat dan bahan seni rupa, setiap alat memiliki kegunaan khusus. Pilih 2 (dua) pasangan alat menggambar dan fungsinya yang tepat:",
    opsiJawaban: [
      "Palet berfungsi sebagai wadah untuk menaruh dan mencampur cat air atau cat poster",
      "Kuas cat air berfungsi untuk memotong lembaran kardus tebal menjadi dua bagian",
      "Pensil kode B (seperti 2B, 4B, 6B) memiliki isi grafit yang lunak dan hitam sehingga cocok untuk membuat sketsa serta arsiran gelap terang",
      "Krayon (oil pastel) harus dicampur dengan air sebanyak-banyaknya di dalam gelas sebelum digoreskan",
    ],
    kunciJawaban: [
      "Palet berfungsi sebagai wadah untuk menaruh dan mencampur cat air atau cat poster",
      "Pensil kode B (seperti 2B, 4B, 6B) memiliki isi grafit yang lunak dan hitam sehingga cocok untuk membuat sketsa serta arsiran gelap terang",
    ],
    rubrik: "Kunci: A dan C. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-15",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Bayu ingin mewarnai gambar langit senja menggunakan krayon (oil pastel) dengan teknik gradasi warna dari merah tua, jingga, hingga kuning terang. Pilih 2 (dua) langkah eksplorasi teknik yang tepat dilakukan Bayu:",
    opsiJawaban: [
      "Menggoreskan warna dari yang paling gelap (merah tua) ke warna yang lebih muda (jingga lalu kuning) dengan batas pertemuan warna yang saling menumpuk tipis",
      "Memutar goresan krayon secara halus pada batas pertemuan dua warna agar peralihan warnanya tampak menyatu dan lembut",
      "Menekan krayon terlalu keras hingga patah dan membiarkan serpihan kotorannya menempel di kertas",
      "Menyiram kertas gambar yang sudah diwarnai krayon dengan air sabun hingga basah kuyup",
    ],
    kunciJawaban: [
      "Menggoreskan warna dari yang paling gelap (merah tua) ke warna yang lebih muda (jingga lalu kuning) dengan batas pertemuan warna yang saling menumpuk tipis",
      "Memutar goresan krayon secara halus pada batas pertemuan dua warna agar peralihan warnanya tampak menyatu dan lembut",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-16",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Kelas V yang terdiri atas 28 siswa dibagi menjadi beberapa kelompok berkarya yang masing-masing beranggotakan 4 siswa. Setiap kelompok mendapatkan 2 lembar kertas karton besar dan 3 kotak krayon untuk menggambar bersama. Pilih 2 (dua) pernyataan yang tepat berdasarkan data tersebut:",
    opsiJawaban: [
      "Jumlah kelompok berkarya yang terbentuk di kelas V adalah 7 kelompok",
      "Jumlah seluruh kertas karton besar yang dibagikan kepada semua kelompok adalah 14 lembar",
      "Jumlah seluruh kotak krayon yang digunakan oleh semua kelompok adalah 12 kotak",
      "Setiap kelompok terdiri atas 7 orang siswa",
    ],
    kunciJawaban: [
      "Jumlah kelompok berkarya yang terbentuk di kelas V adalah 7 kelompok",
      "Jumlah seluruh kertas karton besar yang dibagikan kepada semua kelompok adalah 14 lembar",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-17",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Ketika mengeksplorasi pewarna basah, Nisa mencoba melukis daun dengan dua cara. Pada gambar pertama ia menggunakan cat air yang diencerkan dengan cukup banyak air (teknik aquarel), sedangkan pada gambar kedua ia menggunakan cat poster dengan sapuan tebal dan kental (teknik plakat). Pilih 2 (dua) pernyataan analisis perbedaan hasil kedua teknik tersebut yang tepat:",
    opsiJawaban: [
      "Gambar pertama menghasilkan sapuan warna yang tipis dan transparan (tembus pandang) sehingga serat kertas masih agak terlihat",
      "Gambar kedua menghasilkan sapuan warna yang pekat, padat, dan menutup permukaan kertas secara rapat",
      "Gambar pertama menghasilkan warna yang sangat tebal dan kaku seperti tempelan plastik",
      "Kedua teknik tersebut sama sekali tidak membutuhkan kuas maupun air saat digunakan",
    ],
    kunciJawaban: [
      "Gambar pertama menghasilkan sapuan warna yang tipis dan transparan (tembus pandang) sehingga serat kertas masih agak terlihat",
      "Gambar kedua menghasilkan sapuan warna yang pekat, padat, dan menutup permukaan kertas secara rapat",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-18",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Karya seni rupa dua dimensi (2D) adalah karya yang memiliki ukuran panjang dan lebar serta hanya dapat dinikmati dari satu arah pandang (arah depan). Pilih 2 (dua) contoh karya seni rupa dua dimensi yang dibuat siswa:",
    opsiJawaban: [
      "Gambar ilustrasi suasana taman sekolah di atas buku gambar",
      "Vas bunga tiga dimensi dari olahan tanah liat yang bisa dilihat dari segala arah",
      "Lukisan motif batik berirama di atas kain kanvas datar",
      "Patung hewan kelinci dari bubur kertas",
    ],
    kunciJawaban: [
      "Gambar ilustrasi suasana taman sekolah di atas buku gambar",
      "Lukisan motif batik berirama di atas kain kanvas datar",
    ],
    rubrik: "Kunci: A dan C. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-19",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Ibu Guru menugaskan siswa menggambar objek visual di sekitar kita berupa susunan buah apel, jeruk, dan pisang di atas piring. Agar menghasilkan komposisi gambar yang harmonis dan menarik, pilih 2 (dua) hal yang harus diperhatikan siswa:",
    opsiJawaban: [
      "Mengatur tata letak gambar tepat di tengah bidang kertas secara seimbang (tidak berat sebelah atau terlalu menempel di tepi kertas)",
      "Menggambar perbandingan ukuran (proporsi) antara buah apel, jeruk, pisang, dan piring sesuai ukuran aslinya",
      "Menggambar buah jeruk sebesar piring makan dan menggambar pisang sekecil biji beras",
      "Meletakkan seluruh gambar buah secara tersembunyi di balik kertas gambar",
    ],
    kunciJawaban: [
      "Mengatur tata letak gambar tepat di tengah bidang kertas secara seimbang (tidak berat sebelah atau terlalu menempel di tepi kertas)",
      "Menggambar perbandingan ukuran (proporsi) antara buah apel, jeruk, pisang, dan piring sesuai ukuran aslinya",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-20",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Di teras kelas terdapat sebuah pot bunga setinggi 20 cm dengan tanaman lidah mertua di dalamnya yang menjulang setinggi 40 cm (tinggi tanaman dua kali lipat tinggi pot). Arga dan Dodi menggambar objek tersebut di buku gambar. Arga menggambar pot setinggi 5 cm dan tanamannya 10 cm. Sedangkan Dodi menggambar pot setinggi 8 cm dan tanamannya hanya 4 cm. Pilih 2 (dua) pernyataan evaluasi yang tepat berdasarkan prinsip proporsi:",
    opsiJawaban: [
      "Gambar Arga sudah menerapkan prinsip proporsi dengan tepat karena tinggi tanaman (10 cm) tetap dua kali lipat dari tinggi potnya (5 cm)",
      "Gambar Dodi belum proporsional karena ukuran tanamannya digambar lebih pendek (setengahnya) dari tinggi pot, berbeda dengan objek aslinya",
      "Agar gambar Dodi menjadi proporsional dengan pot setinggi 8 cm, seharusnya tinggi tanaman digambar 8 cm sama tingginya dengan pot",
      "Siswa wajib menggambar objek di buku gambar kecil dengan ukuran 60 cm sama persis dengan ukuran benda aslinya",
    ],
    kunciJawaban: [
      "Gambar Arga sudah menerapkan prinsip proporsi dengan tepat karena tinggi tanaman (10 cm) tetap dua kali lipat dari tinggi potnya (5 cm)",
      "Gambar Dodi belum proporsional karena ukuran tanamannya digambar lebih pendek (setengahnya) dari tinggi pot, berbeda dengan objek aslinya",
    ],
    rubrik: "Kunci: A dan B. Skor maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 10 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "sr-q-21",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Unsur seni rupa yang paling kecil dan paling dasar, yang apabila dihubungkan secara berderet akan membentuk sebuah garis, disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Titik|bintik|titik/bintik",
    rubrik: "Kunci: Titik / bintik. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-22",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Sifat atau nilai raba dari suatu permukaan benda, seperti permukaan kulit salak yang terasa kasar atau permukaan kaca jendela yang terasa halus dan licin, dalam unsur seni rupa disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Tekstur|tekstur",
    rubrik: "Kunci: Tekstur. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-23",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Prinsip seni rupa yang tercipta dari pengulangan unsur garis, bentuk, atau warna secara teratur dan terus-menerus sehingga karya seni tampak memiliki kesan gerak yang harmonis disebut prinsip ....",
    opsiJawaban: [],
    kunciJawaban: "Ritme|irama|ritme/irama",
    rubrik: "Kunci: Ritme / irama. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-24",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Mira mewarnai deretan motif bendera segitiga pada gambarnya secara berirama dengan urutan berulang: Merah - Kuning - Biru (setiap 3 bendera berulang kembali ke Merah). Berdasarkan pola ritme tersebut, bendera pada urutan ke-9 akan diwarnai dengan warna ....",
    opsiJawaban: [],
    kunciJawaban: "Biru|biru",
    rubrik: "Kunci: Biru. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-25",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Saat mengeksplorasi pencampuran warna, apabila kita mencampurkan warna dasar merah dan warna kuning dengan perbandingan yang sama, maka akan menghasilkan warna sekunder yaitu warna ....",
    opsiJawaban: [],
    kunciJawaban: "Jingga|oranye|orange",
    rubrik: "Kunci: Jingga / oranye. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-26",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Teknik menggambar atau mewarnai objek visual dengan cara membuat kumpulan titik-titik kecil secara berulang-ulang menggunakan ujung pensil atau spidol hingga membentuk bidang gambar disebut teknik ....",
    opsiJawaban: [],
    kunciJawaban: "Pointilis|pointilis|pointilisme",
    rubrik: "Kunci: Pointilis. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-27",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Riko melukis pemandangan menggunakan cat air dengan teknik basah di atas kertas buku tulis yang sangat tipis, sehingga kertasnya mengerut dan robek. Agar hasil lukisan cat air tidak merusak media gambar, seharusnya Riko menggunakan media kertas yang berkarakteristik ....",
    opsiJawaban: [],
    kunciJawaban: "Tebal|kertas gambar tebal|kertas khusus cat air|tebal dan menyerap air",
    rubrik: "Kunci: Tebal / kertas gambar tebal / kertas khusus cat air. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-28",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Cara mengatur, menyusun, dan menata letak objek-objek gambar di atas bidang kertas agar terlihat seimbang, menyatu, dan tidak berat sebelah disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Komposisi|komposisi",
    rubrik: "Kunci: Komposisi. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-29",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Untuk memudahkan menggambar motif batik berprinsip ritme repetisi, Fajar membagi kertas gambarnya menjadi 3 baris memanjang ke samping, dan setiap baris dibagi menjadi 4 kotak sama besar. Jumlah seluruh kotak motif yang terbentuk pada kertas Fajar adalah ... kotak.",
    opsiJawaban: [],
    kunciJawaban: "12|12 kotak|dua belas",
    rubrik: "Kunci: 12 kotak. Skor maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "sr-q-30",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Ketika menggambar sebatang pohon di halaman sekolah pada pagi hari, arah sinar matahari datang dari sisi sebelah kanan atas gambar. Agar unsur gelap terang tampak logis dan nyata, maka arsiran gelap dan bayangan pohon harus digambar jatuh ke arah sebelah ....",
    opsiJawaban: [],
    kunciJawaban: "Kiri|kiri bawah|kiri pohon|kiri bawah pohon",
    rubrik: "Kunci: Kiri (bawah) pohon. Skor maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 5 URAIAN (Skor Maksimal 4) ====================
  {
    id: "sr-q-31",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Saat mengamati objek visual di lingkungan sekitar sekolah, kita dapat menemukan berbagai unsur seni rupa. Sebutkan 4 (empat) unsur seni rupa yang kamu ketahui, lalu berikan masing-masing 1 (satu) contoh benda di lingkungan sekolah yang memiliki unsur tersebut!",
    opsiJawaban: [],
    kunciJawaban:
      "4 unsur seni rupa beserta contohnya: (1) Garis: garis tepi papan tulis / garis ubin lantai, (2) Bidang: permukaan daun pintu / kaca jendela berbentuk persegi panjang, (3) Warna: warna merah putih pada bendera / hijau pada daun tanaman, (4) Tekstur: permukaan kasar pada kulit batang pohon / permukaan halus pada kaca jendela (juga dapat menyebutkan titik, bentuk, atau gelap terang).",
    rubrik:
      "Skor Maksimal 4: Setiap unsur seni rupa beserta 1 contoh benda pengamatan di sekolah yang tepat bernilai 1 poin (total 4 poin).",
    bobotSkor: 4,
  },
  {
    id: "sr-q-32",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Sari ingin menggambar hiasan tepi sepanjang 24 cm dengan prinsip ritme alternasi (bergantian) antara motif bunga dan motif daun tanpa jarak sela. Lebar setiap 1 motif bunga adalah 2 cm dan lebar setiap 1 motif daun adalah 1 cm. Sari memperkirakan ia dapat menggambar tepat 10 pasang motif bunga dan daun pada garis sepanjang 24 cm tersebut.\n(a) Hitunglah berapa sentimeter panjang yang dibutuhkan untuk 1 pasang motif (1 bunga dan 1 daun)!\n(b) Evaluasilah apakah perkiraan Sari (10 pasang motif) tersebut tepat! Berapa pasang motif bunga dan daun yang sebenarnya dapat digambar secara pas pada garis 24 cm tersebut?",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Lebar 1 pasang pola = 2 cm + 1 cm = 3 cm. (b) Perkiraan Sari (10 pasang) tidak tepat karena membutuhkan 10 × 3 cm = 30 cm, melebihi garis 24 cm. Jumlah pasangan yang tepat pada garis 24 cm = 24 cm : 3 cm = 8 pasang motif.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung 2 cm + 1 cm = 3 cm benar (1.5 poin); (b) Menyatakan perkiraan 10 pasang tidak tepat karena butuh 30 cm (1 poin) dan menghitung hasil tepat 24 : 3 = 8 pasang motif (1.5 poin).",
    bobotSkor: 4,
  },
  {
    id: "sr-q-33",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam mengeksplorasi media dan teknik berkarya seni rupa, kita mengenal pewarnaan teknik kering dan teknik basah. Jelaskan perbedaan mendasar antara teknik kering dan teknik basah, kemudian sebutkan masing-masing 2 (dua) contoh alat dan bahan yang digunakan!",
    opsiJawaban: [],
    kunciJawaban:
      "Teknik kering adalah teknik pewarnaan yang tidak menggunakan bahan pengencer air maupun minyak (contoh: pensil warna, krayon/oil pastel, spidol). Teknik basah adalah teknik pewarnaan yang memerlukan bahan pengencer air atau minyak saat digunakan (contoh: cat air, cat poster, cat akrilik, kuas, dan palet).",
    rubrik:
      "Skor Maksimal 4: Menjelaskan perbedaan penggunaan pengencer antara teknik kering dan basah dengan benar (2 poin) serta menyebutkan masing-masing 2 contoh alat/bahan yang tepat (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "sr-q-34",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Saat praktik menggambar objek di atas meja belajar, Edo menggambar sebuah botol minum dan sebuah penghapus karet kecil. Edo meletakkan seluruh gambarnya menempel rapat di sudut kiri atas kertas, sementara bagian tengah dan kanan kertas dibiarkan kosong melompong. Selain itu, Edo menggambar ukuran penghapus karet dua kali lebih besar daripada botol minumnya. Analisislah 2 (dua) kesalahan prinsip seni rupa pada karya Edo dilihat dari segi komposisi dan proporsi, lalu jelaskan bagaimana cara memperbaikinya!",
    opsiJawaban: [],
    kunciJawaban:
      "Kesalahan: (1) Komposisi berat sebelah karena seluruh objek menumpuk di sudut kiri atas kertas; (2) Proporsi tidak wajar karena ukuran penghapus karet digambar lebih besar daripada botol minum. Perbaikan: menata posisi objek di tengah bidang gambar secara seimbang, dan menggambar ukuran botol minum jauh lebih besar daripada penghapus sesuai perbandingan benda aslinya.",
    rubrik:
      "Skor Maksimal 4: Menganalisis kedua kesalahan (komposisi berat sebelah & proporsi salah) dengan benar (2 poin) serta menjelaskan cara perbaikan komposisi dan proporsi yang tepat (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "sr-q-35",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Kamu ditugaskan membuat karya seni rupa dua dimensi berupa gambar dekoratif menggunakan prinsip ritme pada bidang gambar selebar 20 cm yang akan dibagi menjadi 5 kolom vertikal sama lebar.\n(a) Hitunglah berapa sentimeter lebar setiap kolom vertikal yang harus kamu ukur menggunakan penggaris!\n(b) Rancanglah 4 (empat) langkah berurutan dalam membuat gambar berprinsip ritme tersebut mulai dari tahap persiapan garis bantu, pembuatan sketsa motif, hingga tahap penyelesaian warna!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Lebar tiap kolom = 20 cm : 5 kolom = 4 cm per kolom. (b) Langkah berurutan: 1. Menyiapkan alat bahan serta mengukur dan membuat garis bantu 5 kolom masing-masing selebar 4 cm secara tipis; 2. Membuat sketsa tipis motif berulang (ritme) di setiap kolom; 3. Menebalkan garis sketsa motif yang sudah rapi; 4. Mewarnai motif gambar secara harmonis dan bersih.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung 20 cm : 5 = 4 cm per kolom tepat (1.5 poin); (b) Merancang 4 langkah berkarya secara urut dari garis bantu, sketsa tipis, penebalan garis, hingga pewarnaan (2.5 poin).",
    bobotSkor: 4,
  },
];

export const SENIRUPA_PRACTICE_QUESTIONS: Question[] = [
  // ==================== 3 PILIHAN GANDA (Skor 1) ====================
  {
    id: "lat-sr-1",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Saat menyentuh permukaan batu kali yang berbenjol-benjol kasar dengan jari tangan kita, unsur seni rupa yang dirasakan secara langsung oleh indra peraba tersebut termasuk jenis ....",
    opsiJawaban: ["Tekstur semu", "Tekstur nyata", "Garis lengkung", "Warna primer"],
    kunciJawaban: "Tekstur nyata",
    rubrik:
      "Kunci: B (Tekstur nyata adalah sifat permukaan benda yang benar-benar terasa kasar/halus saat diraba). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-sr-2",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Untuk menghasilkan warna ungu yang serasi saat melukis bunga lavender, Beni mencampurkan 2 tetes cat biru dan 3 tetes cat merah. Jika Beni menuangkan 6 tetes cat biru, maka jumlah cat merah yang perlu dicampurkan dengan perbandingan yang sama adalah ....",
    opsiJawaban: ["6 tetes", "8 tetes", "9 tetes", "12 tetes"],
    kunciJawaban: "9 tetes",
    rubrik: "Kunci: C (6 : 2 = 3 kali lipat, maka 3 × 3 = 9 tetes cat merah). Skor Maksimal: 1",
    bobotSkor: 1,
  },
  {
    id: "lat-sr-3",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Siswa diminta membuat karya tiga dimensi (3D) dari bahan plastisin atau tanah liat bertema buah-buahan lokal Kota Batu. Ciri utama yang membedakan karya tiga dimensi tersebut dengan gambar buah di kertas adalah ....",
    opsiJawaban: [
      "Hanya memiliki ukuran panjang dan lebar saja",
      "Memiliki ukuran panjang, lebar, dan tinggi/volume sehingga dapat dilihat dari berbagai arah",
      "Harus diwarnai menggunakan pensil 2B di atas kanvas datar",
      "Tidak boleh disentuh oleh tangan manusia sama sekali",
    ],
    kunciJawaban:
      "Memiliki ukuran panjang, lebar, dan tinggi/volume sehingga dapat dilihat dari berbagai arah",
    rubrik: "Kunci: B. Skor Maksimal: 1",
    bobotSkor: 1,
  },

  // ==================== 3 PILIHAN GANDA KOMPLEKS (Skor 2) ====================
  {
    id: "lat-sr-4",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Dalam teori warna seni rupa, pencampuran dua warna primer akan menghasilkan warna sekunder. Pilih 2 (dua) hasil pencampuran warna sekunder yang tepat:",
    opsiJawaban: [
      "Campuran warna biru dan kuning menghasilkan warna hijau",
      "Campuran warna biru dan merah menghasilkan warna ungu",
      "Campuran warna merah dan kuning menghasilkan warna biru tua",
      "Campuran warna hitam dan putih menghasilkan warna kuning cerah",
    ],
    kunciJawaban: [
      "Campuran warna biru dan kuning menghasilkan warna hijau",
      "Campuran warna biru dan merah menghasilkan warna ungu",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-sr-5",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Dina ingin membuat karya seni rupa teknik arsir menggunakan pensil grafit untuk menggambar kendi tanah liat. Pilih 2 (dua) pernyataan teknik arsir yang tepat:",
    opsiJawaban: [
      "Bagian kendi yang terkena langsung sinar lampu diberi arsiran paling tipis atau dibiarkan terang",
      "Bagian kendi yang membelakangi cahaya diberi arsiran lebih rapat atau silang (cross-hatching) agar tampak gelap dan bervolume",
      "Seluruh permukaan kertas diarsir hitam pekat tanpa menyisakan sisi terang",
      "Pensil dicelupkan ke dalam minyak goreng agar garis arsir menjadi basah",
    ],
    kunciJawaban: [
      "Bagian kendi yang terkena langsung sinar lampu diberi arsiran paling tipis atau dibiarkan terang",
      "Bagian kendi yang membelakangi cahaya diberi arsiran lebih rapat atau silang (cross-hatching) agar tampak gelap dan bervolume",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },
  {
    id: "lat-sr-6",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.PG_KOMPLEKS,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Mudah",
    pertanyaan:
      "Karya seni rupa tiga dimensi (3D) dapat dibuat menggunakan bahan lunak di sekitar kita. Pilih 2 (dua) contoh karya seni rupa tiga dimensi yang tepat:",
    opsiJawaban: [
      "Patung miniatur apel dari bahan tanah liat atau plastisin",
      "Tempat pensil anyaman dari sedotan atau bilah bambu yang berongga",
      "Poster ajakan menjaga kebersihan lingkungan di atas kertas A3",
      "Gambar ilustrasi pemandangan gunung menggunakan krayon",
    ],
    kunciJawaban: [
      "Patung miniatur apel dari bahan tanah liat atau plastisin",
      "Tempat pensil anyaman dari sedotan atau bilah bambu yang berongga",
    ],
    rubrik: "Kunci: A dan B. Skor Maksimal: 2 (Skor 1 jika benar satu)",
    bobotSkor: 2,
  },

  // ==================== 2 ISIAN SINGKAT (Skor 2) ====================
  {
    id: "lat-sr-7",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Prinsip perbandingan ukuran antara bagian satu dengan bagian lainnya pada sebuah gambar objek agar tampak wajar dan tidak janggal disebut ....",
    opsiJawaban: [],
    kunciJawaban: "Proporsi|proporsi",
    rubrik: "Kunci: Proporsi. Skor Maksimal: 2",
    bobotSkor: 2,
  },
  {
    id: "lat-sr-8",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.ISIAN_SINGKAT,
    kodeTP: "TP 3",
    deskripsiTP: TP3,
    tingkatKesulitan: "Sedang",
    pertanyaan:
      "Raka memiliki kertas gambar sepanjang 40 cm dan memberi garis tepi selebar 3 cm di sisi kiri serta 3 cm di sisi kanan kertas. Panjang bidang gambar bersih di bagian tengah kertas Raka adalah ... cm.",
    opsiJawaban: [],
    kunciJawaban: "34|34 cm|tiga puluh empat",
    rubrik: "Kunci: 34 cm (40 - 3 - 3 = 34 cm). Skor Maksimal: 2",
    bobotSkor: 2,
  },

  // ==================== 2 URAIAN (Skor Maksimal 4) ====================
  {
    id: "lat-sr-9",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 1",
    deskripsiTP: TP1,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Lani ingin menghias pinggiran papan mading kelas sepanjang 36 cm dengan pola ritme repetisi menggunakan tempelan motif bintang kertas. Lebar setiap 1 motif bintang adalah 4 cm dan jarak antar bintang tidak diberi sela.\n(a) Hitunglah berapa banyak motif bintang yang dibutuhkan Lani untuk memenuhi panjang 36 cm tersebut!\n(b) Jika motif bintang diberi warna bergantian Kuning dan Biru mulai dari Kuning (Kuning - Biru - Kuning - Biru...), warna apakah yang muncul pada motif bintang urutan ke-7 dan ke-9?",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Jumlah bintang = 36 cm : 4 cm = 9 motif bintang. (b) Pola urutan ganjil (1, 3, 5, 7, 9) berwarna Kuning, sedangkan genap berwarna Biru. Jadi motif ke-7 berwarna Kuning dan ke-9 berwarna Kuning.",
    rubrik:
      "Skor Maksimal 4: (a) Menghitung 36 : 4 = 9 motif bintang tepat (2 poin); (b) Menentukan warna urutan ke-7 (Kuning) dan ke-9 (Kuning) secara tepat (2 poin).",
    bobotSkor: 4,
  },
  {
    id: "lat-sr-10",
    mataPelajaran: MAPEL,
    tipeSoal: TipeSoal.URAIAN,
    kodeTP: "TP 2",
    deskripsiTP: TP2,
    tingkatKesulitan: "Sukar",
    pertanyaan:
      "Ketika melukis bunga krisan menggunakan cat air di atas kertas gambar, hasil warna lukisan Adi terlihat menyatu terlalu basah hingga kertasnya melengkung, sedangkan lukisan Sinta tampak rapi dengan warna jingga cerah hasil campuran warna.\n(a) Sebutkan dua warna primer yang dicampur Sinta untuk menghasilkan warna jingga tersebut!\n(b) Berikan 2 (dua) saran teknis penggunaan air, kuas, dan pemilihan kertas yang tepat agar lukisan cat air Adi rapi dan tidak merusak kertas!",
    opsiJawaban: [],
    kunciJawaban:
      "(a) Merah dan kuning. (b) Saran: (1) Menggunakan kertas gambar yang tebal (khusus cat air) agar tidak mudah mengerut/robek, (2) Mengatur jumlah air pada kuas agar tidak terlalu basah/menggenang serta menunggu satu lapisan cat agak kering sebelum menimpanya dengan warna lain.",
    rubrik:
      "Skor Maksimal 4: (a) Menyebutkan warna primer merah dan kuning tepat (1.5 poin); (b) Memberikan 2 saran teknis penggunaan kertas tebal dan pengaturan kadar air/kuas yang tepat (2.5 poin).",
    bobotSkor: 4,
  },
];
