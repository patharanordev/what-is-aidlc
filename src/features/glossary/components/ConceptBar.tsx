import { Fragment } from "react";
import type { Term } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import styles from "./Glossary.module.css";

interface ConceptBarProps {
  /** Shown as a chain with arrows, e.g. Intent → Unit → Story → Bolt. */
  chain: readonly Term[];
  /** Shown as plain buttons below the chain. */
  extras: readonly Term[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
}

/** Clickable glossary of core AI-DLC concepts. */
export function ConceptBar({ chain, extras, selectedKey, onSelect }: ConceptBarProps) {
  const { t, text } = useI18n();
  const button = (term: Term) => (
    <button type="button" className={styles.term} aria-pressed={term.key === selectedKey} onClick={() => onSelect(term.key)}>
      <span className={styles.termTitle}>{text(term.title)}</span>
      <span className={styles.termSummary}>{text(term.summary)}</span>
    </button>
  );

  return (
    <section className={styles.bar} aria-labelledby="concepts-title">
      <h2 id="concepts-title" className={styles.title}>
        {t.concepts.title}
      </h2>
      <p className={styles.hint}>{t.concepts.hint}</p>
      <div className={styles.chain}>
        {chain.map((term, index) => (
          <Fragment key={term.key}>
            {index > 0 && (
              <span className={styles.arrow} aria-hidden>
                →
              </span>
            )}
            {button(term)}
          </Fragment>
        ))}
      </div>
      <div className={styles.extras}>
        {extras.map((term) => (
          <Fragment key={term.key}>{button(term)}</Fragment>
        ))}
      </div>
    </section>
  );
}
