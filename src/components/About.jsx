
import './About.css';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h3>Building My Journey in Software Development</h3>

            <p>
              I'm Aravind Gopireddy, a B.Tech Electronics
              and Communication Engineering student with
              a minor in Computer Science and Engineering.
            </p>

            <p>
              I have developed skills in Java, Spring Boot,
              React, SQL and web technologies. I'm also
              passionate about Data Structures and
              Algorithms and improving my problem-solving
              abilities.
            </p>

            <p>
              I enjoy building practical applications and
              exploring new technologies through hands-on
              projects like Campusly.
            </p>
          </div>

          <div className="about-details">

            <div className="detail-card">
              <h4>Education</h4>
              <p>B.Tech – ECE with CSE Minor</p>
            </div>

            <div className="detail-card">
              <h4>College</h4>
              <p>G. Pulla Reddy Engineering College</p>
            </div>

            <div className="detail-card">
              <h4>Focus</h4>
              <p>Java Full Stack & DSA</p>
            </div>

            <div className="detail-card">
              <h4>Current Project</h4>
              <p>Campusly</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
