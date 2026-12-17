
import Link from "next/link";
import { paket } from "@/data/paket";

import {
  createBookingMessage,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function PaketSection({ showAll = false }) {
  const paketAktif = paket.filter(
    (item) => item.isVisible
  );

  const paketTampil = showAll
    ? paketAktif
    : paketAktif.slice(0, 3);

  return (
    <section
      className="section package-section"
      id="paket"
      aria-labelledby="package-heading"
    >
      <div className="container">
        <div className="package-heading">
          <p className="eyebrow">PAKET PERAWATAN</p>

          <h2 id="package-heading">
            Pilihan paket perawatan.
          </h2>

          <p>
            Pilih paket perawatan sesuai kebutuhan
            pasien di rumah.
          </p>
        </div>

        <div className="figma-package-grid">
          {paketTampil.map((item, index) => {
            const whatsappUrl = getWhatsAppUrl(
              createBookingMessage(item.name)
            );

            const displayName = item.name.replace(
              /^Paket\s+[A-Z]\s*[—–-]\s*/,
              ""
            );

            return (
              <article
                className="figma-package-card"
                key={item.id}
              >
                <span className="figma-package-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{displayName}</h3>

                <p>{item.description}</p>

                <div className="package-price">
                  <span className="service-price-label">
                    Harga paket
                  </span>

                  <strong>
                    {formatRupiah(item.price)}
                  </strong>
                </div>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    className="figma-package-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tanyakan detail →
                  </a>
                ) : (
                  <Link
                    href="/layanan"
                    className="figma-package-link"
                  >
                    Tanyakan detail →
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
