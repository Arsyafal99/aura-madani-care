
import {
  createBookingMessage,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

export default function ServiceCard({
  service,
  featured = false,
}) {
  const whatsappUrl = getWhatsAppUrl(
    createBookingMessage(service.name)
  );

  const formattedPrice =
    typeof service.price === "number"
      ? new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
          maximumFractionDigits: 0,
        }).format(service.price)
      : null;

  return (
    <article
      className={`service-card service-card-animated ${
        featured || service.isFeatured
          ? "service-card-featured"
          : ""
      }`}
    >
      <div className="service-image-wrapper">
        <img
          src={service.image}
          alt={`Layanan ${service.name} Aura Madani Care`}
          className="service-image"
          loading="lazy"
        />

        {service.isFeatured && (
          <span className="service-badge">
            Layanan Unggulan
          </span>
        )}
      </div>

      <div className="service-content">
        <h3>{service.name}</h3>

        <p className="service-description">
          {service.description}
        </p>

        {service.isOneVisit && service.visitCount && (
          <span className="service-visit-note">
            {service.visitCount}
          </span>
        )}

        {formattedPrice && (
          <div className="service-price">
            <span className="service-price-label">
              Harga layanan
            </span>

            <strong>{formattedPrice}</strong>
          </div>
        )}

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary service-cta"
            aria-label={`Pesan ${service.name} melalui WhatsApp`}
          >
            Pesan Layanan
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <button
            type="button"
            className="btn btn-primary service-cta"
            disabled
          >
            WhatsApp Belum Tersedia
          </button>
        )}
      </div>
    </article>
  );
}
