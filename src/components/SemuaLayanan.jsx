import { layananSatuan } from "@/data/layanan";
import ServiceCard from "@/components/ServiceCard";
import { createBookingMessage, getWhatsAppUrl } from "@/lib/whatsapp";

const homeServiceOrder = ["satuan-01", "satuan-02", "satuan-05", "satuan-06"];

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);
}

export default function SemuaLayanan({ showAll = false }) {
  const layananTampil = showAll
    ? layananSatuan
    : homeServiceOrder.map((id) => layananSatuan.find((item) => item.id === id)).filter(Boolean);

  if (!layananTampil.length) return null;

  return (
    <section className="section home-services-section" id="layanan-utama" aria-labelledby="home-services-heading">
      <div className="container">
        <div className="home-services-heading">
          <p className="eyebrow">LAYANAN HOMECARE</p>
          <h2 id="home-services-heading">Pilihan layanan untuk keluarga.</h2>
          <p>Layanan perawatan dan pendampingan untuk berbagai kebutuhan pasien di rumah.</p>
        </div>

        {showAll ? (
          <div className="card-grid">
            {layananTampil.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        ) : (
          <div className="home-services-grid">
            {layananTampil.map((service) => {
              const whatsappUrl = getWhatsAppUrl(createBookingMessage(service.name));
              return (
                <article className="home-service-card" key={service.id}>
                  <div className="home-service-image">
                    <img src={service.image} alt={service.imageAlt || service.name} loading="lazy" decoding="async" />
                  </div>
                  <div className="home-service-content">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <span className="home-service-price">{formatRupiah(service.price)}</span>
                    {whatsappUrl ? (
                      <a href={whatsappUrl} className="home-service-link" target="_blank" rel="noopener noreferrer">Tanyakan layanan →</a>
                    ) : (
                      <a href="/layanan" className="home-service-link">Lihat detail →</a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
