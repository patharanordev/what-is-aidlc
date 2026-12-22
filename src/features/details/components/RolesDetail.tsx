import type { Profile, Role, Stage } from "@/core/domain";
import type { Selection } from "@/features/explorer/model";
import { useI18n } from "@/shared/i18n";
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
  const { t, text } = useI18n();
  const d = t.details;
  return (
    <>
      <h3 className={styles.title}>{d.rolesTitle(roles.join(", "))}</h3>
      <p className={styles.subtitle}>{d.rolesCount(stages.length, profile?.key ?? "")}</p>
      <ul className={styles.list}>
        {stages.map((stage) => (
          <li key={stage.id}>
            <DetailLink to={{ kind: "stage", id: stage.id }} onNavigate={onNavigate}>
              <b>{stage.id}</b> {stage.name}
            </DetailLink>
            <div className={styles.muted}>{text(stage.humanDuty)}</div>
          </li>
        ))}
      </ul>
      <p className={styles.note}>{d.rolesNote}</p>
    </>
  );
}
