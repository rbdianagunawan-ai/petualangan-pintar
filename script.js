const subjects = [
  { id: "matematika", name: "Matematika", icon: "🔢" },
  { id: "ipa", name: "IPAS", icon: "🔬" },
  { id: "pjok", name: "PJOK", fullName: "Pendidikan Jasmani, Olahraga, dan Kesehatan", icon: "🏃" },
  { id: "bahasa", name: "Bahasa Indonesia", icon: "📖" },
  { id: "sunda", name: "Bahasa Sunda", icon: "🗣️" },
  { id: "inggris", name: "Bahasa Inggris", icon: "🇬🇧" },
  { id: "seni", name: "Seni Budaya", icon: "🎨" },
  { id: "agama", name: "Agama Islam", icon: "☪️" },
  { id: "pancasila", name: "Pendidikan Pancasila", icon: "🇮🇩" }
];

const questionBank = {
  matematika: {
    1: [
      ["Berapa hasil 3 + 4?", ["6", "7", "8", "9"], 1],
      ["Angka yang lebih besar adalah...", ["5", "2", "1", "0"], 0],
      ["Berapa hasil 9 - 3?", ["5", "6", "7", "8"], 1],
      ["Urutan setelah angka 7 adalah...", ["6", "8", "9", "10"], 1],
      ["Berapa jumlah sisi segitiga?", ["2", "3", "4", "5"], 1]
    ],
    2: [
      ["Berapa hasil 12 + 8?", ["18", "20", "22", "24"], 1],
      ["Berapa hasil 15 - 7?", ["6", "7", "8", "9"], 2],
      ["Nilai tempat angka 6 pada 64 adalah...", ["puluhan", "ratusan", "ribuan", "satuan"], 0],
      ["Berapa hasil 3 × 4?", ["7", "10", "12", "14"], 2],
      ["Bangun yang memiliki empat sisi sama panjang adalah...", ["segitiga", "lingkaran", "persegi", "oval"], 2]
    ],
    3: [
      ["Berapa hasil 125 + 75?", ["180", "190", "200", "210"], 2],
      ["Berapa hasil 8 × 6?", ["42", "46", "48", "54"], 2],
      ["Berapa hasil 36 ÷ 6?", ["5", "6", "7", "8"], 1],
      ["Pecahan setengah ditulis...", ["1/2", "1/3", "2/3", "3/4"], 0],
      ["3 meter sama dengan...", ["30 cm", "300 cm", "3.000 cm", "3 cm"], 1]
    ],
    4: [
      ["Faktor dari 12 adalah...", ["1, 2, 3, 4, 6, 12", "1, 5, 12", "2, 4, 8", "3, 6, 9"], 0],
      ["Berapa hasil 25 × 12?", ["250", "300", "325", "350"], 1],
      ["Pecahan 3/5 senilai dengan...", ["6/10", "6/12", "9/12", "5/10"], 0],
      ["Sudut siku-siku besarnya...", ["45°", "60°", "90°", "180°"], 2],
      ["Keliling persegi dengan sisi 7 cm adalah...", ["14 cm", "21 cm", "28 cm", "49 cm"], 2]
    ],
    5: [
      ["KPK dari 6 dan 8 adalah...", ["12", "24", "48", "64"], 1],
      ["FPB dari 18 dan 24 adalah...", ["3", "6", "12", "18"], 1],
      ["Berapa hasil 2/3 + 1/6?", ["3/9", "4/6", "5/6", "1/2"], 2],
      ["Volume kubus dengan sisi 4 cm adalah...", ["16 cm³", "32 cm³", "64 cm³", "80 cm³"], 2],
      ["0,75 jika diubah menjadi pecahan biasa adalah...", ["1/4", "3/4", "2/5", "7/5"], 1]
    ],
    6: [
      ["Berapa hasil 3/4 ÷ 1/2?", ["3/8", "1/2", "3/2", "2/3"], 2],
      ["Jika A:B = 2:3 dan jumlah keduanya 25, nilai A adalah...", ["10", "12", "15", "20"], 0],
      ["Luas lingkaran berjari-jari 7 cm adalah... (π = 22/7)", ["154 cm²", "44 cm²", "77 cm²", "616 cm²"], 0],
      ["Hasil dari (-8) + 12 adalah...", ["-20", "-4", "4", "20"], 2],
      ["Kecepatan 60 km/jam sama dengan jarak 240 km ditempuh dalam...", ["3 jam", "4 jam", "5 jam", "6 jam"], 1]
    ]
  },
  ipa: {
    1: [
      ["Bagian tubuh yang digunakan untuk melihat adalah...", ["mata", "telinga", "hidung", "lidah"], 0],
      ["Makhluk hidup yang tumbuh dan berkembang adalah...", ["tanaman", "batu", "meja", "kursi"], 0],
      ["Sumber cahaya utama di siang hari adalah...", ["bulan", "matahari", "lampu", "api"], 1],
      ["Hewan yang melahirkan adalah...", ["ayam", "ikan", "kucing", "burung"], 2],
      ["Alat pernapasan manusia adalah...", ["jantung", "paru-paru", "lambung", "telinga"], 1]
    ],
    2: [
      ["Tumbuhan menggunakan ... untuk membuat makanan.", ["akar", "daun", "batang", "buah"], 1],
      ["Perubahan air menjadi uap disebut...", ["membeku", "menguap", "mengembun", "meleleh"], 1],
      ["Hewan yang hidup di dua alam adalah...", ["katak", "kelinci", "sapi", "burung"], 0],
      ["Benda yang dapat ditarik magnet adalah...", ["kertas", "batu", "besi", "plastik"], 2],
      ["Air yang dipanaskan lama-lama akan...", ["membeku", "menjadi es", "mendidih", "menghilang"], 2]
    ],
    3: [
      ["Bagian tumbuhan yang menyerap air adalah...", ["daun", "bunga", "akar", "buah"], 2],
      ["Organ yang memompa darah adalah...", ["ginjal", "jantung", "paru-paru", "otak"], 1],
      ["Energi yang digunakan untuk menyalakan lampu adalah...", ["bunyi", "listrik", "panas", "gerak"], 1],
      ["Hewan pemakan tumbuhan disebut...", ["karnivora", "herbivora", "omnivora", "pengurai"], 1],
      ["Cuaca ditentukan oleh...", ["matahari, angin, dan hujan", "kantor", "gedung", "jalan"], 0]
    ],
    4: [
      ["Perubahan energi pada panel surya adalah...", ["cahaya menjadi listrik", "bunyi menjadi gerak", "panas menjadi bunyi", "listrik menjadi cahaya"], 0],
      ["Rangka manusia berfungsi untuk...", ["mengalirkan darah", "menopang tubuh", "mencerna makanan", "melihat"], 1],
      ["Makanan melewati kerongkongan menuju...", ["paru-paru", "lambung", "hidung", "ginjal"], 1],
      ["Gaya gravitasi bumi menarik benda ke...", ["atas", "samping", "pusat bumi", "luar angkasa"], 2],
      ["Daur hidup kupu-kupu yang pertama adalah...", ["ulat", "pupa", "telur", "kepompong"], 2]
    ],
    5: [
      ["Organ utama pernapasan manusia adalah...", ["ginjal", "jantung", "paru-paru", "hati"], 2],
      ["Planet terdekat dengan Matahari adalah...", ["Venus", "Merkurius", "Bumi", "Mars"], 1],
      ["Campuran yang tidak dapat terlihat komponennya disebut...", ["heterogen", "homogen", "suspensi", "sementara"], 1],
      ["Penyakit kekurangan vitamin C dapat menyebabkan...", ["sariawan", "buta malam", "rabun jauh", "gigi rusak"], 0],
      ["Peristiwa bumi berputar pada porosnya disebut...", ["rotasi", "revolusi", "gerhana", "orbit"], 0]
    ],
    6: [
      ["Kegiatan mempertahankan spesies agar tidak punah disebut...", ["konservasi", "deforestasi", "urbanisasi", "irigasi"], 0],
      ["Arus listrik mengalir dari potensial...", ["tinggi ke rendah", "rendah ke tinggi", "netral ke negatif", "negatif ke netral"], 0],
      ["Pencernaan protein dimulai di...", ["mulut", "lambung", "usus besar", "kerongkongan"], 1],
      ["Gerhana Matahari terjadi jika bayangan bulan menutupi...", ["Bumi", "Matahari", "Mars", "Bintang"], 1],
      ["Sumber listrik yang dapat diperbarui adalah...", ["batu bara", "air", "minyak bumi", "gas alam"], 1]
    ]
  },
  bahasa: {
    1: [
      ["Huruf pertama dari kata \"apel\" adalah...", ["a", "p", "e", "l"], 0],
      ["Benda untuk menulis di buku adalah...", ["penghapus", "pensil", "penggaris", "tas"], 1],
      ["Kalimat sapaan yang baik adalah...", ["Selamat pagi", "Pergi", "Diam", "Hah"], 0],
      ["Tanda akhir kalimat berita adalah...", ["?", "!", ".", ","], 2],
      ["Nama hewan yang berbunyi \"gonggong\" adalah...", ["kucing", "ayam", "anjing", "bebek"], 2]
    ],
    2: [
      ["Antonim dari kata \"tinggi\" adalah...", ["besar", "rendah", "panjang", "lebar"], 1],
      ["Sinonim dari kata \"senang\" adalah...", ["sedih", "gembira", "marah", "takut"], 1],
      ["Kalimat permintaan tolong diakhiri...", ["tanda tanya", "tanda titik", "tanda koma", "tanda seru"], 1],
      ["Nama benda yang digunakan untuk membuka pintu adalah...", ["kunci", "lampu", "kursi", "kaca"], 0],
      ["Cerita dengan tokoh binatang disebut...", ["dongeng", "puisi", "berita", "pengumuman"], 0]
    ],
    3: [
      ["Penulisan tempat dan tanggal surat yang benar adalah...", ["Jakarta, 5 Mei 2026", "Jakarta 5 Mei 2026", "jakarta, 5 mei 2026", "Jakarta 5 mei"], 0],
      ["Kata dasar dari \"berlari\" adalah...", ["lari", "ber", "lari-lari", "belari"], 0],
      ["Kalimat tanya diakhiri tanda...", [".", "?", "!", ","], 1],
      ["Tokoh yang berperan jahat disebut...", ["protagonis", "antagonis", "narator", "sutradara"], 1],
      ["Gagasan utama disebut juga...", ["pikiran pokok", "judul", "penutup", "kata kunci"], 0]
    ],
    4: [
      ["Imbuhan \"me-\" pada kata \"baca\" menjadi...", ["membaca", "menbaca", "mengbaca", "membaca"], 0],
      ["Majas yang membandingkan dua hal disebut...", ["personifikasi", "metafora", "hiperbola", "litotes"], 1],
      ["Kata \"cantik\" termasuk jenis kata...", ["benda", "kerja", "sifat", "bilangan"], 2],
      ["Cerita yang berdasarkan pengalaman disebut...", ["fantasi", "fiksi", "pengalaman", "dongeng"], 2],
      ["Kalimat yang menyampaikan kembali ucapan orang lain disebut kalimat...", ["langsung", "tidak langsung", "perintah", "seru"], 1]
    ],
    5: [
      ["Ide pokok teks biasanya terdapat pada...", ["kalimat utama", "judul saja", "kata pertama", "penutup saja"], 0],
      ["Teks yang menjelaskan proses terjadinya fenomena disebut...", ["narasi", "deskripsi", "eksplanasi", "argumentasi"], 2],
      ["Budi meminjam buku karena dia lupa membawanya. Kata \"dia\" termasuk...", ["kata kerja", "kata sifat", "kata ganti", "kata hubung"], 2],
      ["Lawan kata \"proaktif\" adalah...", ["aktif", "pasif", "produktif", "reaktif"], 1],
      ["Surat resmi menggunakan bahasa yang...", ["kasar", "baku", "gaul", "singkat"], 1]
    ],
    6: [
      ["Informasi penting dalam teks dapat dicari dengan kata...", ["tanya", "kunci", "depan", "belakang"], 1],
      ["Teks yang berisi pendapat untuk membujuk pembaca disebut...", ["persuasi", "narasi", "laporan", "prosedur"], 0],
      ["Makna kata \"inovasi\" adalah...", ["penemuan baru", "kerusakan", "pengulangan", "pengurangan"], 0],
      ["Kalimat utama adalah kalimat yang memuat...", ["gagasan pokok", "contoh", "perincian", "keterangan"], 0],
      ["Jenis teks yang menceritakan rangkaian peristiwa disebut...", ["tabel", "wacana", "narasi", "formula"], 2]
    ]
  },
  sunda: {
    1: [
      ["Sapaan \"Wilujeng énjing\" hartina...", ["Selamat pagi", "Selamat malam", "Selamat datang", "Selamat tidur"], 0],
      ["Kecap \"ibu\" dina basa Sunda nyaéta...", ["bapa", "indung", "adi", "uwa"], 1],
      ["Sato anu sok ngonggong disebut...", ["ucing", "anjing", "kuda", "hayam"], 1],
      ["Kecap \"meja\" dina basa Sunda nyaéta...", ["méja", "korsi", "papan", "lomari"], 0],
      ["Angka dua dina basa Sunda nyaéta...", ["hiji", "dua", "tilu", "opat"], 1]
    ],
    2: [
      ["Arti kecap \"sakedap\" nyaéta...", ["sebentar", "lama", "cepat", "besar"], 0],
      ["Basa Sunda \"mata\" nyaéta...", ["panon", "ceuli", "irung", "leungeun"], 0],
      ["Lawan kata \"gede\" nyaéta...", ["panjang", "leutik", "luhur", "jauh"], 1],
      ["Hiji sato anu boga tanduk nyaéta...", ["macan", "sapi", "kuda", "monyet"], 1],
      ["Kecap \"nulis\" hartina...", ["menulis", "membaca", "berlari", "bernyanyi"], 0]
    ],
    3: [
      ["Kecap sipat dina kalimah \"Budi bageur\" nyaéta...", ["Budi", "bageur", "kuring", "indung"], 1],
      ["Basa hormat pikeun \"ngomong\" nyaéta...", ["nyarios", "makan", "dahar", "sareng"], 0],
      ["Alat pikeun nuliskeun disebut...", ["pensil", "piring", "sendok", "sapu"], 0],
      ["Kalimah panyarek dipungkas ku tanda...", ["!", ".", "?", ","], 0],
      ["\"Bapa indit ka sawah\" hartina...", ["Ayah pergi ke sawah", "Ibu pergi ke pasar", "Adik pergi sekolah", "Kakek pulang"], 0]
    ],
    4: [
      ["Kecap anu nuduhkeun tempat disebut...", ["kecap barang", "kecap sipat", "kecap pagawéan", "kecap panunjuk"], 3],
      ["Hiji rupa sastra Sunda nyaéta...", ["pantun", "novel Sunda", "dongéng", "berita"], 2],
      ["\"Ka\" dina kalimah \"Ka Bandung\" hartina...", ["ke", "dari", "dengan", "untuk"], 0],
      ["Ngaran jalma dina carita disebut...", ["latar", "alur", "tokoh", "amanat"], 2],
      ["Ucapan \"punten\" dipaké lamun...", ["minta maaf", "mengucap salam", "mengajak", "berterima kasih"], 0]
    ],
    5: [
      ["Sisindiran biasana diwangun ku dua bagian, nyaéta...", ["cangkang jeung eusi", "awal jeung akhir", "judul jeung amanat", "tokoh jeung latar"], 0],
      ["Gagasan utama anu ngadasaran carita disebut...", ["garis utama", "tema", "alur", "setting"], 1],
      ["\"Neda\" hartina sacara hormat nyaéta...", ["makan", "minum", "tidur", "minta"], 0],
      ["Pupuh anu sering dipaké kainditan nyaéta...", ["Mijil", "Anak", "Sunda", "Sajak"], 0],
      ["Wangun tulisan anu nyaritakeun lalakon disebut...", ["warta", "carpon", "puisi", "iklan"], 1]
    ],
    6: [
      ["Rarakitan, paparikan, jeung wawangsalan kaasup kana...", ["puisi Sunda", "prosa Sunda", "cerita rakyat", "undangan"], 0],
      ["\"Leumpang\" hartina...", ["berjalan", "berlari", "berbicara", "melompat"], 0],
      ["Kecap anteuran dina paguneman gunana pikeun...", ["nganteurkeun omongan", "nambahan angka", "ngahirupkeun gambar", "ngurangan kecap"], 0],
      ["Amanat dina carita nyaéta...", ["pesan", "judul", "tokoh", "latar"], 0],
      ["Bahasa lemes pikeun \"bapana\" nyaéta...", ["ramana", "ayahna", "bapana", "akina"], 0]
    ]
  },
  inggris: {
    1: [
      ["The English of \"buku\" is...", ["book", "bag", "pen", "table"], 0],
      ["The color of the sky is...", ["red", "blue", "yellow", "green"], 1],
      ["What is \"cat\" in Indonesian?", ["anjing", "kucing", "burung", "ikan"], 1],
      ["One plus two is...", ["one", "two", "three", "four"], 2],
      ["Good morning means...", ["Selamat malam", "Selamat pagi", "Selamat siang", "Selamat jalan"], 1]
    ],
    2: [
      ["The opposite of \"big\" is...", ["small", "long", "tall", "fast"], 0],
      ["There are ... days in a week.", ["5", "6", "7", "8"], 2],
      ["My name is Ana. In English, \"nama\" is...", ["house", "name", "food", "game"], 1],
      ["The animal that says \"moo\" is...", ["cat", "dog", "cow", "duck"], 2],
      ["\"Hello\" is used to...", ["say goodbye", "greet", "apologize", "count"], 1]
    ],
    3: [
      ["Which one is a place at school?", ["library", "kitchen", "bedroom", "garage"], 0],
      ["The past of \"go\" is...", ["goed", "gone", "went", "going"], 2],
      ["I ... a student.", ["am", "is", "are", "be"], 0],
      ["My brother is a boy, and he is...", ["male", "female", "little", "old"], 0],
      ["The plural of \"child\" is...", ["childs", "childrens", "children", "childer"], 2]
    ],
    4: [
      ["She ... to school every day.", ["go", "goes", "going", "gone"], 1],
      ["What do you call the person who teaches?", ["doctor", "teacher", "pilot", "cook"], 1],
      ["A place to buy medicine is...", ["bakery", "hospital", "pharmacy", "library"], 2],
      ["The month after June is...", ["May", "July", "August", "April"], 1],
      ["The correct question for a place is...", ["Who", "When", "Where", "How"], 2]
    ],
    5: [
      ["If you want to compare two things, use...", ["a comparative", "a future tense", "an adjective", "a noun"], 0],
      ["The synonym of \"happy\" is...", ["sad", "glad", "angry", "tired"], 1],
      ["Tomorrow is a time for...", ["past", "present", "future", "before"], 2],
      ["A sentence that asks a question ends with...", ["?", ".", "!", ","], 0],
      ["We use \"I\" as a...", ["pronoun", "verb", "noun", "adverb"], 0]
    ],
    6: [
      ["Which sentence is in passive voice?", ["She cooked rice", "Rice is cooked", "She is cooking", "Cook the rice"], 1],
      ["The past tense of \"write\" is...", ["wrote", "written", "writing", "writes"], 0],
      ["The antonym of \"increase\" is...", ["grow", "decrease", "expand", "rise"], 1],
      ["I have lived here ... 2020.", ["for", "since", "from", "at"], 1],
      ["A report text usually describes...", ["facts", "feelings", "dreams", "instructions"], 0]
    ]
  },
  seni: {
    1: [
      ["Alat untuk mewarnai gambar adalah...", ["cat", "sendok", "kursi", "sepatu"], 0],
      ["Bentuk matahari biasanya...", ["kotak", "segitiga", "lingkaran", "persegi"], 2],
      ["Suara binatang termasuk bunyi...", ["alam", "alat tulis", "pakaian", "makanan"], 0],
      ["Warna langit cerah adalah...", ["biru", "hitam", "cokelat", "ungu"], 0],
      ["Gerakan menari memakai...", ["tangan dan kaki", "hidung", "mata", "mulut"], 0]
    ],
    2: [
      ["Alat musik yang dipukul adalah...", ["gendang", "seruling", "biola", "gitar"], 0],
      ["Karya seni dari bahan tanah liat disebut...", ["patung", "lukisan", "foto", "kertas"], 0],
      ["Warna campuran merah dan kuning menjadi...", ["hijau", "oranye", "biru", "ungu"], 1],
      ["Lagu anak-anak biasanya dinyanyikan dengan...", ["sedih", "ceria", "marah", "keras"], 1],
      ["Kolase dibuat dengan cara...", ["menempel", "mencuci", "menyapu", "menjahit"], 0]
    ],
    3: [
      ["Alat musik ritmis tidak memiliki...", ["nada tetap", "bunyi", "warna", "bentuk"], 0],
      ["Tarian daerah mencerminkan...", ["budaya daerah", "cuaca", "jumlah penduduk", "mata pelajaran"], 0],
      ["Karya seni dua dimensi memiliki...", ["panjang dan lebar", "volume", "ruang", "kedalaman"], 0],
      ["Teknik memberi warna dari gelap ke terang disebut...", ["gradasi", "kolase", "montase", "mozaik"], 0],
      ["Contoh alat musik melodis adalah...", ["rekorder", "gendang", "tamborin", "kastanyet"], 0]
    ],
    4: [
      ["Motif hias pada kain disebut...", ["ornamen", "komposisi", "proporsi", "simetri"], 0],
      ["Tangga nada mayor biasanya bersuasana...", ["ceria", "sedih", "takut", "seram"], 0],
      ["Tari tradisional diwariskan secara...", ["turun-temurun", "bulanan", "acakan", "sementara"], 0],
      ["Karya seni tiga dimensi adalah...", ["patung", "lukisan", "gambar", "foto"], 0],
      ["Bahan lunak untuk membuat patung adalah...", ["tanah liat", "besi", "batu keras", "kaca"], 0]
    ],
    5: [
      ["Tarian yang dilakukan banyak penari disebut...", ["tari tunggal", "tari berpasangan", "tari kelompok", "tari solo"], 2],
      ["Nada dalam musik menunjukkan...", ["tinggi rendah bunyi", "warna", "ukuran", "gerak"], 0],
      ["Teknik mencetak gambar disebut...", ["grafis", "patung", "pahat", "kolase"], 0],
      ["Properti tari adalah...", ["peralatan pendukung tari", "pakaian penonton", "tiket", "panggung saja"], 0],
      ["Wayang merupakan karya seni yang berasal dari...", ["budaya Indonesia", "luar angkasa", "mesin", "internet"], 0]
    ],
    6: [
      ["Poster termasuk karya seni yang berfungsi untuk...", ["mempromosikan", "menghitung", "memasak", "menimbang"], 0],
      ["Kegiatan menilai karya seni disebut...", ["apresiasi", "produksi", "distribusi", "eksplorasi"], 0],
      ["Alat musik angklung berasal dari...", ["Jawa Barat", "Papua", "Maluku", "Bali"], 0],
      ["Teknik seni rupa dengan potongan bahan disebut...", ["kolase", "gradasi", "arsir", "blending"], 0],
      ["Unsur utama tari adalah...", ["gerak", "angka", "waktu", "suara"], 0]
    ]
  },
  agama: {
    1: [
      ["Kitab suci umat Islam adalah...", ["Al-Qur'an", "Injil", "Taurat", "Weda"], 0],
      ["Rukun Islam yang pertama adalah...", ["salat", "syahadat", "puasa", "zakat"], 1],
      ["Allah menciptakan...", ["semesta alam", "mainan saja", "gedung saja", "jalan saja"], 0],
      ["Kebersihan termasuk...", ["sebagian iman", "perbuatan buruk", "larangan", "permainan"], 0],
      ["Sebelum makan sebaiknya...", ["berdoa", "berlari", "tidur", "menangis"], 0]
    ],
    2: [
      ["Nama Nabi terakhir adalah...", ["Nabi Musa", "Nabi Isa", "Nabi Muhammad", "Nabi Ibrahim"], 2],
      ["Shalat wajib dilaksanakan ... kali sehari.", ["3", "4", "5", "7"], 2],
      ["Tempat ibadah umat Islam disebut...", ["gereja", "masjid", "pura", "vihara"], 1],
      ["Al-Qur'an ditulis menggunakan huruf...", ["Latin", "Arab", "Jawa", "China"], 1],
      ["Berbuat jujur adalah perbuatan...", ["terpuji", "tercela", "berbahaya", "sia-sia"], 0]
    ],
    3: [
      ["Puasa diwajibkan pada bulan...", ["Ramadan", "Muharram", "Rajab", "Syawal"], 0],
      ["Zakat adalah membersihkan...", ["harta", "rumah", "baju", "motor"], 0],
      ["Nama Malaikat penerima wahyu adalah...", ["Jibril", "Mikail", "Israfil", "Izrail"], 0],
      ["Doa sebelum tidur disebut juga doa...", ["bangun", "tidur", "makan", "belajar"], 1],
      ["Membantu orang lain termasuk perbuatan...", ["baik", "buruk", "curang", "somong"], 0]
    ],
    4: [
      ["Rukun iman ada...", ["3", "4", "5", "6"], 3],
      ["Asmaul Husna artinya nama-nama Allah yang...", ["baik", "buruk", "asing", "terlarang"], 0],
      ["Hari raya umat Islam setelah Ramadan adalah...", ["Idul Fitri", "Natal", "Waisak", "Nyepi"], 0],
      ["Nabi yang membangun bahtera besar adalah...", ["Nuh", "Yusuf", "Daud", "Sulaiman"], 0],
      ["Berzikir berarti mengingat...", ["Allah", "permainan", "telepon", "uang"], 0]
    ],
    5: [
      ["Salat Jumat diwajibkan bagi...", ["muslim laki-laki", "anak kecil", "perempuan saja", "semua agama"], 0],
      ["Al-Qur'an terdiri atas ... juz.", ["20", "30", "40", "60"], 1],
      ["Sifat amanah artinya dapat...", ["dipercaya", "ditipu", "dibenci", "ditakuti"], 0],
      ["Nabi Muhammad lahir di kota...", ["Madinah", "Mekah", "Yerusalem", "Kairo"], 1],
      ["Haji dilaksanakan di kota...", ["Mekah", "Surabaya", "Jakarta", "Madinah"], 0]
    ],
    6: [
      ["Shalat Jenazah dilakukan untuk...", ["orang meninggal", "pengantin", "anak lahir", "murid lulus"], 0],
      ["Arti ikhlas adalah berbuat hanya mengharap...", ["pujian", "ridha Allah", "uang", "hadiah"], 1],
      ["Surah Al-Fatihah terdiri atas ... ayat.", ["5", "6", "7", "8"], 2],
      ["Puasa yang dilaksanakan pada tanggal 9 Zulhijah disebut...", ["Arafah", "Syawal", "Senin-Kamis", "Ramadan"], 0],
      ["Kiamat pasti akan...", ["datang", "tidak datang", "diulang", "dibatalkan"], 0]
    ]
  },
  pancasila: {
    1: [
      ["Lambang negara Indonesia adalah...", ["Garuda Pancasila", "Pohon beringin", "Bintang", "Rantai"], 0],
      ["Sila pertama Pancasila berbunyi...", ["Ketuhanan Yang Maha Esa", "Kemanusiaan", "Persatuan", "Keadilan"], 0],
      ["Jika ada teman sedih, kita...", ["menghibur", "menertawakan", "meninggalkan", "menyalahkan"], 0],
      ["Aturan di rumah harus...", ["ditaati", "dibakar", "dibuang", "dikacaukan"], 0],
      ["Bendera Indonesia berwarna...", ["merah putih", "biru kuning", "hijau putih", "hitam putih"], 0]
    ],
    2: [
      ["Dasar negara Indonesia adalah...", ["Pancasila", "UUD 1945", "Undang-undang", "Bendera"], 0],
      ["Gotong royong dilakukan secara...", ["bersama", "sendiri", "diam", "terpisah"], 0],
      ["Sila kedua menekankan...", ["kemanusiaan", "ketuhanan", "kerakyatan", "keadilan"], 0],
      ["Hak anak di sekolah adalah...", ["belajar", "mengganggu", "bolos", "berteriak"], 0],
      ["Perbedaan teman tidak boleh menjadi...", ["perpecahan", "persahabatan", "perayaan", "kerja sama"], 0]
    ],
    3: [
      ["Musyawarah bertujuan mencapai...", ["mufakat", "pertengkaran", "kemarahan", "kerugian"], 0],
      ["Sila ketiga adalah...", ["Persatuan Indonesia", "Keadilan sosial", "Kerakyatan", "Ketuhanan"], 0],
      ["Menghormati guru merupakan contoh sikap...", ["tertib", "curang", "malas", "egois"], 0],
      ["Bunyi sila keempat adalah...", ["Kerakyatan yang dipimpin...", "Persatuan Indonesia", "Kemanusiaan", "Ketuhanan"], 0],
      ["Keputusan musyawarah harus dipatuhi jika sudah...", ["disepakati", "dibenci", "dilupakan", "ditolak"], 0]
    ],
    4: [
      ["Nilai Pancasila harus diterapkan di...", ["mana saja", "sekolah saja", "rumah saja", "tempat ibadah saja"], 0],
      ["Contoh sikap adil adalah...", ["tidak membeda-bedakan", "memihak teman kaya", "mengambil milik teman", "menyalahkan orang"], 0],
      ["Kerja bakti mencerminkan sila ke...", ["3", "1", "5", "2"], 0],
      ["Hak dan kewajiban harus dijalankan secara...", ["seimbang", "berlebihan", "sepihak", "acak"], 0],
      ["Lambang sila kedua adalah...", ["rantai", "padi dan kapas", "bintang", "kepala banteng"], 0]
    ],
    5: [
      ["Keputusan bersama sebaiknya diambil melalui...", ["musyawarah", "perintah sepihak", "adu domba", "pemaksaan"], 0],
      ["Keadilan sosial merupakan bunyi sila ke...", ["2", "3", "4", "5"], 3],
      ["Wilayah NKRI terdiri atas...", ["pulau-pulau", "satu kota", "negara tetangga", "planet"], 0],
      ["Toleransi berarti menghargai...", ["perbedaan", "kemarahan", "keributan", "diskriminasi"], 0],
      ["Simbol sila keempat Pancasila adalah...", ["kepala banteng", "rantai", "pohon beringin", "padi"], 0]
    ],
    6: [
      ["Cita-cita nasional Indonesia tercantum dalam pembukaan UUD 1945 alinea ke...", ["4", "1", "2", "3"], 0],
      ["Pelaksanaan hak harus tetap memperhatikan...", ["hak orang lain", "kepentingan pribadi", "aturan buruk", "perintah larangan"], 0],
      ["Bhinneka Tunggal Ika memiliki arti...", ["berbeda-beda tetapi tetap satu", "satu ras", "terpisah-pisah", "bersama tanpa perbedaan"], 0],
      ["Warga negara yang baik membayar...", ["pajak", "iuran teman", "denda pribadi", "uang jajan"], 0],
      ["Pancasila sebagai dasar negara berlaku untuk...", ["seluruh rakyat Indonesia", "sekelompok pejabat", "anak sekolah saja", "orang dewasa saja"], 0]
    ]
  },
  pjok: {
    1: [
      ["Sebelum berolahraga, kita melakukan...", ["pemanasan", "langsung berlari cepat", "tidur", "makan permen"], 0, "Pemanasan dengan gerakan ringan membantu menyiapkan tubuh sebelum berolahraga."],
      ["Setelah bermain, tangan sebaiknya dicuci dengan...", ["air dan sabun", "pasir", "cat", "minyak"], 0, "Air dan sabun membantu membersihkan kotoran dan kuman dari tangan."],
      ["Setelah berlari dan merasa haus, minuman yang baik adalah...", ["air putih", "minuman bersoda", "sirup sangat manis", "kopi"], 0, "Air putih membantu mengganti cairan tubuh yang keluar saat berkeringat."],
      ["Tempat yang aman untuk bermain bola adalah...", ["lapangan jauh dari jalan", "tengah jalan raya", "area parkir ramai", "dekat tangga"], 0, "Lapangan yang jauh dari kendaraan memberi ruang bermain yang lebih aman."],
      ["Jika merasa sakit saat berolahraga, kita sebaiknya...", ["berhenti dan memberi tahu orang dewasa", "memaksa terus", "menyembunyikannya", "berlari lebih cepat"], 0, "Berhenti dan memberi tahu guru atau orang dewasa membantu kita mendapat pertolongan."],
    ],
    2: [
      ["Gerakan berjalan dan berlari termasuk gerak...", ["lokomotor", "diam", "menulis", "tidur"], 0, "Gerak lokomotor adalah gerakan yang memindahkan tubuh dari satu tempat ke tempat lain."],
      ["Mengayun lengan tanpa berpindah tempat termasuk gerak...", ["nonlokomotor", "lokomotor", "melempar", "berlari"], 0, "Gerak nonlokomotor dilakukan tanpa berpindah tempat, misalnya mengayun atau membungkuk."],
      ["Melempar bola kepada teman termasuk gerak...", ["manipulatif", "tidur", "diam", "berjalan"], 0, "Gerak manipulatif menggunakan atau mengendalikan benda, seperti melempar bola."],
      ["Saat bermain dalam kelompok, kita perlu...", ["mengikuti aturan dan bekerja sama", "merebut semua alat", "mendorong teman", "mengubah aturan sendiri"], 0, "Aturan dan kerja sama membuat permainan berlangsung tertib dan menyenangkan."],
      ["Jika merasa pusing ketika berolahraga, kita harus...", ["berhenti dan memberi tahu guru", "terus berlari", "menahan napas", "bersembunyi"], 0, "Pusing adalah tanda untuk berhenti, beristirahat, dan meminta bantuan guru."],
    ],
    3: [
      ["Denyut jantung biasanya terasa lebih cepat setelah...", ["berolahraga", "duduk santai", "membaca", "tidur"], 0, "Saat bergerak aktif, jantung memompa darah lebih cepat untuk mengalirkan oksigen ke tubuh."],
      ["Kegiatan yang melatih daya tahan tubuh adalah...", ["berjalan atau berlari ringan", "duduk sepanjang hari", "bermain gawai tanpa jeda", "tidur saat pelajaran"], 0, "Aktivitas seperti berjalan dan berlari ringan melatih tubuh agar mampu bergerak lebih lama."],
      ["Sebelum permainan dimulai, pemanasan dilakukan dengan...", ["gerakan ringan secara bertahap", "langsung berlari sekuatnya", "duduk diam", "menahan napas"], 0, "Gerakan ringan yang bertahap mempersiapkan otot dan tubuh menghadapi aktivitas."],
      ["Makanan yang membantu tubuh mendapat energi dan zat gizi adalah...", ["makanan beragam dan seimbang", "permen saja", "keripik saja", "minuman manis saja"], 0, "Makanan beragam dan seimbang memberi tubuh energi serta zat gizi yang berbeda."],
      ["Dalam permainan beregu, mengoper bola kepada teman menunjukkan...", ["kerja sama", "keinginan bermain sendiri", "sikap curang", "tidak peduli"], 0, "Mengoper bola membantu regu bekerja sama dan memberi kesempatan kepada teman."],
    ],
    4: [
      ["Dalam sepak bola, menggiring bola biasanya dilakukan dengan...", ["kaki", "tangan", "siku", "kepala saja"], 0, "Pemain sepak bola mengendalikan bola dengan kaki saat menggiring, kecuali penjaga gawang di area tertentu."],
      ["Saat melakukan dribel dalam bola basket, bola dipantulkan menggunakan...", ["satu tangan", "dua kaki", "kepala", "lutut"], 0, "Dribel bola basket dilakukan dengan memantulkan bola ke lantai menggunakan satu tangan."],
      ["Passing bawah dalam bola voli menggunakan bagian...", ["lengan bawah", "telapak kaki", "kepala", "lutut"], 0, "Passing bawah dilakukan dengan merapatkan kedua lengan bawah untuk menerima bola."],
      ["Latihan lari ringan dalam waktu cukup lama terutama melatih...", ["daya tahan", "kelenturan jari", "ketepatan menulis", "keseimbangan saat diam"], 0, "Lari ringan yang dilakukan sesuai kemampuan melatih daya tahan jantung dan paru-paru."],
      ["Setelah permainan yang aktif, pendinginan dapat dilakukan dengan...", ["berjalan pelan dan mengatur napas", "langsung duduk mendadak", "berlari lebih cepat", "menahan napas"], 0, "Pendinginan dengan gerakan ringan membantu tubuh kembali tenang secara bertahap."],
    ],
    5: [
      ["Kemampuan tubuh melakukan kegiatan dalam waktu lama disebut...", ["daya tahan", "kelenturan", "ketepatan", "keseimbangan"], 0, "Daya tahan adalah kemampuan tubuh mempertahankan aktivitas dalam waktu tertentu."],
      ["Latihan seperti push-up yang dilakukan sesuai kemampuan terutama melatih...", ["kekuatan otot", "kelenturan mata", "kecepatan membaca", "keseimbangan suara"], 0, "Push-up merupakan salah satu latihan beban tubuh untuk melatih kekuatan otot."],
      ["Gerakan peregangan yang dilakukan dengan aman melatih...", ["kelenturan", "daya ingat", "pendengaran", "ketepatan melempar"], 0, "Kelenturan adalah kemampuan sendi dan otot bergerak dengan jangkauan yang baik."],
      ["Agar latihan tetap aman, tingkat kesulitannya sebaiknya...", ["ditambah bertahap sesuai kemampuan", "langsung paling berat", "sama sekali tidak diatur", "dipaksakan saat sakit"], 0, "Meningkatkan latihan secara bertahap memberi tubuh waktu untuk menyesuaikan diri."],
      ["Sikap menerima keputusan wasit dan tetap menghormati lawan disebut...", ["sportivitas", "kecurangan", "kesombongan", "pemaksaan"], 0, "Sportivitas berarti bermain jujur, menghormati aturan, teman, lawan, dan wasit."],
    ],
    6: [
      ["Mengukur denyut nadi sebelum dan sesudah latihan dapat membantu mengamati...", ["respons tubuh terhadap aktivitas", "warna pakaian", "tinggi lapangan", "jumlah penonton"], 0, "Perubahan denyut nadi memberi gambaran sederhana tentang respons tubuh terhadap aktivitas fisik."],
      ["Rangkaian latihan yang memadukan beberapa gerakan kebugaran disebut...", ["latihan sirkuit", "waktu istirahat", "permainan tebak kata", "gerak diam"], 0, "Latihan sirkuit terdiri dari beberapa pos gerakan yang dilakukan secara berurutan."],
      ["Saat membuat rencana olahraga, kita perlu menyertakan...", ["pemanasan, latihan sesuai kemampuan, dan pendinginan", "latihan berat tanpa istirahat", "hanya satu gerakan setiap hari", "olahraga saat sedang cedera"], 0, "Rencana yang aman mencakup pemanasan, latihan bertahap, waktu istirahat, dan pendinginan."],
      ["Jika teman mengalami cedera serius saat olahraga, tindakan awal yang tepat adalah...", ["menghentikan aktivitas dan segera memanggil guru", "memindahkan paksa bagian yang sakit", "memijat kuat bagian cedera", "menyuruhnya tetap bermain"], 0, "Hentikan aktivitas dan panggil guru atau petugas kesehatan; jangan memaksa menggerakkan bagian yang cedera."],
      ["Kebugaran jasmani yang baik sebaiknya dijaga dengan...", ["aktivitas teratur, makan seimbang, dan istirahat cukup", "latihan berat tanpa tidur", "melewatkan makan", "duduk sepanjang hari"], 0, "Kebugaran didukung oleh aktivitas fisik teratur, asupan seimbang, dan istirahat yang cukup."],
    ]
  }
};

