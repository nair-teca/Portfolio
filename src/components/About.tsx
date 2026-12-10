import { getDictionary, type Locale } from "@/i18n/dictionaries";
import styles from "./About.module.css";

type Props = { locale: Locale };

export default function About({ locale }: Props) {
  const t = getDictionary(locale).about;
  const lastIndex = t.timeline.length - 1;

  return (
    <section id="about" className={`container ${styles.about}`}>
      <div className={styles.text}>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className={styles.title}>{t.title}</h2>
        {t.paragraphs.map((p) => (
          <p key={p} className={styles.paragraph}>
            {p}
          </p>
        ))}
      </div>

      <ol className={styles.timeline}>
        {t.timeline.map((step, i) => (
          <li key={step.title} className={`${styles.step} ${i === lastIndex ? styles.current : ""}`}>
            <span className={styles.dot} aria-hidden="true" />
            <div>
              <p className={styles.when}>{step.when}</p>
              <p className={styles.stepTitle}>{step.title}</p>
              <p className={styles.stepText}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
