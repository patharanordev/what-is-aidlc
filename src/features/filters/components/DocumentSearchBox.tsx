import styles from "./FilterBar.module.css";

interface DocumentSearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

/** Free-text search over document file names. */
export function DocumentSearchBox({ value, onChange }: DocumentSearchBoxProps) {
  return (
    <div className={styles.row}>
      <label className={styles.label} htmlFor="document-search">
        ค้นเอกสาร
      </label>
      <input
        id="document-search"
        type="search"
        className={styles.search}
        value={value}
        placeholder="เช่น requirements.md, runbook, traceability"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
