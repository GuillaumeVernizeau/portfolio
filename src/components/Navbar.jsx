import React, { useState, useRef, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Moon, Sun, Languages } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { translations } from "../translations";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const { language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [pillStyle, setPillStyle] = useState({});
  const navLinksRef = useRef({});
  const location = useLocation();

  useEffect(() => {
    const updatePillPosition = () => {
      const currentPath = location.pathname;
      const activeLink = navLinksRef.current[currentPath];

      if (activeLink) {
        setPillStyle({
          width: `${activeLink.offsetWidth}px`,
          transform: `translateX(${activeLink.offsetLeft}px) translateY(-50%)`,
          opacity: 1,
        });
      }
    };

    updatePillPosition();
    window.addEventListener("resize", updatePillPosition);

    return () => window.removeEventListener("resize", updatePillPosition);
  }, [location, language]);

  const storeRef = (path) => (el) => {
    if (el) {
      navLinksRef.current[path] = el;
    }
  };

  return (
    <nav className={styles.nav}>
      <div className={`${styles.container} ${isDark ? styles.dark : ""}`}>
        <div className={styles.desktopMenu}>
          <div className={styles.navLinks}>
            <div className={styles.pill} style={pillStyle} />
            <NavLink
              ref={storeRef("/")}
              to="/"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              {translations["nav.home"][language]}
            </NavLink>
            <NavLink
              ref={storeRef("/about")}
              to="/about"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              {translations["nav.about"][language]}
            </NavLink>
            <NavLink
              ref={storeRef("/work")}
              to="/work"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              {translations["nav.work"][language]}
            </NavLink>
            {/* <NavLink
              ref={storeRef("/contact")}
              to="/contact"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              {translations["nav.contact"][language]}
            </NavLink> */}
          </div>
          <div className={styles.controls}>
            <button
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
              className={styles.button}
              aria-label="Toggle language"
            >
              <span className={styles.languageLabel}>
                {language.toUpperCase()}
              </span>
            </button>
            <button
              onClick={toggleTheme}
              className={styles.button}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
