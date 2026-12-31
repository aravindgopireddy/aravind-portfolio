
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">

        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>Technical <span>Skills</span></h2>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Programming</h3>
            <div className="skill-tags">
              <span>Java</span>
              <span>OOP</span>
              <span>DSA</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Frontend Development</h3>
            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React.js</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Backend Development</h3>
            <div className="skill-tags">
              <span>Spring Boot</span>
              <span>Spring Security</span>
              <span>Hibernate</span>
              <span>JPA</span>
              <span>REST APIs</span>
              <span>JWT Authentication</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Database</h3>
            <div className="skill-tags">
              <span>SQL</span>
              <span>MySQL</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Tools & Platforms</h3>
            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Maven</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;
