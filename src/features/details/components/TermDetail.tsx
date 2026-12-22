import type { AidlcCatalog } from "@/core/catalog";
import type { Term } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { UnitKindTable } from "@/features/glossary";
import { DocumentList } from "@/shared/ui";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface TermDetailProps {
  term: Term;
  catalog: AidlcCatalog;
  onNavigate: (selection: Selection) => void;
}

/** Meaning of a glossary concept with its documents and stages. */
export function TermDetail({ term, catalog, onNavigate }: TermDetailProps) {
  return (
    <>
      <h3 className={styles.title}>{term.title}</h3>
      <p className={styles.subtitle}>{term.summary}</p>
      {term.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {term.bullets && (
        <>
          <h4 className={styles.section}>{term.bullets.heading}</h4>
          <ul className={styles.list}>
            {term.bullets.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}
      {term.documents.length > 0 && (
        <>
          <h4 className={styles.section}>เอกสาร</h4>
          <DocumentList documents={term.documents} />
        </>
      )}
      {term.showUnitKinds && (
        <>
          <h4 className={styles.section}>ชนิดของ unit (unit kind)</h4>
          <UnitKindTable kinds={catalog.unitKinds} />
          <p className={styles.note}>ความหมายเป็นการตีความ เพราะ docs ไม่ได้นิยามแต่ละ kind ไว้ตรง ๆ</p>
        </>
      )}
      <h4 className={styles.section}>Stage ที่เกี่ยวข้อง</h4>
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
