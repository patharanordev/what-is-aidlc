import type { ReworkCase } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { Toggle } from "@/shared/ui/shadcn";
import styles from "./Rework.module.css";

interface ReworkListProps {
  cases: readonly ReworkCase[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
}

/** One toggle per failure scenario; the chosen one is drawn as arrows in the flow. */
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
          <Toggle
            key={rework.key}
            variant="outline"
            className="h-auto justify-start py-1.5 text-left whitespace-normal data-[state=on]:border-destructive data-[state=on]:bg-destructive/10 data-[state=on]:text-foreground"
            pressed={rework.key === selectedKey}
            onPressedChange={() => onSelect(rework.key)}
          >
            {text(rework.title)}
          </Toggle>
        ))}
      </div>
    </section>
  );
}
