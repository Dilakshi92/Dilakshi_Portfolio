// src/components/Projects.tsx
import React from 'react';
import './projects.css';
import projectImg1 from '../assets/Bakery1.png';
import projectImg2 from '../assets/gym.png';
import projectImg3 from '../assets/CoffeeShop.png';
import projectImg4 from '../assets/mathsClass.png';
import projectImg5 from '../assets/Cosmetic.png';
import projectImg6 from '../assets/Hotel.png';
import projectImg7 from '../assets/BookShop.png';
interface Project {
    image: string;
    title: string;
    description: string;
    tags: string[];
    url?: string;
}

const projectsData: Project[] = [
    {
    image: projectImg1,
    title: 'Bakery Website',
    description: 'A visually appealing and responsive bakery website built using HTML, CSS, and JavaScript, featuring product showcases, smooth animations, and an intuitive user interface for a delightful user experience.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/Dilakshi92/Bakery_website.git'
    },
    {
    image: projectImg2,
    title: 'FitZone Gym Website',
    description: 'A modern and responsive gym website developed using HTML, CSS, JavaScript, and PHP, featuring membership management, class schedules, trainer details, and an intuitive interface for a smooth user experience.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    url: 'https://github.com/Dilakshi92/Gym_Website.git'
    },
    {
    image:  projectImg3,
    title: 'Coffee Shop Website',
    description: 'A cozy and responsive coffee shop website built using HTML, CSS, and JavaScript, featuring a menu showcase, smooth animations, and a warm user interface that enhances the customer experience.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/Dilakshi92/CofeeShop_website.git'
    },
    {
    image: projectImg5,
    title: 'Cosmetic Store App',
    description: 'A Java-based cosmetic store application using Object-Oriented Programming (OOP) principles, featuring product management, customer management, and order handling with a clean and structured codebase.',
    tags: ['Java', 'OOP', 'Collections', 'File Handling'],
    url: 'https://github.com/Dilakshi92/CosmeticStore.git'
    },
   {
    image: projectImg6,
    title: 'LuxeVista Room Booking App',
    description: 'An Android hotel room booking application developed using Java and XML, allowing users to browse available rooms, select check-in/check-out dates, and manage bookings through a clean and intuitive interface.',
    tags: ['Java', 'XML', 'Android Studio', 'OOP'],
    url: 'https://github.com/Dilakshi92/Laxe_VistaRoomBookingApplication.git'
},
{
    image: projectImg7,
    title: 'Pahana Edu Bookshop Website',
    description: 'A web-based bookshop application built using Java, and JSP, featuring user authentication, customer and item management, billing system, and an intuitive interface for easy book browsing and ordering.',
    tags: ['Java', 'JSP'],
    url: 'https://github.com/Dilakshi92/pahana_Edu_BookShop.git'
}
,

   {
    image: projectImg4,
    title: 'Maths Class Website',
    description: 'A clean and responsive maths class website built using HTML, CSS, and Python, designed to provide class information, timetables, exam resources, and interactive learning features with a student-friendly interface.',
    tags: ['HTML', 'CSS', 'Python'],
    url: 'https://github.com/Dilakshi92/MathsClass_website.git'
}
];

const Projects: React.FC = () => {
    return (
        <section className="projects" id="projects">
            <div className="projects-container">
                <h2 className="projects-title">Featured Projects</h2>

                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <div 
                            className="project-card" 
                            key={index}
                            onClick={() => project.url && window.open(project.url, '_blank')}
                            style={{ cursor: project.url ? 'pointer' : 'default' }}
                        >
                            <div className="project-image-wrapper">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="project-image"
                                />
                            </div>
                            <div className="project-content">
                                <h3 className="project-name">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span className="project-tag" key={tagIndex}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
