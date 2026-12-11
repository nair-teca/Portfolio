import type { Diagram } from "@/content/case-studies/types";
import type { Locale } from "@/i18n/dictionaries";
import styles from "./Diagram.module.css";

type Props = { diagram: Diagram; locale: Locale; viewOriginal: string };

// Simplified diagrams in HTML/CSS: they reflow on small screens instead of shrinking.
export default function DiagramView({ diagram, locale, viewOriginal }: Props) {
  return (
    <figure className={styles.figure}>
      {diagram.kind === "entities" && (
        <div className={styles.entities}>
          <div className={styles.center}>
            <p className={styles.entityName}>{diagram.center.name[locale]}</p>
            <p className={styles.entityNote}>{diagram.center.note[locale]}</p>
          </div>
          <div className={styles.groups}>
            {diagram.groups.map((g) => (
              <div key={g.name.en} className={styles.group}>
                <span className={styles.relation}>{g.relation}</span>
                <div className={styles.entity}>
                  <p className={styles.entityName}>{g.name[locale]}</p>
                  <p className={styles.entityNote}>{g.note[locale]}</p>
                </div>
                {g.children && (
                  <div className={styles.children}>
                    {g.children.map((c) => (
                      <div key={c.name.en} className={styles.child}>
                        <span className={styles.relation}>{c.relation}</span>
                        <div className={`${styles.entity} ${styles.entitySmall}`}>
                          <p className={styles.entityName}>{c.name[locale]}</p>
                          <p className={styles.entityNote}>{c.note[locale]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {diagram.kind === "layers" && (
        <ol className={styles.layers}>
          {diagram.layers.map((l) => (
            <li key={l.name.en} className={styles.layer}>
              <p className={styles.layerName}>{l.name[locale]}</p>
              <ul className={styles.layerItems}>
                {l.items.map((it) => (
                  <li key={it.en}>{it[locale]}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}

      {diagram.kind === "flow" && (
        <ol className={styles.flow}>
          {diagram.steps.map((st, i) => (
            <li key={st.text.en} className={`${styles.flowStep} ${st.user ? styles.flowUser : ""}`}>
              <span className={styles.flowNumber}>{i + 1}</span>
              <span className={styles.flowActor}>{st.actor[locale]}</span>
              <span className={styles.flowText}>{st.text[locale]}</span>
            </li>
          ))}
        </ol>
      )}

      {(diagram.caption || diagram.original) && (
        <figcaption className={styles.caption}>
          {diagram.caption && <span>{diagram.caption[locale]}</span>}
          {diagram.original && (
            <a href={diagram.original.src} target="_blank" rel="noopener noreferrer" className={styles.original}>
              {viewOriginal} ↗
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
