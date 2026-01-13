import React from 'react';
import './footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">About Me</h3>
            <p className="footer-text">
              "I’m a **Software Engineering undergraduate** passionate about building practical web and mobile applications.  
I have hands-on experience in **web development, Android apps, Firebase integration, and machine learning projects**.  
I love turning ideas into functional applications through **clean, structured code** and continuously learning new technologies.  
Outside coding, I explore new tools, refine my work, and take on challenges that help me grow as a developer.
"
            </p>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#education">Education</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Connect</h3>
            <div className="footer-socials">
              <a href="mailto:laxdj185@gmail.com" className="social-icon" title="Email">
                Email
              </a>
              <a href="https://www.linkedin.com/in/dilakshiga-jeyakumar-449762327/" className="social-icon" title="LinkedIn">
                LinkedIn
              </a>
              <a href="https://github.com/Dilakshi92" className="social-icon" title="GitHub">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} My Portfolio. All rights reserved.
          </p>
          <p className="footer-credit">
            Designed & Built by Me
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
