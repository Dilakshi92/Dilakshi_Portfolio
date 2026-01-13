// src/components/About.tsx
import React from 'react';
import './about.css';

import profileImg from '../assets/linkin_profile.jpeg';

const About: React.FC = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>

        <div className="about-image-wrapper">
          <img
            src={profileImg}
            alt="Profile"
            className="about-profile-img"
          />
        </div>

        <div className="about-text">
          <p>
          Hello! I’m a passionate Software Engineering undergraduate who enjoys building practical and meaningful technology solutions. My interest in software development started with curiosity about how applications work, which gradually grew into a strong focus on web and mobile development.

I have hands-on experience in web development, Android applications, Firebase integration, and machine learning projects. I enjoy turning ideas into functional applications and solving real-world problems through clean and structured code.

I’m continuously learning new technologies and improving my skills through academic and personal projects. When I’m not coding, I spend time exploring new tools, refining my work, and taking on challenges that help me grow as a developer and prepare for a career in the software industry.
          </p>
          <p>
           <br />          Thank you for visiting my portfolio! I’m excited to connect with like-minded professionals and explore opportunities to contribute to impactful projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;