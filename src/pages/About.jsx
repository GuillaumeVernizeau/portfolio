import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../translations';
import styles from './About.module.css';

const About = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : ''}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {translations['about.title'][language]}
        </h1>
        <div className={styles.grid}>
          <div>
            <img
              src="https://images.unsplash.com/photo-1517849845537-4d257902454a"
              alt="Profile"
              className={styles.image}
            />
          </div>
          <div>
            <p className={styles.text}>
              {language === 'en'
                ? "I'm a passionate developer with experience in building modern web applications. I specialize in React, Node.js, and TypeScript."
                : "Je suis un développeur passionné avec de l'expérience dans la création d'applications web modernes. Je me spécialise en React, Node.js et TypeScript."}
            </p>
            <p className={styles.text}>
              {language === 'en'
                ? "I love creating elegant solutions to complex problems and am always eager to learn new technologies."
                : "J'aime créer des solutions élégantes à des problèmes complexes et je suis toujours désireux d'apprendre de nouvelles technologies."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;