function rotateChoices(correct, distractors, seed = 0) {
  const choices = [correct, ...distractors.filter((item) => item !== correct)].slice(0, 4);
  while (choices.length < 4) choices.push("Tidak ada jawaban lain");
  const offset = seed % 4;
  const rotated = choices.map((_, index) => choices[(index - offset + choices.length) % choices.length]);
  return [rotated, rotated.indexOf(correct)];
}

function makeExtraQuestions(subject, grade) {
  const extra = [];

  if (subject === "matematika") {
    for (let i = 0; i < 20; i++) {
      let text;
      let correct;
      let distractors;
      const a = grade + i * 2 + 3;
      const b = i + 2;

      if (grade <= 2) {
        text = `Berapa hasil ${a} ${i % 2 === 0 ? "+" : "-"} ${b}?`;
        correct = String(i % 2 === 0 ? a + b : a - b);
        distractors = [String(Number(correct) + 1), String(Number(correct) - 1), String(Number(correct) + 2)];
      } else if (grade <= 4) {
        text = `Berapa hasil ${a} × ${b}?`;
        correct = String(a * b);
        distractors = [String(a * (b + 1)), String(a * (b - 1)), String(a + b)];
      } else if (grade === 5) {
        text = i % 2 === 0
          ? `Berapa luas persegi panjang dengan panjang ${a} cm dan lebar ${b} cm?`
          : `Berapa keliling persegi dengan sisi ${b} cm?`;
        correct = String(i % 2 === 0 ? a * b : b * 4);
        distractors = [String(Number(correct) + 4), String(Number(correct) + 8), String(Number(correct) - 4)];
      } else {
        text = i % 2 === 0
          ? `Jika kecepatan ${a} km/jam, jarak ${a * b} km ditempuh dalam waktu...`
          : `Hasil dari ${a - 5} × ${b} ÷ ${grade} adalah...`;
        correct = i % 2 === 0 ? String(b) : String(Math.max(1, Math.round(((a - 5) * b) / grade)));
        const correctNumber = Number(correct);
        distractors = [String(correctNumber + 1), String(correctNumber + 2), String(correctNumber - 1)];
      }

      const [choices, correctIndex] = rotateChoices(correct, distractors, grade + i);
      extra.push([text, choices, correctIndex]);
    }
  }

  if (subject === "ipa") {
    const scienceTopics = [
      ["Organ utama pernapasan manusia adalah...", ["paru-paru", "jantung", "ginjal", "hati"], "Paru-paru mengambil oksigen dari udara dan mengeluarkan karbon dioksida saat kita bernapas."],
      ["Makhluk hidup bernapas untuk memperoleh...", ["oksigen", "batu", "cahaya lampu", "pasir"], "Oksigen digunakan tubuh dalam proses memperoleh energi dari makanan."],
      ["Perubahan air cair menjadi es disebut...", ["membeku", "menguap", "mengembun", "mencair"], "Membeku adalah perubahan wujud dari cair menjadi padat, biasanya karena kehilangan panas."],
      ["Tumbuhan terutama membuat makanannya di bagian...", ["daun", "akar", "bunga", "buah"], "Daun menangkap cahaya matahari dan menjadi tempat utama fotosintesis."],
      ["Planet tempat manusia tinggal adalah...", ["Bumi", "Mars", "Venus", "Jupiter"], "Bumi adalah planet tempat manusia, hewan, dan tumbuhan hidup."],
      ["Sumber energi utama bagi kehidupan di Bumi adalah...", ["Matahari", "batu", "pasir", "tanah"], "Matahari memberi cahaya dan panas yang mendukung kehidupan serta banyak proses alam di Bumi."],
      ["Gaya yang menarik benda menuju permukaan Bumi adalah...", ["gravitasi", "magnet", "gesek", "dorong"], "Gravitasi Bumi menarik benda ke arah pusat Bumi sehingga benda yang dilepas jatuh."],
      ["Bahan yang dapat menghantarkan listrik, seperti tembaga, disebut...", ["konduktor", "isolator", "suspensi", "serat"], "Konduktor adalah bahan yang dapat menghantarkan arus listrik; tembaga merupakan salah satu contohnya."],
      ["Hewan yang makanan utamanya berasal dari hewan lain disebut...", ["karnivora", "herbivora", "omnivora", "pengurai"], "Karnivora adalah hewan yang makanan utamanya berupa hewan lain."],
      ["Bagian tumbuhan yang menyerap air dan mineral dari tanah adalah...", ["akar", "daun", "bunga", "buah"], "Akar menyerap air dan mineral dari tanah untuk membantu tumbuhan tumbuh."]
    ];
    scienceTopics.forEach(([text, answers, explanation]) => {
      extra.push([`Kelas ${grade}: ${text}`, answers, 0, explanation]);
    });

    const socialStudiesByGrade = {
      1: [
        ["Tempat yang biasanya menjadi tempat tinggal bersama ayah, ibu, dan anak adalah...", ["rumah", "pasar", "terminal", "stasiun"], "Rumah adalah tempat anggota keluarga tinggal dan melakukan kegiatan bersama."],
        ["Contoh anggota keluarga di rumah adalah...", ["kakak", "nahkoda", "pilot", "pedagang"], "Kakak merupakan anggota keluarga, sedangkan pilihan lainnya adalah jenis pekerjaan."],
        ["Saat merapikan mainan bersama keluarga, kita sedang belajar...", ["bekerja sama", "bertengkar", "berlomba sendiri", "mengganggu"], "Bekerja sama berarti melakukan kegiatan bersama untuk mencapai tujuan yang baik."],
        ["Tempat umum untuk membaca dan meminjam buku adalah...", ["perpustakaan", "pelabuhan", "kebun binatang", "bengkel"], "Perpustakaan menyediakan bahan bacaan yang dapat dibaca atau dipinjam."],
        ["Agar perjalanan dari rumah ke sekolah mudah dikenali, kita dapat melihat...", ["denah sederhana", "daftar belanja", "jadwal makan", "buku cerita"], "Denah menunjukkan letak tempat dan dapat membantu menemukan jalan."],
        ["Orang yang mengajar murid di sekolah adalah...", ["guru", "petani", "nelayan", "montir"], "Guru membantu murid belajar di sekolah."],
        ["Sikap yang baik kepada tetangga adalah...", ["menyapa dengan sopan", "membuang sampah di halaman mereka", "berteriak saat malam", "merusak tanaman"], "Menyapa dengan sopan membantu menjaga hubungan baik dengan tetangga."],
        ["Kegiatan yang membuat lingkungan rumah bersih adalah...", ["membuang sampah pada tempatnya", "menumpuk sampah di jalan", "mencoret pagar", "membuang sampah ke selokan"], "Sampah yang dibuang pada tempatnya membantu menjaga lingkungan tetap bersih."],
        ["Jika teman terjatuh saat bermain, sebaiknya kita...", ["menolong dan memberi tahu orang dewasa", "menertawakannya", "meninggalkannya", "menyembunyikan barangnya"], "Menolong teman dan meminta bantuan orang dewasa adalah tindakan peduli."],
        ["Aturan menyeberang jalan mengajarkan kita untuk...", ["berhati-hati dan menjaga keselamatan", "berlari tanpa melihat", "bermain di tengah jalan", "mengganggu pengendara"], "Mematuhi aturan jalan membantu melindungi diri dan orang lain."]
      ],
      2: [
        ["Orang yang menanam padi di sawah bekerja sebagai...", ["petani", "dokter", "guru", "pilot"], "Petani mengolah lahan dan menanam tanaman pangan, seperti padi."],
        ["Tempat membeli dan menjual berbagai kebutuhan disebut...", ["pasar", "sekolah", "puskesmas", "perpustakaan"], "Pasar menjadi tempat penjual menawarkan barang dan pembeli memenuhi kebutuhan."],
        ["Sungai, bukit, dan pantai termasuk contoh lingkungan...", ["alam", "buatan", "sekolah", "kantor"], "Sungai, bukit, dan pantai terbentuk secara alami."],
        ["Jalan raya dan jembatan termasuk lingkungan...", ["buatan manusia", "hewan liar", "cuaca", "tumbuhan"], "Jalan dan jembatan dibangun manusia untuk mendukung kegiatan masyarakat."],
        ["Saat membeli barang, kita membayar menggunakan...", ["uang", "daun kering", "batu kecil", "pasir"], "Uang digunakan sebagai alat tukar untuk membeli barang dan jasa."],
        ["Contoh kebutuhan yang penting bagi setiap orang adalah...", ["makanan", "mainan baru setiap hari", "perhiasan mahal", "layang-layang"], "Makanan merupakan kebutuhan pokok yang diperlukan tubuh."],
        ["Kegiatan membersihkan kelas bersama-sama menunjukkan...", ["gotong royong", "persaingan", "pertengkaran", "sikap acuh"], "Gotong royong adalah bekerja bersama untuk menyelesaikan pekerjaan."],
        ["Jika ingin mengetahui arah tempat-tempat di sekitar sekolah, kita dapat menggunakan...", ["denah", "resep", "poster iklan", "buku harian"], "Denah membantu menunjukkan posisi tempat dan arah secara sederhana."],
        ["Nelayan biasanya bekerja mencari ikan di...", ["laut", "gunung", "padang pasir", "kebun teh"], "Nelayan menangkap ikan, umumnya di laut atau perairan lainnya."],
        ["Sikap yang tepat saat berbeda pendapat dengan teman adalah...", ["berbicara dengan sopan", "memaksakan kehendak", "mengejek teman", "berhenti berteman"], "Mendengarkan dan berbicara dengan sopan membantu menyelesaikan perbedaan."]
      ],
      3: [
        ["Gambar sederhana yang menunjukkan lokasi suatu tempat disebut...", ["peta", "puisi", "jadwal", "undangan"], "Peta menggambarkan suatu wilayah dan letak tempat di dalamnya."],
        ["Keterangan arti simbol-simbol pada peta disebut...", ["legenda", "judul cerita", "daftar hadir", "catatan kaki"], "Legenda menjelaskan arti simbol yang digunakan pada peta."],
        ["Orang yang membuat barang untuk dijual melakukan kegiatan...", ["produksi", "konsumsi", "istirahat", "rekreasi"], "Produksi adalah kegiatan menghasilkan barang atau jasa."],
        ["Orang yang memakai atau menghabiskan barang disebut...", ["konsumen", "produsen", "pengantar", "pemimpin"], "Konsumen menggunakan barang atau jasa untuk memenuhi kebutuhan."],
        ["Pedagang yang membawa barang dari produsen ke pembeli melakukan kegiatan...", ["distribusi", "produksi", "menabung", "bertani"], "Distribusi adalah kegiatan menyalurkan barang dari produsen kepada konsumen."],
        ["Padi yang ditanam petani merupakan contoh...", ["sumber daya alam yang dapat diperbarui", "benda buatan pabrik", "sumber daya yang tidak pernah tumbuh", "alat transportasi"], "Padi dapat ditanam kembali sehingga termasuk sumber daya alam yang dapat diperbarui."],
        ["Kegiatan ronda malam di lingkungan warga bertujuan menjaga...", ["keamanan bersama", "harga barang", "kesuburan tanah", "jadwal sekolah"], "Ronda merupakan kegiatan warga untuk membantu menjaga keamanan lingkungan."],
        ["Saat mengunjungi daerah dengan adat berbeda, kita sebaiknya...", ["menghormati kebiasaan setempat", "mengejek adatnya", "memaksakan kebiasaan sendiri", "merusak perlengkapan adat"], "Menghormati adat daerah lain membantu menjaga kerukunan masyarakat."],
        ["Orang yang menyediakan jasa mengobati orang sakit adalah...", ["dokter", "petani", "nelayan", "penjahit"], "Dokter memberikan pelayanan kesehatan untuk memeriksa dan mengobati pasien."],
        ["Arah matahari terbit dapat membantu kita mengenali arah...", ["timur", "barat", "utara", "selatan"], "Matahari terbit di sebelah timur dan terbenam di sebelah barat."]
      ],
      4: [
        ["Indonesia disebut negara kepulauan karena...", ["terdiri atas banyak pulau", "hanya memiliki satu kota", "seluruh wilayahnya berupa gurun", "tidak memiliki laut"], "Indonesia memiliki ribuan pulau yang dipisahkan dan dikelilingi perairan."],
        ["Peta membantu kita mengetahui...", ["letak dan bentuk wilayah", "rasa makanan", "bunyi alat musik", "umur seseorang"], "Peta menyajikan gambaran wilayah beserta letak tempat dan kenampakan geografis."],
        ["Hutan, tanah, dan hasil laut merupakan contoh...", ["sumber daya alam", "alat komunikasi", "bangunan sekolah", "hasil kerajinan saja"], "Sumber daya alam berasal dari lingkungan dan dapat dimanfaatkan manusia secara bijak."],
        ["Kegiatan mengolah kapas menjadi kain termasuk...", ["produksi", "konsumsi", "distribusi", "komunikasi"], "Produksi mengubah bahan atau sumber daya menjadi barang yang dapat digunakan."],
        ["Mengirim hasil panen dari desa ke pasar merupakan kegiatan...", ["distribusi", "konsumsi", "produksi", "reboisasi"], "Distribusi menyalurkan barang dari penghasil ke tempat barang dibutuhkan."],
        ["Membeli dan menggunakan beras untuk makan termasuk kegiatan...", ["konsumsi", "produksi", "distribusi", "ekspor"], "Konsumsi adalah kegiatan menggunakan barang atau jasa untuk memenuhi kebutuhan."],
        ["Sikap terhadap teman yang memiliki bahasa daerah berbeda adalah...", ["menghargai dan tetap berteman", "mengucilkannya", "mengejek bahasanya", "melarangnya berbicara"], "Menghargai perbedaan bahasa memperkuat persatuan dan kerukunan."],
        ["Kegiatan warga bekerja bersama membersihkan saluran air disebut...", ["gotong royong", "urbanisasi", "perdagangan", "persaingan"], "Gotong royong menyatukan tenaga warga untuk menyelesaikan kepentingan bersama."],
        ["Tanaman teh banyak tumbuh baik di daerah yang...", ["sejuk dan berada di dataran tinggi", "selalu tertutup laut", "gersang tanpa air", "berada di dasar sungai"], "Tanaman teh cocok tumbuh di daerah sejuk, umumnya di dataran tinggi."],
        ["Musyawarah di lingkungan masyarakat dilakukan untuk...", ["membahas dan menyepakati kepentingan bersama", "menentukan siapa yang harus diejek", "menghindari semua aturan", "memaksakan satu pendapat"], "Musyawarah memberi kesempatan untuk menyampaikan pendapat dan mencari keputusan bersama."]
      ],
      5: [
        ["Garis khayal yang membagi Bumi menjadi belahan utara dan selatan disebut...", ["garis khatulistiwa", "garis pantai", "garis jalan", "garis pantul"], "Garis khatulistiwa membagi Bumi menjadi belahan utara dan selatan."],
        ["Kegiatan menanam kembali hutan yang gundul disebut...", ["reboisasi", "urbanisasi", "distribusi", "impor"], "Reboisasi adalah penanaman kembali pohon di hutan atau lahan yang gundul."],
        ["Minyak bumi termasuk sumber daya alam yang...", ["tidak dapat diperbarui dalam waktu singkat", "selalu tumbuh kembali setiap hari", "dibuat dari hasil panen", "tidak dapat dimanfaatkan"], "Minyak bumi terbentuk sangat lama sehingga persediaannya tidak dapat dipulihkan dalam waktu singkat."],
        ["Salah satu cara menjaga keberagaman budaya Indonesia adalah...", ["mempelajari dan menghormati budaya daerah", "menganggap satu budaya paling baik", "melarang kesenian daerah", "mengejek bahasa daerah"], "Menghormati budaya daerah membantu menjaga warisan budaya dan persatuan."],
        ["Peristiwa Proklamasi Kemerdekaan Indonesia terjadi pada...", ["17 Agustus 1945", "1 Juni 1945", "10 November 1945", "20 Mei 1908"], "Proklamasi Kemerdekaan Indonesia dibacakan pada 17 Agustus 1945."],
        ["Kegiatan ekonomi yang mengolah bahan mentah menjadi barang disebut...", ["industri", "konsumsi", "istirahat", "rekreasi"], "Industri mengolah bahan mentah atau bahan setengah jadi menjadi barang yang memiliki manfaat."],
        ["Petani menjual sayur kepada pedagang, lalu pedagang menjualnya ke pasar. Pedagang berperan dalam...", ["distribusi", "produksi", "konsumsi", "konservasi"], "Pedagang menyalurkan barang dari produsen, seperti petani, kepada konsumen."],
        ["Bencana banjir dapat dikurangi dengan cara...", ["menjaga hutan dan tidak membuang sampah ke sungai", "menutup semua saluran air", "menebang pohon di lereng", "membuang limbah ke sungai"], "Hutan membantu menyerap air, sementara sungai yang bersih dan tidak tersumbat dapat mengalirkan air."],
        ["Kegiatan ekspor adalah kegiatan...", ["menjual barang ke negara lain", "membeli barang dari negara lain", "menukar barang di dalam rumah", "membuat barang untuk dipakai sendiri"], "Ekspor berarti menjual atau mengirim barang dari dalam negeri ke negara lain."],
        ["Indonesia memiliki banyak suku dan bahasa daerah. Keberagaman itu perlu dijaga dengan...", ["sikap saling menghormati", "permusuhan antardaerah", "memaksakan bahasa sendiri", "menghapus tradisi lokal"], "Saling menghormati membantu masyarakat yang beragam hidup rukun dan bersatu."]
      ],
      6: [
        ["ASEAN adalah organisasi kerja sama negara-negara di kawasan...", ["Asia Tenggara", "Eropa Barat", "Afrika Utara", "Amerika Selatan"], "ASEAN menghimpun negara-negara di kawasan Asia Tenggara untuk bekerja sama."],
        ["Indonesia memiliki tiga daerah waktu, yaitu...", ["WIB, WITA, dan WIT", "WIB, WITA, dan WIS", "WITA, WIT, dan WIL", "WIB, WIS, dan WIT"], "Tiga pembagian waktu Indonesia adalah Waktu Indonesia Barat, Tengah, dan Timur."],
        ["Perpindahan penduduk dari desa ke kota disebut...", ["urbanisasi", "reboisasi", "transmigrasi", "evaporasi"], "Urbanisasi adalah perpindahan penduduk dari desa menuju kota."],
        ["Kegiatan membeli barang dari negara lain disebut...", ["impor", "ekspor", "produksi", "distribusi"], "Impor adalah kegiatan memasukkan atau membeli barang dari negara lain."],
        ["Salah satu tujuan kerja sama antarnegara ASEAN adalah...", ["meningkatkan kesejahteraan dan persahabatan", "menghapus semua budaya daerah", "membatasi pendidikan", "menciptakan perselisihan"], "Kerja sama ASEAN mencakup bidang ekonomi, pendidikan, sosial, dan budaya untuk kepentingan bersama."],
        ["Contoh interaksi sosial yang baik di sekolah adalah...", ["berdiskusi dan saling menghargai", "mengejek teman", "mengabaikan kesepakatan", "memaksakan pendapat"], "Interaksi sosial yang baik ditandai komunikasi, kerja sama, dan saling menghargai."],
        ["Tokoh yang membacakan teks Proklamasi Kemerdekaan Indonesia adalah...", ["Ir. Soekarno", "Ki Hajar Dewantara", "R.A. Kartini", "Jenderal Sudirman"], "Ir. Soekarno membacakan teks Proklamasi Kemerdekaan Indonesia pada 17 Agustus 1945."],
        ["Kegiatan ekonomi yang menghasilkan jasa angkutan adalah...", ["mengantar penumpang dengan bus", "menanam padi", "membuat meja", "menangkap ikan"], "Angkutan menghasilkan jasa berupa layanan pemindahan orang atau barang."],
        ["Pemanfaatan sumber daya alam yang bertanggung jawab dilakukan dengan...", ["menghemat dan menjaga kelestariannya", "mengambil sebanyak-banyaknya", "membuang limbah sembarangan", "merusak habitat"], "Penggunaan yang bijak dan upaya pelestarian membantu sumber daya alam tetap tersedia."],
        ["Contoh sikap menjaga persatuan dalam keberagaman adalah...", ["bekerja sama tanpa membeda-bedakan suku", "memilih teman hanya dari satu daerah", "mengejek adat yang berbeda", "menolak pendapat kelompok lain"], "Bekerja sama tanpa membeda-bedakan membantu menjaga persatuan di tengah keberagaman."]
      ]
    };
    socialStudiesByGrade[grade].forEach(([text, answers, explanation]) => {
      extra.push([`Kelas ${grade}: ${text}`, answers, 0, explanation]);
    });
  }

  if (subject === "bahasa") {
    const questions = [
      ["Kalimat yang menyatakan pertanyaan diakhiri tanda...", ["?", ".", "!", ","], 0],
      ["Kata yang menggambarkan sifat disebut...", ["kata sifat", "kata benda", "kata kerja", "kata bilangan"], 0],
      ["Lawan kata \"besar\" adalah...", ["kecil", "tinggi", "panjang", "lebar"], 0],
      ["Persamaan makna kata disebut...", ["sinonim", "antonim", "imbuhan", "awalan"], 0],
      ["Gagasan utama terdapat pada...", ["kalimat utama", "judul saja", "penutup", "nama penulis"], 0],
      ["Cerita yang dibuat berdasarkan khayalan disebut...", ["fiksi", "berita", "laporan", "biografi"], 0],
      ["Kata kerja menyatakan...", ["perbuatan", "nama", "sifat", "bilangan"], 0],
      ["Alat untuk menulis huruf adalah...", ["pensil", "piring", "gelas", "sepatu"], 0],
      ["Kalimat sapaan harus menggunakan bahasa...", ["sopan", "kasar", "gaul", "asing"], 0],
      ["Nama orang ditulis menggunakan huruf...", ["kapital", "kecil", "angka", "tanda baca"], 0],
      ["Awalan \"me-\" pada kata \"baca\" menjadi...", ["membaca", "menbaca", "mengbaca", "mebaca"], 0],
      ["Teks yang menjelaskan cara membuat sesuatu disebut...", ["prosedur", "puisi", "dongeng", "iklan"], 0],
      ["Kalimat langsung ditandai dengan...", ["tanda petik", "angka", "titik dua", "tanda seru"], 0],
      ["Informasi penting dapat dicari melalui...", ["kata kunci", "gambar saja", "nama buku", "nomor halaman"], 0],
      ["Cerita pengalaman ditulis berdasarkan...", ["kejadian nyata", "khayalan", "ramalan", "lagu"], 0],
      ["Pesan dalam cerita disebut...", ["amanat", "alur", "latar", "judul"], 0],
      ["Kata \"rajin\" adalah lawan dari...", ["malas", "pandai", "cermat", "cepat"], 0],
      ["Tanda baca untuk kalimat perintah adalah...", ["!", "?", ".", ","], 0],
      ["Kalimat yang digunakan untuk memberi tahu disebut...", ["kalimat berita", "kalimat tanya", "kalimat seru", "kalimat perintah"], 0],
      ["Bahasa dalam surat resmi sebaiknya...", ["baku", "kasar", "gaul", "singkat"], 0]
    ];
    questions.forEach(([text, answers, correctIndex]) => extra.push([`Kelas ${grade}: ${text}`, answers, correctIndex]));
  }

  if (subject === "sunda") {
    const prompts = [
      ["Wilujeng énjing hartina...", ["Selamat pagi", "Selamat malam", "Selamat siang", "Selamat tidur"]],
      ["Basa Sunda \"mata\" nyaéta...", ["panon", "irung", "ceuli", "leungeun"]],
      ["Kecap \"kecil\" dina basa Sunda nyaéta...", ["leutik", "gede", "panjang", "luhur"]],
      ["Sato anu sok ngeungukeun disebut...", ["anjing", "kucing", "sapi", "ayam"]],
      ["Basa Sunda \"nulis\" hartina...", ["menulis", "membaca", "berjalan", "berlari"]],
      ["Ucapan menta hampura disebut...", ["punten", "hatur nuhun", "wilujeng", "sami-sami"]],
      ["Sastra Sunda anu wangunna puisi nyaéta...", ["sajak", "warta", "iklan", "surat"]],
      ["Kecap sipat nuduhkeun...", ["sifat", "barang", "tempat", "angka"]],
      ["Kecap panunjuk pikeun tempat anu jauh nyaéta...", ["éta", "ieu", "di", "ka"]],
      ["Wangun paguneman nyaéta...", ["dialog", "cerita", "puisi", "iklan"]],
      ["\"Neda\" sacara hormat hartina...", ["makan", "minum", "tidur", "jalan"]],
      ["Karangan ngeunaan kahirupan disebut...", ["narasi", "iklan", "tabel", "resensi"]],
      ["Pesan dina dongéng disebut...", ["amanat", "judul", "latar", "tokoh"]],
      ["Kecap \"indung\" hartina...", ["ibu", "ayah", "adik", "kakek"]],
      ["Sasatoan anu ngora disebut...", ["anak sato", "indung", "supa", "rumpaka"]],
      ["Ngawih hartina...", ["menyanyi", "menulis", "membaca", "berlari"]],
      ["Tokoh dina dongéng disebut...", ["palaku", "latar", "tema", "amanat"]],
      ["Angka lima dina basa Sunda nyaéta...", ["lima", "dua", "tilu", "opat"]],
      ["Tempat keur diajar nyaéta...", ["sakola", "pasar", "pabrik", "rumah sakit"]],
      ["Basa lemes pikeun \"bapa\" nyaéta...", ["rama", "bapa", "akku", "ruma"]],
    ];
    prompts.forEach(([text, answers], index) => extra.push([`Kelas ${grade}: ${text}`, answers, 0]));
  }

  if (subject === "inggris") {
    const prompts = [
      ["The English word for \"rumah\" is...", ["house", "school", "food", "book"]],
      ["The opposite of \"hot\" is...", ["cold", "big", "fast", "high"]],
      ["The color of banana is...", ["yellow", "blue", "black", "white"]],
      ["We use our eyes to...", ["see", "hear", "eat", "walk"]],
      ["I ... a student.", ["am", "is", "are", "be"]],
      ["She ... in the morning.", ["sleeps", "sleep", "sleeping", "slept"]],
      ["The plural of \"book\" is...", ["books", "bookes", "bookies", "book"]],
      ["Goodbye means...", ["Selamat tinggal", "Selamat datang", "Selamat makan", "Selamat tidur"]],
      ["A cat says...", ["meow", "moo", "woof", "cluck"]],
      ["The first day of the week is...", ["Sunday", "Monday", "Friday", "Saturday"]],
      ["A person who drives a plane is a...", ["pilot", "doctor", "teacher", "cook"]],
      ["The past of \"eat\" is...", ["ate", "eaten", "eating", "eat"]],
      ["A sentence that asks uses...", ["question mark", "comma", "colon", "hyphen"]],
      ["Where do you buy medicine?", ["at a pharmacy", "at a library", "at a zoo", "at a beach"]],
      ["The synonym of \"clever\" is...", ["smart", "lazy", "sad", "slow"]],
      ["Tomorrow means...", ["the future day", "today", "yesterday", "last week"]],
      ["We use \"for\" and \"since\" with...", ["present perfect", "noun", "article", "pronoun"]],
      ["The antonym of \"difficult\" is...", ["easy", "hard", "heavy", "dangerous"]],
      ["An adjective describes a...", ["noun", "place only", "number only", "sentence end"]],
      ["A report text gives...", ["facts", "dreams", "opinions only", "jokes"]]
    ];
    prompts.forEach(([text, answers]) => extra.push([`Kelas ${grade}: ${text}`, answers, 0]));
  }

  if (subject === "seni") {
    const prompts = [
      ["Alat untuk menggambar adalah...", ["pensil", "sendok", "kursi", "tas"]],
      ["Warna merah termasuk warna...", ["primer", "abu-abu", "cokelat", "putih"]],
      ["Alat musik ritmis dimainkan dengan...", ["dipukul", "ditiup", "digambar", "ditulis"]],
      ["Patung adalah karya seni...", ["tiga dimensi", "dua dimensi", "tulisan", "musik"]],
      ["Gerakan tari dilakukan dengan...", ["tubuh", "angka", "rumus", "dokumen"]],
      ["Warna campuran biru dan kuning adalah...", ["hijau", "oranye", "ungu", "merah"]],
      ["Kolase dibuat dengan teknik...", ["menempel", "mencetak", "membakar", "membelah"]],
      ["Alat musik melodis menghasilkan...", ["nada", "hitungan", "gambar", "ruang"]],
      ["Angklung berasal dari...", ["Jawa Barat", "Papua", "Maluku", "Bali"]],
      ["Ornamen adalah...", ["motif hias", "alat masak", "buku", "dokumen"]],
      ["Tari tradisional diwariskan secara...", ["turun-temurun", "acakan", "bulanan", "darurat"]],
      ["Teknik mencetak gambar disebut...", ["grafis", "menyulam", "menjahit", "memahat"]],
      ["Nada tinggi dan rendah termasuk unsur...", ["musik", "matematika", "pakaian", "makanan"]],
      ["Properti tari adalah...", ["alat pendukung tari", "alat tulis", "alat dapur", "alat olahraga"]],
      ["Poster dibuat untuk...", ["mempromosikan", "menghitung", "menimbang", "memasak"]],
      ["Kegiatan menilai karya seni disebut...", ["apresiasi", "produksi", "pembelian", "penghapusan"]],
      ["Teknik membuat bayangan pada gambar disebut...", ["arsir", "kolase", "tempel", "lipat"]],
      ["Bahan lunak untuk patung adalah...", ["tanah liat", "besi", "batu keras", "kaca"]],
      ["Warna yang memberi kesan gelap disebut...", ["gelap", "cerah", "transparan", "putih"]],
      ["Gerak utama dalam tari disebut...", ["gerak tari", "gerak listrik", "gerak mesin", "gerak roda"]]
    ];
    prompts.forEach(([text, answers]) => extra.push([`Kelas ${grade}: ${text}`, answers, 0]));
  }

  if (subject === "agama") {
    const prompts = [
      ["Kitab suci umat Islam adalah...", ["Al-Qur'an", "Injil", "Tripitaka", "Weda"]],
      ["Rukun Islam berjumlah...", ["lima", "empat", "tiga", "dua"]],
      ["Tempat ibadah umat Islam adalah...", ["masjid", "gereja", "pura", "vihara"]],
      ["Rukun iman berjumlah...", ["enam", "lima", "empat", "tiga"]],
      ["Salat wajib dilakukan sehari semalam...", ["lima kali", "dua kali", "tiga kali", "sepuluh kali"]],
      ["Al-Qur'an ditulis dengan huruf...", ["Arab", "Latin", "Jawa", "Tionghoa"]],
      ["Nabi terakhir adalah...", ["Muhammad SAW", "Isa AS", "Musa AS", "Nuh AS"]],
      ["Puasa Ramadan merupakan rukun...", ["Islam", "iman", "negara", "adat"]],
      ["Malaikat penerima wahyu adalah...", ["Jibril", "Mikail", "Izrail", "Israfil"]],
      ["Hari raya setelah puasa disebut...", ["Idul Fitri", "Natal", "Waisak", "Nyepi"]],
      ["Zakat berfungsi untuk...", ["membersihkan harta", "menambah dosa", "menghapus sekolah", "mengurangi nilai"]],
      ["Sifat jujur termasuk...", ["akhlak terpuji", "akhlak tercela", "larangan", "permainan"]],
      ["Asmaul Husna adalah nama-nama...", ["Allah", "nabi", "sahabat", "orang tua"]],
      ["Malaikat pencatat amal adalah...", ["Raqib dan Atid", "Jibril dan Mikail", "Israfil dan Izrail", "Ridwan dan Malik"]],
      ["Doa memohon keselamatan dilakukan kepada...", ["Allah", "manusia", "barang", "binatang"]],
      ["Shalat Jumat untuk umat Islam dilaksanakan pada hari...", ["Jumat", "Senin", "Sabtu", "Minggu"]],
      ["Kota kelahiran Nabi Muhammad adalah...", ["Mekah", "Madinah", "Jakarta", "Yerusalem"]],
      ["Surah pembuka Al-Qur'an adalah...", ["Al-Fatihah", "Al-Ikhlas", "An-Nas", "Al-Baqarah"]],
      ["Arti amanah adalah...", ["dapat dipercaya", "pemarah", "malas", "pembohong"]],
      ["Haji dilaksanakan di...", ["Mekah", "Madinah", "Surabaya", "Bandung"]]
    ];
    prompts.forEach(([text, answers]) => extra.push([`Kelas ${grade}: ${text}`, answers, 0]));
  }

  if (subject === "pancasila") {
    const prompts = [
      ["Dasar negara Indonesia adalah...", ["Pancasila", "UUD 1945", "Undang-undang", "Peraturan desa"]],
      ["Sila pertama berbunyi...", ["Ketuhanan Yang Maha Esa", "Kemanusiaan", "Persatuan", "Keadilan"]],
      ["Lambang sila kedua adalah...", ["rantai", "bintang", "pohon beringin", "kepala banteng"]],
      ["Gotong royong dilakukan secara...", ["bersama", "sendiri", "diam", "terpisah"]],
      ["Musyawarah bertujuan mencapai...", ["mufakat", "pertengkaran", "kemenangan satu orang", "kemarahan"]],
      ["Menghormati teman adalah contoh sikap...", ["toleransi", "egois", "curang", "kasar"]],
      ["Bendera negara Indonesia berwarna...", ["merah putih", "biru putih", "hijau kuning", "hitam putih"]],
      ["Sila ketiga menekankan...", ["persatuan", "ketuhanan", "kerakyatan", "keadilan"]],
      ["Lambang sila keempat adalah...", ["kepala banteng", "rantai", "padi dan kapas", "bintang"]],
      ["Sila kelima menekankan...", ["keadilan sosial", "ketuhanan", "persatuan", "permusyawaratan"]],
      ["Hak dan kewajiban harus dijalankan secara...", ["seimbang", "sepihak", "diabaikan", "berlebihan"]],
      ["Keputusan musyawarah harus dipatuhi jika sudah...", ["disepakati", "ditolak", "dibatalkan", "dilupakan"]],
      ["Bhinneka Tunggal Ika berarti...", ["berbeda-beda tetapi satu", "terpisah-pisah", "satu suku", "tanpa perbedaan"]],
      ["Contoh sikap adil adalah...", ["tidak membeda-bedakan", "memihak", "mengambil milik orang", "menyalahkan"]],
      ["Pancasila terdiri atas...", ["lima sila", "tiga sila", "empat sila", "dua sila"]],
      ["Kerja bakti mencerminkan nilai...", ["gotong royong", "individualisme", "persaingan", "pemaksaan"]],
      ["Membayar pajak adalah kewajiban...", ["warga negara", "guru saja", "anak saja", "orang asing"]],
      ["Aturan sekolah harus...", ["dipatuhi", "dihancurkan", "diabaikan", "ditukar"]],
      ["Lambang negara Indonesia adalah...", ["Garuda Pancasila", "Burung Merpati", "Harimau", "Naga"]],
      ["Pancasila berlaku untuk...", ["seluruh rakyat Indonesia", "sekelompok orang", "anak sekolah saja", "negara lain"]]
    ];
    prompts.forEach(([text, answers]) => extra.push([`Kelas ${grade}: ${text}`, answers, 0]));
  }

  if (subject === "pjok") {
    const promptsByGrade = {
      1: [
        ["Gerakan berjalan dan berlari termasuk gerak...", "lokomotor", ["nonlokomotor", "manipulatif", "diam"], "Gerak lokomotor memindahkan tubuh dari satu tempat ke tempat lain."],
        ["Saat mendarat setelah melompat, lutut sebaiknya...", "sedikit ditekuk", ["dikunci kaku", "diputar paksa", "dibiarkan saling bertabrakan"], "Mendarat dengan lutut sedikit ditekuk membantu tubuh menerima benturan dengan lebih aman."],
        ["Untuk menangkap bola pelan, kita menggunakan...", "mata dan kedua tangan", ["punggung dan siku", "lutut saja", "kepala saja"], "Mata membantu melihat arah bola dan kedua tangan membantu menangkapnya."],
        ["Agar tidak tersandung saat berlari, tali sepatu harus...", "diikat dengan baik", ["dibiarkan terurai", "dilepas sebelah", "dipegang teman"], "Tali sepatu yang terikat rapi mengurangi risiko tersandung."],
        ["Saat guru memberi aba-aba berhenti, kita harus...", "berhenti dengan tertib", ["terus berlari", "mendorong teman", "bersembunyi"], "Mengikuti aba-aba guru menjaga kegiatan olahraga tetap aman dan tertib."],
        ["Peregangan ringan dilakukan dengan gerakan yang...", "perlahan dan nyaman", ["memantul kuat", "dipaksa sampai sakit", "terburu-buru"], "Peregangan dilakukan perlahan; hentikan jika terasa sakit."],
        ["Saat bersepeda, pelindung kepala yang sebaiknya dipakai adalah...", "helm", ["topi kain tipis", "ikat kepala", "syal"], "Helm membantu melindungi kepala jika terjadi benturan saat bersepeda."],
        ["Baju olahraga yang basah oleh keringat sebaiknya...", "diganti dengan baju bersih", ["dipakai terus sampai esok", "ditaruh di tempat tidur", "dipakai bergantian"], "Mengganti baju berkeringat membantu menjaga tubuh tetap nyaman dan bersih."],
        ["Sarapan yang baik sebelum beraktivitas sebaiknya...", "bergizi dan cukup", ["permen saja", "minuman bersoda saja", "tidak makan sama sekali"], "Sarapan bergizi memberi energi untuk belajar dan bergerak."],
        ["Tidur yang cukup membantu tubuh...", "beristirahat dan pulih", ["selalu merasa lelah", "tidak perlu bergerak", "menjadi haus"], "Saat tidur, tubuh mendapat waktu untuk beristirahat dan memulihkan tenaga."],
        ["Saat bermain bersama, kita perlu menunggu...", "giliran", ["teman pulang", "lapangan kosong selamanya", "orang lain membereskan semua"], "Menunggu giliran membuat permainan terasa adil dan semua anak dapat ikut bermain."],
        ["Ketika bermain bola, kita tidak boleh sengaja melempar bola ke...", "wajah teman", ["lapangan kosong", "arah teman dengan pelan dan aman", "sasaran permainan"], "Melempar bola ke wajah dapat mencederai teman; ikuti aturan permainan."],
        ["Sebelum berlari, pastikan area bermain...", "bebas dari benda yang menghalangi", ["penuh barang berserakan", "berada di jalan raya", "licin dan basah"], "Area yang rapi mengurangi risiko tersandung atau terpeleset."],
        ["Saat cuaca panas, kita sebaiknya beristirahat di tempat...", "teduh", ["di tengah jalan", "paling panas", "tanpa air"], "Berteduh dan minum air membantu tubuh tetap nyaman saat cuaca panas."],
        ["Gerakan menendang bola dilakukan menggunakan...", "kaki", ["telinga", "siku", "bahu"], "Kaki digunakan untuk menendang bola dalam permainan sederhana."],
        ["Jika mulai merasa sangat lelah, kita sebaiknya...", "beristirahat dan memberi tahu guru", ["memaksa diri berlari", "menahan napas", "minum sambil berlari cepat"], "Beristirahat saat lelah membantu mencegah tubuh terlalu dipaksakan."],
        ["Setelah berlari ringan, pendinginan dapat dilakukan dengan...", "berjalan perlahan", ["langsung berlari lebih cepat", "melompat tanpa henti", "duduk mendadak di lintasan"], "Berjalan perlahan membantu tubuh kembali tenang setelah bergerak."],
        ["Setelah memakai alat olahraga, kita sebaiknya...", "mengembalikannya ke tempat semula", ["melemparkannya", "meninggalkannya di jalan", "menyembunyikannya"], "Mengembalikan alat menjaga area bermain tetap rapi dan alat mudah ditemukan."],
        ["Sebelum minum dari botol setelah bermain, pastikan botol itu...", "milik sendiri dan bersih", ["milik siapa saja", "jatuh di lantai", "dipakai bergantian tanpa dibersihkan"], "Menggunakan botol bersih milik sendiri membantu menjaga kebersihan."],
        ["Saat melakukan gerakan olahraga, kita perlu mendengarkan...", "petunjuk guru", ["teriakan yang mengganggu", "teman yang menyuruh melanggar aturan", "suara kendaraan di jalan"], "Petunjuk guru membantu kita melakukan gerakan dengan tertib dan aman."]
      ],
      2: [
        ["Berjalan, berlari, dan melompat adalah contoh gerak...", "lokomotor", ["nonlokomotor", "diam", "menulis"], "Gerak lokomotor membuat tubuh berpindah tempat."],
        ["Membungkuk dan mengayun lengan di tempat termasuk gerak...", "nonlokomotor", ["lokomotor", "melempar", "berlari"], "Gerak nonlokomotor dilakukan tanpa berpindah tempat."],
        ["Melempar, menangkap, atau menendang bola termasuk gerak...", "manipulatif", ["tidur", "diam", "membaca"], "Gerak manipulatif melibatkan pengendalian benda, misalnya bola."],
        ["Lompatan yang aman dimulai dengan...", "melihat ruang kosong di depan", ["menutup mata", "mendorong teman", "melompat ke arah jalan"], "Memastikan ruang kosong membantu kita mendarat tanpa menabrak orang atau benda."],
        ["Saat berlari dalam permainan, kita harus menjaga...", "jarak agar tidak bertabrakan", ["mata tertutup", "tangan mendorong teman", "arah menuju jalan"], "Menjaga jarak memberi ruang bergerak dan mengurangi risiko bertabrakan."],
        ["Ketika melempar bola kepada teman, arahkan bola ke...", "ruang yang aman dan mudah dijangkau", ["wajah teman", "jalan raya", "jendela kaca"], "Lemparan yang terkendali ke arah aman membuat latihan menangkap lebih baik."],
        ["Dalam permainan sederhana, aturan dibuat agar permainan...", "aman dan tertib", ["selalu dimenangkan satu orang", "membuat teman bertengkar", "tidak memiliki giliran"], "Aturan membantu semua pemain memahami cara bermain yang aman dan adil."],
        ["Jika teman terjatuh saat bermain, tindakan baik adalah...", "memanggil guru dan menanyakan keadaannya", ["menertawakan", "meninggalkannya", "menyuruhnya langsung berlari"], "Guru dapat memeriksa keadaan teman dan memberikan bantuan yang sesuai."],
        ["Sebelum olahraga, tubuh disiapkan dengan...", "pemanasan ringan", ["langsung melakukan gerakan tersulit", "tidak bergerak sama sekali", "makan berlebihan"], "Pemanasan ringan menyiapkan tubuh sebelum kegiatan yang lebih aktif."],
        ["Setelah olahraga, kita dapat menenangkan tubuh dengan...", "pendinginan dan mengatur napas", ["berteriak terus", "berlari lebih kencang", "menahan napas"], "Pendinginan dan napas teratur membantu tubuh pulih secara bertahap."],
        ["Saat berolahraga, minum air putih membantu...", "mengganti cairan tubuh", ["menghilangkan kebutuhan istirahat", "membuat tubuh tidak berkeringat", "menggantikan semua makanan"], "Tubuh kehilangan cairan melalui keringat, sehingga air putih penting diminum."],
        ["Bekal yang lebih baik untuk membantu tubuh aktif adalah...", "buah dan makanan bergizi", ["permen saja", "keripik saja", "minuman manis saja"], "Buah dan makanan beragam memberi zat gizi yang dibutuhkan tubuh."],
        ["Sepatu yang sesuai untuk kegiatan lari sebaiknya...", "nyaman dan terikat rapi", ["longgar sampai mudah lepas", "licin di bagian bawah", "dipakai tanpa ukuran yang sesuai"], "Sepatu nyaman yang terikat rapi membantu kaki bergerak lebih aman."],
        ["Jika merasa pusing ketika bermain, kita perlu...", "berhenti, duduk di tempat aman, dan memberi tahu guru", ["terus berlari", "bersembunyi", "menahan rasa pusing"], "Berhenti dan memberi tahu guru memungkinkan kita beristirahat dan mendapat bantuan."],
        ["Melempar bola bergantian dengan pasangan melatih...", "kerja sama dan koordinasi", ["tidur", "membaca cepat", "berdiam diri"], "Latihan berpasangan melatih koordinasi gerak dan kerja sama."],
        ["Gerakan meregangkan tangan dan kaki sebaiknya dilakukan...", "perlahan tanpa memaksa", ["sampai terasa sakit", "dengan sentakan keras", "sambil mendorong teman"], "Peregangan yang lembut membantu tubuh bergerak nyaman tanpa memaksakan sendi."],
        ["Menaati aba-aba peluit saat permainan menunjukkan sikap...", "tertib", ["curang", "tidak peduli", "suka mengganggu"], "Aba-aba membantu pemain mengikuti aturan dan menjaga keselamatan."],
        ["Jika kalah dalam permainan, sikap yang baik adalah...", "menerima hasil dan tetap menghargai teman", ["marah dan merusak alat", "menuduh teman curang tanpa alasan", "berhenti menghormati lawan"], "Sportivitas berarti menerima hasil permainan dan tetap menghormati semua pemain."],
        ["Setelah bermain di luar, pakaian dan badan yang kotor sebaiknya...", "dibersihkan", ["dibiarkan kotor berhari-hari", "dipakai tidur", "dipinjamkan ke teman"], "Membersihkan badan dan pakaian setelah bermain menjaga kebersihan diri."],
        ["Aktivitas fisik yang dilakukan teratur membantu tubuh...", "lebih sehat dan bugar", ["selalu lemas", "tidak membutuhkan tidur", "bebas dari semua penyakit"], "Bergerak aktif secara teratur membantu menjaga kebugaran, bersama makan dan istirahat yang baik."]
      ],
      3: [
        ["Urutan berlari menuju bola lalu menendangnya menggabungkan gerak...", "lokomotor dan manipulatif", ["diam dan tidur", "menulis dan membaca", "nonlokomotor saja"], "Berlari memindahkan tubuh (lokomotor), sedangkan menendang mengendalikan bola (manipulatif)."],
        ["Kemampuan menggerakkan tubuh dengan lentur disebut...", "kelenturan", ["daya ingat", "ketepatan membaca", "pendengaran"], "Kelenturan adalah kemampuan sendi dan otot bergerak dengan jangkauan yang baik."],
        ["Melempar bola ke sasaran terutama melatih koordinasi mata dan...", "tangan", ["telinga", "rambut", "gigi"], "Mata melihat sasaran dan tangan mengarahkan lemparan, sehingga keduanya bekerja bersama."],
        ["Berdiri dengan satu kaki tanpa mudah jatuh melatih...", "keseimbangan", ["daya tahan membaca", "kecepatan menulis", "kekuatan suara"], "Keseimbangan membantu tubuh mempertahankan posisi agar tidak mudah jatuh."],
        ["Berjalan cepat dalam waktu beberapa menit dapat melatih...", "daya tahan", ["warna mata", "kelenturan jari", "kemampuan menyanyi"], "Aktivitas berkelanjutan seperti berjalan cepat melatih daya tahan tubuh."],
        ["Jantung terasa berdetak lebih cepat setelah berlari karena...", "tubuh bekerja lebih aktif", ["tubuh sedang tidur", "kita berhenti bergerak", "kita sedang membaca"], "Saat berlari, otot membutuhkan lebih banyak oksigen sehingga jantung memompa darah lebih cepat."],
        ["Pemanasan sebelum permainan sebaiknya dimulai dari gerakan...", "ringan lalu bertahap", ["berat secara mendadak", "yang membuat sakit", "tanpa aturan"], "Memulai dengan gerakan ringan lalu meningkat bertahap menyiapkan tubuh untuk beraktivitas."],
        ["Pendinginan setelah kegiatan aktif membantu tubuh...", "kembali tenang secara bertahap", ["langsung menjadi lebih lelah", "berhenti bernapas", "kehilangan kebutuhan minum"], "Pendinginan menurunkan aktivitas tubuh secara bertahap setelah bergerak."],
        ["Untuk mengganti cairan yang keluar lewat keringat, kita minum...", "air putih", ["minyak", "cat", "air laut"], "Air putih membantu mengganti cairan yang hilang melalui keringat."],
        ["Pola makan seimbang berarti memilih makanan yang...", "beragam dengan porsi sesuai", ["hanya satu jenis setiap hari", "selalu permen", "tidak mengandung air"], "Makanan beragam membantu tubuh memperoleh berbagai zat gizi."],
        ["Saat bermain beregu, mengoper bola kepada teman yang bebas merupakan...", "kerja sama", ["kecurangan", "hukuman", "pemanasan"], "Mengoper bola membantu regu bermain bersama dan memanfaatkan posisi teman."],
        ["Sebelum menggunakan alat olahraga, kita perlu memastikan alat...", "layak dan aman digunakan", ["rusak dan tajam", "basah serta licin", "tersembunyi"], "Memeriksa alat membantu mencegah cedera akibat alat yang rusak atau tidak aman."],
        ["Jika mengalami cedera ringan saat olahraga, kita sebaiknya...", "berhenti dan memberi tahu guru", ["memijat kuat bagian yang sakit", "memaksakan diri bermain", "menyembunyikan cedera"], "Guru dapat membantu menilai keadaan dan menentukan langkah aman berikutnya."],
        ["Mengikuti aturan permainan membantu mencegah...", "tabrakan dan perselisihan", ["kerja sama", "kebugaran", "pemanasan"], "Aturan memberi batas dan cara bermain yang disepakati agar lebih aman."],
        ["Sikap tubuh yang baik saat mengangkat benda ringan adalah...", "menekuk lutut dan menjaga punggung nyaman", ["membungkuk tajam dengan kaki lurus", "memutar badan mendadak", "mengangkat sambil mendorong teman"], "Menekuk lutut dan bergerak terkendali membantu tubuh mengangkat benda dengan lebih aman."],
        ["Menggunakan alat pribadi seperti handuk sendiri membantu menjaga...", "kebersihan", ["kecepatan berlari", "tinggi lompatan", "jumlah pemain"], "Handuk pribadi mengurangi kebiasaan berbagi barang yang menyentuh tubuh."],
        ["Berolahraga di luar ruangan saat cuaca sangat panas sebaiknya disertai...", "istirahat dan minum air yang cukup", ["memakai pakaian sangat tebal", "menahan haus", "berlari tanpa jeda"], "Istirahat dan minum membantu tubuh menghadapi panas dan kehilangan cairan."],
        ["Dalam permainan, memberi kesempatan semua teman ikut bermain menunjukkan...", "sikap adil", ["pilih kasih", "egois", "curang"], "Sikap adil memberi setiap anggota kesempatan berpartisipasi."],
        ["Setelah banyak bergerak, tubuh memerlukan istirahat agar...", "tenaga pulih", ["tidak perlu makan lagi", "tidak perlu bergerak selamanya", "menjadi haus"], "Istirahat memberi tubuh waktu memulihkan tenaga setelah beraktivitas."],
        ["Latihan melempar dan menangkap bola secara bergantian dapat meningkatkan...", "koordinasi gerak", ["kemampuan tidur", "ketajaman pendengaran", "kemampuan mengeja"], "Latihan ini melatih mata dan tangan bekerja bersama serta mengatur waktu gerakan."]
      ],
      4: [
        ["Mengoper bola sepak dengan kaki bagian dalam membantu...", "mengarahkan bola kepada teman", ["menangkap bola dengan tangan", "menghentikan waktu", "melompat lebih tinggi"], "Kaki bagian dalam memberi bidang sentuh yang cukup lebar untuk mengarahkan operan."],
        ["Servis bawah dalam bola voli dilakukan dengan...", "memukul bola dari bawah melewati net", ["menendang bola ke belakang", "menangkap bola lalu berlari", "memukul lantai"], "Servis bawah mengawali permainan dengan memukul bola dari bawah ke arah lapangan lawan."],
        ["Saat menggiring bola basket, pandangan sebaiknya sesekali melihat...", "arah lapangan dan teman", ["lantai saja sepanjang waktu", "sepatu teman", "papan tulis"], "Melihat arah lapangan membantu pemain mengendalikan bola dan mengetahui posisi teman."],
        ["Latihan lari ringan yang berkelanjutan terutama meningkatkan...", "daya tahan jantung dan paru-paru", ["kelenturan jari", "ketepatan menggambar", "kekuatan suara"], "Aktivitas aerobik seperti lari ringan melatih daya tahan jantung dan paru-paru."],
        ["Latihan berdiri dengan satu kaki atau berjalan di garis melatih...", "keseimbangan", ["daya tahan", "kecepatan membaca", "kelenturan suara"], "Keseimbangan menjaga tubuh tetap stabil saat posisi atau pijakan berubah."],
        ["Berpindah arah dengan cepat saat permainan membutuhkan...", "kelincahan", ["tidur yang lama", "ketepatan mengeja", "kekuatan pendengaran"], "Kelincahan adalah kemampuan mengubah arah dan posisi tubuh dengan cepat serta terkendali."],
        ["Latihan kekuatan sebaiknya dilakukan dengan gerakan yang...", "benar dan sesuai kemampuan", ["dipaksakan sampai sakit", "tanpa pemanasan", "sambil menahan napas lama"], "Teknik yang benar dan beban sesuai kemampuan membantu latihan lebih aman."],
        ["Peregangan untuk melatih kelenturan dilakukan...", "perlahan tanpa memantul kuat", ["dengan sentakan keras", "sampai terasa nyeri", "sambil menahan napas"], "Peregangan perlahan mengurangi risiko otot tertarik; rasa sakit bukan tujuan latihan."],
        ["Saat melakukan pemanasan, intensitas gerakan sebaiknya...", "meningkat secara bertahap", ["langsung paling cepat", "selalu maksimal", "tanpa memperhatikan tubuh"], "Peningkatan bertahap memberi tubuh waktu menyesuaikan diri sebelum latihan inti."],
        ["Pendinginan yang baik setelah olahraga dapat berupa...", "jalan pelan dan peregangan ringan", ["sprint mendadak", "langsung berbaring di lapangan", "melompat setinggi mungkin"], "Gerakan ringan membantu denyut jantung dan napas kembali tenang secara bertahap."],
        ["Sebelum bermain, lapangan perlu diperiksa agar...", "tidak ada benda berbahaya", ["semua garis hilang", "bola menjadi lebih besar", "permainan lebih lama"], "Pemeriksaan lapangan membantu menemukan benda yang dapat membuat pemain tersandung atau terluka."],
        ["Jika pergelangan kaki terkilir, tindakan aman pertama adalah...", "berhenti dan segera memberi tahu guru", ["memijat kuat lalu lanjut bermain", "memaksa kaki berlari", "menarik kaki sekuatnya"], "Hentikan aktivitas dan minta bantuan guru; jangan memaksa atau memijat cedera."],
        ["Dalam permainan beregu, keputusan wasit sebaiknya...", "dihormati", ["dibalas dengan marah", "diabaikan setiap saat", "diubah sendiri"], "Menghormati wasit merupakan bagian dari sportivitas dan menjaga permainan tertib."],
        ["Mengoper bola kepada teman yang berada di posisi baik menunjukkan...", "taktik dan kerja sama", ["sikap egois", "pelanggaran selalu", "menghindari permainan"], "Mengamati posisi teman sebelum mengoper membantu regu bekerja lebih efektif."],
        ["Saat berkeringat banyak, kita perlu...", "beristirahat dan minum air", ["menahan haus", "memakai jaket tebal", "berlari tanpa henti"], "Istirahat dan air membantu mengganti cairan tubuh yang hilang."],
        ["Denyut nadi dapat dirasakan dengan lembut di...", "pergelangan tangan", ["ujung rambut", "kuku kaki", "punggung"], "Denyut nadi dapat dirasakan di pergelangan tangan dengan menyentuhnya secara lembut."],
        ["Dalam permainan bulu tangkis, alat untuk memukul kok adalah...", "raket", ["tongkat bisbol", "sarung tangan", "pemukul bola kasti"], "Raket digunakan untuk memukul kok melewati net dalam permainan bulu tangkis."],
        ["Memakai sepatu olahraga yang sesuai membantu...", "melindungi kaki dan memberi pijakan", ["membuat lapangan licin", "menghilangkan kebutuhan pemanasan", "mengganti aturan permainan"], "Sepatu yang sesuai membantu kaki berpijak lebih nyaman dan stabil."],
        ["Makanan sebelum aktivitas fisik sebaiknya...", "cukup dan tidak berlebihan", ["sangat banyak tepat sebelum berlari", "hanya permen", "tidak pernah makan"], "Porsi yang cukup memberi energi tanpa membuat tubuh terasa terlalu penuh saat bergerak."],
        ["Memberi dukungan kepada teman satu tim menunjukkan...", "semangat kebersamaan", ["keinginan mengejek", "sikap curang", "tidak menaati aturan"], "Dukungan positif membangun kerja sama dan suasana bermain yang baik."]
      ],
      5: [
        ["Aktivitas seperti berjalan cepat dalam waktu cukup lama termasuk latihan...", "aerobik", ["diam", "kelenturan jari", "menahan napas"], "Latihan aerobik memakai kelompok otot besar secara berkelanjutan dan melatih daya tahan."],
        ["Latihan seperti squat dengan teknik benar terutama melatih...", "kekuatan otot kaki", ["ketajaman penglihatan", "daya ingat", "kecepatan membaca"], "Squat menggunakan otot kaki dan pinggul untuk menggerakkan tubuh."],
        ["Kemampuan sendi bergerak dengan jangkauan luas disebut...", "kelenturan", ["kelincahan", "daya tahan", "kecepatan"], "Kelenturan berkaitan dengan jangkauan gerak sendi dan otot."],
        ["Kemampuan mengubah arah dengan cepat dan terkendali disebut...", "kelincahan", ["keseimbangan", "daya tahan", "kekuatan"], "Kelincahan diperlukan saat bergerak cepat dan mengubah arah dalam permainan."],
        ["Berdiri stabil pada satu kaki melatih unsur kebugaran...", "keseimbangan", ["daya tahan", "kecepatan", "kekuatan genggaman"], "Keseimbangan membantu mempertahankan posisi tubuh agar tetap stabil."],
        ["Saat latihan di cuaca panas, cara menjaga cairan tubuh adalah...", "minum air dan beristirahat sesuai kebutuhan", ["menghindari minum", "memakai pakaian tebal", "terus berlatih tanpa jeda"], "Minum air dan beristirahat membantu mengganti cairan yang hilang melalui keringat."],
        ["Pemanasan dinamis sebelum latihan menggunakan...", "gerakan aktif dengan jangkauan nyaman", ["duduk diam lama", "sentakan sampai nyeri", "gerakan maksimal mendadak"], "Pemanasan dinamis memakai gerakan terkendali untuk menyiapkan tubuh secara bertahap."],
        ["Pendinginan setelah latihan membantu...", "menurunkan aktivitas tubuh secara bertahap", ["menaikkan intensitas mendadak", "menghindari semua istirahat", "menahan napas"], "Pendinginan membuat napas dan denyut jantung kembali lebih tenang secara perlahan."],
        ["Jika mengalami nyeri tajam ketika latihan, kita sebaiknya...", "berhenti dan memberi tahu guru", ["menambah beban latihan", "menyembunyikan rasa sakit", "memaksa gerakan yang sama"], "Nyeri tajam perlu ditanggapi dengan berhenti dan meminta bantuan orang dewasa."],
        ["Otot biasanya memerlukan waktu istirahat untuk...", "memulihkan diri setelah latihan", ["menghilangkan kebutuhan air", "menghindari semua gerakan", "menambah cedera"], "Waktu pemulihan membantu tubuh menyesuaikan diri setelah aktivitas fisik."],
        ["Tetap jujur meski wasit tidak melihat pelanggaran menunjukkan...", "sportivitas", ["kecurangan", "kelalaian", "kesombongan"], "Sportivitas berarti menaati aturan dan bersikap jujur, bukan hanya saat diawasi."],
        ["Operan menggunakan kaki bagian dalam dalam sepak bola biasanya dipakai untuk...", "mengirim bola dengan terarah", ["menangkap bola dengan tangan", "memukul bola ke atas", "menghentikan waktu"], "Kaki bagian dalam memudahkan pemain mengarahkan operan kepada teman."],
        ["Dalam bola voli, kerja sama tim diperlukan agar pemain dapat...", "mengoper bola dan menyiapkan serangan", ["memegang bola lama-lama", "bermain tanpa aturan", "menghalangi teman sendiri"], "Pemain bekerja sama mengoper dan menyiapkan bola untuk dikembalikan melewati net."],
        ["Dalam bola basket, menggiring bola sambil berpindah tempat disebut...", "dribel", ["servis", "smash", "heading"], "Dribel adalah memantulkan bola ke lantai sambil bergerak dalam permainan bola basket."],
        ["Sebelum latihan, memeriksa kondisi alat membantu...", "mengurangi risiko cedera", ["membuat latihan selalu menang", "menggantikan pemanasan", "menambah jumlah pemain"], "Alat yang layak dan aman mengurangi kemungkinan cedera saat digunakan."],
        ["Mencatat jenis dan lama latihan dapat membantu kita...", "memantau perkembangan latihan", ["menghindari semua aktivitas", "menentukan nilai teman", "mengganti waktu istirahat"], "Catatan sederhana membantu melihat kebiasaan dan perkembangan kebugaran."],
        ["Latihan baru sebaiknya ditambah secara bertahap supaya...", "tubuh sempat menyesuaikan diri", ["tubuh langsung kelelahan", "aturan tidak diperlukan", "pemanasan bisa dihilangkan"], "Peningkatan bertahap memberi tubuh waktu beradaptasi dan membantu latihan lebih aman."],
        ["Duduk terlalu lama sebaiknya diselingi dengan...", "berdiri dan bergerak ringan", ["terus duduk tanpa jeda", "menahan napas", "melewatkan minum"], "Jeda bergerak ringan membantu mengurangi kebiasaan tidak aktif terlalu lama."],
        ["Postur yang baik saat membawa tas adalah...", "membawa dengan nyaman dan tidak terlalu berat", ["membebani satu sisi secara berlebihan", "membungkuk terus", "menarik teman"], "Tas yang tidak terlalu berat dan dibawa dengan nyaman membantu menjaga tubuh."],
        ["Untuk menjaga kebugaran, latihan sebaiknya diimbangi dengan...", "makan bergizi dan istirahat cukup", ["kurang tidur", "melewatkan makan", "latihan tanpa pemulihan"], "Aktivitas, gizi seimbang, dan istirahat bersama-sama mendukung kebugaran."]
      ],
      6: [
        ["Rangkaian beberapa pos latihan yang dilakukan bergantian disebut...", "latihan sirkuit", ["pendinginan", "istirahat pasif", "permainan tebak kata"], "Latihan sirkuit memadukan beberapa gerakan pada pos-pos yang dilakukan bergantian."],
        ["Rencana latihan yang aman sebaiknya dimulai dengan...", "tujuan dan kemampuan yang sesuai", ["beban paling berat", "latihan saat sedang sakit", "meniru semua latihan orang dewasa"], "Tujuan dan kemampuan awal membantu menentukan latihan yang aman dan realistis."],
        ["Denyut nadi biasanya meningkat saat berolahraga karena...", "jantung mengalirkan lebih banyak darah ke tubuh", ["tubuh berhenti bekerja", "paru-paru tidak membutuhkan oksigen", "otot tidak bergerak"], "Saat bergerak, otot membutuhkan lebih banyak oksigen sehingga jantung memompa darah lebih cepat."],
        ["Pemanasan sebelum aktivitas berat bermanfaat untuk...", "menyiapkan tubuh secara bertahap", ["menggantikan latihan inti", "membuat tubuh langsung lelah", "menghilangkan kebutuhan minum"], "Pemanasan menyiapkan otot dan sistem tubuh sebelum aktivitas yang lebih berat."],
        ["Pendinginan dilakukan dengan gerakan ringan agar...", "napas dan denyut nadi turun perlahan", ["denyut nadi meningkat mendadak", "tubuh langsung kembali tidur", "otot dipaksa bekerja lebih keras"], "Gerakan ringan membantu tubuh beralih dari aktivitas tinggi ke keadaan istirahat secara bertahap."],
        ["Jika teman mengalami cedera serius, tindakan paling aman adalah...", "menghentikan permainan dan memanggil guru", ["memindahkannya secara paksa", "memijat kuat bagian cedera", "menyuruhnya berdiri"], "Panggil guru atau petugas kesehatan dan jangan memaksa menggerakkan bagian yang cedera."],
        ["Saat berolahraga dan merasa sangat haus atau lemas, kita perlu...", "berhenti, beristirahat, dan minum air", ["menambah kecepatan", "menahan haus", "melanjutkan tanpa memberi tahu siapa pun"], "Berhenti dan beristirahat membantu tubuh pulih; beri tahu guru jika tetap merasa tidak sehat."],
        ["Berjalan cepat, berenang, dan bersepeda santai dapat melatih...", "daya tahan jantung dan paru-paru", ["kelenturan jari saja", "ketepatan menulis", "keseimbangan suara"], "Aktivitas aerobik yang dilakukan sesuai kemampuan melatih daya tahan jantung dan paru-paru."],
        ["Latihan kekuatan menggunakan berat tubuh sebaiknya dilakukan...", "dengan teknik benar dan pengawasan yang sesuai", ["sampai terasa sakit", "tanpa pemanasan", "dengan beban maksimal"], "Teknik yang benar, beban sesuai kemampuan, dan pengawasan membantu menjaga latihan tetap aman."],
        ["Peregangan yang aman dilakukan sampai terasa...", "tarikan ringan, bukan nyeri", ["sakit tajam", "kebas", "pusing"], "Peregangan seharusnya terasa ringan; hentikan jika timbul nyeri."],
        ["Mengakui kesalahan sendiri saat pertandingan menunjukkan...", "kejujuran dan sportivitas", ["kelemahan", "kecurangan", "sikap tidak peduli"], "Mengakui kesalahan menjaga permainan tetap jujur dan menghormati semua peserta."],
        ["Dalam permainan beregu, memilih mengoper kepada teman yang tidak dijaga merupakan...", "keputusan kerja sama", ["pelanggaran otomatis", "tindakan curang", "cara menghindari aturan"], "Mengamati posisi teman dan lawan membantu memilih operan yang mendukung regu."],
        ["Waktu istirahat di antara latihan diperlukan untuk...", "membantu tubuh memulihkan tenaga", ["menghilangkan semua manfaat latihan", "menghindari minum", "membuat cedera"], "Istirahat memberi waktu bagi tubuh untuk pulih sebelum melakukan aktivitas berikutnya."],
        ["Piring makan yang seimbang sebaiknya berisi...", "beragam makanan bergizi", ["permen dan minuman manis saja", "satu jenis makanan terus-menerus", "makanan tanpa air"], "Makanan beragam membantu memenuhi kebutuhan energi dan zat gizi tubuh."],
        ["Tidur cukup penting bagi anak yang aktif karena membantu...", "pemulihan dan kesiapan beraktivitas", ["menggantikan olahraga sepenuhnya", "menghilangkan kebutuhan makan", "mencegah semua penyakit"], "Tidur memberi tubuh waktu beristirahat dan membantu anak siap beraktivitas kembali."],
        ["Latihan dengan beban berat tanpa arahan orang dewasa sebaiknya...", "dihindari", ["dilakukan setiap hari", "dipercepat", "dilakukan saat cedera"], "Latihan perlu sesuai usia dan kemampuan serta mengikuti arahan guru atau orang dewasa."],
        ["Jika menduga ada patah tulang setelah jatuh, kita harus...", "tidak menggerakkan bagian itu dan segera memanggil bantuan", ["meluruskan paksa", "memijat keras", "melanjutkan pertandingan"], "Cedera serius perlu ditangani orang dewasa atau petugas kesehatan; jangan menggerakkan bagian yang diduga patah."],
        ["Membandingkan catatan latihan dari waktu ke waktu membantu melihat...", "perkembangan diri sendiri", ["siapa teman yang paling lemah", "nilai pelajaran lain", "jumlah penonton"], "Catatan dapat menunjukkan perubahan kemampuan diri tanpa perlu merendahkan orang lain."],
        ["Saat berolahraga di luar ruangan pada cuaca panas, kita perlu...", "memilih waktu dan tempat yang lebih sejuk serta cukup minum", ["memakai pakaian tebal dan menahan haus", "berlatih tanpa istirahat", "menghindari tempat teduh"], "Cuaca panas meningkatkan kehilangan cairan; pilih kondisi yang lebih aman, beristirahat, dan minum."],
        ["Kesehatan tubuh lebih terjaga jika kita menggabungkan...", "aktivitas fisik, gizi seimbang, kebersihan, dan istirahat", ["latihan berat saja", "tidur tanpa bergerak", "makanan manis saja"], "Kesehatan dijaga melalui kebiasaan aktif, makan seimbang, kebersihan, dan istirahat cukup."]
      ]
    };

    promptsByGrade[grade].forEach(([text, correct, distractors, explanation], index) => {
      const [answers, correctIndex] = rotateChoices(correct, distractors, grade + index);
      extra.push([text, answers, correctIndex, explanation]);
    });
  }

  return extra.slice(0, 20);
}

