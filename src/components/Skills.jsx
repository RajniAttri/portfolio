import { skills } from "../data/portfolioData";
import styles from "./Skills.module.css";

const categoryColors = {
  Backend: { bg: "#c8f7e4", accent: "#52b788" },
  Frontend: { bg: "#ffd6e0", accent: "#ff8fab" },
  Databases: { bg: "#bde0fe", accent: "#4a90e2" },
  "Cloud & DevOps": { bg: "#ddd6f3", accent: "#9575cd" },
  Tools: { bg: "#ffe5cc", accent: "#f4a261" },
  Concepts: { bg: "#fff3b0", accent: "#e9c46a" },
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="section-label">What I work with</p>
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>

        <div className={styles.grid}>
          {Object.entries(skills).map(([category, items]) => {
            const { bg, accent } = categoryColors[category] || { bg: "#f0f0f0", accent: "#aaa" };
            return (
              <div
                key={category}
                className={styles.card}
                style={{ "--card-accent": accent, "--card-bg": bg }}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.dot} />
                  <h3 className={styles.categoryTitle}>{category}</h3>
                </div>
                <div className={styles.tags}>
                  {items.map((item) => (
                    <span key={item} className={styles.tag}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
