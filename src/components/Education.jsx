
import './Education.css';

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">

        <div className="section-heading">
          <p>MY ACADEMIC BACKGROUND</p>
          <h2>My <span>Education</span></h2>
        </div>

        <div className="education-card">

          <div className="education-year">
            2024 – 2028
          </div>

          <div className="education-info">
            <h3>Bachelor of Technology</h3>

            <h4>
              Electronics and Communication Engineering
            </h4>

            <p className="education-college">
              G. Pulla Reddy Engineering College, Kurnool
            </p>

            <p className="education-description">
              Pursuing B.Tech in ECE with a Minor in
              Computer Science and Engineering, while
              developing skills in software engineering,
              Java Full Stack Development and DSA.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;
