import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { translations } from "../translations";
import styles from "./About.module.css";
import czamLogo from "../assets/cezam_logo.jpg";
import healthmovLogo from "../assets/healthmov_logo.jpg";
import fractalLogo from "../assets/fractal_systems_logo.jpg";
import { ChevronDown, Github, Linkedin, Mail, Download } from "lucide-react";
import PP from "../assets/PP/pp.jpg";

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
      en: "Bordeaux, Nouvelle-Aquitaine, France · On-site",
      fr: "Bordeaux, Nouvelle-Aquitaine, France · Sur site",
    },
    description: {
      en: "Full-stack + AI apprenticeship: built an internal web app to manage housing loan applications.",
      fr: "Alternance full-stack + IA : création d'une application interne pour le traitement des dossiers clients liés à des prêts immobiliers.",
    },
    skills: [
      "React.js",
      "Flask",
      "Python",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "OpenCV",
      "Git",
      "Docker",
      "OCR",
    ],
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
      en: "Front-end React intern: improved UI for client portal and admin back-office; integrated APIs and services with backend.",
      fr: "Stage front-end React : amélioration des interfaces utilisateur pour le portail client et le back-office ; intégration des API et services avec le back-end.",
    },
    skills: [
      "Python",
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "REST",
      "API",
      "Git",
      "Webpack",
      "Docker",
    ],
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
    skills: ["C#", "Unity", "Game Design", "3D Modeling"],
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

const About = () => {
  const { language } = useLanguage();
  const { isDark } = useTheme();
  const [showMore, setShowMore] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMore(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    const trigger = document.getElementById("know-more-trigger");
    if (trigger) {
      observer.observe(trigger);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : ""}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {translations["about.title"][language]}
        </h1>
        <div className={styles.grid}>
          <div>
            <img
              src={PP}
              alt="Profile"
              className={styles.image}
            />
          </div>
          <div className={styles.introSection}>
            <p className={styles.text}>
              {language === "en"
                ? "Currently in my 5th and final year at Epitech, I specialize in creating clean, user-friendly designs. I enjoy developing Python applications that simplify everyday tasks and am increasingly interested in AI technologies."
                : "En 5ème et dernière année à Epitech, je me spécialise dans la conception de designs intuitifs et épurés. Je développe avec plaisir des applications Python pour faciliter le quotidien et je m'intéresse de plus en plus aux technologies d'intelligence artificielle."}
            </p>
            <div className={styles.links}>
              <a
                href="https://github.com/GuillaumeVernizeau"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/guillaume-vernizeau/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
              <div className={styles.socialLink}>
                <Mail size={20} />
                <span>guillaume.vernizeau@gmail.com</span>
              </div>
            </div>
            <div className={styles.cvLinks}>
              <a
                href="/path-to-french-cv.pdf"
                className={styles.cvLink}
                download
              >
                <Download size={20} />
                <span>{language === "en" ? "French CV" : "CV Français"}</span>
              </a>
              <a
                href="/path-to-international-cv.pdf"
                className={styles.cvLink}
                download
              >
                <Download size={20} />
                <span>
                  {language === "en" ? "International CV" : "CV International"}
                </span>
              </a>
            </div>
          </div>
        </div>

        <h2 className={styles.title}>
          {translations["about.experience"][language]}
        </h2>
        <div className={styles.timeline}>
          {timelineData.map((item, index) => (
            <div key={index} className={styles.timelineItem}>
              <img
                src={item.logo}
                alt={`${item.company[language]} logo`}
                className={styles.timelineLogo}
              />
              <div className={styles.timelineDetails}>
                <h3 className={styles.timelineTitle}>{item.title[language]}</h3>
                <p className={styles.timelineCompany}>
                  {item.company[language]}
                </p>
                <p className={styles.timelinePeriod}>{item.period[language]}</p>
                <p className={styles.timelineLocation}>
                  {item.location[language]}
                </p>
                {item.description && (
                  <p className={styles.timelineDescription}>
                    {item.description[language]}
                  </p>
                )}
                <div className={styles.timelineSkills}>
                  {item.skills.map((skill) => (
                    <span key={skill} className={styles.pill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          id="know-more-trigger"
          className={styles.knowMoreSection}
          onClick={() => setShowMore(!showMore)}
        >
          <span>{translations["about.knowMore"][language]}</span>
          <ChevronDown
            className={`${styles.chevron} ${showMore ? styles.rotate : ""}`}
            size={24}
          />
        </div>

        <div
          className={`${styles.personalSection} ${showMore ? styles.show : ""}`}
        >
          <h2 className={styles.title}>
            {translations["about.personal"][language]}
          </h2>

          <div className={styles.personalGrid}>
            <div className={styles.personalCard}>
              <h3>{language === "en" ? "Hobbies" : "Loisirs"}</h3>
              <ul>
                {personalData.hobbies[language].map((hobby, index) => (
                  <li key={index}>{hobby}</li>
                ))}
              </ul>
            </div>

            <div className={styles.personalCard}>
              <h3>{language === "en" ? "Interests" : "Centres d'intérêt"}</h3>
              <ul>
                {personalData.interests[language].map((interest, index) => (
                  <li key={index}>{interest}</li>
                ))}
              </ul>
            </div>

            <div className={styles.personalCard}>
              <h3>{language === "en" ? "Languages" : "Langues"}</h3>
              <ul>
                {personalData.languages[language].map((lang, index) => (
                  <li key={index}>{lang}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
