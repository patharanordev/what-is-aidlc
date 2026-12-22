import type { Profile, ReworkCase, Stage, Term, UnitKind } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { UnitKindTable } from "@/features/glossary";
import { useI18n } from "@/shared/i18n";
import { SampleDocumentList } from "@/features/samples";
import { KeyValueList, Pill } from "@/shared/ui";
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
  const { t, text } = useI18n();
  const d = t.details;
  const running = new Set(props.runningProfiles.map((p) => p.key));

  return (
    <>
      <h3 className={styles.title}>
        {stage.id} · {stage.name}
      </h3>
      <p className={styles.subtitle}>{d.phase(stage.phaseId, props.phaseName)}</p>
      <h4 className={styles.section}>{d.condition}</h4>
      <div>{text(stage.condition)}</div>
      <h4 className={styles.section}>{d.profilesRunning}</h4>
      <div>
        {props.allProfiles.map((p) => (
          <Pill key={p.key} active={running.has(p.key)}>
            {p.key}
          </Pill>
        ))}
      </div>
      <h4 className={styles.section}>{d.documents(stage.documents.length)}</h4>
      <SampleDocumentList documents={stage.documents} />
      <h4 className={styles.section}>{d.agents}</h4>
      <KeyValueList items={[[d.lead, stage.lead], [d.support, stage.support]]} />
      <h4 className={styles.section}>{d.people}</h4>
      <div>{text(stage.humanDuty)}</div>
      <div>
        {[...stage.roles].map((role) => (
          <Pill key={role}>{role}</Pill>
        ))}
      </div>
      {stage.note && (
        <>
          <h4 className={styles.section}>{d.note}</h4>
          <div>{text(stage.note)}</div>
        </>
      )}
      <h4 className={styles.section}>{d.gate}</h4>
      <div>{stage.isInitialization ? d.gateNone : d.gateApproval}</div>
      {props.terms.length > 0 && (
        <>
          <h4 className={styles.section}>{d.relatedConcepts}</h4>
          <div>
            {props.terms.map((term) => (
              <Pill key={term.key} onClick={() => onNavigate({ kind: "term", key: term.key })}>
                {text(term.title)}
              </Pill>
            ))}
          </div>
        </>
      )}
      {UNIT_KIND_STAGES.has(stage.id) && (
        <>
          <h4 className={styles.section}>{d.unitKindEffect}</h4>
          <UnitKindTable kinds={props.unitKinds} />
        </>
      )}
      {props.reworkCases.length > 0 && (
        <>
          <h4 className={styles.section}>{d.relatedRework}</h4>
          <ul className={styles.list}>
            {props.reworkCases.map((r) => (
              <li key={r.key}>
                <DetailLink to={{ kind: "rework", key: r.key }} onNavigate={onNavigate}>
                  {text(r.title)}
                </DetailLink>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
