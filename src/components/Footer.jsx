
import Link from "next/link";
import { brand } from "@/data/brand";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const footerLinks = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Paket perawatan", href: "/#paket" },
  { label: "Tentang kami", href: "/#tentang" },
];

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    "Halo Aura Madani Care, saya ingin bertanya tentang layanan homecare."
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              href="/"
              className="footer-wordmark"
              aria-label="Aura Madani Care, beranda"
            >
              <img
                className="footer-logo"
                src="/images/brand/Log-Footer.webp"
                alt="Simbol Aura Madani Care"
                width="674"
                height="662"
              />

              <span className="footer-wordmark-copy">
                <strong className="footer-brand-name">
                  Aura Madani Care
                </strong>

                <span className="footer-brand-subtitle">
                  Layanan Kesehatan dari Rumah
                </span>
              </span>
            </Link>

            <p>
              Perawatan di rumah dengan perhatian yang tulus
              untuk Anda dan keluarga.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>JELAJAHI</h3>

            <nav
              className="footer-links"
              aria-label="Navigasi footer"
            >
              {footerLinks.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-contact">
            <h3>HUBUNGI KAMI</h3>

            <p>
              Punya pertanyaan tentang layanan? Tim kami siap
              membantu.
            </p>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                Kirim pesan WhatsApp
                <span aria-hidden="true"> →</span>
              </a>
            ) : (
              <span className="footer-contact-unavailable">
                WhatsApp belum tersedia
              </span>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          © {brand.name}. Perawatan yang dekat di hati.
        </div>
      </div>
    </footer>
  );
}
