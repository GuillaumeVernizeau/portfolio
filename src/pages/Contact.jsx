import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../translations';
import { ExternalLink } from 'lucide-react';
import styles from './Work.module.css';

const Work = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();

  const projects = [
    {
      title: language === 'en' ? 'Project 1' : 'Projet 1',
      description: language === 'en'
        ? 'A modern web application built with React and TypeScript, featuring real-time updates and a responsive design'
        : 'Une application web moderne construite avec React et TypeScript, avec des mises à jour en temps réel et un design responsive',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
      link: 'https://github.com/yourusername/project1',
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL']
    },
    {
      title: language === 'en' ? 'Project 2' : 'Projet 2',
      description: language === 'en'
        ? 'Full-stack e-commerce platform with secure payment processing and inventory management'
        : 'Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
      link: 'https://github.com/yourusername/project2',
      technologies: ['React', 'JavaScript', 'Express', 'MongoDB']
    },
    {
        title: language === 'en' ? 'Project 2' : 'Projet 2',
        description: language === 'en'
          ? 'Full-stack e-commerce platform with secure payment processing and inventory management'
          : 'Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
        link: 'https://github.com/yourusername/project2',
        technologies: ['React', 'JavaScript', 'Express', 'MongoDB']
      },
      {
        title: language === 'en' ? 'Project 2' : 'Projet 2',
        description: language === 'en'
          ? 'Full-stack e-commerce platform with secure payment processing and inventory management'
          : 'Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks',
        image: 'https://images.unsplash.com/photo-1700222525485-7fe9e753e405?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        link: 'https://github.com/yourusername/project2',
        technologies: ['React', 'JavaScript', 'Express', 'MongoDB']
      },
      {
        title: language === 'en' ? 'Project 2' : 'Projet 2',
        description: language === 'en'
          ? 'Full-stack e-commerce platform with secure payment processing and inventory management'
          : 'Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks',
        image: 'https://images.unsplash.com/photo-1700222525485-7fe9e753e405?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        link: 'https://github.com/yourusername/project2',
        technologies: ['React', 'JavaScript', 'Express', 'MongoDB']
      },
      {
        title: language === 'en' ? 'Project 2' : 'Projet 2',
        description: language === 'en'
          ? 'Full-stack e-commerce platform with secure payment processing and inventory management'
          : 'Plateforme e-commerce full-stack avec traitement sécurisé des paiements et gestion des stocks',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
        link: 'https://github.com/yourusername/project2',
        technologies: ['React', 'JavaScript', 'Express', 'MongoDB']
      },
  ];

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : ''}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {translations['work.title'][language]}
        </h1>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={project.image}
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
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;