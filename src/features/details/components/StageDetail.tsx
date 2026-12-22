import type { Profile, ReworkCase, Stage, Term, UnitKind } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { UnitKindTable } from "@/features/glossary";
import { DocumentList, KeyValueList, Pill } from "@/shared/ui";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface StageDetailProps {
  stage: Stage;
  phaseName: string;
  allProfiles: readonly Profile[];
  runningProfiles: readonly Profile[];
  terms: readonly Term[];
  reworkCases: readonly ReworkCase[];
  unitKinds: readonly UnitKind[];
  onNavigate: (selection: Selection) => void;
}

const UNIT_KIND_STAGES = new Set(["2.7", "3.1", "3.2", "3.3", "3.4"]);

/** Everything about one stage: condition, profiles, documents, agents and people. */
export function StageDetail(props: StageDetailProps) {
  const { stage, onNavigate } = props;
  const running = new Set(props.runningProfiles.map((p) => p.key));

  return (
    <>
      <h3 className={styles.title}>
        {stage.id} · {stage.name}
      </h3>
      <p className={styles.subtitle}>
        Phase {stage.phaseId} · {props.phaseName}
      </p>
      <h4 className={styles.section}>เงื่อนไข</h4>
      <div>{stage.condition}</div>
      <h4 className={styles.section}>Profile ที่รัน stage นี้</h4>
      <div>
        {props.allProfiles.map((p) => (
          <Pill key={p.key} active={running.has(p.key)}>
            {p.key}
          </Pill>
        ))}
      </div>
      <h4 className={styles.section}>เอกสารที่ได้ ({stage.documents.length})</h4>
      <DocumentList documents={stage.documents} />
      <h4 className={styles.section}>AI agent</h4>
      <KeyValueList items={[["Lead", stage.lead], ["Support", stage.support]]} />
      <h4 className={styles.section}>คนทำอะไร</h4>
      <div>{stage.humanDuty}</div>
      <div>
        {[...stage.roles].map((role) => (
          <Pill key={role}>{role}</Pill>
        ))}
      </div>
      {stage.note && (
        <>
          <h4 className={styles.section}>หมายเหตุ</h4>
          <div>{stage.note}</div>
        </>
      )}
      <h4 className={styles.section}>Gate</h4>
      <div>{stage.isInitialization ? "ไม่มี gate" : "จบ stage ด้วย approval gate · Approve หรือ Request Changes"}</div>
      {props.terms.length > 0 && (
        <>
          <h4 className={styles.section}>แนวคิดที่เกี่ยวข้อง</h4>
          <div>
            {props.terms.map((term) => (
              <Pill key={term.key} onClick={() => onNavigate({ kind: "term", key: term.key })}>
                {term.title}
              </Pill>
            ))}
          </div>
        </>
      )}
      {UNIT_KIND_STAGES.has(stage.id) && (
        <>
          <h4 className={styles.section}>ผลของ unit kind</h4>
          <UnitKindTable kinds={props.unitKinds} />
        </>
      )}
      {props.reworkCases.length > 0 && (
        <>
          <h4 className={styles.section}>ทางย้อนกลับที่เกี่ยวข้อง</h4>
          <ul className={styles.list}>
            {props.reworkCases.map((r) => (
              <li key={r.key}>
                <DetailLink to={{ kind: "rework", key: r.key }} onNavigate={onNavigate}>
                  {r.title}
                </DetailLink>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