for (const subject of subjects) {
  for (let grade = 1; grade <= 6; grade++) {
    const current = questionBank[subject.id][grade] || [];
    const extras = makeExtraQuestions(subject.id, grade);
    questionBank[subject.id][grade] = [...current, ...extras].slice(0, 25);
  }
}

const gradeGrid = document.getElementById("gradeGrid");
const subjectGrid = document.getElementById("subjectGrid");
const startButton = document.getElementById("startButton");
const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const progressSummary = document.getElementById("progressSummary");
const progressGradeFilter = document.getElementById("progressGradeFilter");
const progressRecordsContainer = document.getElementById("progressRecords");
const progressStatus = document.getElementById("progressStatus");
const progressStorageKey = "petualangan-pintar-progress-v1";
const licensePanel = document.getElementById("licensePanel");
const licenseTitle = document.getElementById("licenseTitle");
const licenseContactLink = document.getElementById("licenseContactLink");
const licenseCodeInput = document.getElementById("licenseCodeInput");
const licenseStatus = document.getElementById("licenseStatus");
const licenseStorageKey = "petualangan-pintar-unlocked-grades-v1";
const simpleLicenseCode = "PETUALANGAN-7K4P-2026";

let selectedGrade = null;
let selectedSubject = null;
let selectedMode = "learn";
let pendingLicenseGrade = null;
let unlockedGrades = loadUnlockedGrades();
let currentQuestion = 0;
let score = 0;
let questions = [];
let locked = false;
let answerHistory = [];
let soundEnabled = true;
let audioContext = null;
let musicTimer = null;
let musicStep = 0;
let activeQuestionSpeech = null;
let progressStorageAvailable = true;
let progressRecordsData = loadProgressData();
const questionSpeechSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

