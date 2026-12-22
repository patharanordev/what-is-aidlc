import type { Profile, Stage } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { DocumentList, KeyValueList } from "@/shared/ui";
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
  return (
    <>
      <h3 className={styles.title}>Profile: {profile.key}</h3>
      <p className={styles.subtitle}>
        <code>{profile.command}</code>
      </p>
      <KeyValueList
        items={[
          ["ใช้เมื่อ", profile.useWhen],
          ["Depth / Test", profile.depth],
          ["ห้ามใช้เมื่อ", profile.avoidWhen],
          ["Stage", `${profile.stageCount} + 3 (phase 0)`],
        ]}
      />
      <h4 className={styles.section}>Verification gates</h4>
      <ul className={styles.list}>
        {gates.map(({ gate, status }) => (
          <li key={gate.label}>
            {gate.label}: {status === "active" ? "มี" : `ไม่มี (ไม่รัน ${gate.closingStageId})`}
          </li>
        ))}
      </ul>
      <h4 className={styles.section}>เอกสารทั้งหมดใน profile นี้ ({documentCount})</h4>
      {stages.map((stage) => (
        <div key={stage.id}>
          <DetailLink to={{ kind: "stage", id: stage.id }} onNavigate={onNavigate}>
            <b>{stage.id}</b> {stage.name}
          </DetailLink>
          <DocumentList documents={stage.documents} />
        </div>
      ))}
      <p className={styles.note}>บาง stage ข้ามตัวเองได้ตอนรัน เช่น 2.1 ไม่รันถ้าเป็น greenfield</p>
    </>
  );
}
