import Image from "next/image";
import Link from "next/link";
import type { CaseStudyCard as Card } from "@/content/caseStudies";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/paths";
import styles from "./CaseStudyCard.module.css";

type Props = {
  card: Card;
  locale: Locale;
  reverse?: boolean; // image on the left
};

export default function CaseStudyCard({ card, locale, reverse = false }: Props) {
  const t = getDictionary(locale).cases;
  const [first, second] = card.images;

  return (
    <article className={`${styles.card} ${reverse ? styles.reverse : ""}`}>
      <div className={styles.body}>
        <p className={styles.context}>{card.context[locale]}</p>
        <h3 className={styles.title}>{card.title[locale]}</h3>
        {card.status && <span className={styles.status}>{card.status[locale]}</span>}
        <p className={styles.description}>{card.description[locale]}</p>
        <p className={styles.role}>
          <strong>{t.role}</strong> {card.role[locale]}
        </p>
        <ul className={styles.chips} aria-label={t.artefacts}>
          {card.artefacts.map((a) => (
            <li key={a.en}>{a[locale]}</li>
          ))}
        </ul>
        <Link href={localizedHref(locale, `/case-studies/${card.slug}`)} className={`btn btn-primary ${styles.cta}`}>
          {t.view} →
        </Link>
      </div>

      <div className={`${styles.visual} ${card.imagePanel === "dark" ? styles.visualDark : styles.visualBeige}`}>
        <Image src={first.src} alt={first.alt[locale]} width={first.width} height={first.height} className={`${styles.shot} ${styles.shotLeft}`} sizes="180px" />
        <Image src={second.src} alt={second.alt[locale]} width={second.width} height={second.height} className={`${styles.shot} ${styles.shotRight}`} sizes="180px" />
      </div>
    </article>
  );
}
