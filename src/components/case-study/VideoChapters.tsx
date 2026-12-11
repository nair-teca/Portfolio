"use client";

import { useRef, useState } from "react";
import styles from "./CaseStudy.module.css";

type Props = {
  intro?: string;
  note?: string;
  src: string;
  poster: string;
  label: string;
  chaptersLabel: string;
  chapters: { start: number; label: string }[];
};

const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Phone-framed video with chapter buttons that jump to a moment.
export default function VideoChapters({ intro, note, src, poster, label, chaptersLabel, chapters }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);

  const current = chapters.reduce((acc, c, i) => (now >= c.start ? i : acc), 0);

  const jump = (start: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = start;
    void v.play();
  };

  return (
    <div className={styles.stack}>
      {intro && <p className={styles.paragraph}>{intro}</p>}
      <div className={styles.video}>
        <div className={styles.phoneFrame}>
          <video
            ref={video}
            src={src}
            poster={poster}
            controls
            playsInline
            muted
            preload="metadata"
            aria-label={label}
            onTimeUpdate={(e) => setNow(Math.floor(e.currentTarget.currentTime))}
          />
        </div>
        <div className={styles.chapters}>
          <p className={styles.cardLabel}>{chaptersLabel}</p>
          {chapters.map((c, i) => (
            <button
              key={c.start}
              type="button"
              className={`${styles.chapter} ${i === current ? styles.chapterActive : ""}`}
              onClick={() => jump(c.start)}
            >
              <span>
                {i + 1} · {c.label}
              </span>
              <span className={styles.chapterTime}>{time(c.start)}</span>
            </button>
          ))}
          {note && <p className={styles.note}>{note}</p>}
        </div>
      </div>
    </div>
  );
}
