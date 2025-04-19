import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { translations } from "../translations";
import { ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Work.module.css";

//Untitled god game
import img1 from "../assets/Untitled/1.png";
import img2 from "../assets/Untitled/2.png";
import img3 from "../assets/Untitled/3.png";
import img4 from "../assets/Untitled/4.png";

//TripPlaner
import TripPlaner1 from "../assets/TripPlaner/Screenshot_from_2025-04-18_14-43-21.png";
import TripPlaner2 from "../assets/TripPlaner/Screenshot_from_2025-04-18_14-43-05.png";
import TripPlaner3 from "../assets/TripPlaner/Screenshot_from_2025-04-18_14-41-50.png";
import TripPlaner4 from "../assets/TripPlaner/Screenshot_from_2025-04-18_14-40-59.png";

//soup
import soup1 from "../assets/soup/soup.png";
import soup2 from "../assets/soup/soup2.png";
import soup3 from "../assets/soup/soup3.png";
import soup4 from "../assets/soup/soup4.png";

const Work = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      title: language === "en" ? "Untitled God Game" : "Untitled God Game",
      description:
        language === "en"
          ? "A modern web application built with React and TypeScript, featuring real-time updates and a responsive design"
          : "Une application web moderne construite avec React et TypeScript, avec des mises à jour en temps réel et un design responsive",
      longDescription:
        language === "en"
          ? "This project showcases a modern web application built with React and TypeScript. It features real-time updates using WebSocket technology, a responsive design that works seamlessly across all devices, and a robust state management system using Redux. The application includes user authentication, real-time notifications, and a comprehensive dashboard for data visualization."
          : "Ce projet présente une application web moderne construite avec React et TypeScript. Il comprend des mises à jour en temps réel utilisant la technologie WebSocket, un design responsive qui fonctionne parfaitement sur tous les appareils et un système robuste de gestion d'état utilisant Redux. L'application inclut l'authentification des utilisateurs, des notifications en temps réel et un tableau de bord complet pour la visualisation des données.",
      images: [img1, img2, img3, img4],
      link: "https://github.com/yourusername/project1",
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    },
    {
      title: language === "en" ? "Trip Planer" : "Trip Planer",
      description:
        language === "en"
          ? "Full-stack e-commerce platform with secure payment processing and inventory management"
          : "Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks",
      images: [TripPlaner1, TripPlaner2, TripPlaner3, TripPlaner4],
      link: "https://github.com/yourusername/project2",
      technologies: ["React", "JavaScript", "Express", "MongoDB"],
    },
    {
      title: language === "en" ? "Project 2" : "Projet 2",
      description:
        language === "en"
          ? "Full-stack e-commerce platform with secure payment processing and inventory management"
          : "Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks",
      images: [soup2, soup1, soup3, soup4],
      link: "https://github.com/yourusername/project2",
      technologies: ["React", "JavaScript", "Express", "MongoDB"],
    },
    {
      title: language === "en" ? "Project 2" : "Projet 2",
      description:
        language === "en"
          ? "Full-stack e-commerce platform with secure payment processing and inventory management"
          : "Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks",
      images: [
        "https://images.unsplash.com/photo-1700222525485-7fe9e753e405?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      ],
      link: "https://github.com/yourusername/project2",
      technologies: ["React", "JavaScript", "Express", "MongoDB"],
    },
    {
      title: language === "en" ? "Project 2" : "Projet 2",
      description:
        language === "en"
          ? "Full-stack e-commerce platform with secure payment processing and inventory management"
          : "Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks",
      images: [
        "https://images.unsplash.com/photo-1700222525485-7fe9e753e405?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      ],
      link: "https://github.com/yourusername/project2",
      technologies: ["React", "JavaScript", "Express", "MongoDB"],
    },
    {
      title: language === "en" ? "Project 2" : "Projet 2",
      description:
        language === "en"
          ? "Full-stack e-commerce platform with secure payment processing and inventory management"
          : "Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks",
      images: ["https://images.unsplash.com/photo-1461749280684-dccba630e2f6"],
      link: "https://github.com/yourusername/project2",
      technologies: ["React", "JavaScript", "Express", "MongoDB"],
    },
  ];

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === selectedProject.images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? selectedProject.images.length - 1 : prev - 1
    );
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : ""}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>{translations["work.title"][language]}</h1>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className={styles.image}
                />
                <div className={styles.overlay}>
                  <div className={styles.cardContent}>
                    <div className={styles.topBlock}>
                      <h3 className={styles.cardTitle}>{project.title}</h3>
                      <div className={styles.technologies}>
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className={styles.techPill}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className={styles.description}>{project.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className={styles.modalOverlay} onClick={closeModal}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeButton} onClick={closeModal}>
                <X size={24} />
              </button>

              <div className={styles.modalContent}>
                <div className={styles.imageSlider}>
                  <img
                    src={selectedProject.images[currentImageIndex]}
                    alt={selectedProject.title}
                    className={styles.modalImage}
                  />

                  <button
                    className={`${styles.sliderButton} ${styles.prevButton}`}
                    onClick={handlePrevImage}
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    className={`${styles.sliderButton} ${styles.nextButton}`}
                    onClick={handleNextImage}
                  >
                    <ChevronRight size={24} />
                  </button>

                  <div className={styles.dots}>
                    {selectedProject.images.map((_, index) => (
                      <button
                        key={index}
                        className={`${styles.dot} ${
                          index === currentImageIndex ? styles.activeDot : ""
                        }`}
                        onClick={() => setCurrentImageIndex(index)}
                      />
                    ))}
                  </div>
                </div>

                <div className={styles.modalInfo}>
                  <h2 className={styles.modalTitle}>{selectedProject.title}</h2>
                  <p className={styles.modalDescription}>
                    {selectedProject.longDescription}
                  </p>

                  <div className={styles.modalTechnologies}>
                    {selectedProject.technologies.map((tech, index) => (
                      <span key={index} className={styles.techPill}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projectLink}
                  >
                    <ExternalLink size={16} />
                    <span>
                      {language === "en" ? "View Project" : "Voir le Projet"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Work;
