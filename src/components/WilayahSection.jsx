
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function WilayahSection() {
  const whatsappUrl = getWhatsAppUrl(
    "Halo Aura Madani Care, saya ingin memastikan apakah alamat saya termasuk cakupan pelayanan homecare. Mohon informasi lebih lanjut mengenai wilayah pelayanan."
  );

  return (
    <section
      className="section coverage-section"
      id="wilayah"
      aria-labelledby="coverage-heading"
    >
      <div className="container coverage-layout">
        <div className="coverage-heading">
          <p className="eyebrow">CAKUPAN WILAYAH</p>

          <h2 id="coverage-heading">
            Homecare di area pelayanan kami.
          </h2>
        </div>

        <div className="coverage-content">
          <p>
            Hubungi Aura Madani Care untuk memastikan
            ketersediaan layanan di wilayah Anda.
          </p>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              className="btn btn-primary coverage-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cek cakupan wilayah
            </a>
          ) : (
            <Link
              href="/layanan"
              className="btn btn-primary coverage-cta"
            >
              Cek cakupan wilayah
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
