import type { ReactNode } from "react";
import styles from "./ui.module.css";

interface DocumentListProps {
  documents: readonly string[];
  /** Custom rendering for one name; plain code by default. */
  renderItem?: (document: string) => ReactNode;
}

/** Bullet list of file names rendered as code. */
export function DocumentList({ documents, renderItem = (doc) => <code>{doc}</code> }: DocumentListProps) {
  return (
    <ul className={styles.docs}>
      {documents.map((doc) => (
        <li key={doc}>{renderItem(doc)}</li>
      ))}
    </ul>
  );
}
