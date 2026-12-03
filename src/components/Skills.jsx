const skills = [
  { name: "HTML", level: "Intermediate" },
  { name: "CSS", level: "Intermediate" },
  { name: "JavaScript", level: "Learning" },
  { name: "React", level: "Learning" },
  { name: "Node.js", level: "" },
  { name: "MySQL", level: "" },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-heading">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>
          My <span>Skills</span>
        </h2>
        <p>Technologies I'm learning and using to build projects.</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-number">0{index + 1}</span>

            <h3>{skill.name}</h3>
            {/* <p>{skill.level}</p> */}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
