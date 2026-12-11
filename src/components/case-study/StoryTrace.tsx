"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./CaseStudy.module.css";

type Story = {
  id: string;
  priority: string;
  story: string;
  criteria: string[];
  screen: string;
  test: string;
  image?: { src: string; alt: string; width: number; height: number };
};

type Props = {
  intro: string;
  labels: { screen: string; test: string; criteria: string; noScreen: string };
  stories: Story[];
};

// Pick a story -> see its acceptance criteria, the screen that delivers it and its test.
export default function StoryTrace({ intro, labels, stories }: Props) {
  const [active, setActive] = useState(0);
  const current = stories[active];

  return (
    <div className={styles.stack}>
      <p className={styles.paragraph}>{intro}</p>
      <div className={styles.trace}>
        <div className={styles.traceList}>
          {stories.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`${styles.story} ${i === active ? styles.storyActive : ""}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span className={styles.storyMeta}>
                <strong>{s.id}</strong>
                <span className={styles.priority}>{s.priority}</span>
              </span>
              <span className={styles.storyText}>{s.story}</span>
              {i === active && (
                <span className={styles.criteria}>
                  <span className={styles.criteriaTitle}>{labels.criteria}</span>
                  {s.criteria.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className={styles.traceSide}>
          {current.image ? (
            <Image
              key={current.image.src}
              src={current.image.src}
              alt={current.image.alt}
              width={current.image.width}
              height={current.image.height}
              className={styles.phone}
              sizes="240px"
            />
          ) : (
            <div className={styles.phonePlaceholder}>{labels.noScreen}</div>
          )}
          <dl className={styles.traceMeta}>
            <div>
              <dt>{labels.screen}</dt>
              <dd>{current.screen}</dd>
            </div>
            <div>
              <dt>{labels.test}</dt>
              <dd>{current.test}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
