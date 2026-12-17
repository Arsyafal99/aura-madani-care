from pathlib import Path
import re, shutil
root=Path('/mnt/data/aura_work')

# Copy the provided transparent logo into Next.js public assets.
logo_src=Path('/mnt/data/Aura Madani Care Homecare Logo.webp')
logo_dest=root/'public/images/brand/aura-madani-care-logo.webp'
logo_dest.parent.mkdir(parents=True, exist_ok=True)
shutil.copy2(logo_src, logo_dest)

# Replace the service catalog while preserving the existing data shape and pricing.
services = r'''export const layanan = [
  // =========================
  // LAYANAN UNGGULAN
  // =========================
  {
    id: "unggulan-01",
    name: "Terapi Keluhan Saraf Kejepit Tanpa Operasi",
    category: "satuan",
    description:
      "Pendampingan terapi untuk keluhan pada area punggung dan saraf melalui pendekatan nonoperatif. Metode dan kelayakan terapi harus ditentukan setelah evaluasi tenaga kesehatan yang kompeten.",
    image: "https://images.pexels.com/photos/5793794/pexels-photo-5793794.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Terapis mendampingi pasien dalam sesi terapi fisik untuk keluhan punggung",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [
      "Memerlukan evaluasi kondisi pasien sebelum terapi",
      "Metode disesuaikan dengan hasil pemeriksaan dan kompetensi tenaga kesehatan",
      "Tidak menjanjikan kesembuhan dan bukan pengganti tindakan medis yang diperlukan",
    ],
    isFeatured: true,
    isOneVisit: false,
    isVisible: true,
    price: 300000,
  },
  {
    id: "unggulan-02",
    name: "Terapi Akupunktur",
    category: "satuan",
    description:
      "Layanan akupunktur yang dilakukan oleh tenaga profesional yang kompeten setelah penilaian kebutuhan dan kondisi pasien.",
    image: "https://images.pexels.com/photos/8313211/pexels-photo-8313211.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Sesi terapi akupunktur oleh praktisi kepada pasien",
    includes: [],
    visitCount: null,
    duration: null,
    terms: [
      "Dilakukan oleh tenaga yang memiliki kompetensi dan kewenangan",
      "Kesesuaian tindakan ditentukan setelah konsultasi dan penilaian kondisi pasien",
    ],
    isFeatured: true,
    isOneVisit: false,
    isVisible: true,
    price: 300000,
  },

  // =========================
  // LAYANAN HOMECARE LAINNYA
  // =========================
  {
    id: "satuan-01",
    name: "Pemeriksaan Tanda Vital",
    category: "satuan",
    description:
      "Pemeriksaan kondisi dasar pasien di rumah, seperti tekanan darah, suhu tubuh, denyut nadi, dan pemeriksaan lain sesuai kebutuhan.",
    image: "https://images.pexels.com/photos/7345474/pexels-photo-7345474.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Tenaga kesehatan memeriksa tekanan darah pasien lanjut usia",
    includes: ["Pemeriksaan tekanan darah", "Pemeriksaan suhu tubuh", "Pemeriksaan denyut nadi"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Hasil pemeriksaan disampaikan kepada pasien atau keluarga"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-02",
    name: "Perawatan Luka",
    category: "satuan",
    description:
      "Perawatan luka dan penggantian balutan di rumah sesuai kondisi luka, instruksi medis, dan kebutuhan pasien.",
    image: "https://images.pexels.com/photos/5721552/pexels-photo-5721552.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Perawatan balutan luka oleh tenaga kesehatan",
    includes: ["Penilaian kondisi luka", "Perawatan luka", "Penggantian balutan sesuai kebutuhan"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Jenis perawatan ditentukan berdasarkan kondisi luka dan kewenangan tenaga kesehatan"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-03",
    name: "Pemasangan Infus",
    category: "satuan",
    description:
      "Layanan pemasangan infus di rumah hanya berdasarkan indikasi dan instruksi medis serta dilakukan tenaga kesehatan yang berwenang.",
    image: "https://images.pexels.com/photos/6129232/pexels-photo-6129232.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Peralatan infus dalam lingkungan perawatan medis",
    includes: ["Konfirmasi instruksi medis", "Tindakan oleh tenaga kesehatan berwenang"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Tidak dilakukan tanpa indikasi dan instruksi medis yang sesuai"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-04",
    name: "Pemberian Injeksi Sesuai Resep",
    category: "satuan",
    description:
      "Pemberian obat melalui injeksi di rumah sesuai resep atau instruksi medis dan kewenangan tenaga kesehatan.",
    image: "https://images.pexels.com/photos/8413219/pexels-photo-8413219.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Tenaga kesehatan memberikan injeksi kepada pasien di lingkungan klinis",
    includes: ["Verifikasi resep atau instruksi medis", "Pemberian injeksi sesuai kewenangan"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Obat disediakan dan diberikan sesuai ketentuan medis yang berlaku"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-05",
    name: "Perawatan Pasca Rawat Inap",
    category: "satuan",
    description:
      "Pendampingan perawatan di rumah setelah pasien kembali dari rumah sakit, mengikuti rencana pulang dan kebutuhan pasien.",
    image: "https://images.pexels.com/photos/6129200/pexels-photo-6129200.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Pasien menjalani masa pemulihan di tempat tidur perawatan",
    includes: ["Pendampingan setelah rawat inap", "Pemantauan kondisi dasar sesuai kebutuhan", "Dukungan aktivitas pemulihan"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Keluarga perlu menyampaikan informasi dan instruksi pulang dari fasilitas kesehatan"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
  {
    id: "satuan-06",
    name: "Pendampingan Lansia",
    category: "satuan",
    description:
      "Pendampingan lansia di rumah untuk membantu kebutuhan harian dan aktivitas dasar sesuai kondisi serta kebutuhan individu.",
    image: "https://images.pexels.com/photos/29372727/pexels-photo-29372727.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Pendamping membantu lansia beraktivitas di rumah",
    includes: ["Pendampingan aktivitas harian", "Bantuan mobilitas sesuai kebutuhan", "Dukungan kenyamanan lansia"],
    visitCount: "1 kali kunjungan",
    duration: null,
    terms: ["Ruang lingkup pendampingan dikonfirmasi sebelum pemesanan"],
    isFeatured: false,
    isOneVisit: true,
    isVisible: true,
    price: 300000,
  },
];

export const layananTampil = layanan.filter((item) => item.isVisible);
export const layananUnggulan = layananTampil.filter((item) => item.isFeatured);
export const layananSatuan = layananTampil.filter((item) => item.category === "satuan" && !item.isFeatured);
export const layananUtama = layananSatuan;
'''
(root/'src/data/layanan.js').write_text(services, encoding='utf-8')

