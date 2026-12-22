import { useI18n } from "@/shared/i18n";
import styles from "./FilterBar.module.css";

interface DocumentSearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

/** Free-text search over document file names. */
export function DocumentSearchBox({ value, onChange }: DocumentSearchBoxProps) {
  const { t } = useI18n();
  return (
    <div className={styles.row}>
      <label className={styles.label} htmlFor="document-search">
        {t.filters.search}
      </label>
      <input
        id="document-search"
        type="search"
        className={styles.search}
        value={value}
        placeholder={t.filters.searchPlaceholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