const soundPatterns = {
  select: [[880, 0, 0.09, 0.04, "triangle"], [1320, 0.05, 0.12, 0.025]],
  start: [[523, 0, 0.15, 0.045, "triangle"], [659, 0.1, 0.15, 0.045, "triangle"], [784, 0.2, 0.16, 0.05, "triangle"], [1047, 0.32, 0.35, 0.045], [1319, 0.42, 0.2, 0.018]],
  correct: [[659, 0, 0.13, 0.045, "triangle"], [784, 0.09, 0.13, 0.045, "triangle"], [988, 0.18, 0.16, 0.05, "triangle"], [1319, 0.3, 0.32, 0.045], [523, 0.02, 0.22, 0.018], [659, 0.2, 0.24, 0.018]],
  correctAlt: [[587, 0, 0.13, 0.045, "triangle"], [740, 0.09, 0.13, 0.045, "triangle"], [880, 0.18, 0.16, 0.05, "triangle"], [1175, 0.3, 0.32, 0.045], [587, 0.02, 0.22, 0.018], [740, 0.2, 0.24, 0.018]],
  incorrect: [[392, 0, 0.13, 0.035, "triangle"], [330, 0.1, 0.14, 0.035, "triangle"], [392, 0.22, 0.19, 0.035, "triangle"]],
  continue: [[784, 0, 0.07, 0.03], [1047, 0.07, 0.12, 0.035]],
  result: [[523, 0, 0.14, 0.045, "triangle"], [659, 0.1, 0.14, 0.045, "triangle"], [784, 0.2, 0.14, 0.05, "triangle"], [1047, 0.3, 0.4, 0.05], [523, 0.32, 0.36, 0.02]],
  perfect: [[523, 0, 0.14, 0.05, "triangle"], [659, 0.1, 0.14, 0.05, "triangle"], [784, 0.2, 0.14, 0.05, "triangle"], [1047, 0.3, 0.18, 0.055], [1319, 0.43, 0.18, 0.05], [1568, 0.56, 0.48, 0.055], [784, 0.55, 0.48, 0.02]]
};

