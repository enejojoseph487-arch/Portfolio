const projects = [
  {
    number: "01",
    name: "Foodie Restaurant System",
    description:
      "A restaurant ordering system where users can explore food categories, add meals to a cart, manage quantities and place orders.",
    technologies: "HTML, CSS, JavaScript",
    type: "Frontend Project",
  },
  {
    number: "02",
    name: "Teacher Attendance System",
    description:
      "A web-based attendance system that allows teachers to sign in and out while administrators monitor attendance records.",
    technologies: "React, Node.js, Express, MySQL",
    type: "Full-Stack Project",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="section-label">MY RECENT WORK</p>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p>Some of the projects I've worked on.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <span className="project-number">{project.number}</span>

            <p className="project-type">{project.type}</p>

            <h3>{project.name}</h3>

            <p className="project-description">{project.description}</p>

            <p className="project-tech">{project.technologies}</p>

            <a href="#contact" className="project-link">
              Discuss This Project ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
