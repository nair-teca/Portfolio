"use client";

import { useState } from "react";
import styles from "./CaseStudy.module.css";

type Step = { lane: string; text: string };

type Props = {
  labels: { asIs: string; toBe: string; view: string };
  intro?: string;
  asIs: Step[];
  toBe: Step[];
  asIsNote: string;
  toBeNote: string;
};

export default function ProcessToggle({ labels, intro, asIs, toBe, asIsNote, toBeNote }: Props) {
  const [view, setView] = useState<"asIs" | "toBe">("asIs");
  const steps = view === "asIs" ? asIs : toBe;

  return (
    <div className={styles.stack}>
      {intro && <p className={styles.paragraph}>{intro}</p>}
      <div className={styles.toggle} role="group" aria-label={labels.view}>
        <button type="button" aria-pressed={view === "asIs"} onClick={() => setView("asIs")}>
          {labels.asIs}
        </button>
        <button type="button" aria-pressed={view === "toBe"} onClick={() => setView("toBe")}>
          {labels.toBe}
        </button>
      </div>

      <div className={styles.process}>
        <ol className={`${styles.steps} ${view === "toBe" ? styles.stepsNew : ""}`}>
          {steps.map((s, i) => (
            <li key={`${view}-${i}`}>
              <span className={styles.stepDot}>{i + 1}</span>
              <div>
                <p className={styles.stepLane}>{s.lane}</p>
                <p className={styles.stepText}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={view === "asIs" ? styles.noteBad : styles.noteGood} aria-live="polite">
          {view === "asIs" ? asIsNote : toBeNote}
        </p>
      </div>
    </div>
  );
}
