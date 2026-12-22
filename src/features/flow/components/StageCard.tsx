import type { Stage, StageId } from "@/core/domain";
import type { ReworkMark, StageHighlight } from "../model";
import styles from "./Flow.module.css";

const REWORK_BADGE: Record<Exclude<ReworkMark, null>, string> = {
  from: "เจอปัญหาที่นี่",
  to: "ย้อนมาที่นี่",
  self: "แก้ใน stage เดิม",
};

interface StageCardProps {
  stage: Stage;
  highlight: StageHighlight;
  onSelect: (id: StageId) => void;
}

/** One clickable stage; highlight flags are exposed as data attributes for CSS and tests. */
export function StageCard({ stage, highlight, onSelect }: StageCardProps) {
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
      {highlight.rework && <span className={`${styles.badge} ${styles.badgeRework}`}>{REWORK_BADGE[highlight.rework]}</span>}
      {highlight.documentMatch && <span className={`${styles.badge} ${styles.badgeDoc}`}>พบเอกสาร</span>}
      <span className={styles.cardId}>{stage.id}</span>
      <span className={styles.cardName}>{stage.name}</span>
      <span className={styles.cardMeta}>
        {stage.documents.length} เอกสาร · {stage.lead}
      </span>
    </button>
  );
}
