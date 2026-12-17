
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const heroInfo = [
  {
    number: "01",
    text: "Pemesanan minimal H-1",
  },
  {
    number: "02",
    text: "Pelayanan di rumah",
  },
  {
    number: "03",
    text: "Jadwal dikonfirmasi admin",
  },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/29372727/pexels-photo-29372727/free-photo-of-elderly-caregiver-assisting-senior-woman-at-home.jpeg?auto=compress&dpr=1&h=750&w=1260";

export default function Hero() {
  const whatsappUrl = getWhatsAppUrl(
    "Halo Aura Madani Care, saya ingin berkonsultasi mengenai layanan homecare."
  );

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">
            LAYANAN HOMECARE PROFESIONAL
          </p>

          <h1 id="hero-heading">
            Perawatan terbaik,
            <span> lebih dekat dengan rumah.</span>
          </h1>

          <p className="hero-copy">
            Aura Madani Care membantu Anda menemukan
            perawatan di rumah yang hangat, aman, dan
            sesuai kebutuhan keluarga.
          </p>

          <div className="hero-actions">
            <Link href="/layanan" className="btn btn-primary">
              Jelajahi layanan
            </Link>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pesan via WhatsApp
              </a>
            ) : (
              <Link
                href="/layanan"
                className="btn btn-secondary"
              >
                Lihat pilihan layanan
              </Link>
            )}
          </div>
        </div>

        <div className="hero-photo">
          <img
            src={HERO_IMAGE}
            alt="Pendamping homecare memberikan perhatian kepada lansia di rumah"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>

      <div className="hero-info-band">
        <div className="container hero-info-strip">
          {heroInfo.map((item) => (
            <div className="hero-info-item" key={item.number}>
              <span className="hero-info-number">
                {item.number}
              </span>

              <span className="hero-info-text">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
