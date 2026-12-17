
export default function TentangSection() {
  return (
    <section
      className="section about-section"
      id="tentang"
      aria-labelledby="about-heading"
    >
      <div className="container about-layout">
        <div className="about-image-wrap">
          <img
            className="about-image"
            src="https://images.unsplash.com/photo-1576765608866-5b510f7e1f7e?auto=format&fit=crop&w=1200&q=85"
            alt="Suasana pendampingan perawatan lansia di rumah"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="about-content">
          <p className="eyebrow">TENTANG KAMI</p>

          <h2 id="about-heading">
            Merawat dengan hati, mendampingi dengan perhatian.
          </h2>

          <p className="about-description">
            Aura Madani Care hadir untuk membantu keluarga
            menemukan pilihan perawatan dan pendampingan
            pasien di rumah. Kami percaya bahwa rasa nyaman
            dimulai dari perhatian yang tulus.
          </p>

          <p className="about-values">
            <span>Personal</span>
            <span aria-hidden="true">•</span>
            <span>Jelas</span>
            <span aria-hidden="true">•</span>
            <span>Humanis</span>
          </p>
        </div>
      </div>
    </section>
  );
}
