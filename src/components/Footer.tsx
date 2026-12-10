import { site } from "@/config/site";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import SocialLinks from "./SocialLinks";
import styles from "./Footer.module.css";

type Props = { locale: Locale };

export default function Footer({ locale }: Props) {
  const t = getDictionary(locale).footer;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h2 className={styles.talk}>
            {t.talk}
            <span>.</span>
          </h2>
          <p className={styles.intro}>{t.intro}</p>
        </div>
        <SocialLinks locale={locale} variant="labeled" />
      </div>
      <p className={`container ${styles.copy}`}>
        © {year} {site.name}. {t.rights}
      </p>
    </footer>
  );
}
