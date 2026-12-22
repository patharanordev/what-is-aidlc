import type { AidlcCatalog } from "@/core/catalog";
import type { Term } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { UnitKindTable } from "@/features/glossary";
import { useI18n } from "@/shared/i18n";
import { SampleDocumentList } from "@/features/samples";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface TermDetailProps {
  term: Term;
  catalog: AidlcCatalog;
  onNavigate: (selection: Selection) => void;
}

/** Meaning of a glossary concept with its documents and stages. */
export function TermDetail({ term, catalog, onNavigate }: TermDetailProps) {
  const { t, text } = useI18n();
  const d = t.details;
  return (
    <>
      <h3 className={styles.title}>{text(term.title)}</h3>
      <p className={styles.subtitle}>{text(term.summary)}</p>
      {term.paragraphs.map((paragraph, index) => (
        <p key={index}>{text(paragraph)}</p>
      ))}
      {term.bullets && (
        <>
          <h4 className={styles.section}>{text(term.bullets.heading)}</h4>
          <ul className={styles.list}>
            {term.bullets.items.map((item, index) => (
              <li key={index}>{text(item)}</li>
            ))}
          </ul>
        </>
      )}
      {term.documents.length > 0 && (
        <>
          <h4 className={styles.section}>{d.termDocuments}</h4>
          <SampleDocumentList documents={term.documents} />
        </>
      )}
      {term.showUnitKinds && (
        <>
          <h4 className={styles.section}>{d.unitKindsTitle}</h4>
          <UnitKindTable kinds={catalog.unitKinds} />
          <p className={styles.note}>{d.unitKindsNote}</p>
        </>
      )}
      <h4 className={styles.section}>{d.relatedStages}</h4>
      <ul className={styles.list}>
        {term.stageIds.map((id) => (
          <li key={id}>
            <DetailLink to={{ kind: "stage", id }} onNavigate={onNavigate}>
              {id} {catalog.stage(id).name}
            </DetailLink>
          </li>
        ))}
      </ul>
    </>
  );
}