# Featured section now draws both cards directly from the featured data.
featured = r'''import Link from "next/link";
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
'''
(root/'src/components/LayananUnggulan.jsx').write_text(featured, encoding='utf-8')

# Homepage cards show the full featured list plus selected regular services; /layanan shows every item.
all_services = r'''import { layananSatuan } from "@/data/layanan";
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
'''
(root/'src/components/SemuaLayanan.jsx').write_text(all_services, encoding='utf-8')

# Replace text-only wordmarks with the supplied transparent logo.
p=root/'src/components/Header.jsx'
s=p.read_text(encoding='utf-8')
s=s.replace('''          <span className="wordmark-text">
            <span className="wordmark-name">aura</span>
            <small>MADANI CARE</small>
          </span>''','''          <img
            className="header-logo"
            src="/images/brand/aura-madani-care-logo.webp"
            alt="Aura Madani Care — Layanan Homecare di Rumah"
            width="260"
            height="87"
            fetchPriority="high"
          />''')
p.write_text(s,encoding='utf-8')

p=root/'src/components/Footer.jsx'
s=p.read_text(encoding='utf-8')
s=s.replace('''              <span className="footer-brand-name">aura</span>
              <span className="footer-brand-subtitle">
                MADANI CARE
              </span>''','''              <img
                className="footer-logo"
                src="/images/brand/aura-madani-care-logo.webp"
                alt="Aura Madani Care — Layanan Homecare di Rumah"
                width="260"
                height="87"
                loading="lazy"
              />''')
