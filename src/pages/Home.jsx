import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../translations';
import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : ''}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {translations['home.title'][language]}
        </h1>
        <p className={styles.subtitle}>
          <span className={styles.highlight}>{translations['home.subtitle'][language]}</span>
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
      </div>
    </div>
  );
};

export default Home;