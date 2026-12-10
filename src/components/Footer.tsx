import { site } from "@/config/site";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import styles from "./Footer.module.css";

type Props = { locale: Locale };

export default function Footer({ locale }: Props) {
  const t = getDictionary(locale).footer;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.talk}>
          {t.talk}
          <span>.</span>
        </p>
        <div className={styles.links}>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {site.github && (
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
        </div>
      </div>
      <p className={`container ${styles.copy}`}>
        © {year} {site.name}. {t.rights}
      </p>
    </footer>
  );
}
