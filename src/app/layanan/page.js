
import Header from "@/components/Header";
import LayananUnggulan from "@/components/LayananUnggulan";
import SemuaLayanan from "@/components/SemuaLayanan";
import PaketSection from "@/components/PaketSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Layanan Homecare | Aura Madani Care",
  description:
    "Lihat layanan homecare Aura Madani Care: terapi keluhan saraf kejepit tanpa operasi, akupunktur, perawatan luka, pemeriksaan tanda vital, dan pendampingan lansia.",
};

export default function LayananPage() {
  return (
    <>
      <Header />

      <main className="page-main">
        <section className="page-intro container">
          <p className="eyebrow">AURA MADANI CARE</p>

          <h1>Layanan Homecare</h1>

          <p>
            Temukan pilihan perawatan dan pendampingan
            pasien di rumah. Pilih layanan yang sesuai
            dengan kebutuhan, lalu ajukan pemesanan
            melalui WhatsApp.
          </p>
        </section>

        <LayananUnggulan />

        <SemuaLayanan showAll />

        <PaketSection showAll />
      </main>

      <Footer />
    </>
  );
}
