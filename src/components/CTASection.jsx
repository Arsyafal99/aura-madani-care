
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function CTASection() {
  const whatsappUrl = getWhatsAppUrl(
    "Halo Aura Madani Care, saya ingin menanyakan layanan homecare."
  );

  return (
    <section
      className="section cta-section"
      aria-labelledby="cta-heading"
    >
      <div className="container cta-content">
        <h2 id="cta-heading">
          Butuh perawatan di rumah?
        </h2>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            className="btn cta-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi kami
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <Link
            href="/layanan"
            className="btn cta-button"
          >
            Hubungi kami
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </section>
  );
}
