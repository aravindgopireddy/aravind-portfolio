
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
        </div>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-number">01</div>

            <h3>Campusly</h3>

            <p className="project-type">
              Full Stack Web Application
            </p>

            <p className="project-description">
              A student-focused social networking platform that connects
              college students through interactive posts, user profiles,
              likes, comments, and collaborative study groups.
            </p>

            <ul className="project-highlights">
              <li>JWT-based authentication and protected routes</li>
              <li>Post creation, likes, comments, and user profiles</li>
              <li>Study groups with membership management</li>
              <li>REST APIs using Spring Boot and MySQL</li>
            </ul>

            <div className="project-tech">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>React</span>
              <span>MySQL</span>
            </div>

            <div className="project-links">
              <a
                href="https://campuslyy-rouge.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link demo-link"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/aravindgopireddy/campusly"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link github-link"
              >
                View on GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
