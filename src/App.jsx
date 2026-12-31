
import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="hero">
          <div className="container hero-content">

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Aravind <span>Gopireddy</span>
            </h1>

            <h2>Java Full Stack Developer</h2>

            <p className="hero-description">
              B.Tech ECE student with a CSE Minor,
              passionate about Java development,
              Data Structures and Algorithms,
              and building full-stack web applications.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View My Projects
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>

              <a
                href="/assets/Aravind_Gopireddy_Resume.pdf"
                download="Aravind_Gopireddy_Resume.pdf"
                className="secondary-btn"
              >
                Download Resume
              </a>
            </div>

          </div>
        </section>

        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