const musicMelody = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 988, 784, 659, 587, 523];
const musicBass = [262, null, null, null, 294, null, null, null, 196, null, null, null, 262, null, null, null];

for (let grade = 1; grade <= 6; grade++) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "grade-button";
  button.dataset.grade = String(grade);
  button.innerHTML = `<span class="grade-label">KELAS</span><strong>${grade}</strong>`;
  button.setAttribute("role", "radio");
  button.setAttribute("aria-label", `Kelas ${grade}`);
  button.addEventListener("click", () => {
    if (!isGradeUnlocked(grade)) {
      openLicensePanel(grade);
      return;
    }
    selectGrade(grade, button);
  });
  gradeGrid.appendChild(button);
}
updateGradeAccessButtons();

subjects.forEach((subject) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `subject-button${subject.fullName ? " has-detail" : ""}`;
  button.setAttribute("role", "radio");
  button.setAttribute("aria-label", subject.fullName ? `${subject.name} (${subject.fullName})` : subject.name);
  button.innerHTML = `<span class="subject-icon">${subject.icon}</span><span>${subject.name}</span>${subject.fullName ? `<small class="subject-detail">${subject.fullName}</small>` : ""}`;
  button.addEventListener("click", () => selectSubject(subject.id, button));
  subjectGrid.appendChild(button);
});

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedMode = button.dataset.mode;
    document.querySelectorAll(".mode-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-checked", String(selected));
    });
    playSound("select");
  });
});

function selectGrade(grade, button) {
  playSound("select");
  selectedGrade = grade;
  gradeGrid.querySelectorAll("button").forEach((item) => {
    item.classList.remove("selected");
    item.setAttribute("aria-checked", "false");
  });
  button.classList.add("selected");
  button.setAttribute("aria-checked", "true");
  updateStartButton();
}

function selectSubject(subject, button) {
  playSound("select");
  selectedSubject = subject;
  subjectGrid.querySelectorAll("button").forEach((item) => {
    item.classList.remove("selected");
    item.setAttribute("aria-checked", "false");
  });
  button.classList.add("selected");
  button.setAttribute("aria-checked", "true");
  updateStartButton();
}

function updateStartButton() {
  startButton.disabled = !(selectedGrade && selectedSubject);
}

function loadUnlockedGrades() {
  let serialized;
  try {
    serialized = window.localStorage.getItem(licenseStorageKey);
  } catch (error) {
    console.error("Status lisensi kelas tidak dapat dibaca dari browser.", error);
    licenseStatus.textContent = "Penyimpanan browser tidak tersedia; status kelas terbuka tidak dapat disimpan.";
    return [];
  }

  if (!serialized) return [];

  try {
    const savedGrades = JSON.parse(serialized);
    if (Array.isArray(savedGrades) && savedGrades.every((grade) => Number.isInteger(grade) && grade >= 2 && grade <= 6)) {
      return [...new Set(savedGrades)];
    }
    throw new Error("Saved grade license data has an unsupported format.");
  } catch (error) {
    console.error("Status lisensi kelas tersimpan tidak valid.", error);
    licenseStatus.textContent = "Data lisensi tersimpan tidak dapat dibaca. Hubungi pengelola untuk bantuan.";
    return [];
  }
}

function isGradeUnlocked(grade) {
  return grade === 1 || unlockedGrades.includes(grade);
}

function updateGradeAccessButtons() {
  gradeGrid.querySelectorAll(".grade-button").forEach((button) => {
    const grade = Number(button.dataset.grade);
    const locked = !isGradeUnlocked(grade);
    button.classList.toggle("is-locked", locked);
    button.setAttribute("aria-label", locked ? `Kelas ${grade}, terkunci. Pilih untuk meminta lisensi` : `Kelas ${grade}`);
    const lockIcon = button.querySelector(".grade-lock-icon");
    if (locked && !lockIcon) {
      const icon = document.createElement("span");
      icon.className = "grade-lock-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "🔒";
      button.appendChild(icon);
    } else if (!locked && lockIcon) {
      lockIcon.remove();
    }
  });
}

function openLicensePanel(grade) {
  pendingLicenseGrade = grade;
  licenseTitle.textContent = `Buka soal kelas ${grade}`;
  licenseStatus.textContent = "";
  licenseStatus.classList.remove("error", "success");
  licenseCodeInput.value = "";
  const message = encodeURIComponent(`Halo, saya ingin meminta lisensi untuk membuka soal kelas ${grade} pada Petualangan Pintar.`);
  licenseContactLink.href = `https://wa.me/6281212782781?text=${message}`;
  licensePanel.hidden = false;
  licenseCodeInput.focus();
}

function activateClassLicense() {
  if (!pendingLicenseGrade) return;
  if (licenseCodeInput.value.trim().toUpperCase() !== simpleLicenseCode) {
    licenseStatus.textContent = "Kode belum cocok. Periksa kembali atau hubungi pengelola melalui WhatsApp.";
    licenseStatus.classList.add("error");
    return;
  }

  const licensedGrades = [2, 3, 4, 5, 6];
  try {
    window.localStorage.setItem(licenseStorageKey, JSON.stringify(licensedGrades));
  } catch (error) {
    console.error("Lisensi berhasil diperiksa, tetapi statusnya gagal disimpan.", error);
    licenseStatus.textContent = "Lisensi dikenali, tetapi browser gagal menyimpan akses. Periksa pengaturan penyimpanan browser.";
    licenseStatus.classList.add("error");
    return;
  }

  unlockedGrades = licensedGrades;
  updateGradeAccessButtons();
  const gradeToSelect = pendingLicenseGrade;
  pendingLicenseGrade = null;
  licensePanel.hidden = true;
  selectGrade(gradeToSelect, gradeGrid.querySelector(`[data-grade="${gradeToSelect}"]`));
}

