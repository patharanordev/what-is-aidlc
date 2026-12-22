import styles from "./ui.module.css";

/** Bullet list of file names rendered as code. */
export function DocumentList({ documents }: { documents: readonly string[] }) {
  return (
    <ul className={styles.docs}>
      {documents.map((doc) => (
        <li key={doc}>
          <code>{doc}</code>
        </li>
      ))}
    </ul>
  );
}
