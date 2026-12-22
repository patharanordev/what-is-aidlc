import type { Profile, Role, Stage } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import styles from "./Detail.module.css";
import { DetailLink } from "./DetailLink";

interface RolesDetailProps {
  roles: readonly Role[];
  stages: readonly Stage[];
  profile: Profile | null;
  onNavigate: (selection: Selection) => void;
}

/** Stages the chosen roles take part in. */
export function RolesDetail({ roles, stages, profile, onNavigate }: RolesDetailProps) {
  return (
    <>
      <h3 className={styles.title}>Role: {roles.join(", ")}</h3>
      <p className={styles.subtitle}>
        {stages.length} stage ที่ต้องเข้าร่วม{profile ? ` ใน profile ${profile.key}` : ""}
      </p>
      <ul className={styles.list}>
        {stages.map((stage) => (
          <li key={stage.id}>
            <DetailLink to={{ kind: "stage", id: stage.id }} onNavigate={onNavigate}>
              <b>{stage.id}</b> {stage.name}
            </DetailLink>
            <div className={styles.muted}>{stage.humanDuty}</div>
          </li>
        ))}
      </ul>
      <p className={styles.note}>whitepaper ให้มี role น้อยที่สุด รายการนี้คือคนที่ sign-off เมื่อจำเป็น ไม่ใช่ต้องเข้าทุก stage</p>
    </>
  );
}
