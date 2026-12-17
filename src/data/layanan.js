export const layanan = [
  // =========================
  // LAYANAN UNGGULAN
  // =========================
  {
    id: "unggulan-01",
    name: "Terapi Keluhan Saraf Kejepit Tanpa Operasi",
    category: "satuan",
    description:
      "Pendampingan terapi untuk keluhan pada area punggung dan saraf melalui pendekatan nonoperatif. Metode dan kelayakan terapi harus ditentukan setelah evaluasi tenaga kesehatan yang kompeten.",
    image: "https://images.pexels.com/photos/5793794/pexels-photo-5793794.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Terapis mendampingi pasien dalam sesi terapi fisik untuk keluhan punggung",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [
      "Memerlukan evaluasi kondisi pasien sebelum terapi",
      "Metode disesuaikan dengan hasil pemeriksaan dan kompetensi tenaga kesehatan",
      "Tidak menjanjikan kesembuhan dan bukan pengganti tindakan medis yang diperlukan",
    ],
    isFeatured: true,
    isOneVisit: false,
    isVisible: true,
    price: 300000,
  },
  {
    id: "unggulan-02",
    name: "Terapi Akupunktur",
    category: "satuan",
    description:
      "Layanan akupunktur yang dilakukan oleh tenaga profesional yang kompeten setelah penilaian kebutuhan dan kondisi pasien.",
    image: "https://images.pexels.com/photos/8313211/pexels-photo-8313211.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Sesi terapi akupunktur oleh praktisi kepada pasien",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [
      "Dilakukan oleh tenaga yang memiliki kompetensi dan kewenangan",
      "Kesesuaian tindakan ditentukan setelah konsultasi dan penilaian kondisi pasien",
    ],
    isFeatured: true,
    isOneVisit: false,
    isVisible: true,
    price: 300000,
  },

  // =========================
  // LAYANAN HOMECARE LAINNYA
  // =========================
  {
    id: "satuan-01",
    name: "Pemeriksaan Tanda Vital",
    category: "satuan",
    description:
      "Pemeriksaan kondisi dasar pasien di rumah, seperti tekanan darah, suhu tubuh, denyut nadi, dan pemeriksaan lain sesuai kebutuhan.",
    image: "https://images.pexels.com/photos/7345474/pexels-photo-7345474.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Tenaga kesehatan memeriksa tekanan darah pasien lanjut usia",
    includes: ["Pemeriksaan tekanan darah", "Pemeriksaan suhu tubuh", "Pemeriksaan denyut nadi"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Hasil pemeriksaan disampaikan kepada pasien atau keluarga"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-02",
    name: "Perawatan Luka",
    category: "satuan",
    description:
      "Perawatan luka dan penggantian balutan di rumah sesuai kondisi luka, instruksi medis, dan kebutuhan pasien.",
    image: "https://images.pexels.com/photos/5721552/pexels-photo-5721552.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Perawatan balutan luka oleh tenaga kesehatan",
    includes: ["Penilaian kondisi luka", "Perawatan luka", "Penggantian balutan sesuai kebutuhan"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Jenis perawatan ditentukan berdasarkan kondisi luka dan kewenangan tenaga kesehatan"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-03",
    name: "Pemasangan Infus",
    category: "satuan",
    description:
      "Layanan pemasangan infus di rumah hanya berdasarkan indikasi dan instruksi medis serta dilakukan tenaga kesehatan yang berwenang.",
    image: "https://images.pexels.com/photos/6129232/pexels-photo-6129232.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Peralatan infus dalam lingkungan perawatan medis",
    includes: ["Konfirmasi instruksi medis", "Tindakan oleh tenaga kesehatan berwenang"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Tidak dilakukan tanpa indikasi dan instruksi medis yang sesuai"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-04",
    name: "Pemberian Injeksi Sesuai Resep",
    category: "satuan",
    description:
      "Pemberian obat melalui injeksi di rumah sesuai resep atau instruksi medis dan kewenangan tenaga kesehatan.",
    image: "https://images.pexels.com/photos/8413219/pexels-photo-8413219.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Tenaga kesehatan memberikan injeksi kepada pasien di lingkungan klinis",
    includes: ["Verifikasi resep atau instruksi medis", "Pemberian injeksi sesuai kewenangan"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Obat disediakan dan diberikan sesuai ketentuan medis yang berlaku"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-05",
    name: "Perawatan Pasca Rawat Inap",
    category: "satuan",
    description:
      "Pendampingan perawatan di rumah setelah pasien kembali dari rumah sakit, mengikuti rencana pulang dan kebutuhan pasien.",
    image: "https://images.pexels.com/photos/6129200/pexels-photo-6129200.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Pasien menjalani masa pemulihan di tempat tidur perawatan",
    includes: ["Pendampingan setelah rawat inap", "Pemantauan kondisi dasar sesuai kebutuhan", "Dukungan aktivitas pemulihan"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Keluarga perlu menyampaikan informasi dan instruksi pulang dari fasilitas kesehatan"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-06",
    name: "Pendampingan Lansia",
    category: "satuan",
    description:
      "Pendampingan lansia di rumah untuk membantu kebutuhan harian dan aktivitas dasar sesuai kondisi serta kebutuhan individu.",
    image: "https://images.pexels.com/photos/29372727/pexels-photo-29372727.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Pendamping membantu lansia beraktivitas di rumah",
    includes: ["Pendampingan aktivitas harian", "Bantuan mobilitas sesuai kebutuhan", "Dukungan kenyamanan lansia"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Ruang lingkup pendampingan dikonfirmasi sebelum pemesanan"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
];

export const layananTampil = layanan.filter((item) => item.isVisible);
export const layananUnggulan = layananTampil.filter((item) => item.isFeatured);
export const layananSatuan = layananTampil.filter((item) => item.category === "satuan" && !item.isFeatured);
export const layananUtama = layananSatuan;
