import Link from "next/link";
import { site } from "@/config/site";
import { skills } from "@/content/skills";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/paths";
import HeroIllustration from "./HeroIllustration";
import SocialLinks from "./SocialLinks";
import styles from "./Hero.module.css";

type Props = { locale: Locale };

export default function Hero({ locale }: Props) {
  const t = getDictionary(locale).hero;

  return (
    <section id="home" className={`container ${styles.hero}`}>
      <div className={styles.content}>
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className={styles.title}>
          Nair <span>Teca</span>
        </h1>
        <p className={styles.tagline}>{t.tagline}</p>
        <div className={styles.actions}>
          <div className={styles.ctas}>
            <Link href={localizedHref(locale, "/#cases")} className="btn btn-primary">
              {t.ctaCases}
            </Link>
            <a href={site.cvPath} className="btn btn-outline" target="_blank" rel="noreferrer">
              {t.ctaCv}
            </a>
          </div>
          <span className={styles.divider} aria-hidden="true" />
          <SocialLinks locale={locale} variant="icons" />
        </div>
        <ul className={styles.skills} aria-label={t.skillsLabel}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      {/* Interactive illustration: desktop and tablet only */}
      <div className={styles.illustration}>
        <HeroIllustration t={t.illustration} />
      </div>
    </section>
  );
}
