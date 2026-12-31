
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">

        <a href="#home" className="footer-logo">
          Aravind<span>.</span>
        </a>

        <p>
          Building skills. Solving problems.
          Creating meaningful projects.
        </p>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Aravind Gopireddy.
          All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
