
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
           <div className="section-heading">
               <p>LET'S CONNECT</p>
               <h2>
                 Get In <span>Touch</span>
               </h2>
           </div>
        <div className="contact-content">
          <h3>Let's Connect</h3>

          <p>
            I'm interested in software engineering and Java Full Stack
            internship opportunities. Feel free to contact me.
          </p>

          <div className="contact-links">

            <a href="mailto:aravindgopireddy02@gmail.com">
              Email Me
            </a>

            <a
              href="https://github.com/aravindgopireddy"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/aravindgopireddy000"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a href="tel:+919391179923">
              +91 9391179923
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