function loadProgressData() {
  let serialized;
  try {
    serialized = window.localStorage.getItem(progressStorageKey);
  } catch (error) {
    progressStorageAvailable = false;
    console.error("Rapor Mini tidak dapat membaca penyimpanan browser.", error);
    progressStatus.textContent = "Penyimpanan browser tidak tersedia. Rapor hanya tampil selama halaman ini terbuka.";
    return {};
  }

  if (!serialized) return {};

  let savedData;
  try {
    savedData = JSON.parse(serialized);
  } catch (error) {
    progressStorageAvailable = false;
    console.error("Data Rapor Mini tidak dapat dibaca.", error);
    progressStatus.textContent = "Data Rapor Mini tidak dapat dibaca. Data tersimpan tidak diubah.";
    return {};
  }

  const records = savedData?.records;
  const validShape = savedData?.version === 1
    && records
    && typeof records === "object"
    && !Array.isArray(records);
  const validRecords = validShape && Object.entries(records).every(([key, record]) => {
    const [grade, subjectId, extraPart] = key.split(":");
    const updatedAt = Date.parse(record?.updatedAt);
    return extraPart === undefined
      && /^[1-6]$/.test(grade)
      && subjects.some((subject) => subject.id === subjectId)
      && Number.isInteger(record?.attempts)
      && record.attempts > 0
      && Number.isInteger(record?.bestScore)
      && record.bestScore >= 0
      && record.bestScore <= 100
      && Number.isInteger(record?.lastScore)
      && record.lastScore >= 0
      && record.lastScore <= record.bestScore
      && typeof record.updatedAt === "string"
      && Number.isFinite(updatedAt);
  });

  if (!validRecords) {
    progressStorageAvailable = false;
    const error = new Error("Rapor Mini has an unsupported data format.");
    console.error("Data Rapor Mini tidak sesuai format.", error);
    progressStatus.textContent = "Format data Rapor Mini tidak dikenali. Data tersimpan tidak diubah.";
    return {};
  }

  return records;
}

function renderProgressReport() {
  const records = Object.entries(progressRecordsData).map(([key, record]) => {
    const [grade, subjectId] = key.split(":");
    const subject = subjects.find((item) => item.id === subjectId);
    return { grade: Number(grade), subject, ...record };
  });
  const selectedGradeFilter = progressGradeFilter.value;
  const visibleRecords = records
    .filter((record) => selectedGradeFilter === "all" || record.grade === Number(selectedGradeFilter))
    .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt));
  const totalAttempts = visibleRecords.reduce((total, record) => total + record.attempts, 0);
  const highestScore = visibleRecords.length
    ? Math.max(...visibleRecords.map((record) => record.bestScore))
    : null;

  progressSummary.replaceChildren();
  [
    { label: "Kuis selesai", value: totalAttempts },
    { label: "Mapel dicoba", value: visibleRecords.length },
    { label: "Skor terbaik", value: highestScore === null ? "—" : `${highestScore}%` }
  ].forEach(({ label, value }) => {
    const stat = document.createElement("div");
    stat.className = "progress-stat";
    const statValue = document.createElement("strong");
    statValue.textContent = value;
    const statLabel = document.createElement("span");
    statLabel.textContent = label;
    stat.append(statValue, statLabel);
    progressSummary.appendChild(stat);
  });

  progressRecordsContainer.replaceChildren();
  if (!visibleRecords.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "progress-empty";
    emptyState.textContent = records.length
      ? "Belum ada hasil kuis untuk kelas ini."
      : "Selesaikan kuis pertamamu untuk mengisi rapor mini!";
    progressRecordsContainer.appendChild(emptyState);
    return;
  }

  visibleRecords.forEach((record) => {
    const card = document.createElement("article");
    card.className = "progress-record";
    card.setAttribute("role", "listitem");

    const heading = document.createElement("div");
    heading.className = "progress-record-heading";
    const title = document.createElement("strong");
    title.textContent = `${record.subject.name} · Kelas ${record.grade}`;
    const bestScore = document.createElement("span");
    bestScore.className = "progress-best-score";
    bestScore.textContent = `${record.bestScore}% terbaik`;
    heading.append(title, bestScore);

    const details = document.createElement("p");
    details.textContent = `Percobaan: ${record.attempts} · Nilai terakhir: ${record.lastScore}% · ${new Date(record.updatedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`;

    const meter = document.createElement("div");
    meter.className = "progress-meter";
    meter.setAttribute("role", "progressbar");
    meter.setAttribute("aria-label", `Skor terbaik ${record.subject.name}, kelas ${record.grade}`);
    meter.setAttribute("aria-valuemin", "0");
    meter.setAttribute("aria-valuemax", "100");
    meter.setAttribute("aria-valuenow", String(record.bestScore));
    const meterFill = document.createElement("span");
    meterFill.style.width = `${record.bestScore}%`;
    meter.appendChild(meterFill);

    card.append(heading, details, meter);
    progressRecordsContainer.appendChild(card);
  });
}

function saveCompletedQuiz(percentage) {
  const key = `${selectedGrade}:${selectedSubject}`;
  const previous = progressRecordsData[key] || {
    attempts: 0,
    bestScore: 0,
    lastScore: 0,
    updatedAt: ""
  };
  const nextRecords = {
    ...progressRecordsData,
    [key]: {
      attempts: previous.attempts + 1,
      bestScore: Math.max(previous.bestScore, percentage),
      lastScore: percentage,
      updatedAt: new Date().toISOString()
    }
  };
  progressRecordsData = nextRecords;

  if (progressStorageAvailable) {
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify({ version: 1, records: progressRecordsData }));
      progressStatus.textContent = "Rapor tersimpan otomatis di browser ini dan tidak disinkronkan ke perangkat lain.";
    } catch (error) {
      progressStorageAvailable = false;
      console.error("Rapor Mini tidak dapat disimpan di browser.", error);
      progressStatus.textContent = "Kuis selesai, tetapi rapor gagal disimpan di browser ini.";
    }
  } else {
    progressStatus.textContent = "Rapor hanya tersedia selama halaman ini terbuka karena penyimpanan browser tidak tersedia.";
  }
  renderProgressReport();
}

function showScreen(screen) {
  if (screen !== quizScreen) stopQuestionSpeech();
  [homeScreen, quizScreen, resultScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
  if (screen === quizScreen) startMusic();
  else stopMusic();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  if (!selectedGrade || !selectedSubject) return;
  playSound("start");
  questions = questionBank[selectedSubject][selectedGrade].map(([text, answers, correctIndex, explanation]) => {
    const answerOrder = answers.map((_, index) => index);
    for (let index = answerOrder.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [answerOrder[index], answerOrder[randomIndex]] = [answerOrder[randomIndex], answerOrder[index]];
    }

    return [
      text,
      answerOrder.map((index) => answers[index]),
      answerOrder.indexOf(correctIndex),
      explanation
    ];
  });
  currentQuestion = 0;
  score = 0;
  locked = false;
  answerHistory = [];
  document.getElementById("reviewContainer").hidden = true;
  document.getElementById("reviewButton").setAttribute("aria-expanded", "false");
  document.getElementById("reviewButton").textContent = "📋 Lihat Kunci & Jawabanmu";

  const subject = subjects.find((item) => item.id === selectedSubject);
  document.getElementById("quizSubject").textContent = subject.name;
  document.getElementById("quizGrade").textContent = `Kelas ${selectedGrade}`;
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  stopQuestionSpeech();
  locked = false;
  updateReadQuestionButton();
  const [text, answers, correctIndex] = questions[currentQuestion];
  document.getElementById("speechStatus").textContent = "";
  document.getElementById("speechStatus").hidden = true;
  document.getElementById("answerFeedback").hidden = true;
  document.getElementById("answerFeedback").classList.remove("incorrect");
  document.getElementById("answerFeedback").classList.remove("challenge-pending");
  document.getElementById("questionText").textContent = text;
  document.getElementById("questionCounter").textContent = `${currentQuestion + 1}/${questions.length}`;
  document.getElementById("questionBadge").textContent = "Pilihan Ganda · 25 Soal";
  document.getElementById("progressBar").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  document.getElementById("liveScoreDisplay").hidden = selectedMode === "challenge";
  document.getElementById("liveScore").textContent = `${Math.round((score / questions.length) * 100)}%`;

  const answersGrid = document.getElementById("answersGrid");
  answersGrid.innerHTML = "";
  answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    button.addEventListener("click", () => chooseAnswer(index, correctIndex, button));
    answersGrid.appendChild(button);
  });
}

function chooseAnswer(index, correctIndex, chosenButton) {
  if (locked) return;
  stopQuestionSpeech();
  locked = true;
  updateReadQuestionButton();

  const buttons = document.querySelectorAll(".answer-button");
  buttons.forEach((button) => (button.disabled = true));

  const isCorrect = index === correctIndex;
  if (selectedMode === "learn") {
    playSound(isCorrect ? (currentQuestion % 2 === 0 ? "correct" : "correctAlt") : "incorrect");
    if (isCorrect) {
      chosenButton.classList.add("correct");
    } else {
      chosenButton.classList.add("wrong");
      buttons[correctIndex].classList.add("correct");
    }
  } else {
    playSound("continue");
    chosenButton.classList.add("selected-neutral");
  }
  if (isCorrect) score++;

  const [text, answers, , explanation] = questions[currentQuestion];
  answerHistory.push({
    question: text,
    selectedAnswer: answers[index],
    correctAnswer: answers[correctIndex],
    isCorrect,
    explanation: explanation || createExplanation(text, answers[correctIndex], answers)
  });
  document.getElementById("liveScore").textContent = `${Math.round((score / questions.length) * 100)}%`;
  showAnswerFeedback(isCorrect, correctIndex);
}

function showAnswerFeedback(isCorrect, correctIndex) {
  const [text, answers, , explanation] = questions[currentQuestion];
  const feedback = document.getElementById("answerFeedback");
  const correctAnswer = answers[correctIndex];

  feedback.hidden = false;
  feedback.classList.toggle("incorrect", selectedMode === "learn" && !isCorrect);
  feedback.classList.toggle("challenge-pending", selectedMode === "challenge");
  const isLastQuestion = currentQuestion === questions.length - 1;
  const continueButton = document.getElementById("continueButton");

  if (selectedMode === "challenge") {
    document.getElementById("feedbackIcon").textContent = "📝";
    document.getElementById("feedbackTitle").textContent = "Jawabanmu tersimpan!";
    document.getElementById("feedbackText").textContent = "Kunci jawaban dan pembahasan akan dibuka setelah semua soal selesai.";
    continueButton.textContent = isLastQuestion ? "Lihat Hasil" : "Soal Berikutnya";
  } else {
    document.getElementById("feedbackIcon").textContent = isCorrect ? "✓" : "↻";
    document.getElementById("feedbackTitle").textContent = isCorrect ? "Hebat, jawabanmu benar!" : "Belum tepat, yuk belajar lagi!";
    document.getElementById("feedbackText").textContent =
      `Jawaban yang benar: ${correctAnswer}. ${explanation || createExplanation(text, correctAnswer, answers)}`;
    continueButton.textContent = isLastQuestion ? "Lihat Hasil" : "Lanjutkan";
  }
  continueButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">➜</span>');
  document.getElementById("continueButton").focus();
}

function createMathExplanation(questionText, correctAnswer, answerChoices) {
  const negativeAddition = questionText.match(/hasil dari\s+\((-?\d+)\)\s*([+\-−])\s*(-?\d+)/i);
  if (negativeAddition) {
    const [, left, operator, right] = negativeAddition;
    return `Untuk bilangan negatif, ${left} + ${right} berarti bergerak ${right} langkah dari ${left} pada garis bilangan. Hasilnya ${correctAnswer}.`;
  }

  const fractionOperation = questionText.match(/(\d+)\/(\d+)\s*([+÷])\s*(\d+)\/(\d+)/);
  if (fractionOperation) {
    const [, n1, d1, operator, n2, d2] = fractionOperation;
    if (operator === "÷") {
      return `Untuk membagi pecahan, kalikan pecahan pertama dengan kebalikan pecahan kedua: ${n1}/${d1} × ${d2}/${n2} = ${correctAnswer}.`;
    }
    return `Samakan penyebutnya: ${n1}/${d1} = ${Number(n1) * Number(d2)}/${Number(d1) * Number(d2)} dan ${n2}/${d2} = ${Number(n2) * Number(d1)}/${Number(d2) * Number(d1)}. Setelah dijumlahkan, hasilnya ${correctAnswer}.`;
  }

  const expression = questionText.match(/(?:hasil(?:nya)?(?: dari)?|berapa hasil)\s+(-?\d+(?:\s*[+\-−×x÷]\s*-?\d+)+)/i);
  if (expression) {
    const tokens = expression[1].match(/-?\d+|[+\-−×x÷]/g);
    let result = Number(tokens[0]);
    for (let index = 1; index < tokens.length; index += 2) {
      const next = Number(tokens[index + 1]);
      switch (tokens[index]) {
        case "+": result += next; break;
        case "-":
        case "−": result -= next; break;
        case "×":
        case "x": result *= next; break;
        case "÷": result /= next; break;
      }
    }
    const rounded = Math.round(result);
    if (String(result) === correctAnswer || String(rounded) === correctAnswer) {
      const roundingNote = rounded !== result ? ` Nilainya ${result.toFixed(2)}, dibulatkan menjadi ${rounded}.` : "";
      return `Kerjakan operasi ${expression[1].replace(/[x]/g, "×")} secara berurutan. Hasilnya ${correctAnswer}.${roundingNote}`;
    }
  }

  const operation = questionText.match(/(-?\d+)\s*([+\-−×x÷])\s*(-?\d+)/);
  if (operation) {
    const [, leftText, operator, rightText] = operation;
    const left = Number(leftText);
    const right = Number(rightText);
    const result = {
      "+": left + right,
      "-": left - right,
      "−": left - right,
      "×": left * right,
      x: left * right,
      "÷": left / right
    }[operator];
    if (Number.isFinite(result) && String(result) === correctAnswer) {
      return `Hitung ${left} ${operator} ${right}; hasilnya ${result}.`;
    }
  }

  const speed = questionText.match(/kecepatan\s+(\d+)\s*km\/jam.*?jarak\s+(\d+)\s*km/i);
  if (speed) {
    return `Waktu = jarak ÷ kecepatan = ${speed[2]} ÷ ${speed[1]} = ${correctAnswer} jam.`;
  }

  const rectangle = questionText.match(/luas persegi panjang dengan panjang (\d+) cm dan lebar (\d+) cm/i);
  if (rectangle) {
    return `Luas persegi panjang = panjang × lebar = ${rectangle[1]} × ${rectangle[2]} = ${correctAnswer} cm².`;
  }

  const square = questionText.match(/keliling persegi dengan sisi (\d+) cm/i);
  if (square) {
    return `Persegi mempunyai empat sisi sama panjang. Keliling = 4 × ${square[1]} = ${correctAnswer} cm.`;
  }

  const cube = questionText.match(/volume kubus dengan sisi (\d+) cm/i);
  if (cube) {
    return `Volume kubus = sisi × sisi × sisi = ${cube[1]} × ${cube[1]} × ${cube[1]} = ${correctAnswer} cm³.`;
  }

  const circle = questionText.match(/luas lingkaran.*jari-jari (\d+) cm/i);
  if (circle) {
    return `Luas lingkaran = π × r × r. Dengan r = ${circle[1]} cm dan π = 22/7, luasnya ${correctAnswer} cm².`;
  }

  const ratio = questionText.match(/A:B\s*=\s*(\d+):(\d+).*jumlah keduanya (\d+)/i);
  if (ratio) {
    const totalParts = Number(ratio[1]) + Number(ratio[2]);
    return `Jumlah bagian rasio = ${ratio[1]} + ${ratio[2]} = ${totalParts}. Nilai A = ${ratio[1]}/${totalParts} × ${ratio[3]} = ${correctAnswer}.`;
  }

  const conversion = questionText.match(/(\d+)\s*meter sama dengan/i);
  if (conversion) {
    return `Satu meter sama dengan 100 sentimeter. Jadi ${conversion[1]} meter = ${Number(conversion[1]) * 100} cm.`;
  }

  const placeValue = questionText.match(/nilai tempat angka (\d+) pada (\d+)/i);
  if (placeValue) {
    const position = placeValue[2].length - placeValue[2].indexOf(placeValue[1]) - 1;
    const places = ["satuan", "puluhan", "ratusan", "ribuan"];
    return `Pada bilangan ${placeValue[2]}, angka ${placeValue[1]} menempati posisi ${places[position] || "nilai tempat yang sesuai"}.`;
  }

  const greaterNumbers = questionText.match(/angka yang lebih besar/i);
  if (greaterNumbers && answerChoices.length) {
    return `Bandingkan nilai pada pilihan ${answerChoices.join(", ")}. Nilai yang paling besar adalah ${correctAnswer}.`;
  }

  const nextNumber = questionText.match(/setelah angka (\d+)/i);
  if (nextNumber) {
    return `Urutan bilangan bertambah satu-satu. Setelah ${nextNumber[1]} adalah ${Number(nextNumber[1]) + 1}.`;
  }

  const factors = questionText.match(/faktor dari (\d+)/i);
  if (factors) {
    return `Faktor adalah bilangan yang membagi ${factors[1]} tanpa sisa. Daftar faktornya adalah ${correctAnswer}.`;
  }

  const commonMultiple = questionText.match(/KPK dari (\d+) dan (\d+)/i);
  if (commonMultiple) {
    return `KPK adalah kelipatan terkecil yang sama. Kelipatan ${commonMultiple[1]} dan ${commonMultiple[2]} yang pertama kali sama adalah ${correctAnswer}.`;
  }

  const commonFactor = questionText.match(/FPB dari (\d+) dan (\d+)/i);
  if (commonFactor) {
    return `FPB adalah faktor terbesar yang membagi kedua bilangan tanpa sisa. FPB dari ${commonFactor[1]} dan ${commonFactor[2]} adalah ${correctAnswer}.`;
  }

  const sideCount = questionText.match(/jumlah sisi segitiga/i);
  if (sideCount) return "Segitiga memiliki tiga sisi dan tiga sudut.";
  if (/empat sisi sama panjang/i.test(questionText)) return "Persegi memiliki empat sisi yang sama panjang dan empat sudut siku-siku.";
  if (/pecahan setengah/i.test(questionText)) return "Setengah berarti satu dari dua bagian yang sama besar, sehingga ditulis 1/2.";
  if (/senilai dengan/i.test(questionText)) return "Pecahan senilai memiliki nilai yang sama. Pembilang dan penyebut dapat dikalikan dengan bilangan yang sama.";
  if (/sudut siku-siku/i.test(questionText)) return "Sudut siku-siku besarnya tepat 90 derajat.";
  if (/0,75|pecahan biasa/i.test(questionText)) return "0,75 = 75/100. Sederhanakan pembilang dan penyebut dengan 25 sehingga menjadi 3/4.";
  if (/kecepatan/i.test(questionText)) return `Gunakan rumus waktu = jarak ÷ kecepatan. Hasil perhitungan pada soal ini adalah ${correctAnswer} jam.`;
  return `Pembahasan Matematika belum tersedia untuk pertanyaan ini. Kunci jawaban yang benar adalah “${correctAnswer}”.`;
}

