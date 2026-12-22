import type { Profile, Stage } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { useI18n } from "@/shared/i18n";
import { SampleDocumentList } from "@/features/samples";
import { KeyValueList } from "@/shared/ui";
import type { GateSummary } from "../model";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface ProfileDetailProps {
  profile: Profile;
  stages: readonly Stage[];
  documentCount: number;
  gates: readonly GateSummary[];
  onNavigate: (selection: Selection) => void;
}

/** A profile's purpose, verification gates and every document it produces. */
export function ProfileDetail({ profile, stages, documentCount, gates, onNavigate }: ProfileDetailProps) {
  const { t, text } = useI18n();
  const d = t.details;
  return (
    <>
      <h3 className={styles.title}>{d.profileTitle(profile.key)}</h3>
      <p className={styles.subtitle}>
        <code>{profile.command}</code>
      </p>
      <KeyValueList
        items={[
          [d.useWhen, text(profile.useWhen)],
          [d.depth, profile.depth],
          [d.avoidWhen, text(profile.avoidWhen)],
          [d.stages, d.stageCount(profile.stageCount)],
        ]}
      />
      <h4 className={styles.section}>{d.verificationGates}</h4>
      <ul className={styles.list}>
        {gates.map(({ gate, status }) => (
          <li key={gate.closingStageId}>
            {status === "active" ? d.gateActive(text(gate.label)) : d.gateMissing(text(gate.label), gate.closingStageId ?? "")}
          </li>
        ))}
      </ul>
      <h4 className={styles.section}>{d.profileDocuments(documentCount)}</h4>
      {stages.map((stage) => (
        <div key={stage.id}>
          <DetailLink to={{ kind: "stage", id: stage.id }} onNavigate={onNavigate}>
            <b>{stage.id}</b> {stage.name}
          </DetailLink>
          <SampleDocumentList documents={stage.documents} />
        </div>
      ))}
      <p className={styles.note}>{d.greenfieldNote}</p>
    </>
  );
}
