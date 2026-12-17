
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PendekatanSection from "@/components/PendekatanSection";
import LayananUnggulan from "@/components/LayananUnggulan";
import SemuaLayanan from "@/components/SemuaLayanan";
import PaketSection from "@/components/PaketSection";
import CaraPemesananSection from "@/components/CaraPemesananSection";
import WilayahSection from "@/components/WilayahSection";
import TentangSection from "@/components/TentangSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <PendekatanSection />
        <LayananUnggulan />
        <SemuaLayanan />
        <PaketSection />
        <CaraPemesananSection />
        <WilayahSection />
        <TentangSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
