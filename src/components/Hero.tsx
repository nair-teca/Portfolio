import Link from "next/link";
import { site } from "@/config/site";
import { skills } from "@/content/skills";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/paths";
import styles from "./Hero.module.css";

type Props = { locale: Locale };

export default function Hero({ locale }: Props) {
  const t = getDictionary(locale).hero;

  return (
    <section id="home" className={`container ${styles.hero}`}>
      <p className="eyebrow">{t.eyebrow}</p>
      <h1 className={styles.title}>
        Nair <span>Teca</span>
      </h1>
      <p className={styles.tagline}>{t.tagline}</p>
      <div className={styles.actions}>
        <Link href={localizedHref(locale, "/#cases")} className="btn btn-primary">
          {t.ctaCases}
        </Link>
        <a href={site.cvPath} className="btn btn-outline" target="_blank" rel="noreferrer">
          {t.ctaCv}
        </a>
      </div>
      <ul className={styles.skills} aria-label={t.skillsLabel}>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
