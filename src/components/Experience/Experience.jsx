import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { ChevronDown, Download } from "lucide-react";
import styles from "./Experience.module.css";

import czamLogo from "../../assets/cezam_logo.jpg";
import healthmovLogo from "../../assets/healthmov_logo.jpg";
import fractalLogo from "../../assets/fractal_systems_logo.jpg";

const timelineData = [
    {
        logo: czamLogo,
        title: { en: "Full Stack Developer", fr: "Développeur Full Stack" },
        company: {
            en: "Cézam · Apprenticeship",
            fr: "Cézam · Contrat en alternance",
        },
        period: {
            en: "Sept 2023 - Present",
            fr: "sept. 2023 - aujourd'hui",
        },
        location: {
            en: "Bordeaux, France · On-site",
            fr: "Bordeaux, France · Sur site",
        },
        description: {
            en: "Full-stack + AI apprenticeship: built an internal web app to manage housing loan applications.",
            fr: "Alternance full-stack + IA : création d'une application interne pour le traitement des dossiers clients liés à des prêts immobiliers.",
        },
        skills: ["React.js", "Flask", "Python", "Node.js", "TypeScript", "Docker", "OCR"],
    },
    {
        logo: healthmovLogo,
        title: { en: "Web Developer", fr: "Développeur web" },
        company: { en: "HealthMov · Internship", fr: "HealthMov · Stage" },
        period: {
            en: "Apr 2023 - Sept 2023 · 6m",
            fr: "avr. 2023 - sept. 2023 · 6 mois",
        },
        location: {
            en: "Dubai, UAE · Hybrid",
            fr: "Dubaï, Émirats arabes unis · Hybride",
        },
        description: {
            en: "Front-end React intern: improved UI for client portal and admin back-office; integrated APIs with backend.",
            fr: "Stage front-end React : amélioration des interfaces utilisateur pour le portail client et le back-office.",
        },
        skills: ["React.js", "JavaScript", "REST API", "Git", "Docker"],
    },
    {
        logo: fractalLogo,
        title: { en: "Unity Developer", fr: "Développeur Unity" },
        company: {
            en: "Fractal Systems · Internship",
            fr: "Fractal Systems · Stage",
        },
        period: {
            en: "Sept 2021 - Dec 2021 · 4m",
            fr: "sept. 2021 - déc. 2021 · 4 mois",
        },
        location: { en: "Dubai, UAE", fr: "Dubaï, Émirats arabes unis" },
        description: {
            en: "Unity-based mini-game development and prototyping.",
            fr: "Création et utilisation d'Unity pour mini-jeux.",
        },
        skills: ["C#", "Unity", "Game Design"],
    },
];

const personalData = {
    hobbies: {
        en: ["Video Games", "Travel", "Reading"],
        fr: ["Jeux Vidéo", "Voyage", "Lecture"],
    },
    interests: {
        en: ["AI & Machine Learning", "Finance"],
        fr: ["IA & Machine Learning", "Finance"],
    },
    languages: {
        en: ["French (Native)", "English (Fluent)"],
        fr: ["Français (Natif)", "Anglais (Courant)"],
    },
};

const Experience = () => {
    const { language } = useLanguage();
    const { isDark } = useTheme();
    const [showPersonal, setShowPersonal] = useState(false);

    return (
        <section id="experience" className={`${styles.experienceSection} ${isDark ? styles.dark : ''}`}>
            <h2 className={styles.sectionTitle}>
                {language === "en" ? "Experience" : "Expérience"}
            </h2>

            <div className={styles.timeline}>
                {timelineData.map((item, index) => (
                    <div key={index} className={styles.timelineItem}>
                        <div className={styles.timelineMarker}>
                            <img
                                src={item.logo}
                                alt={`${item.company[language]} logo`}
                                className={styles.logo}
                            />
                        </div>
                        <div className={styles.timelineContent}>
                            <h3 className={styles.jobTitle}>{item.title[language]}</h3>
                            <p className={styles.company}>{item.company[language]}</p>
                            <p className={styles.period}>{item.period[language]}</p>
                            <p className={styles.location}>{item.location[language]}</p>
                            <p className={styles.description}>{item.description[language]}</p>
                            <div className={styles.skills}>
                                {item.skills.map((skill) => (
                                    <span key={skill} className={styles.pill}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.cvSection}>
                <a href="/path-to-french-cv.pdf" className={styles.cvLink} download>
                    <Download size={18} />
                    {language === "en" ? "French CV" : "CV Français"}
                </a>
                <a href="/path-to-international-cv.pdf" className={styles.cvLink} download>
                    <Download size={18} />
                    {language === "en" ? "International CV" : "CV International"}
                </a>
            </div>

            <button
                className={styles.knowMoreButton}
                onClick={() => setShowPersonal(!showPersonal)}
            >
                <span>{language === "en" ? "More about me" : "En savoir plus sur moi"}</span>
                <ChevronDown
                    className={`${styles.chevron} ${showPersonal ? styles.rotate : ''}`}
                    size={20}
                />
            </button>

            <div className={`${styles.personalSection} ${showPersonal ? styles.show : ''}`}>
                <div className={styles.personalGrid}>
                    <div className={styles.personalCard}>
                        <h4>{language === "en" ? "Hobbies" : "Loisirs"}</h4>
                        <ul>
                            {personalData.hobbies[language].map((hobby, i) => (
                                <li key={i}>{hobby}</li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.personalCard}>
                        <h4>{language === "en" ? "Interests" : "Centres d'intérêt"}</h4>
                        <ul>
                            {personalData.interests[language].map((interest, i) => (
                                <li key={i}>{interest}</li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.personalCard}>
                        <h4>{language === "en" ? "Languages" : "Langues"}</h4>
                        <ul>
                            {personalData.languages[language].map((lang, i) => (
                                <li key={i}>{lang}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
