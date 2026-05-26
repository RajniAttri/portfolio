import { personalInfo } from "../data/portfolioData";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.logo}>RA<span>.</span></span>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Rajni Attri · Built with React.js
          </p>
          <div className={styles.links}>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={styles.link}>LinkedIn</a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className={styles.link}>GitHub</a>
            <a href={`mailto:${personalInfo.email}`} className={styles.link}>Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
