"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./CaseStudy.module.css";

type Screen = { title: string; text: string; image: { src: string; alt: string; width: number; height: number } };

type Props = { intro?: string; screens: Screen[] };

export default function ScreenGallery({ intro, screens }: Props) {
  const [active, setActive] = useState(0);
  const current = screens[active];

  return (
    <div className={styles.stack}>
      {intro && <p className={styles.paragraph}>{intro}</p>}
      <div className={styles.gallery}>
        <div className={styles.galleryList}>
          {screens.map((s, i) => (
            <button
              key={s.title}
              type="button"
              className={`${styles.galleryItem} ${i === active ? styles.galleryItemActive : ""}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span className={styles.galleryTitle}>{s.title}</span>
              <span className={styles.galleryText}>{s.text}</span>
            </button>
          ))}
        </div>
        <div className={styles.galleryPanel}>
          <Image
            key={current.image.src}
            src={current.image.src}
            alt={current.image.alt}
            width={current.image.width}
            height={current.image.height}
            className={styles.galleryShot}
            sizes="300px"
          />
        </div>
      </div>
    </div>
  );
}
