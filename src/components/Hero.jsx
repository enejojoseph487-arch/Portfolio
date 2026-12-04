function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          IGOCHE ENEJO JOSEPH
          <br />
          <span>Frontend Developer</span>
        </h1>

        <p className="hero-description">
          I build modern, responsive and user-friendly websites. I'm passionate
          about turning ideas into interactive digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/profile.jpg" alt="Joseph Enejo" />
      </div>
    </section>
  );
}

export default Hero;
