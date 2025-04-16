// src/components/About.jsx
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../translations';
import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : ''}`}>      
      <div className={styles.grid}>
        {/* Left: profile image */}
        <div className={styles.imageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1517849845537-4d257902454a"
            alt="Profile"
            className={styles.image}
          />
        </div>

        {/* Right: greeting, subtitle, links & description */}
        <div className={styles.content}>
          <h1 className={styles.greeting}>
            {language === 'en' ? "Hi, I'm Your Name" : "Salut, je suis Votre Nom"}
          </h1>
          <p className={styles.subtitle}>
            {translations['home.subtitle'][language]}
          </p>

          <div className={styles.socialLinks}>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:your.email@example.com"
              className={styles.socialLink}
            >
              <Mail size={24} />
            </a>
          </div>

          <p className={styles.description}>
            {language === 'en'
              ? "I'm a passionate developer with experience in building modern web applications. I specialize in React, Node.js, and TypeScript."
              : "Je suis un développeur passionné avec de l'expérience dans la création d'applications web modernes. Je me spécialise en React, Node.js et TypeScript."}
          </p>
          <p className={styles.description}>
            {language === 'en'
              ? "I love creating elegant solutions to complex problems and am always eager to learn new technologies."
              : "J'aime créer des solutions élégantes à des problèmes complexes et je suis toujours désireux d'apprendre de nouvelles technologies."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;