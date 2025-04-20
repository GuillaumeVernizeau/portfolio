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

//dashboard
import dashboard1 from "../assets/dashboard/dashboard.png";
import dashboard2 from "../assets/dashboard/dashboard2.png";
import dashboard3 from "../assets/dashboard/dashboard3.png";

//pushup
import pushup from "../assets/pushup/pushup.png";

//taxi
import taxi1 from "../assets/taxi/taxi.png";

//portfolio
import portfolio1 from "../assets/portfolio/portfolio.png";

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
          ? "An immersive AR/VR god game for Meta Quest 3"
          : "Un jeu divin en AR/VR immersif pour la Meta Quest 3",
      longDescription:
        language === "en"
          ? "Built for the Meta Quest 3 using Unity, this AR/VR experience allows players to create and modify a procedurally generated world in augmented reality. Users can sculpt the terrain, add creatures, and observe how the ecosystem evolves over time. The experience blends immersive interaction with AI-driven behavior to simulate a dynamic and responsive environment."
          : "Développée pour la Meta Quest 3 avec Unity, cette expérience AR/VR permet aux joueurs de créer et modifier un monde généré procéduralement en réalité augmentée. Les utilisateurs peuvent façonner le terrain, ajouter des créatures et observer l’évolution de l’écosystème dans le temps. L’expérience combine une interaction immersive avec des comportements pilotés par IA pour simuler un environnement vivant et réactif.",
      images: [img1, img2, img3, img4],
      link: "https://sidequestvr.com/app/41194/untitled-god-game",
      technologies: [
        "Unity",
        "Meta Quest 3",
        "Procedural Generation",
        "AI",
      ],
    },
    {
      title: language === "en" ? "Trip Planer" : "Trip Planer",
      description:
        language === "en"
          ? "A smart trip planning app for French cities"
          : "Une application intelligente de planification de voyage",
      longDescription:
        language === "en"
          ? "Trip Planer is a full-stack web application built with React and Go. It allows users to generate optimized routes between various places within or across French cities—such as bars, museums, and hotels. The app provides detailed directions, estimated travel times, and integrates map-based navigation to streamline trip organization. Ideal for tourists or locals planning their day efficiently."
          : "Trip Planer est une application web full-stack développée avec React et Go. Elle permet aux utilisateurs de générer des itinéraires optimisés entre différents lieux dans ou entre les villes françaises — comme des bars, musées ou hôtels. L'application fournit des directions détaillées, les temps de trajet estimés, et intègre une navigation cartographique pour faciliter l'organisation de son voyage. Idéale pour les touristes ou les locaux souhaitant planifier leur journée efficacement.",
      images: [TripPlaner1, TripPlaner2, TripPlaner3, TripPlaner4],
      link: "https://github.com/yourusername/project2", // à mettre à jour
      technologies: [
        "React",
        "JavaScript",
        "Go",
        "Leaflet.js",
      ],
    },
    {
      title: language === "en" ? "Pushup Counter" : "Pushup Counter",
      description:
        language === "en"
          ? "A lightweight Python script that counts pushups using a webcam and OpenCV"
          : "Un script Python léger qui compte les pompes à l’aide d’une webcam et d’OpenCV",
      longDescription:
        language === "en"
          ? "Pushup Counter is a simple yet effective Python tool that uses OpenCV to detect and count pushups in real time via webcam. By analyzing body movement patterns, the script automatically increments a counter whenever a full pushup is completed. Ideal for home workouts, fitness tracking, or integrating with broader health applications."
          : "Pushup Counter est un outil Python simple mais efficace qui utilise OpenCV pour détecter et compter les pompes en temps réel via une webcam. En analysant les mouvements du corps, le script incrémente automatiquement un compteur à chaque pompe complète. Idéal pour les entraînements à domicile, le suivi de performance ou une intégration dans des applications de santé plus larges.",
      images: [pushup],
      link: "https://github.com/GuillaumeVernizeau/pushUpCounter",
      technologies: ["Python", "OpenCV"],
    },
    {
      title: language === "en" ? "Dashboard" : "Dashboard",
      description:
        language === "en"
          ? "A custom dashboard displaying real-time data from multiple external APIs"
          : "Un tableau de bord personnalisé affichant des données en temps réel à partir de plusieurs APIs externes",
      longDescription:
        language === "en"
          ? "This was my first project using the MERN stack, developed in just one week. It's a dynamic dashboard that pulls real-time data from various public APIs. Users can view live currency exchange rates, weather updates for selected cities, and trending information from YouTube videos. Built with React for the frontend, Express and Node.js for the backend, and MongoDB for storing user preferences and API configurations."
          : "Il s'agit de mon tout premier projet avec la stack MERN, réalisé en une semaine. Ce tableau de bord dynamique affiche des données en temps réel issues de plusieurs APIs publiques. On y retrouve les taux de change actuels, la météo d'une ville choisie, ainsi que des informations sur des vidéos YouTube populaires. L’interface est construite avec React, le backend en Express et Node.js, et MongoDB est utilisé pour stocker les préférences utilisateur et la configuration des APIs.",
      images: [dashboard3, dashboard1, dashboard2],
      link: "https://github.com/GuillaumeVernizeau/Dashboard",
      technologies: [
        "MongoDB",
        "Express",
        "React",
        "Node.js",
      ],
    },
    {
      title:
        language === "en" ? "SouPourTous (Soup for Everyone)" : "SouPourTous",
      description:
        language === "en"
          ? "A React Native mobile app MVP for an automated locker system distributing food donations"
          : "Un MVP d’application mobile React Native pour un système de casiers automatiques de distribution alimentaire",
      longDescription:
        language === "en"
          ? "SouPourTous is a mobile application MVP developed in one week using React Native. The app is designed to support an automated locker system for distributing food donations to those in need. It allows users to check availability, receive pickup codes, and track distribution."
          : "SouPourTous est un MVP d’application mobile développé en une semaine avec React Native. Elle est conçue pour accompagner un système de casiers automatiques distribuant des dons alimentaires aux personnes dans le besoin. Les utilisateurs peuvent consulter la disponibilité, recevoir des codes de retrait et suivre la distribution.",
      images: [soup2, soup1, soup3, soup4],
      link: "https://github.com/GuillaumeVernizeau/MVP-EIP_public/tree/main",
      technologies: ["React Native", "JavaScript"],
    },
    {
      title: language === "en" ? "Taxi" : "Taxi",
      description:
        language === "en"
          ? "An AI project using Q-learning to solve the classic Taxi environment from OpenAI Gymnasium"
          : "Un projet d’IA utilisant le Q-learning pour résoudre l’environnement Taxi classique de Gymnasium",
      longDescription:
        language === "en"
          ? "This AI project implements both brute-force and Q-learning algorithms to solve the Taxi problem from the OpenAI Gymnasium environment. The goal is to train an agent to efficiently pick up a passenger and drop them off at the correct destination on a grid-based map. The Q-learning approach enables the agent to learn optimal strategies through reinforcement learning by maximizing cumulative rewards over time."
          : "Ce projet d’IA implémente des algorithmes de force brute et de Q-learning pour résoudre le problème du taxi dans l’environnement Gymnasium d’OpenAI. L’objectif est d’entraîner un agent à récupérer un passager et le déposer efficacement à sa destination sur une carte en grille. Le Q-learning permet à l’agent d’apprendre des stratégies optimales via l’apprentissage par renforcement, en maximisant les récompenses cumulées au fil du temps.",
      images: [taxi1],
      link: "https://github.com/yourusername/project2", // à mettre à jour
      technologies: ["Python", "Gymnasium", "Q-learning", "NumPy"],
    },
    {
      title: language === "en" ? "Portfolio" : "Portfolio",
      description:
        language === "en"
          ? "A personal portfolio website built with React to showcase projects and skills"
          : "Un portfolio personnel réalisé avec React pour présenter mes projets et compétences",
      longDescription:
        language === "en"
          ? "This is my personal portfolio website, developed with React. It features a clean and responsive design built with HTML, CSS, and JavaScript. The site highlights my projects, skills, and experience."
          : "Voici mon site portfolio personnel, développé avec React. Il présente un design épuré et responsive réalisé en HTML, CSS et JavaScript. Le site met en avant mes projets, mes compétences et mon parcours.",
      images: [portfolio1],
      link: "https://github.com/yourusername/portfolio", // à mettre à jour
      technologies: ["React", "HTML", "CSS", "JavaScript"],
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
                    alt=""
                    aria-hidden="true"
                    className={styles.bgImage}
                  />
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
