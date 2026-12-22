import { useI18n } from "@/shared/i18n";
import styles from "./Explorer.module.css";

/** Explains the visual marks on stage cards. */
export function Legend() {
  const { t } = useI18n();
  return (
    <ul className={styles.legend}>
      <li className={styles.legendDimmed}>{t.legend.dimmed}</li>
      <li className={styles.legendRole}>{t.legend.role}</li>
      <li className={styles.legendRework}>{t.legend.rework}</li>
    </ul>
  );
}
