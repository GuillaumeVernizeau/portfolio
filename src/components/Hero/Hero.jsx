import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
    const { language } = useLanguage();
    const { isDark } = useTheme();

    const scrollToTerminal = () => {
        document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className={`${styles.container} ${isDark ? styles.dark : ''}`}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    {language === 'en' ? "Hello, I'm Guillaume" : 'Bonjour, je suis Guillaume'}
                </h1>
                <p className={styles.subtitle}>
                    <span className={styles.highlight}>
                        {language === 'en' ? 'Full Stack Developer' : 'Développeur Full Stack'}
                    </span>
                </p>
                <div className={styles.socialLinks}>
                    <a
                        href="https://github.com/GuillaumeVernizeau"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label="GitHub"
                    >
                        <Github size={24} />
                    </a>
                    <a
                        href="https://linkedin.com/in/guillaume-vernizeau"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={24} />
                    </a>
                    <a
                        href="mailto:guillaume.vernizeau@gmail.com"
                        className={styles.socialLink}
                        aria-label="Email"
                    >
                        <Mail size={24} />
                    </a>
                </div>
            </div>

            <button className={styles.scrollIndicator} onClick={scrollToTerminal} aria-label="Scroll down">
                <ChevronDown size={32} />
            </button>
        </section>
    );
};

export default Hero;
