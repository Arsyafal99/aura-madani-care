import Link from "next/link";
import { layananUnggulan } from "@/data/layanan";
import { createBookingMessage, getWhatsAppUrl } from "@/lib/whatsapp";

export default function LayananUnggulan() {
  if (!layananUnggulan.length) return null;

  return (
    <section className="section featured-services-section" id="unggulan" aria-labelledby="unggulan-heading">
      <div className="container featured-services-layout">
        <div className="featured-services-intro">
          <p className="eyebrow">LAYANAN UNGGULAN</p>
          <h2 id="unggulan-heading">Terapi khusus dengan penilaian yang tepat.</h2>
          <p>Pilihan layanan unggulan Aura Madani Care. Kesesuaian tindakan ditentukan melalui konsultasi dan evaluasi tenaga kesehatan yang kompeten.</p>
        </div>

        <div className="featured-services-grid">
          {layananUnggulan.map((service) => {
            const whatsappUrl = getWhatsAppUrl(createBookingMessage(service.name));
            return (
              <article className="featured-service-card" key={service.id}>
                <div className="featured-service-image">
                  <img src={service.image} alt={service.imageAlt || service.name} loading="lazy" decoding="async" />
                </div>
                <div className="featured-service-content">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  {whatsappUrl ? (
                    <a href={whatsappUrl} className="featured-service-link" target="_blank" rel="noopener noreferrer">Tanyakan layanan <span aria-hidden="true">→</span></a>
                  ) : (
                    <Link href="/layanan" className="featured-service-link">Lihat detail <span aria-hidden="true">→</span></Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
