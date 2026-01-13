// src/components/Hero.tsx
import React from 'react';
import './hero.css';

import heroImg from '../assets/dilakshiProfile.jpeg';
import resume from '../assets/Dilakshiga_Jeyakumar_CV.pdf';

const Hero: React.FC = () => {
  return (
    <section className="hero section" id="home">
      <div className="container">
        <div className="hero-content">
          <h1>
            Hi, I'm <span className="highlight">Dilakshiga Jeyakumar</span>
            <br />
            Frontend Developer.
          </h1>
          <p>
          I’m a Frontend Developer focused on building clean, modern,
           and user-friendly web interfaces using current web technologies.
          </p>
          <button className="hero-btn">
            <a href={resume} download="Dilakshiga_Jeyakumar_CV.pdf">
            Download Resume
            </a>
          </button>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-card">
            <img
              src={heroImg}
              alt="3D Developer Illustration"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;