import { caseStudyCards } from "@/content/caseStudies";
import { projects } from "@/content/projects";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import About from "./About";
import CaseStudyCard from "./CaseStudyCard";
import Hero from "./Hero";
import styles from "./HomePage.module.css";

type Props = { locale: Locale };

export default function HomePage({ locale }: Props) {
  const t = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} />
      <About locale={locale} />

      <section id="cases" className={`container ${styles.section}`}>
        <div className={styles.heading}>
          <h2 className={styles.title}>{t.cases.title}</h2>
          <p className={styles.subtitle}>{t.cases.subtitle}</p>
        </div>
        <div className={styles.cards}>
          {caseStudyCards.map((card, i) => (
            <CaseStudyCard key={card.slug} card={card} locale={locale} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {projects.length > 0 && (
        <section id="projects" className={`container ${styles.section}`}>
          <h2 className={styles.titleSmall}>{t.projects.title}</h2>
          <div className={styles.projects}>
            {projects.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className={styles.project}>
                <span className={styles.stack}>{p.stack}</span>
                <span className={styles.projectName}>{p.name}</span>
                <span className={styles.projectText}>{p.description[locale]}</span>
                <span className={styles.projectLink}>{t.projects.viewCode} →</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
