import type { ReactNode } from "react";
import styles from "./ui.module.css";

/** Two-column label/value list. */
export function KeyValueList({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className={styles.kv}>
      {items.map(([label, value]) => (
        <div key={label} style={{ display: "contents" }}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
