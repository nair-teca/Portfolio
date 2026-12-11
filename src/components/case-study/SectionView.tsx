import Image from "next/image";
import type { Section } from "@/content/case-studies";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import DiagramView from "./DiagramView";
import ProcessToggle from "./ProcessToggle";
import ScreenGallery from "./ScreenGallery";
import StoryTrace from "./StoryTrace";
import VideoChapters from "./VideoChapters";
import styles from "./CaseStudy.module.css";

type Props = { section: Section; locale: Locale };

// Renders one case study section according to its type.
export default function SectionView({ section, locale }: Props) {
  const t = getDictionary(locale).caseStudy;

  switch (section.type) {
    case "text":
      return (
        <div className={styles.prose}>
          {section.body.map((p) => (
            <p key={p.en}>{p[locale]}</p>
          ))}
        </div>
      );

    case "list":
      return (
        <div className={styles.prose}>
          {section.intro && <p>{section.intro[locale]}</p>}
          <ul className={styles.list}>
            {section.items.map((item) => (
              <li key={item.en}>{item[locale]}</li>
            ))}
          </ul>
        </div>
      );

    case "cards":
      return (
        <div className={styles.cards}>
          {section.items.map((item) => (
            <div key={item.title.en} className={`${styles.card} ${item.highlight ? styles.cardHighlight : ""}`}>
              {item.label && <p className={styles.cardLabel}>{item.label[locale]}</p>}
              <h3 className={styles.cardTitle}>{item.title[locale]}</h3>
              <p className={styles.cardText}>{item.text[locale]}</p>
            </div>
          ))}
        </div>
      );

    case "stakeholders": {
      const q = section.quadrants;
      return (
        <div className={styles.matrix}>
          <span className={styles.axisY}>{t.power} →</span>
          <div className={styles.matrixGrid}>
            <div className={styles.quadrant}>
              <p className={styles.cardLabel}>{t.keepSatisfied}</p>
              <p>{q.keepSatisfied[locale]}</p>
            </div>
            <div className={`${styles.quadrant} ${styles.quadrantStrong}`}>
              <p className={styles.cardLabel}>{t.manageClosely}</p>
              <p>{q.manageClosely[locale]}</p>
            </div>
            <div className={`${styles.quadrant} ${styles.quadrantQuiet}`}>
              <p className={styles.cardLabel}>{t.monitor}</p>
              <p>{q.monitor[locale]}</p>
            </div>
            <div className={styles.quadrant}>
              <p className={styles.cardLabel}>{t.keepInformed}</p>
              <p>{q.keepInformed[locale]}</p>
            </div>
          </div>
          <span className={styles.axisX}>{t.interest} →</span>
        </div>
      );
    }

    case "process":
      return (
        <ProcessToggle
          labels={{ asIs: t.asIs, toBe: t.toBe, view: t.processView }}
          intro={section.intro?.[locale]}
          asIs={section.asIs.map((s) => ({ lane: s.lane[locale], text: s.text[locale] }))}
          toBe={section.toBe.map((s) => ({ lane: s.lane[locale], text: s.text[locale] }))}
          asIsNote={section.asIsNote[locale]}
          toBeNote={section.toBeNote[locale]}
        />
      );

    case "requirements":
      return (
        <div className={styles.stack}>
          <div className={styles.cards}>
            <div className={styles.card}>
              <p className={styles.cardLabel}>{t.functional}</p>
              <ul className={styles.reqList}>
                {section.functional.map((r) => (
                  <li key={r.id}>
                    <strong>{r.id}</strong> {r.text[locale]}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.card}>
              <p className={styles.cardLabel}>{t.nonFunctional}</p>
              <ul className={styles.reqList}>
                {section.nonFunctional.map((r) => (
                  <li key={r.id}>
                    <strong>{r.id}</strong> {r.text[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {section.stories && section.stories.length > 0 && (
          <div className={styles.cards}>
            {section.stories.map((s) => (
              <div key={s.id} className={`${styles.card} ${styles.storyCard}`}>
                <p className={styles.cardLabel}>{s.id}</p>
                <p className={styles.cardText}>{s.text[locale]}</p>
              </div>
            ))}
          </div>
          )}
        </div>
      );

    case "storyTrace":
      return (
        <StoryTrace
          intro={section.intro[locale]}
          labels={{ screen: t.screen, test: t.testCase, criteria: t.acceptance, noScreen: t.noScreen }}
          stories={section.stories.map((s) => ({
            id: s.id,
            priority: s.priority[locale],
            story: s.story[locale],
            criteria: s.criteria.map((c) => c[locale]),
            screen: s.screen[locale],
            test: s.test[locale],
            image: s.image ? { src: s.image.src, alt: s.image.alt[locale], width: s.image.width, height: s.image.height } : undefined,
          }))}
        />
      );

    case "stats":
      return (
        <div className={styles.stack}>
          <div className={styles.stats}>
            {section.stats.map((s) => (
              <div key={s.value} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label[locale]}</span>
              </div>
            ))}
          </div>
          {section.body && <p className={styles.paragraph}>{section.body[locale]}</p>}
          {section.figures?.map((f) => (
            <figure key={f.image.src} className={styles.figure}>
              <Image src={f.image.src} alt={f.image.alt[locale]} width={f.image.width} height={f.image.height} sizes="(max-width: 760px) 100vw, 820px" />
              {f.caption && <figcaption>{f.caption[locale]}</figcaption>}
            </figure>
          ))}
          {section.diagrams?.map((d, i) => (
            <DiagramView key={i} diagram={d} locale={locale} viewOriginal={t.viewOriginal} />
          ))}
        </div>
      );

    case "diagram":
      return (
        <div className={styles.stack}>
          {section.body && <p className={styles.paragraph}>{section.body[locale]}</p>}
          <DiagramView diagram={section.diagram} locale={locale} viewOriginal={t.viewOriginal} />
        </div>
      );

    case "figure":
      return (
        <div className={styles.stack}>
          {section.body && <p className={styles.paragraph}>{section.body[locale]}</p>}
          <figure className={styles.figure}>
            <Image src={section.image.src} alt={section.image.alt[locale]} width={section.image.width} height={section.image.height} sizes="(max-width: 760px) 100vw, 820px" />
            {section.caption && <figcaption>{section.caption[locale]}</figcaption>}
          </figure>
        </div>
      );

    case "gallery":
      return (
        <ScreenGallery
          intro={section.intro?.[locale]}
          screens={section.screens.map((s) => ({
            title: s.title[locale],
            text: s.text[locale],
            image: { src: s.image.src, alt: s.image.alt[locale], width: s.image.width, height: s.image.height },
          }))}
        />
      );

    case "video":
      return (
        <VideoChapters
          intro={section.intro?.[locale]}
          note={section.note?.[locale]}
          src={section.src}
          poster={section.poster}
          label={t.videoLabel}
          chaptersLabel={t.chapters}
          chapters={section.chapters.map((c) => ({ start: c.start, label: c.label[locale] }))}
        />
      );
  }
}
