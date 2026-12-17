
const pendekatanItems = [
  "Pilihan layanan sesuai kebutuhan pasien.",
  "Informasi layanan dan biaya yang jelas.",
  "Jadwal pelayanan dikonfirmasi oleh admin.",
];

export default function PendekatanSection() {
  return (
    <section
      className="section approach-section"
      id="pendekatan"
      aria-labelledby="approach-heading"
    >
      <div className="container approach-layout">
        <div className="approach-content">
          <p className="eyebrow">PENDEKATAN KAMI</p>

          <h2 id="approach-heading">
            Perawatan yang mengerti kebutuhan.
          </h2>

          <p>
            Setiap pasien memiliki kebutuhan yang berbeda.
            Aura Madani Care membantu keluarga mengenali
            pilihan layanan dan mendiskusikan kebutuhan
            perawatan di rumah bersama tim kami.
          </p>
        </div>

        <div className="approach-checklist">
          {pendekatanItems.map((item, index) => (
            <div className="approach-item" key={index}>
              <span
                className="approach-check"
                aria-hidden="true"
              >
                ✓
              </span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
