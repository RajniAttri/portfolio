import { useState } from "react";
import { projects } from "../data/portfolioData";
import styles from "./Projects.module.css";

export default function Projects() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="projects">
      <div className="container">
        <p className="section-label">What I've built</p>
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <div
              key={i}
              className={styles.card}
              style={{ "--proj-bg": p.color, "--proj-accent": p.accent }}
            >
              <div className={styles.cardTop}>
                <div className={styles.iconBox}>
                  <span className={styles.iconNum}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className={styles.techList}>
                  {p.tech.slice(0, 3).map((t) => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                  {p.tech.length > 3 && (
                    <span className={styles.techTag}>+{p.tech.length - 3}</span>
                  )}
                </div>
              </div>

              <h3 className={styles.title}>{p.name}</h3>
              <p className={styles.desc}>{p.description}</p>

              <button
                className={styles.expandBtn}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                {expanded === i ? "Hide details ↑" : "View details ↓"}
              </button>

              {expanded === i && (
                <ul className={styles.bullets}>
                  {p.bullets.map((b, j) => (
                    <li key={j} className={styles.bullet}>
                      <span className={styles.bulletDot} />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