p.write_text(s,encoding='utf-8')

# Global metadata suitable for first public deployment; no fabricated domain/canonical URL.
layout = r'''import "./globals.css";
import { brand } from "@/data/brand";

export const metadata = {
  title: {
    default: `${brand.name} | Layanan Homecare di Rumah`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Aura Madani Care menyediakan informasi layanan homecare, perawatan dan pendampingan pasien di rumah, serta konsultasi pemesanan melalui WhatsApp.",
  applicationName: brand.name,
  keywords: [
    "Aura Madani Care",
    "homecare",
    "layanan homecare",
    "perawatan di rumah",
    "perawatan luka di rumah",
    "pendampingan lansia",
    "akupunktur",
    "terapi keluhan saraf kejepit",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: brand.name,
    title: `${brand.name} | Layanan Homecare di Rumah`,
    description:
      "Informasi layanan perawatan dan pendampingan pasien di rumah dari Aura Madani Care.",
    images: [
      {
        url: "/images/brand/aura-madani-care-logo.webp",
        width: 2048,
        height: 682,
        alt: "Logo Aura Madani Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} | Layanan Homecare di Rumah`,
    description:
      "Informasi layanan perawatan dan pendampingan pasien di rumah dari Aura Madani Care.",
    images: ["/images/brand/aura-madani-care-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
'''
(root/'src/app/layout.js').write_text(layout,encoding='utf-8')

# Page-specific metadata, clear service intent.
p=root/'src/app/layanan/page.js'
s=p.read_text(encoding='utf-8')
s=s.replace('''  description:
    "Pilihan layanan homecare dan paket perawatan Aura Madani Care untuk kebutuhan pasien di rumah.",''','''  description:
    "Lihat layanan homecare Aura Madani Care: terapi keluhan saraf kejepit tanpa operasi, akupunktur, perawatan luka, pemeriksaan tanda vital, dan pendampingan lansia.",''')
p.write_text(s,encoding='utf-8')

# Add compact logo styling without removing the existing wordmark rules.
css=root/'src/app/globals.css'
s=css.read_text(encoding='utf-8')
insert='''\n/* Official Aura Madani Care logo */\n.header-logo {\n  display: block;\n  width: clamp(150px, 17vw, 220px);\n  height: auto;\n  object-fit: contain;\n}\n.footer-logo {\n  display: block;\n  width: min(240px, 100%);\n  height: auto;\n  object-fit: contain;\n}\n@media (max-width: 640px) {\n  .header-logo { width: 150px; }\n  .footer-logo { width: 210px; }\n}\n'''
if '/* Official Aura Madani Care logo */' not in s:
    s += '\n' + insert
css.write_text(s,encoding='utf-8')

# Record photo sources and usage. Pexels pages indicate free-to-use photos.
credits = '''# Asset sources\n\nThe official Aura Madani Care logo was supplied by the project owner.\n\nService photography uses Pexels-hosted stock images. Each photo page marks the image as free to use. These are illustrative stock photos, not photographs of Aura Madani Care staff or patients.\n\n- Back-therapy visual: https://www.pexels.com/photo/a-woman-stretching-her-lower-back-in-the-message-clinic-5793794/\n- Acupuncture visual: https://www.pexels.com/photo/a-patient-lying-down-during-an-acupuncture-session-8313211/\n- Vital-sign check visual: https://www.pexels.com/photo/woman-and-man-with-sphygmomanometer-7345474/\n- Wound-care visual: https://www.pexels.com/photo/a-person-getting-his-hand-bandaged-5721552/\n- IV visual: https://www.pexels.com/photo/dextrose-bags-in-close-up-photography-6129233/\n- Injection visual: https://www.pexels.com/photo/a-doctor-injecting-a-patient-8413291/\n- Recovery visual: https://www.pexels.com/photo/a-woman-on-a-hospital-bed-6129200/\n- Elderly-care visual: https://www.pexels.com/photo/elderly-caregiver-assisting-senior-woman-at-home-29372727/\n'''
(root/'ASSET-SOURCES.md').write_text(credits,encoding='utf-8')
