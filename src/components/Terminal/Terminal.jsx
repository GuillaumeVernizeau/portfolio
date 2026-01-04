import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Terminal.module.css';

const Terminal = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();

  const skills = ['React', 'Python', 'TypeScript', 'Flask', 'Node.js', 'Docker', 'OpenCV', 'Git'];

  return (
    <section id="about" className={`${styles.aboutSection} ${isDark ? styles.dark : ''}`}>
      {/* Hero intro */}
      <div className={styles.heroIntro}>
        <h1 className={styles.heroTitle}>
          {language === 'en' ? "Hello, I'm Guillaume" : 'Bonjour, je suis Guillaume'}
        </h1>
        <p className={styles.heroSubtitle}>
          {language === 'en' ? 'Full Stack Developer' : 'Développeur Full Stack'}
        </p>
      </div>

      {/* Terminal */}
      <div className={styles.terminal}>
        <div className={styles.titleBar}>
          <div className={styles.buttons}>
            <span className={`${styles.button} ${styles.close}`}></span>
            <span className={`${styles.button} ${styles.minimize}`}></span>
            <span className={`${styles.button} ${styles.maximize}`}></span>
          </div>
          <span className={styles.title}>terminal@guillaume</span>
        </div>
        <div className={styles.body}>
          <div className={styles.line}>
            <span className={styles.prompt}>~$</span>
            <span className={styles.command}>whoami</span>
          </div>
          <div className={styles.line}>
            <span className={`${styles.output} ${styles.highlight}`}>Guillaume Vernizeau</span>
          </div>

          <div className={styles.line}>
            <span className={styles.prompt}>~$</span>
            <span className={styles.command}>cat bio.txt</span>
          </div>
          <div className={styles.line}>
            <span className={styles.output}>
              {language === 'en'
                ? '5th year Epitech student. Clean designs, Python dev, AI enthusiast.'
                : 'Étudiant en 5e année à Epitech. Designs épurés, dev Python, passionné IA.'}
            </span>
          </div>

          <div className={styles.line}>
            <span className={styles.prompt}>~$</span>
            <span className={styles.command}>ls skills/</span>
          </div>
          <div className={styles.skillsList}>
            {skills.map((skill, i) => (
              <span key={i} className={styles.skill}>{skill}</span>
            ))}
          </div>

          <div className={styles.line}>
            <span className={styles.prompt}>~$</span>
            <span className={styles.command}>cat contact.txt</span>
          </div>
          <div className={styles.links}>
            <a href="https://github.com/GuillaumeVernizeau" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <Github size={14} /> github.com/GuillaumeVernizeau
            </a>
            <a href="https://linkedin.com/in/guillaume-vernizeau" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <Linkedin size={14} /> linkedin.com/in/guillaume-vernizeau
            </a>
            <a href="mailto:guillaume.vernizeau@gmail.com" className={styles.link}>
              <Mail size={14} /> guillaume.vernizeau@gmail.com
            </a>
          </div>
          <span className={styles.cursor}></span>
        </div>
      </div>
    </section>
  );
};

export default Terminal;
