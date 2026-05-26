import { education, certifications } from "../data/portfolioData";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section id="education" style={{ background: "#f3f0ff" }}>
      <div className="container">
        <p className="section-label">My academic background</p>
        <h2 className="section-title">
          Education & <span>Certifications</span>
        </h2>

        <div className={styles.grid}>
          {/* Education Card */}
          <div className={styles.eduCard}>
            <div className={styles.eduTop}>
              <div className={styles.iconWrap} style={{ background: "#bde0fe" }}>
                <svg width="22" height="22" fill="none" stroke="#4a90e2" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 14l9-5-9-5-9 5 9 5z"/>
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                </svg>
              </div>
              <div className={styles.cgpaBadge}>CGPA: {education.cgpa}</div>
            </div>
            <h3 className={styles.degree}>{education.degree}</h3>
            <p className={styles.institution}>{education.institution}</p>
            <p className={styles.period}>{education.period}</p>

            <div className={styles.divider} />

            <p className={styles.coursesLabel}>Relevant Courses</p>
            <div className={styles.courses}>
              {education.courses.map((c) => (
                <span key={c} className={styles.courseTag}>{c}</span>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className={styles.certCol}>
            <h3 className={styles.certHeading}>Certifications</h3>
            {certifications.map((cert, i) => (
              <a
                key={i}
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className={styles.certCard}
                style={{ "--cert-bg": cert.color, "--cert-accent": cert.accent }}
              >
                <div className={styles.certLeft}>
                  <div className={styles.certBadge}>{cert.badge}</div>
                  <div>
                    <p className={styles.certName}>{cert.name}</p>
                    <p className={styles.certIssuer}>Issued by {cert.issuer}</p>
                  </div>
                </div>
                <div className={styles.certArrow}>↗</div>
              </a>
            ))}

            {/* Azure badge visual */}
            <div className={styles.azureCard}>
              <div className={styles.azureIcon}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M13.05 4.24L6.56 18.05l2.47.01 1.28-3.22h4.63l2.1 3.22h2.47L13.05 4.24zm-.74 3.9l1.64 3.64H10.7l1.61-3.64z" fill="#0078D4"/>
                </svg>
              </div>
              <div>
                <p className={styles.azureTitle}>Microsoft Azure</p>
                <p className={styles.azureSub}>Fundamentals Certified — AZ-900</p>
              </div>
              <a
                href="https://drive.google.com/file/d/1nOGHkdMAibQyNfiC6K0w0EjG27GxCtvV/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className={styles.viewCertBtn}
                onClick={(e) => e.stopPropagation()}
              >
                View Certificate ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
