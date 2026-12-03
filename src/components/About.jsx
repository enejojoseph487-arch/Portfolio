function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>
          About <span>Me</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>I'm a passionate Frontend Developer.</h3>

          <p>
            I'm a Computer Science student with a passion for building modern
            and responsive websites. I enjoy turning ideas into functional and
            user-friendly digital experiences.
          </p>

          <p>
            I'm continuously improving my skills in HTML, CSS, JavaScript and
            React, while exploring new technologies and building practical
            projects.
          </p>

          <a href="#projects" className="primary-btn">
            Explore My Projects ↗
          </a>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <h3>01</h3>
            <p>Creative Problem Solving</p>
          </div>

          <div className="detail-card">
            <h3>02</h3>
            <p>Responsive Web Design</p>
          </div>

          <div className="detail-card">
            <h3>03</h3>
            <p>Continuous Learning</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
