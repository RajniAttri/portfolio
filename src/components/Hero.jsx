import { personalInfo } from "../data/portfolioData";
import styles from "./Hero.module.css";

const techBubbles = [
  { label: "Node.js", top: "18%", left: "72%", bg: "#c8f7e4", delay: "0s" },
  { label: "React.js", top: "60%", left: "78%", bg: "#bde0fe", delay: "0.4s" },
  { label: "Azure", top: "75%", left: "65%", bg: "#ddd6f3", delay: "0.2s" },
  { label: "NestJS", top: "28%", left: "83%", bg: "#ffd6e0", delay: "0.6s" },
  { label: "Docker", top: "48%", left: "88%", bg: "#ffe5cc", delay: "0.8s" },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.blob3} />
      </div>

      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <p className={`${styles.greeting} section-label`}>Hello, I'm</p>
            <h1 className={styles.name}>
              Rajni<br />
              <span className={styles.nameAccent}>Attri</span>
            </h1>
            <p className={styles.role}>Full Stack Developer</p>
            <p className={styles.summary}>{personalInfo.summary}</p>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>1+</span>
                <span className={styles.statLabel}>Year Exp</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>3</span>
                <span className={styles.statLabel}>Projects</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>AZ-900</span>
                <span className={styles.statLabel}>Certified</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a
                href="#contact"
                className={styles.primaryBtn}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Get in touch
              </a>
              <a href="/assets/Rajni_Attri_Resume.pdf" download className={styles.secondaryBtn}>
                Download CV ↓
              </a>
            </div>

            <div className={styles.socials}>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={styles.socialLink}>
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className={styles.socialLink}>
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatarRing} />
              <div className={styles.avatar}>
                <span>RA</span>
              </div>
            </div>
            {techBubbles.map((b) => (
              <div
                key={b.label}
                className={styles.bubble}
                style={{ top: b.top, left: b.left, background: b.bg, animationDelay: b.delay }}
              >
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
