import type { ReworkCase } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import styles from "./Rework.module.css";

interface ReworkListProps {
  cases: readonly ReworkCase[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
}

/** Buttons for every failure scenario. */
export function ReworkList({ cases, selectedKey, onSelect }: ReworkListProps) {
  const { t, text } = useI18n();
  return (
    <section className={styles.list} aria-labelledby="rework-title">
      <h2 id="rework-title" className={styles.title}>
        {t.rework.title}
      </h2>
      <p className={styles.hint}>{t.rework.hint}</p>
      <div className={styles.grid}>
        {cases.map((rework) => (
          <button
            key={rework.key}
            type="button"
            className={styles.item}
            aria-pressed={rework.key === selectedKey}
            onClick={() => onSelect(rework.key)}
          >
            {text(rework.title)}
          </button>
        ))}
      </div>
    </section>
  );
}
