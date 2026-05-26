import { personalInfo } from "../data/portfolioData";
import styles from "./Contact.module.css";

const contactItems = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    bg: "#ffd6e0",
    accent: "#ff8fab",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    bg: "#c8f7e4",
    accent: "#52b788",
  },
  {
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: "LinkedIn",
    value: "rajni-attri-b7a002286",
    href: personalInfo.linkedin,
    bg: "#bde0fe",
    accent: "#0078D4",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
    label: "Location",
    value: personalInfo.location,
    href: null,
    bg: "#ddd6f3",
    accent: "#9575cd",
  },
];

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <p className="section-label">Let's connect</p>
        <h2 className="section-title">
          Get in <span>Touch</span>
        </h2>

        <div className={styles.layout}>
          <div className={styles.left}>
            <p className={styles.intro}>
              I'm always open to new opportunities, collaborations, or just a good tech conversation.
              Feel free to reach out — I'll get back to you as soon as possible!
            </p>

            <div className={styles.cards}>
              {contactItems.map((item, i) => (
                <div
                  key={i}
                  className={styles.contactCard}
                  style={{ "--c-bg": item.bg, "--c-accent": item.accent }}
                >
                  <div className={styles.contactIcon}>{item.icon}</div>
                  <div className={styles.contactInfo}>
                    <span className={styles.contactLabel}>{item.label}</span>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : "_self"} rel="noreferrer" className={styles.contactValue}>
                        {item.value}
                      </a>
                    ) : (
                      <span className={styles.contactValue}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.resumeBlock}>
              <div className={styles.resumeText}>
                <p className={styles.resumeTitle}>Want my full resume?</p>
                <p className={styles.resumeSub}>Download my CV for a complete overview of my experience.</p>
              </div>
              <a href="/assets/Rajni_Attri_Resume.pdf" download className={styles.downloadBtn}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Download CV
              </a>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.decorBox}>
              <div className={styles.decorInner}>
                <div className={styles.bigInitial}>R</div>
                <p className={styles.decorName}>Rajni Attri</p>
                <p className={styles.decorRole}>Full Stack Developer</p>
                <div className={styles.decorDivider} />
                <p className={styles.decorTag}>Open to opportunities</p>
                <div className={styles.decorBlob1} />
                <div className={styles.decorBlob2} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
