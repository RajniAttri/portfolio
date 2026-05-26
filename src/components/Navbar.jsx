import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (link) => {
    setActive(link);
    setMenuOpen(false);
    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <span className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          RA<span className={styles.dot}>.</span>
        </span>
        <ul className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
          {links.map((l) => (
            <li key={l}>
              <button
                className={`${styles.link} ${active === l ? styles.activeLink : ""}`}
                onClick={() => handleNav(l)}
              >
                {l}
              </button>
            </li>
          ))}
          <li>
            <a
              href="/assets/Rajni_Attri_Resume.pdf"
              download
              className={styles.resumeBtn}
            >
              Resume ↓
            </a>
          </li>
        </ul>
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.barOpen1 : styles.bar} />
          <span className={menuOpen ? styles.barOpen2 : styles.bar} />
          <span className={menuOpen ? styles.barOpen3 : styles.bar} />
        </button>
      </div>
    </nav>
  );
}
