
const faqItems = [
  {
    question: "Bagaimana cara memesan layanan?",
    answer:
      "Hubungi kami melalui WhatsApp dan sampaikan kebutuhan pasien. Tim kami akan membantu proses pemesanan.",
  },
  {
    question: "Apakah layanan dapat disesuaikan?",
    answer:
      "Diskusikan kondisi dan kebutuhan pasien bersama tim kami untuk mendapatkan informasi layanan yang sesuai.",
  },
  {
    question: "Apakah keluarga boleh mendampingi selama perawatan?",
    answer:
      "Tentu. Keluarga diperbolehkan mendampingi pasien selama proses perawatan di rumah agar pasien merasa lebih nyaman dan keluarga dapat memahami proses perawatan yang diberikan.",
  },
];

export default function FAQSection() {
  return (
    <section
      className="section faq-section"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">PERTANYAAN UMUM</p>

          <h2 id="faq-heading">
            Hal yang sering ditanyakan.
          </h2>

          <p>
            Masih punya pertanyaan? Tim kami siap membantu.
          </p>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => (
            <article className="faq-item" key={index}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
