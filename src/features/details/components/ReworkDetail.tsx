import type { AidlcCatalog } from "@/core/catalog";
import type { ReworkCase } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { useI18n } from "@/shared/i18n";
import { KeyValueList } from "@/shared/ui";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface ReworkDetailProps {
  rework: ReworkCase;
  catalog: AidlcCatalog;
  onNavigate: (selection: Selection) => void;
}

/** Where a failure shows up, where the work goes back to, and who decides. */
export function ReworkDetail({ rework, catalog, onNavigate }: ReworkDetailProps) {
  const { t, text } = useI18n();
  const d = t.details;
  const link = (id: string) => (
    <DetailLink key={id} to={{ kind: "stage", id }} onNavigate={onNavigate}>
      {id} {catalog.stage(id).name}
    </DetailLink>
  );

  return (
    <>
      <h3 className={styles.title}>{text(rework.title)}</h3>
      {rework.example && <p className={styles.subtitle}>{text(rework.example)}</p>}
      <KeyValueList
        items={[
          [d.foundAt, link(rework.fromStageId)],
          [d.goesBackTo, <div key="to">{rework.toStageIds.map((id) => <div key={id}>{link(id)}</div>)}</div>],
          [d.decides, text(rework.decider)],
        ]}
      />
      <h4 className={styles.section}>{d.whatHappens}</h4>
      <div>{text(rework.effect)}</div>
      <p className={styles.note}>{d.archiveNote}</p>
    </>
  );
}