function createExplanation(questionText, correctAnswer, answerChoices = []) {
  if (selectedSubject === "matematika") {
    return createMathExplanation(questionText, correctAnswer, answerChoices);
  }

  const explanations = {
    ipa: [
      [/bagian tubuh yang digunakan untuk melihat|alat indra.*melihat/i, "Mata adalah indra penglihatan. Cahaya masuk melalui mata sehingga kita dapat melihat benda."],
      [/makhluk hidup.*tumbuh|ciri makhluk hidup/i, "Makhluk hidup memiliki ciri seperti bernapas, tumbuh, dan berkembang. Batu, meja, dan kursi bukan makhluk hidup."],
      [/sumber cahaya utama.*siang/i, "Matahari adalah sumber cahaya dan panas alami terbesar bagi Bumi pada siang hari."],
      [/hewan yang melahirkan/i, "Kucing termasuk mamalia. Mamalia umumnya melahirkan dan menyusui anaknya."],
      [/hewan pemakan daging|karnivora/i, "Karnivora adalah kelompok hewan yang makanannya terutama berasal dari hewan lain."],
      [/gaya yang membuat benda jatuh/i, "Gaya gravitasi menarik benda menuju permukaan Bumi; karena itu benda yang dilepas akan jatuh."],
      [/benda yang menghantarkan listrik/i, "Konduktor adalah bahan yang dapat menghantarkan arus listrik, misalnya logam seperti tembaga."],
      [/proses pembuatan makanan tumbuhan/i, "Fotosintesis adalah proses tumbuhan membuat makanan dengan bantuan cahaya Matahari, air, dan karbon dioksida."],
      [/energi cahaya matahari berubah menjadi makanan/i, "Tumbuhan menggunakan cahaya matahari untuk fotosintesis, yaitu proses membuat makanan."],
      [/lapisan udara tempat cuaca/i, "Sebagian besar cuaca, seperti awan, hujan, dan angin, terjadi di lapisan atmosfer paling bawah yang disebut troposfer."],
      [/alat untuk mengukur suhu|mengukur suhu/i, "Termometer digunakan untuk mengukur suhu tubuh, benda, atau lingkungan."],
      [/kumpulan bintang dalam tata surya/i, "Galaksi adalah kumpulan sangat besar yang berisi bintang, gas, dan debu. Tata surya kita berada di Galaksi Bima Sakti."],
      [/daur hidup kupu-kupu.*dimulai|daur hidup kupu-kupu yang pertama/i, "Kupu-kupu mengalami metamorfosis: telur, ulat, kepompong, lalu kupu-kupu dewasa."],
      [/bagian mata.*menangkap cahaya/i, "Retina berada di bagian belakang mata dan menerima bayangan cahaya sebelum informasi diteruskan ke otak."],
      [/campuran gula dan air|campuran.*tidak dapat terlihat komponennya/i, "Gula larut merata di dalam air sehingga campurannya tampak seragam. Campuran seperti ini disebut homogen."],
      [/organ mencerna makanan|makanan melewati kerongkongan/i, "Makanan melewati kerongkongan menuju lambung. Di lambung, makanan dicerna lebih lanjut."],
      [/hewan yang hidup di dua alam/i, "Katak dapat hidup di air dan di darat, sehingga disebut hewan amfibi."],
      [/benda yang dapat ditarik magnet/i, "Besi merupakan bahan magnetis yang dapat ditarik magnet."],
      [/air yang dipanaskan/i, "Saat air menerima panas, suhunya naik hingga mencapai titik didih dan berubah menjadi uap."],
      [/energi yang digunakan untuk menyalakan lampu/i, "Lampu menggunakan energi listrik dan mengubahnya menjadi energi cahaya."],
      [/hewan pemakan tumbuhan/i, "Herbivora adalah hewan yang makanannya berupa tumbuhan."],
      [/cuaca ditentukan/i, "Cuaca menggambarkan keadaan udara pada waktu dan tempat tertentu, misalnya cerah, berawan, hujan, atau berangin."],
      [/perubahan energi pada panel surya/i, "Panel surya mengubah energi cahaya Matahari menjadi energi listrik."],
      [/rangka manusia berfungsi/i, "Rangka menopang dan memberi bentuk pada tubuh serta melindungi beberapa organ penting."],
      [/gaya gravitasi/i, "Gravitasi Bumi menarik benda ke arah pusat Bumi, sehingga benda yang dilepas jatuh ke bawah."],
      [/planet terdekat dengan matahari/i, "Merkurius adalah planet yang orbitnya paling dekat dengan Matahari."],
      [/kekurangan vitamin c/i, "Vitamin C membantu menjaga kesehatan jaringan dan gusi. Kekurangannya dapat menyebabkan gusi mudah berdarah dan gejala seperti sariawan."],
      [/mempertahankan spesies agar tidak punah|konservasi/i, "Konservasi melindungi makhluk hidup dan habitatnya agar tetap lestari dan tidak punah."],
      [/arus listrik mengalir/i, "Dalam konvensi rangkaian listrik, arus mengalir dari potensial lebih tinggi ke potensial lebih rendah."],
      [/pencernaan protein dimulai/i, "Pencernaan protein dimulai di lambung, dibantu oleh enzim dan asam lambung."],
      [/gerhana matahari/i, "Gerhana Matahari terjadi saat Bulan berada di antara Matahari dan Bumi sehingga cahaya Matahari tertutup sebagian atau seluruhnya."],
      [/sumber listrik yang dapat diperbarui/i, "Energi air dapat diperbarui secara alami dan dimanfaatkan untuk menghasilkan listrik."],
      [/air menjadi uap|menguap/i, "Menguap adalah perubahan wujud air dari cair menjadi gas karena menerima panas."],
      [/air menjadi es|membeku/i, "Membeku adalah perubahan wujud benda dari cair menjadi padat karena suhu dingin."],
      [/menyerap air|akar/i, "Akar menyerap air dan zat hara dari tanah untuk membantu tumbuhan tumbuh."],
      [/membuat makanan|fotosintesis/i, "Tumbuhan membuat makanan melalui fotosintesis dengan bantuan cahaya matahari."],
      [/bernapas|pernapasan/i, "Organ pernapasan mengambil oksigen yang dibutuhkan tubuh."],
      [/memompa darah|jantung/i, "Jantung memompa darah agar mengalir ke seluruh bagian tubuh."],
      [/gravitasi/i, "Gaya gravitasi menarik benda menuju pusat Bumi."],
      [/porosnya|rotasi/i, "Rotasi adalah gerakan Bumi berputar pada porosnya."],
      [/mengelilingi matahari|revolusi/i, "Revolusi adalah gerakan Bumi mengelilingi Matahari."],
      [/planet tempat kita tinggal|bumi/i, "Bumi adalah planet tempat manusia, hewan, dan tumbuhan hidup."]
    ],
    bahasa: [
      [/huruf pertama dari kata/i, "Huruf pertama adalah huruf yang berada paling awal pada kata. Pada kata “apel”, huruf pertamanya adalah “a”."],
      [/benda untuk menulis|alat untuk menulis huruf/i, "Pensil digunakan untuk menulis dan dapat dihapus jika tulisan perlu diperbaiki."],
      [/kalimat sapaan yang baik|kalimat sapaan harus/i, "Sapaan yang baik memakai kata-kata sopan, misalnya “Selamat pagi”."],
      [/kalimat yang menyatakan pertanyaan.*tanda/i, "Kalimat tanya diakhiri tanda tanya (?) untuk menunjukkan bahwa kalimat tersebut meminta jawaban."],
      [/kata yang menggambarkan sifat/i, "Kata sifat menerangkan sifat atau keadaan benda, orang, maupun tempat."],
      [/cerita yang dibuat berdasarkan khayalan/i, "Cerita fiksi berasal dari khayalan atau rekaan penulis, meskipun dapat terinspirasi dari kehidupan nyata."],
      [/tanda akhir kalimat berita/i, "Kalimat berita menyampaikan informasi dan biasanya diakhiri tanda titik."],
      [/hewan yang berbunyi.*gonggong/i, "Anjing dikenal mengeluarkan suara menggonggong."],
      [/nama orang.*huruf/i, "Huruf kapital digunakan pada awal nama orang, misalnya Budi atau Siti."],
      [/awalan.*baca|imbuhan.*baca|me-.*baca/i, "Awalan meN- berubah bentuk menyesuaikan huruf awal kata. Bentuk baku dari me- + baca adalah membaca."],
      [/teks.*cara membuat|cara membuat sesuatu/i, "Teks prosedur menjelaskan urutan langkah untuk melakukan atau membuat sesuatu."],
      [/kalimat langsung ditandai/i, "Kalimat langsung mengutip ucapan seseorang dan ditandai dengan tanda petik."],
      [/informasi penting.*kata kunci|informasi penting dapat dicari|dicari dengan kata/i, "Kata kunci dan kata tanya membantu menemukan bagian bacaan yang memuat informasi yang dicari."],
      [/cerita pengalaman ditulis/i, "Cerita pengalaman menceritakan kejadian yang benar-benar dialami penulis."],
      [/kata.*rajin.*lawan|antonim|lawan kata/i, "Antonim adalah kata yang maknanya berlawanan. Malas berlawanan dengan rajin."],
      [/tanda baca untuk kalimat perintah/i, "Kalimat perintah dapat diakhiri tanda seru untuk menegaskan perintah atau ajakan."],
      [/kalimat.*memberi tahu/i, "Kalimat berita digunakan untuk menyampaikan informasi atau memberitahukan sesuatu."],
      [/permintaan tolong/i, "Kalimat permintaan tolong disampaikan dengan sopan dan biasanya diakhiri tanda titik."],
      [/membuka pintu/i, "Kunci digunakan untuk membuka atau mengunci pintu."],
      [/tokoh binatang/i, "Dongeng yang tokohnya berupa binatang disebut fabel. Tokoh binatang biasanya digambarkan dapat berbicara seperti manusia."],
      [/tempat dan tanggal surat/i, "Pada penulisan tempat dan tanggal surat, nama tempat diawali huruf kapital dan diikuti koma sebelum tanggal."],
      [/kata dasar dari.*berlari/i, "Kata “berlari” dibentuk dari kata dasar “lari” dengan imbuhan ber-."],
      [/tokoh yang berperan jahat/i, "Antagonis adalah tokoh yang menentang tokoh utama atau menimbulkan konflik dalam cerita."],
      [/majas yang membandingkan/i, "Metafora membandingkan dua hal secara langsung tanpa memakai kata pembanding seperti “seperti”."],
      [/kata.*cantik.*jenis kata/i, "“Cantik” menerangkan sifat atau keadaan seseorang, sehingga termasuk kata sifat."],
      [/cerita yang berdasarkan pengalaman/i, "Cerita pengalaman bersumber dari kejadian yang dialami atau disaksikan, bukan semata-mata khayalan."],
      [/menyampaikan kembali ucapan|kalimat tidak langsung/i, "Kalimat tidak langsung menyampaikan kembali ucapan orang lain tanpa mengutip kata-katanya persis."],
      [/proses terjadinya fenomena/i, "Teks eksplanasi menjelaskan bagaimana atau mengapa suatu fenomena dapat terjadi."],
      [/membujuk pembaca|persuasi/i, "Teks persuasi berisi ajakan atau alasan yang bertujuan meyakinkan pembaca untuk melakukan atau menyetujui sesuatu."],
      [/kata yang dicetak miring|kata.*dia.*termasuk|kata ganti/i, "“Dia” adalah kata ganti orang ketiga tunggal yang menggantikan nama seseorang."],
      [/lawan kata.*proaktif/i, "Pasif berlawanan dengan proaktif: orang pasif cenderung menunggu, sedangkan orang proaktif mengambil inisiatif."],
      [/surat resmi|bahasa.*surat resmi/i, "Surat resmi menggunakan bahasa baku, jelas, dan sopan."],
      [/makna kata.*inovasi/i, "Inovasi adalah gagasan, cara, atau produk baru yang membawa pembaruan atau perbaikan."],
      [/kalimat utama|gagasan utama|ide pokok/i, "Kalimat utama memuat gagasan pokok paragraf. Kalimat lain biasanya menjelaskan atau mendukung gagasan tersebut."],
      [/cerita yang mengandung amanat|menceritakan rangkaian peristiwa/i, "Teks narasi menceritakan rangkaian peristiwa secara berurutan; ceritanya juga dapat menyampaikan amanat."],
      [/antonim|lawan kata/i, "Antonim adalah kata yang memiliki arti berlawanan."],
      [/sinonim|persamaan makna/i, "Sinonim adalah kata-kata yang memiliki arti sama atau hampir sama."],
      [/gagasan utama|ide pokok|pikiran pokok/i, "Gagasan utama adalah inti pembahasan dalam sebuah paragraf."],
      [/kalimat tanya/i, "Kalimat tanya digunakan untuk menanyakan sesuatu dan diakhiri tanda tanya."],
      [/kata kerja/i, "Kata kerja menunjukkan tindakan atau kegiatan yang dilakukan."],
      [/amanat|pesan dalam cerita/i, "Amanat adalah pesan atau pelajaran yang dapat diambil dari sebuah cerita."],
      [/surat resmi/i, "Surat resmi menggunakan bahasa baku dan sopan."]
    ],
    sunda: [
      [/kecap.*ibu.*basa sunda/i, "“Indung” nyaéta basa Sunda pikeun “ibu”."],
      [/sato.*ngonggong|sato.*ngeungukeun/i, "Anjing dina basa Sunda disebut “anjing”; sora anu ngonggong biasana sora anjing."],
      [/basa sunda.*nulis/i, "“Nulis” hartina menulis; kecap ieu nuduhkeun hiji pagawéan."],
      [/tempat keur diajar/i, "“Sakola” nyaéta tempat murid diajar jeung meunang pangajaran."],
      [/ka.*bandung/i, "Kecap “ka” nuduhkeun tujuan atawa arah, sarua jeung kecap “ke” dina basa Indonesia."],
      [/kecap.*meja.*basa sunda/i, "Dina basa Sunda, “méja” hartina tempat pikeun nulis atawa neundeun barang."],
      [/angka dua|angka lima/i, "Angka dua disebut “dua” jeung angka lima disebut “lima” dina basa Sunda."],
      [/sakedap/i, "“Sakedap” hartina sakeudeung atawa sebentar."],
      [/basa sunda.*mata/i, "“Panon” nyaéta basa Sunda pikeun “mata”."],
      [/lawan kata.*gede/i, "“Leutik” hartina kecil, nyaéta lawan kecap “gede” anu hartina besar."],
      [/boga tanduk/i, "Sapi mangrupa sasatoan anu boga tanduk."],
      [/kecap.*nulis|ngawih/i, "“Nulis” hartina menulis, sedengkeun “ngawih” hartina menyanyi."],
      [/bageur|kecap sipat/i, "Kecap sipat dipaké pikeun ngajelaskeun sipat atawa kaayaan, contona “bageur” hartina baik hati."],
      [/basa hormat.*ngomong/i, "“Nyarios” nyaéta kecap lemes pikeun “berbicara”."],
      [/alat.*nuliskeun/i, "Pensil dipaké pikeun nulis."],
      [/kalimah panyarek/i, "Kalimah panyarek atawa kalimah panegas bisa dipungkas ku tanda panyeluk (!)."],
      [/bapa indit ka sawah/i, "“Bapa indit ka sawah” hartina “Ayah pergi ke sawah”."],
      [/kecap.*nuduhkeun tempat/i, "Kecap panunjuk dipaké pikeun nuduhkeun barang atawa tempat, contona “ieu” pikeun yang dekat dan “éta” untuk yang lebih jauh."],
      [/sastra sunda|wangunna puisi/i, "Sajak nyaéta salah sahiji wangun karya sastra anu ditulis dina wangun puisi."],
      [/kecap panunjuk.*tempat.*jauh/i, "“Éta” nuduhkeun barang atawa tempat anu leuwih jauh, sedengkeun “ieu” nuduhkeun anu deukeut."],
      [/wangun paguneman/i, "Paguneman nyaéta obrolan antara dua jalma atawa leuwih; dina tulisan, wangunna disebut dialog."],
      [/neda/i, "“Neda” nyaéta kecap lemes basa Sunda pikeun “makan”."],
      [/karangan ngeunaan kahirupan/i, "Narasi nyaritakeun kajadian atawa lalakon sacara runtuy."],
      [/pesan dina dong[eé]ng/i, "Amanat nyaéta pesen atawa piwuruk anu hayang ditepikeun ku carita."],
      [/amanat dina carita/i, "Amanat nyaéta pesen atawa piwuruk anu hayang ditepikeun ku carita."],
      [/kecap.*indung.*hartina/i, "“Indung” hartina ibu atawa jalma awéwé anu jadi kolot."],
      [/sasatoan anu ngora/i, "Anak sato nyaéta sebutan pikeun hewan yang masih muda."],
      [/tokoh dina dong[eé]ng|ngaran jalma dina carita/i, "Tokoh atawa palaku nyaéta jalma atawa sasatoan anu ngalalakon dina carita."],
      [/sisindiran.*dua bagian/i, "Sisindiran diwangun ku cangkang (bagian bubuka) jeung eusi (bagian anu ngandung maksud)."],
      [/laman utama carita|gagasan utama.*carita/i, "Tema nyaéta gagasan utama anu jadi dasar hiji carita."],
      [/pupuh.*kainditan/i, "Pupuh Mijil kaasup pupuh Sunda anu miboga aturan guru wilangan jeung guru lagu."],
      [/wangun tulisan.*lalakon/i, "Carpon nyaéta carita pondok anu nyaritakeun hiji kajadian atawa lalakon."],
      [/rarakitan.*paparikan.*wawangsalan/i, "Rarakitan, paparikan, jeung wawangsalan nyaéta rupa-rupa wangun sisindiran Sunda."],
      [/leumpang/i, "“Leumpang” hartina berjalan."],
      [/kecap anteuran/i, "Kecap anteuran dipaké pikeun nganteurkeun atawa ngagambarkeun hiji kajadian atawa gerak dina kalimah."],
      [/bahasa lemes.*bapa|basa lemes.*bapa/i, "“Rama” atawa “ramana” dipaké minangka kecap hormat pikeun bapa, gumantung kana susunan kalimah."],
      [/punten|menta hampura/i, "“Punten” dipaké pikeun ménta idin, nyuhunkeun hampura, atawa nyela paguneman kalayan sopan."],
      [/wilujeng énjing/i, "“Wilujeng énjing” hartina “selamat pagi”."],
      [/wilujeng énjing/i, "\"Wilujeng énjing\" adalah ungkapan bahasa Sunda untuk menyapa pada pagi hari."],
      [/basa sunda.*mata/i, "\"Panon\" adalah bahasa Sunda untuk mata."],
      [/kecil.*basa sunda/i, "\"Leutik\" berarti kecil dalam bahasa Sunda."],
      [/punten/i, "\"Punten\" digunakan untuk meminta izin atau menyampaikan permisi dengan sopan."],
      [/neda/i, "\"Neda\" adalah kata bahasa Sunda yang halus untuk makan."]
    ],
    inggris: [
      [/english of.*buku/i, "“Book” adalah kosakata bahasa Inggris untuk “buku”."],
      [/color of the sky/i, "On a clear day, the sky usually appears blue."],
      [/what is.*cat.*indonesian/i, "“Cat” dalam bahasa Indonesia berarti “kucing”."],
      [/one plus two/i, "One plus two equals three: 1 + 2 = 3."],
      [/good morning/i, "“Good morning” adalah sapaan yang digunakan pada pagi hari."],
      [/english word for.*rumah/i, "“House” berarti “rumah” dalam bahasa Indonesia."],
      [/color of banana/i, "A ripe banana is usually yellow."],
      [/use our eyes/i, "We use our eyes to see. Eyes are the organs of sight."],
      [/i \.\.\. a student/i, "The subject “I” is paired with “am” in the simple present: “I am a student.”"],
      [/she \.\.\. in the morning/i, "In the simple present, a verb usually takes -s with he, she, or it: “She sleeps.”"],
      [/goodbye means/i, "“Goodbye” is said when leaving; in Indonesian it means “selamat tinggal”."],
      [/a cat says/i, "“Meow” is the sound commonly associated with a cat."],
      [/first day of the week/i, "In the convention used by this quiz, Sunday is counted as the first day of the week."],
      [/person who drives a plane/i, "A pilot is trained to operate and fly an aircraft."],
      [/past of.*eat/i, "“Ate” is the simple past form of the irregular verb “eat”."],
      [/sentence that asks|question mark/i, "A question sentence ends with a question mark (?)."],
      [/where do you buy medicine|pharmacy/i, "A pharmacy is a shop where medicines are prepared or sold."],
      [/place to buy medicine/i, "A pharmacy is a place where people can buy medicine."],
      [/she \.\.\. to school every day/i, "In the simple present, “she” takes a verb ending in -s: “She goes to school.”"],
      [/person who teaches/i, "A teacher is a person whose job is to teach students."],
      [/compare two things/i, "A comparative form compares two people or things, for example “taller” or “more careful”."],
      [/we use.*i.*as a/i, "“I” is a subject pronoun used by a speaker to refer to themself."],
      [/past tense of.*write/i, "“Wrote” is the simple past form of the irregular verb “write”."],
      [/tomorrow/i, "“Tomorrow” means the day after today."],
      [/for.*since/i, "“For” is used with a duration and “since” with a starting point; both commonly appear with the present perfect."],
      [/synonym/i, "A synonym has the same or a similar meaning; “clever” and “smart” are synonyms."],
      [/antonym|opposite/i, "An antonym has the opposite meaning. For example, “hot” is the opposite of “cold”."],
      [/plural/i, "A plural noun names more than one thing. Many English nouns form the plural by adding -s, as in book/books."],
      [/adjective/i, "An adjective describes a noun, for example “a blue bag” or “a clever student”."],
      [/report text/i, "A report text presents factual information about a subject, often based on observation or research."],
      [/i have lived here/i, "Use “since” with a starting time, such as a year: “I have lived here since 2020.”"],
      [/month after june/i, "The months go in order: May, June, July, August. Therefore, July comes after June."],
      [/place at school/i, "A library is a place at school where students can read or borrow books."],
      [/my brother is a boy/i, "A boy is male; “female” describes a girl or woman."],
      [/there are.*days in a week/i, "A week has seven days."],
      [/name is ana.*nama/i, "“Name” means “nama” in Indonesian."],
      [/animal that says.*moo/i, "“Moo” is the sound commonly associated with a cow."],
      [/hello.*used to/i, "“Hello” is a greeting used when meeting or speaking to someone."],
      [/drives a plane|pilot/i, "A pilot flies an aircraft."],
      [/the past of.*write/i, "“Wrote” is the simple past form of the irregular verb “write”."],
      [/tomorrow is a time/i, "Tomorrow refers to the future—the day after today."],
      [/present perfect/i, "The present perfect is formed with have/has plus a past participle and can describe an experience or a situation continuing to now."],
      [/difficult/i, "“Easy” is the opposite of “difficult”."],
      [/which sentence is in passive/i, "In a passive sentence, the subject receives the action; “Rice is cooked” focuses on the rice."],
      [/a report text usually/i, "A report text describes facts about a class of things or a topic."],
      [/opposite|antonym/i, "Opposite atau antonym berarti kata yang memiliki arti berlawanan."],
      [/plural/i, "Plural digunakan untuk menunjukkan jumlah lebih dari satu."],
      [/past of/i, "Past tense digunakan untuk menceritakan sesuatu yang sudah terjadi."],
      [/adjective/i, "Adjective adalah kata sifat yang menjelaskan noun atau kata benda."],
      [/question/i, "Kalimat pertanyaan dalam bahasa Inggris diakhiri tanda tanya (?)."],
      [/synonym/i, "Synonym adalah kata yang memiliki arti sama atau hampir sama."]
    ],
    seni: [
      [/alat.*mewarnai gambar|alat untuk menggambar/i, "Pensil dapat dipakai untuk membuat garis dan sketsa sebelum gambar diwarnai."],
      [/bentuk matahari/i, "Matahari tampak bulat, sehingga bentuk sederhananya dapat digambar sebagai lingkaran."],
      [/suara binatang/i, "Suara hewan adalah bunyi yang berasal dari alam, bukan bunyi buatan alat musik."],
      [/warna langit/i, "Langit cerah pada siang hari umumnya tampak biru."],
      [/gerakan menari memakai|gerakan tari dilakukan/i, "Tari menyampaikan ekspresi melalui gerakan tubuh, terutama tangan dan kaki."],
      [/warna merah termasuk/i, "Merah termasuk warna primer dalam teori warna dasar yang diajarkan di sekolah."],
      [/alat musik ritmis.*dipukul|alat musik yang dipukul/i, "Alat musik ritmis menjaga irama; contohnya gendang yang dimainkan dengan dipukul."],
      [/alat musik ritmis dimainkan dengan/i, "Alat musik ritmis menjaga ketukan atau irama; alat seperti gendang dimainkan dengan dipukul."],
      [/lagu anak-anak.*dinyanyikan/i, "Lagu anak-anak umumnya memiliki lirik sederhana dan suasana ceria agar mudah dinyanyikan."],
      [/alat musik ritmis tidak memiliki/i, "Alat musik ritmis terutama menjaga irama dan biasanya tidak memainkan rangkaian nada dengan tinggi tetap."],
      [/nada dalam musik menunjukkan/i, "Nada menunjukkan tinggi-rendah bunyi; panjang-pendek bunyi membantu membentuk irama."],
      [/patung.*karya seni|tiga dimensi/i, "Patung adalah karya tiga dimensi karena mempunyai panjang, lebar, dan tinggi."],
      [/warna campuran biru dan kuning/i, "Dalam pencampuran warna pigmen, biru dan kuning menghasilkan warna hijau."],
      [/alat musik melodis|menghasilkan nada/i, "Alat musik melodis dapat memainkan rangkaian nada, seperti rekorder."],
      [/tari tradisional diwariskan/i, "Tari tradisional diteruskan dari generasi ke generasi dan menjadi bagian dari budaya daerah."],
      [/teknik mencetak gambar/i, "Seni grafis menghasilkan gambar melalui proses cetak menggunakan media atau acuan tertentu."],
      [/nada tinggi dan rendah/i, "Tinggi-rendah bunyi atau nada merupakan salah satu unsur dalam musik."],
      [/properti tari/i, "Properti tari adalah benda yang digunakan penari untuk mendukung gerak atau tema tarian."],
      [/poster.*berfungsi|poster dibuat/i, "Poster menyampaikan pesan atau informasi secara singkat dengan tulisan dan gambar agar menarik perhatian."],
      [/menilai karya seni|apresiasi/i, "Apresiasi seni berarti mengamati, memahami, dan memberi penilaian terhadap karya seni."],
      [/membuat bayangan.*gambar|arsir/i, "Arsiran berupa garis-garis yang digunakan untuk memberi kesan gelap-terang dan bayangan."],
      [/bahan lunak.*patung|tanah liat/i, "Tanah liat mudah dibentuk saat lunak sehingga cocok digunakan untuk membuat patung."],
      [/warna.*kesan gelap/i, "Warna gelap memiliki tingkat kecerahan rendah dan dapat memberi kesan bayangan atau kedalaman."],
      [/gerak utama dalam tari/i, "Gerak adalah unsur utama tari; gerak yang ditata menjadi rangkaian untuk menyampaikan ekspresi."],
      [/potongan bahan disebut/i, "Kolase dibuat dengan menempelkan berbagai potongan bahan pada bidang dasar untuk membentuk gambar."],
      [/unsur utama tari/i, "Gerak merupakan unsur utama tari; gerak yang ditata menyampaikan ekspresi atau gagasan."],
      [/karya seni dari bahan tanah liat/i, "Tanah liat dapat dibentuk menjadi karya tiga dimensi, misalnya patung atau gerabah."],
      [/tarian daerah mencerminkan/i, "Tari daerah mencerminkan tradisi, nilai, dan identitas budaya masyarakat setempat."],
      [/karya seni dua dimensi/i, "Karya dua dimensi memiliki panjang dan lebar, tetapi tidak memiliki volume nyata."],
      [/gradasi|gelap ke terang/i, "Gradasi adalah perubahan warna atau tingkat terang secara bertahap."],
      [/motif hias pada kain|ornamen/i, "Ornamen atau motif hias digunakan untuk memperindah permukaan kain atau benda."],
      [/tangga nada mayor/i, "Tangga nada mayor umumnya memberi kesan cerah atau gembira."],
      [/tari.*banyak penari|tari kelompok/i, "Tari kelompok dibawakan oleh beberapa penari yang bergerak bersama atau berformasi."],
      [/wayang/i, "Wayang adalah seni pertunjukan tradisional Indonesia yang menceritakan kisah dengan tokoh wayang."],
      [/angklung/i, "Angklung adalah alat musik tradisional dari Jawa Barat yang dimainkan dengan digoyangkan."]
      ,
      [/warna campuran/i, "Warna sekunder diperoleh dengan mencampurkan dua warna primer."],
      [/tiga dimensi/i, "Karya tiga dimensi memiliki panjang, lebar, dan tinggi sehingga mempunyai volume."],
      [/kolase/i, "Kolase dibuat dengan menempelkan berbagai bahan pada bidang gambar."],
      [/angklung/i, "Angklung adalah alat musik tradisional dari Jawa Barat yang dimainkan dengan digoyangkan."],
      [/ornamen/i, "Ornamen adalah hiasan atau motif yang memperindah suatu karya."]
    ],
    agama: [
      [/ar-rahman/i, "Ar-Rahman berarti Allah Maha Pengasih kepada seluruh makhluk-Nya."],
      [/ar-rahim/i, "Ar-Rahim berarti Allah Maha Penyayang."],
      [/bacaan basmalah|bismillahirrahmanirrahim/i, "Basmalah berbunyi “Bismillahirrahmanirrahim” dan dibaca sebelum memulai kegiatan baik."],
      [/setelah selesai makan|alhamdulillah/i, "“Alhamdulillah” berarti segala puji bagi Allah dan diucapkan sebagai ungkapan syukur."],
      [/berwudu/i, "Wudu adalah bersuci menggunakan air sebelum salat, dengan membasuh anggota wudu sesuai tuntunan."],
      [/rukun iman yang kedua/i, "Rukun iman kedua adalah iman kepada malaikat-malaikat Allah."],
      [/shalat wajib dilaksanakan|salat wajib dilaksanakan/i, "Salat wajib ada lima waktu: Subuh, Zuhur, Asar, Magrib, dan Isya."],
      [/doa sebelum tidur/i, "Doa sebelum tidur dibaca untuk memohon perlindungan Allah sebelum beristirahat."],
      [/membantu orang lain/i, "Membantu orang yang membutuhkan termasuk akhlak terpuji dan bentuk kepedulian kepada sesama."],
      [/hari raya.*ramadan/i, "Idul Fitri dirayakan pada 1 Syawal setelah bulan Ramadan berakhir."],
      [/syahadat tauhid/i, "Syahadat tauhid menyatakan bahwa tidak ada Tuhan yang berhak disembah selain Allah."],
      [/doa sebelum belajar/i, "Doa belajar memohon agar Allah menambahkan ilmu dan memberi pemahaman."],
      [/mengucapkan salam/i, "Salam “Assalamu'alaikum” berisi doa agar orang yang disapa mendapat keselamatan dan rahmat."],
      [/jumlah ayat.*al-fatihah/i, "Surah Al-Fatihah terdiri dari tujuh ayat."],
      [/salat.*pagi|waktu pagi/i, "Salat Subuh dilaksanakan pada waktu fajar sebelum matahari terbit."],
      [/menyucikan diri|menjaga.*kebersihan/i, "Islam mengajarkan umatnya menjaga kebersihan badan, pakaian, dan tempat."],
      [/ayah dan ibu|orang tua/i, "Islam mengajarkan anak untuk menghormati, berbuat baik, dan mendoakan kedua orang tua."],
      [/harakat.*vokal.*a|fathah/i, "Fathah ditulis di atas huruf hijaiyah dan menghasilkan bunyi vokal “a”."],
      [/ibadah haji.*mampu|haji.*mampu/i, "Ibadah haji wajib bagi umat Islam yang mampu secara fisik dan biaya."],
      [/menahan diri.*makan.*minum|puasa/i, "Puasa Ramadan dilakukan dari terbit fajar hingga terbenam Matahari dengan menahan diri dari hal-hal yang membatalkan."],
      [/gelar.*jujur|al-amin/i, "Al-Amin berarti orang yang dapat dipercaya; gelar ini diberikan kepada Nabi Muhammad SAW karena kejujurannya."],
      [/berbuat salah.*teman|meminta maaf/i, "Meminta maaf ketika berbuat salah menunjukkan sikap bertanggung jawab dan akhlak yang baik."],
      [/berzikir/i, "Zikir adalah mengingat Allah, misalnya dengan mengucapkan tasbih, tahmid, atau takbir."],
      [/shalat jenazah|salat jenazah/i, "Salat jenazah adalah salat yang dilakukan umat Islam untuk mendoakan seorang muslim yang meninggal."],
      [/arti ikhlas/i, "Ikhlas berarti melakukan kebaikan dengan niat mengharap ridha Allah, bukan pujian manusia."],
      [/kiamat pasti/i, "Iman kepada hari akhir mengajarkan bahwa kehidupan dunia akan berakhir dan manusia akan dimintai pertanggungjawaban."],
      [/nabi.*bahtera/i, "Nabi Nuh AS membuat bahtera atas perintah Allah untuk menyelamatkan pengikutnya dari banjir besar."],
      [/kota kelahiran/i, "Nabi Muhammad SAW lahir di Kota Mekah."],
      [/surah pembuka|al-fatihah/i, "Surah Al-Fatihah adalah surah pembuka Al-Qur'an dan terdiri dari tujuh ayat."],
      [/ditulis dengan huruf/i, "Al-Qur'an menggunakan huruf Arab."],
      [/hari raya.*puasa|idul fitri/i, "Idul Fitri dirayakan setelah umat Islam menyelesaikan puasa Ramadan."],
      [/malaikat pencatat amal/i, "Malaikat Raqib mencatat amal baik dan Malaikat Atid mencatat amal buruk."],
      [/sebelum makan/i, "Sebelum makan, umat Islam dianjurkan membaca basmalah sebagai doa dan ungkapan syukur."],
      [/doa.*keselamatan|berdoa/i, "Berdoa berarti memohon pertolongan dan bersyukur kepada Allah."],
      [/salat jumat|shalat jumat/i, "Salat Jumat dilaksanakan pada hari Jumat dan menggantikan salat Zuhur bagi laki-laki muslim yang memenuhi syarat."],
      [/tempat ibadah/i, "Masjid adalah tempat umat Islam beribadah dan melaksanakan salat."],
      [/allah menciptakan/i, "Allah adalah pencipta alam semesta beserta seluruh isinya."],
      [/kebersihan/i, "Menjaga kebersihan badan, pakaian, dan lingkungan adalah perilaku baik yang diajarkan dalam Islam."],
      [/sebelum makan/i, "Sebelum makan, umat Islam dianjurkan membaca basmalah sebagai doa dan ungkapan syukur."],
      [/rukun islam/i, "Rukun Islam ada lima. Syahadat adalah rukun yang pertama."],
      [/rukun iman/i, "Rukun iman ada enam: iman kepada Allah, malaikat, kitab, rasul, hari akhir, serta qada dan qadar."],
      [/kitab suci|al-qur'an/i, "Al-Qur'an adalah kitab suci umat Islam yang diturunkan kepada Nabi Muhammad SAW."],
      [/malaikat penerima wahyu/i, "Malaikat Jibril bertugas menyampaikan wahyu dari Allah kepada para nabi dan rasul."],
      [/nabi terakhir|nabi muhammad/i, "Nabi Muhammad SAW adalah nabi dan rasul terakhir."],
      [/salat wajib|salat.*sehari|5 waktu/i, "Salat wajib sehari semalam ada lima waktu: Subuh, Zuhur, Asar, Magrib, dan Isya."],
      [/puasa/i, "Puasa Ramadan dilakukan dengan menahan diri dari hal-hal yang membatalkan sejak fajar hingga matahari terbenam."],
      [/zakat/i, "Zakat adalah kewajiban berbagi sebagian harta kepada orang yang berhak menerimanya."],
      [/masjid/i, "Masjid adalah tempat ibadah umat Islam."],
      [/mekah|haji/i, "Ibadah haji dilaksanakan di Mekah dan diwajibkan bagi umat Islam yang mampu."],
      [/amanah|jujur/i, "Amanah dan jujur berarti dapat dipercaya serta berkata sesuai kenyataan."],
      [/asmaul husna/i, "Asmaul Husna berarti nama-nama Allah yang baik dan indah."]
    ],
    pancasila: [
      [/hak anak di sekolah/i, "Anak memiliki hak di sekolah, misalnya mendapat pelajaran, bimbingan, dan perlindungan."],
      [/perbedaan teman.*perpecahan/i, "Perbedaan suku, agama, atau kebiasaan tidak boleh memecah persatuan; kita perlu saling menghargai."],
      [/perbedaan teman/i, "Perbedaan antarteman perlu dihargai. Sikap saling menghormati menjaga kerukunan dan persatuan."],
      [/keputusan bersama.*diambil melalui/i, "Keputusan bersama sebaiknya dibuat melalui musyawarah agar setiap orang dapat menyampaikan pendapat."],
      [/warga negara yang baik membayar/i, "Membayar pajak merupakan kewajiban warga negara yang membantu membiayai kepentingan umum."],
      [/menghormati guru/i, "Menghormati guru menunjukkan sikap santun dan menghargai orang yang membimbing kita."],
      [/nilai pancasila.*diterapkan/i, "Nilai Pancasila diterapkan dalam kehidupan sehari-hari, di rumah, sekolah, dan masyarakat."],
      [/keputusan bersama.*musyawarah/i, "Musyawarah memberi kesempatan kepada anggota untuk menyampaikan pendapat sebelum keputusan bersama dibuat."],
      [/wilayah nkri/i, "Indonesia adalah negara kepulauan yang wilayahnya terdiri dari banyak pulau."],
      [/cita-cita nasional|pembukaan uud 1945/i, "Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea keempat."],
      [/pelaksanaan hak.*memperhatikan/i, "Saat menggunakan hak, kita tetap menghormati hak orang lain dan menjalankan kewajiban."],
      [/sila pertama.*berbunyi/i, "Bunyi sila pertama Pancasila adalah Ketuhanan Yang Maha Esa."],
      [/teman sedih|menolong/i, "Menghibur dan membantu teman menunjukkan sikap peduli serta menghargai sesama."],
      [/menghormati teman|toleransi/i, "Menghormati teman yang berbeda-beda merupakan sikap toleransi."],
      [/hak dan kewajiban/i, "Hak dan kewajiban perlu dijalankan secara seimbang agar kehidupan bersama berjalan baik."],
      [/contoh sikap adil|tidak membeda/i, "Bersikap adil berarti memperlakukan setiap orang dengan baik tanpa membeda-bedakan."],
      [/membayar pajak/i, "Membayar pajak merupakan salah satu kewajiban warga negara."],
      [/pancasila berlaku/i, "Pancasila menjadi dasar dan pedoman hidup bagi seluruh rakyat Indonesia."],
      [/sila pertama.*berbunyi/i, "Bunyi sila pertama Pancasila adalah Ketuhanan Yang Maha Esa."],
      [/teman sedih|menolong/i, "Menghibur dan membantu teman menunjukkan sikap peduli serta menghargai sesama."],
      [/menghormati teman|toleransi/i, "Menghormati teman yang berbeda-beda merupakan sikap toleransi."],
      [/hak dan kewajiban/i, "Hak dan kewajiban perlu dijalankan secara seimbang agar kehidupan bersama berjalan baik."],
      [/contoh sikap adil|tidak membeda/i, "Bersikap adil berarti memperlakukan setiap orang dengan baik tanpa membeda-bedakan."],
      [/membayar pajak/i, "Membayar pajak merupakan salah satu kewajiban warga negara."],
      [/pancasila berlaku/i, "Pancasila menjadi dasar dan pedoman hidup bagi seluruh rakyat Indonesia."],
      [/lambang sila keempat/i, "Kepala banteng adalah lambang sila keempat Pancasila, yang mengajarkan musyawarah."],
      [/dasar negara|pancasila terdiri/i, "Pancasila adalah dasar negara Indonesia dan terdiri dari lima sila."],
      [/lambang negara|garuda pancasila/i, "Garuda Pancasila adalah lambang negara Indonesia."],
      [/lambang sila pertama|bintang/i, "Bintang melambangkan sila pertama, Ketuhanan Yang Maha Esa."],
      [/sila kedua|rantai/i, "Sila kedua mengajarkan sikap kemanusiaan, saling menghormati, dan membantu sesama. Lambangnya adalah rantai."],
      [/sila ketiga menekankan/i, "Sila ketiga Pancasila berbunyi Persatuan Indonesia."],
      [/pohon beringin/i, "Pohon beringin adalah lambang sila ketiga, Persatuan Indonesia."],
      [/pohon beringin|sila ketiga|persatuan/i, "Pohon beringin melambangkan sila ketiga, Persatuan Indonesia."],
      [/sila keempat|musyawarah|kepala banteng/i, "Sila keempat mengajarkan musyawarah untuk mencapai keputusan bersama."],
      [/sila kelima|padi dan kapas|keadilan/i, "Padi dan kapas melambangkan sila kelima, yaitu keadilan sosial bagi seluruh rakyat Indonesia."],
      [/bhinneka tunggal ika/i, "\"Bhinneka Tunggal Ika\" berarti berbeda-beda tetapi tetap satu."],
      [/gotong royong|kerja bakti/i, "Gotong royong berarti bekerja bersama untuk mencapai tujuan bersama."],
      [/bendera.*indonesia|warna bendera/i, "Bendera Indonesia adalah Merah Putih."],
      [/aturan/i, "Aturan membantu menjaga kehidupan bersama agar tertib, aman, dan nyaman."],
      [/berbeda agama|beribadah|toleransi/i, "Menghormati teman yang berbeda agama merupakan sikap toleransi."]
    ]
  };
  const guide = (explanations[selectedSubject] || []).find(([pattern]) => pattern.test(questionText));
  if (guide) return guide[1];

  const subject = subjects.find((item) => item.id === selectedSubject);
  return `Pembahasan ${subject.name} belum tersedia untuk pertanyaan ini. Kunci jawaban yang benar adalah “${correctAnswer}”.`;
}

function continueQuiz() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    playSound("continue");
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  playSound(score === questions.length ? "perfect" : "result");
  showScreen(resultScreen);
  const percentage = Math.round((score / questions.length) * 100);
  saveCompletedQuiz(percentage);
  const studentName = document.getElementById("studentName").value.trim();
  document.getElementById("scoreValue").textContent = score;
  document.getElementById("totalValue").textContent = questions.length;
  document.getElementById("correctCount").textContent = score;
  document.getElementById("wrongCount").textContent = questions.length - score;
  document.getElementById("resultSubtitle").textContent = studentName
    ? `Hebat, ${studentName}! Kamu sudah menyelesaikan kuis ini.`
    : "Kamu sudah menyelesaikan kuis ini!";
  document.querySelector(".score-ring").style.setProperty("--score", `${percentage}%`);

  let title = "Terus Semangat!";
  let message = "Belajar lagi dan coba untuk hasil yang lebih baik.";
  if (percentage === 100) {
    title = "Sempurna!";
    message = "Wah, semua jawabanmu benar!";
  } else if (percentage >= 80) {
    title = "Hebat sekali!";
    message = "Pertahankan semangat belajarmu!";
  } else if (percentage >= 60) {
    title = "Bagus!";
    message = "Kamu hampir menguasainya.";
  }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMessage").textContent = message;
  renderReview();
  const reviewContainer = document.getElementById("reviewContainer");
  const reviewButton = document.getElementById("reviewButton");
  const autoShowReview = selectedMode === "challenge";
  reviewContainer.hidden = !autoShowReview;
  reviewButton.setAttribute("aria-expanded", String(autoShowReview));
  reviewButton.textContent = autoShowReview ? "🙈 Sembunyikan Ulasan" : "📋 Lihat Kunci & Jawabanmu";
}

