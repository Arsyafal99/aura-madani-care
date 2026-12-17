export const paket = [
  {
    id: "paket-a",
    name: "Paket A — Perawatan Dasar",
    description:
      "Paket pendampingan perawatan dasar di rumah yang disesuaikan dengan kebutuhan pasien.",
    image: "/images/paket/paket-a.jpg",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [],
    price: 500000,
    isVisible: true,
  },
  {
    id: "paket-b",
    name: "Paket B — Perawatan Luka",
    description:
      "Paket perawatan luka dan pendampingan sesuai kondisi serta kebutuhan pasien di rumah.",
    image: "/images/paket/paket-b.jpg",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [],
    price: 500000,
    isVisible: true,
  },
  {
    id: "paket-c",
    name: "Paket C — Pemulihan Pasien",
    description:
      "Paket pendampingan pemulihan pasien di rumah untuk mendukung proses perawatan sesuai kebutuhan.",
    image: "/images/paket/paket-c.jpg",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [],
    price: 500000,
    isVisible: true,
  },
  {
    id: "paket-d",
    name: "Paket D — Perawatan Berkala",
    description:
      "Paket pendampingan perawatan pasien secara berkala sesuai kebutuhan dan ketentuan pelayanan.",
    image: "/images/paket/paket-d.jpg",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [],
    price: 500000,
    isVisible: true,
  },
];

export const paketTampil = paket.filter(
  (item) => item.isVisible
);