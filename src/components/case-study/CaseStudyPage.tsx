import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/paths";
import SectionView from "./SectionView";
import styles from "./CaseStudy.module.css";

type Props = { study: CaseStudy; locale: Locale };

export default function CaseStudyPage({ study, locale }: Props) {
  const t = getDictionary(locale).caseStudy;

  return (
    <article className="container theme-light">
      <Link href={localizedHref(locale, "/#cases")} className={styles.back}>
        ← {t.back}
      </Link>

      <header className={styles.header}>
        <p className="eyebrow">{study.eyebrow[locale]}</p>
        <h1 className={styles.title}>{study.title[locale]}</h1>
        {study.status && <span className={styles.status}>{study.status[locale]}</span>}
        <p className={styles.lead}>{study.lead[locale]}</p>
      </header>

      <dl className={styles.summary}>
        {study.summary.map((item) => (
          <div key={item.label.en} className={styles.summaryItem}>
            <dt>{item.label[locale]}</dt>
            <dd>{item.value[locale]}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label={t.onThisPage}>
          <p className={styles.tocTitle}>{t.onThisPage}</p>
          <ol>
            {study.sections.map((section, i) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span> {section.title[locale]}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.sections}>
          {study.sections.map((section, i) => (
            <section key={section.id} id={section.id} className={styles.section}>
              <p className={styles.number}>{String(i + 1).padStart(2, "0")}</p>
              <h2 className={styles.sectionTitle}>{section.title[locale]}</h2>
              <SectionView section={section} locale={locale} />
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
