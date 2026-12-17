
const langkahPemesanan = [
  {
    nomor: "01",
    judul: "Pilih layanan",
    deskripsi:
      "Kenali layanan atau paket yang Anda butuhkan.",
  },
  {
    nomor: "02",
    judul: "Hubungi via WhatsApp",
    deskripsi:
      "Sampaikan kondisi dan kebutuhan pasien.",
  },
  {
    nomor: "03",
    judul: "Konfirmasi bersama admin",
    deskripsi:
      "Diskusikan jadwal, ketersediaan, dan biaya.",
  },
];

export default function CaraPemesananSection() {
  return (
    <section
      className="section booking-steps-section"
      id="cara-pemesanan"
      aria-labelledby="booking-steps-heading"
    >
      <div className="container">
        <div className="booking-steps-heading">
          <p className="eyebrow">CARA PEMESANAN</p>

          <h2 id="booking-steps-heading">
            Mulai dari percakapan sederhana.
          </h2>
        </div>

        <ol className="booking-steps-grid">
          {langkahPemesanan.map((langkah) => (
            <li
              className="booking-step"
              key={langkah.nomor}
            >
              <span className="booking-step-number">
                {langkah.nomor}
              </span>

              <h3>{langkah.judul}</h3>

              <p>{langkah.deskripsi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
