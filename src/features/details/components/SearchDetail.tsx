import type { Selection } from "@/features/explorer/model";
import type { SearchResult } from "@/features/search/model";
import { useI18n } from "@/shared/i18n";
import { SampleDocumentList } from "@/features/samples";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface SearchDetailProps {
  result: SearchResult;
  onNavigate: (selection: Selection) => void;
}

/** Stages and shared files whose document names match the search. */
export function SearchDetail({ result, onNavigate }: SearchDetailProps) {
  const { t, text } = useI18n();
  const d = t.details;
  return (
    <>
      <h3 className={styles.title}>{d.searchTitle(result.query)}</h3>
      {result.isEmpty && <p>{d.searchEmpty}</p>}
      <ul className={styles.list}>
        {result.stageMatches.map(({ stage, documents }) => (
          <li key={stage.id}>
            <DetailLink to={{ kind: "stage", id: stage.id }} onNavigate={onNavigate}>
              <b>{stage.id}</b> {stage.name}
            </DetailLink>
            <SampleDocumentList documents={documents} />
          </li>
        ))}
      </ul>
      {result.sharedMatches.length > 0 && (
        <>
          <h4 className={styles.section}>{d.sharedDocuments}</h4>
          <ul className={styles.list}>
            {result.sharedMatches.map((doc) => (
              <li key={doc.path}>
                <code>{doc.path}</code> {text(doc.purpose)}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
