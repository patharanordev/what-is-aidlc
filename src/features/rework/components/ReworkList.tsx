import type { ReworkCase } from "@/core/domain";
import styles from "./Rework.module.css";

interface ReworkListProps {
  cases: readonly ReworkCase[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
}

/** Buttons for every failure scenario. */
export function ReworkList({ cases, selectedKey, onSelect }: ReworkListProps) {
  return (
    <section className={styles.list} aria-labelledby="rework-title">
      <h2 id="rework-title" className={styles.title}>
        เคสผิดพลาดและทางย้อนกลับ
      </h2>
      <p className={styles.hint}>คลิกเคสเพื่อดูว่าย้อนไป stage ไหน เส้นสีส้มชี้จากจุดที่เจอปัญหาไปยัง stage ที่ต้องกลับไปแก้</p>
      <div className={styles.grid}>
        {cases.map((rework) => (
          <button
            key={rework.key}
            type="button"
            className={styles.item}
            aria-pressed={rework.key === selectedKey}
            onClick={() => onSelect(rework.key)}
          >
            {rework.title}
          </button>
        ))}
      </div>
    </section>
  );
}
