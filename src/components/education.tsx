import React from 'react';
import './education.css';

interface EducationItem {
  icon: string;
  degree: string;
  institution: string;
  year: string;
  description: string;
}

const educationData: EducationItem[] = [
 {
    icon: '🎓',
    degree: "Bachelor's degree, Software Engineering",
    institution: 'ICBT Colombo (Cardiff Metropolitan University, UK)',
    year: '2025 - Present',
    description: 'Focused on software development, web & mobile applications, database management, and UI/UX design. Gaining hands-on experience with Java, Python, JavaScript, and modern software engineering practices.'
},
{
    icon: '🎓',
    degree: "Higher National Diploma (HND), Computing and Software Engineering",
    institution: 'ICBT Jaffna (Cardiff Metropolitan University, UK)',
    year: '2023 - 2024',
    description: 'Completed HND with a strong foundation in computing, software engineering principles, programming languages, database management, and practical project development experience.'
},
 
 
  {
    icon: '🏆',
    degree: 'GCE Advanced Level (AL)',
    institution: 'Jaffna Hindu Ladies College',
    year: '2019 - 2022',
    description: 'Completed GCE Advanced Level (Maths stream).'
  },
   {
    icon: '🏆',
    degree: 'GCE Ordinary Level (OL)',
    institution: 'Jaffna Hindu Ladies College',
    year: '2016- 2018',
    description: 'Completed GCE Ordinary Level with strong foundation in core subjects.'
  }
];


const Education: React.FC = () => {
  return (
    <section className="education" id="education">
      <div className="education-container">
        <h2 className="education-title">Education</h2>

        <div className="education-grid">
          {educationData.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-icon">{item.icon}</div>
              <div className="education-content">
                <h3 className="education-degree">{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
                <p className="education-year">{item.year}</p>
                <p className="education-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
