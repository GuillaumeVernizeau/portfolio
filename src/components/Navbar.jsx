import React, { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const { language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('about');

  const sections = [
    { id: 'about', label: { en: 'About', fr: 'À propos' } },
    { id: 'projects', label: { en: 'Projects', fr: 'Projets' } },
    { id: 'experience', label: { en: 'Experience', fr: 'Expérience' } },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${isDark ? styles.dark : ''}`}>
      <div className={styles.links}>
        {sections.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`${styles.link} ${activeSection === id ? styles.active : ''}`}
          >
            {label[language]}
          </button>
        ))}
      </div>

      <div className={styles.controls}>
        <button onClick={() => setLanguage(language === "en" ? "fr" : "en")} className={styles.control}>
          {language.toUpperCase()}
        </button>
        <button onClick={toggleTheme} className={styles.control}>
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
