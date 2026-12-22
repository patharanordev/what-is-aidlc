import styles from "./Explorer.module.css";

/** Explains the visual marks on stage cards. */
export function Legend() {
  return (
    <ul className={styles.legend}>
      <li className={styles.legendDimmed}>ไม่รันใน profile ที่เลือก</li>
      <li className={styles.legendRole}>role ที่เลือกมีส่วนร่วม</li>
      <li className={styles.legendRework}>ทางย้อนกลับ (เคสผิดพลาด)</li>
    </ul>
  );
}
