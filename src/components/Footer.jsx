function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        IJ<span>.</span>
      </a>

      <p>Building modern digital experiences, one project at a time.</p>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Igoche Joseph . All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