function renderReview() {
  const reviewContainer = document.getElementById("reviewContainer");
  reviewContainer.replaceChildren();

  answerHistory.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `review-card ${item.isCorrect ? "correct" : "incorrect"}`;

    const question = document.createElement("p");
    question.className = "review-question";
    question.textContent = `${index + 1}. ${item.question}`;

    const userAnswer = document.createElement("p");
    userAnswer.className = "review-answer";
    userAnswer.textContent = `${item.isCorrect ? "✅" : "❌"} Jawabanmu: ${item.selectedAnswer}`;

    const correctAnswer = document.createElement("p");
    correctAnswer.className = "review-answer review-correct-answer";
    correctAnswer.textContent = `✔️ Jawaban benar: ${item.correctAnswer}`;

    const explanation = document.createElement("p");
    explanation.className = "review-explanation";
    explanation.textContent = `💡 ${item.explanation}`;

    card.append(question, userAnswer, correctAnswer, explanation);
    reviewContainer.appendChild(card);
  });
}

function toggleReview() {
  const reviewContainer = document.getElementById("reviewContainer");
  const reviewButton = document.getElementById("reviewButton");
  const isExpanded = reviewButton.getAttribute("aria-expanded") === "true";
  reviewContainer.hidden = isExpanded;
  reviewButton.setAttribute("aria-expanded", String(!isExpanded));
  reviewButton.textContent = isExpanded ? "📋 Lihat Kunci & Jawabanmu" : "🙈 Sembunyikan Ulasan";
}

function playSound(name) {
  if (!soundEnabled) return;
  const context = getAudioContext();
  if (!context) return;
  const now = audioContext.currentTime;
  soundPatterns[name].forEach(([frequency, offset, duration, volume, type = "sine"]) => {
    playTone(frequency, now + offset, duration, volume, type);
  });
}

function getAudioContext() {
  if (!window.AudioContext) return null;
  if (!audioContext) audioContext = new window.AudioContext();
  if (audioContext.state === "suspended") {
    audioContext.resume().catch((error) => console.warn("Suara tidak dapat diaktifkan:", error));
  }
  return audioContext;
}

function playTone(frequency, startAt, duration, volume, type = "sine") {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(volume, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.02);
}

function startMusic() {
  if (!soundEnabled || musicTimer !== null || !quizScreen.classList.contains("active") || !getAudioContext()) return;
  musicStep = 0;
  playMusicStep();
}

function playMusicStep() {
  if (!soundEnabled || !quizScreen.classList.contains("active")) {
    stopMusic();
    return;
  }

  const context = getAudioContext();
  if (!context) return;
  const index = musicStep % musicMelody.length;
  const startAt = context.currentTime + 0.03;
  playTone(musicMelody[index], startAt, 0.2, 0.025, "triangle");
  playTone(musicMelody[index] * 2, startAt, 0.13, 0.008);
  if (musicBass[index]) playTone(musicBass[index], startAt, 0.36, 0.018);
  musicStep++;
  musicTimer = window.setTimeout(() => {
    musicTimer = null;
    playMusicStep();
  }, 300);
}

function stopMusic() {
  if (musicTimer !== null) {
    window.clearTimeout(musicTimer);
    musicTimer = null;
  }
}

function updateSoundToggles() {
  document.querySelectorAll(".sound-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", String(soundEnabled));
    button.setAttribute("aria-label", soundEnabled ? "Matikan suara dan musik" : "Nyalakan suara dan musik");
    button.querySelector(".sound-icon").textContent = soundEnabled ? "🔊" : "🔇";
    const label = button.querySelector(".sound-label");
    if (label) label.textContent = soundEnabled ? "Suara & musik aktif" : "Suara & musik mati";
  });
  updateReadQuestionButton();
}

function updateReadQuestionButton() {
  const readButton = document.getElementById("readQuestionButton");
  readButton.disabled = !questionSpeechSupported || !soundEnabled || locked;
  readButton.title = !questionSpeechSupported
    ? "Fitur baca soal tidak didukung browser ini."
    : !soundEnabled
      ? "Nyalakan suara untuk mendengarkan soal."
      : locked
        ? "Pembacaan tersedia untuk soal berikutnya."
      : "";
}

function toggleQuestionSpeech() {
  if (!questionSpeechSupported || !soundEnabled || locked || !quizScreen.classList.contains("active")) return;
  if (activeQuestionSpeech) {
    stopQuestionSpeech();
    return;
  }

  const [text, answers] = questions[currentQuestion];
  const choicesText = answers
    .map((answer, index) => `${String.fromCharCode(65 + index)}. ${answer}`)
    .join(". ");
  const utterance = new window.SpeechSynthesisUtterance(`${text}. Pilihan jawaban: ${choicesText}.`);
  utterance.lang = "id-ID";
  utterance.rate = 0.88;
  utterance.pitch = 1.08;
  utterance.volume = 1;

  const indonesianVoice = window.speechSynthesis.getVoices()
    .find((voice) => voice.lang.toLowerCase().startsWith("id"));
  if (indonesianVoice) utterance.voice = indonesianVoice;

  activeQuestionSpeech = utterance;
  stopMusic();
  document.getElementById("readQuestionButton").setAttribute("aria-pressed", "true");
  document.getElementById("readQuestionLabel").textContent = "Hentikan Bacaan";
  document.getElementById("speechStatus").hidden = true;
  utterance.onend = () => finishQuestionSpeech(utterance);
  utterance.onerror = (event) => {
    if (event.error === "interrupted" || event.error === "canceled") {
      finishQuestionSpeech(utterance);
      return;
    }
    finishQuestionSpeech(utterance, "Suara tidak tersedia. Periksa pengaturan suara perangkat.");
  };
  window.speechSynthesis.speak(utterance);
}

function finishQuestionSpeech(utterance, errorMessage = "") {
  if (activeQuestionSpeech !== utterance) return;
  activeQuestionSpeech = null;
  document.getElementById("readQuestionButton").setAttribute("aria-pressed", "false");
  document.getElementById("readQuestionLabel").textContent = "Dengarkan Soal & Pilihan";
  const status = document.getElementById("speechStatus");
  status.textContent = errorMessage;
  status.hidden = !errorMessage;
  if (soundEnabled && quizScreen.classList.contains("active")) startMusic();
}

function stopQuestionSpeech() {
  document.getElementById("speechStatus").hidden = true;
  if (!activeQuestionSpeech) return;
  activeQuestionSpeech = null;
  window.speechSynthesis.cancel();
  document.getElementById("readQuestionButton").setAttribute("aria-pressed", "false");
  document.getElementById("readQuestionLabel").textContent = "Dengarkan Soal & Pilihan";
  document.getElementById("speechStatus").hidden = true;
  if (soundEnabled && quizScreen.classList.contains("active")) {
    window.setTimeout(startMusic, 350);
  }
}

document.querySelectorAll(".sound-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    if (!soundEnabled) stopQuestionSpeech();
    if (soundEnabled) {
      playSound("select");
      if (quizScreen.classList.contains("active")) startMusic();
    } else {
      stopMusic();
    }
    updateSoundToggles();
  });
});

document.getElementById("readQuestionButton").addEventListener("click", toggleQuestionSpeech);
updateSoundToggles();

startButton.addEventListener("click", startQuiz);
document.getElementById("retryButton").addEventListener("click", startQuiz);
document.getElementById("backButton").addEventListener("click", () => showScreen(homeScreen));
document.getElementById("homeButton").addEventListener("click", () => showScreen(homeScreen));
document.getElementById("continueButton").addEventListener("click", continueQuiz);
document.getElementById("reviewButton").addEventListener("click", toggleReview);
progressGradeFilter.addEventListener("change", renderProgressReport);
document.getElementById("activateLicenseButton").addEventListener("click", activateClassLicense);
licenseCodeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") activateClassLicense();
});
document.getElementById("closeLicensePanel").addEventListener("click", () => {
  licensePanel.hidden = true;
  pendingLicenseGrade = null;
});
renderProgressReport();
