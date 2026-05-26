import { experience } from "../data/portfolioData";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" style={{ background: "#f3f0ff" }}>
      <div className="container">
        <p className="section-label">Where I've worked</p>
        <h2 className="section-title">
          Work <span>Experience</span>
        </h2>

        <div className={styles.timeline}>
          {experience.map((job, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.left}>
                <div className={styles.badge}>
                  <span className={styles.period}>{job.period}</span>
                </div>
                <div className={styles.line} />
              </div>
              <div className={styles.card}>
                <div className={styles.header}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <p className={styles.company}>@ {job.company}</p>
                  </div>
                  <div className={styles.presentBadge}>Current</div>
                </div>
                <p className={styles.description}>{job.description}</p>
                <ul className={styles.bullets}>
                  {job.bullets.map((b, j) => (
                    <li key={j} className={styles.bullet}>
                      <span className={styles.arrowIcon}>→</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
