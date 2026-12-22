import type { Stage, StageId } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import type { StageHighlight } from "../model";
import styles from "./Flow.module.css";

interface StageCardProps {
  stage: Stage;
  highlight: StageHighlight;
  onSelect: (id: StageId) => void;
}

/** One clickable stage; highlight flags are exposed as data attributes for CSS and tests. */
export function StageCard({ stage, highlight, onSelect }: StageCardProps) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      className={styles.card}
      aria-pressed={highlight.selected}
      data-stage-id={stage.id}
      data-dimmed={highlight.dimmed}
      data-role-match={highlight.roleMatch}
      data-document-match={highlight.documentMatch}
      data-rework={highlight.rework ?? undefined}
      onClick={() => onSelect(stage.id)}
    >
      {highlight.rework && <span className={`${styles.badge} ${styles.badgeRework}`}>{t.rework[highlight.rework]}</span>}
      {highlight.documentMatch && <span className={`${styles.badge} ${styles.badgeDoc}`}>{t.flow.documentFound}</span>}
      <span className={styles.cardId}>{stage.id}</span>
      <span className={styles.cardName}>{stage.name}</span>
      <span className={styles.cardMeta}>
        {t.flow.documentCount(stage.documents.length)} · {stage.lead}
      </span>
    </button>
  );
}
