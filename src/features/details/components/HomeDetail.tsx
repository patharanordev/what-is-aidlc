import type { SharedDocument } from "@/core/domain";
import { DocumentName } from "@/features/samples";
import { useI18n } from "@/shared/i18n";
import styles from "./Detail.module.css";

/** Usage guide and the files shared across all stages. */
export function HomeDetail({ sharedDocuments }: { sharedDocuments: readonly SharedDocument[] }) {
  const { t, text } = useI18n();
  const d = t.details;
  return (
    <>
      <h3 className={styles.title}>{d.homeTitle}</h3>
      <ul className={styles.list}>
        {d.homeSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      <h4 className={styles.section}>{d.sharedDocuments}</h4>
      <ul className={styles.list}>
        {sharedDocuments.map((doc) => (
          <li key={doc.path}>
            <DocumentName name={doc.path} /> <span className={styles.muted}>({text(doc.scope)})</span> {text(doc.purpose)}
          </li>
        ))}
      </ul>
      <p className={styles.note}>{d.homeFolder}</p>
    </>
  );
}
