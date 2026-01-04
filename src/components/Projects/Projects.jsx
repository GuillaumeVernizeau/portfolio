import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { ExternalLink, Github, X, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Projects.module.css";

// Imports
import img1 from "../../assets/Untitled/1.png";
import img2 from "../../assets/Untitled/2.png";
import img3 from "../../assets/Untitled/3.png";
import img4 from "../../assets/Untitled/4.png";
import TripPlaner1 from "../../assets/TripPlaner/Screenshot_from_2025-04-18_14-43-21.png";
import TripPlaner2 from "../../assets/TripPlaner/Screenshot_from_2025-04-18_14-43-05.png";
import TripPlaner3 from "../../assets/TripPlaner/Screenshot_from_2025-04-18_14-41-50.png";
import TripPlaner4 from "../../assets/TripPlaner/Screenshot_from_2025-04-18_14-40-59.png";
import soup1 from "../../assets/soup/soup.png";
import soup2 from "../../assets/soup/soup2.png";
import soup3 from "../../assets/soup/soup3.png";
import soup4 from "../../assets/soup/soup4.png";
import dashboard1 from "../../assets/dashboard/dashboard.png";
import dashboard2 from "../../assets/dashboard/dashboard2.png";
import dashboard3 from "../../assets/dashboard/dashboard3.png";
import pushup from "../../assets/pushup/pushup.png";
import taxi1 from "../../assets/taxi/taxi.png";
import portfolio1 from "../../assets/portfolio/portfolio.png";

const Projects = () => {
    const { language } = useLanguage();
    const { isDark } = useTheme();
    const [selectedProject, setSelectedProject] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Projects with bento size hints (large, tall, wide, small)
    const projects = [
        {
            title: "Untitled God Game",
            description: language === "en"
                ? "AR/VR god game for Meta Quest 3 - create and modify procedural worlds."
                : "Jeu divin AR/VR pour Meta Quest 3 - créez des mondes procéduraux.",
            images: [img1, img2, img3, img4],
            link: "https://sidequestvr.com/app/41194/untitled-god-game",
            technologies: ["Unity", "Meta Quest 3", "AI"],
            size: "large", // 2x2
        },
        {
            title: "Trip Planer",
            description: language === "en"
                ? "Full-stack app for optimized routes between French cities."
                : "App full-stack pour itinéraires optimisés en France.",
            images: [TripPlaner1, TripPlaner2, TripPlaner3, TripPlaner4],
            link: "https://github.com/GuillaumeVernizeau/TripPlaner",
            technologies: ["React", "Go", "Leaflet.js"],
            size: "tall", // 1x2
        },
        {
            title: "Dashboard",
            description: language === "en"
                ? "MERN dashboard with live currency, weather & YouTube data."
                : "Dashboard MERN avec devises, météo et YouTube en temps réel.",
            images: [dashboard3, dashboard1, dashboard2],
            link: "https://github.com/GuillaumeVernizeau/Dashboard",
            technologies: ["MongoDB", "Express", "React", "Node.js"],
            size: "wide", // 2x1
        },
        {
            title: "Pushup Counter",
            description: language === "en"
                ? "Python + OpenCV webcam pushup detector."
                : "Compteur de pompes Python + OpenCV.",
            images: [pushup],
            link: "https://github.com/GuillaumeVernizeau/pushUpCounter",
            technologies: ["Python", "OpenCV"],
            size: "small", // 1x1
        },
        {
            title: "SouPourTous",
            description: language === "en"
                ? "React Native MVP for automated food donation lockers."
                : "MVP React Native pour casiers de dons alimentaires.",
            images: [soup2, soup1, soup3, soup4],
            link: "https://github.com/GuillaumeVernizeau/MVP-EIP_public",
            technologies: ["React Native", "JavaScript"],
            size: "small", // 1x1
        },
        {
            title: "Taxi AI",
            description: language === "en"
                ? "Q-learning AI solving OpenAI Gymnasium's Taxi."
                : "IA Q-learning pour le Taxi de Gymnasium.",
            images: [taxi1],
            link: "https://github.com/GuillaumeVernizeau/taxi",
            technologies: ["Python", "Q-learning"],
            size: "small", // 1x1
        },
    ];

    const openModal = (project) => {
        setSelectedProject(project);
        setCurrentImageIndex(0);
    };

    const closeModal = () => {
        setSelectedProject(null);
        setCurrentImageIndex(0);
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === selectedProject.images.length - 1 ? 0 : prev + 1
        );
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? selectedProject.images.length - 1 : prev - 1
        );
    };

    return (
        <section id="projects" className={`${styles.projectsSection} ${isDark ? styles.dark : ''}`}>
            <h2 className={styles.sectionTitle}>
                {language === "en" ? "Projects" : "Projets"}
            </h2>

            <div className={styles.bentoGrid}>
                {projects.map((project, index) => (
                    <article
                        key={index}
                        className={`${styles.card} ${styles[project.size]}`}
                        onClick={() => openModal(project)}
                    >
                        <img src={project.images[0]} alt={project.title} className={styles.image} />
                        <div className={styles.cardOverlay}>
                            <div className={styles.cardInfo}>
                                <h3 className={styles.cardTitle}>{project.title}</h3>
                                <div className={styles.technologies}>
                                    {project.technologies.slice(0, 3).map((tech, i) => (
                                        <span key={i} className={styles.techPill}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Modal */}
            {selectedProject && (
                <div className={styles.modalOverlay} onClick={closeModal}>
                    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.closeBtn} onClick={closeModal}>
                            <X size={24} />
                        </button>

                        <div className={styles.modalImage}>
                            <img src={selectedProject.images[currentImageIndex]} alt="" />
                            {selectedProject.images.length > 1 && (
                                <>
                                    <button className={styles.navBtn} style={{ left: 8 }} onClick={prevImage}>
                                        <ChevronLeft size={24} />
                                    </button>
                                    <button className={styles.navBtn} style={{ right: 8 }} onClick={nextImage}>
                                        <ChevronRight size={24} />
                                    </button>
                                    <div className={styles.dots}>
                                        {selectedProject.images.map((_, i) => (
                                            <span
                                                key={i}
                                                className={`${styles.dot} ${i === currentImageIndex ? styles.active : ''}`}
                                                onClick={() => setCurrentImageIndex(i)}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        <div className={styles.modalBody}>
                            <h3>{selectedProject.title}</h3>
                            <p>{selectedProject.description}</p>
                            <div className={styles.technologies}>
                                {selectedProject.technologies.map((tech, i) => (
                                    <span key={i} className={styles.techPill}>{tech}</span>
                                ))}
                            </div>
                            <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                                {selectedProject.link.includes('github') ? <Github size={18} /> : <ExternalLink size={18} />}
                                {language === "en" ? "View Project" : "Voir le Projet"}
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
