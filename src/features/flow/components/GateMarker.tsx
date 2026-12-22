import type { Gate, GateStatus } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import styles from "./Flow.module.css";

interface GateMarkerProps {
  gate: Gate;
  status: GateStatus;
  profileKey: string | null;
}

/** Explains a phase boundary and whether its verification runs. */
export function GateMarker({ gate, status, profileKey }: GateMarkerProps) {
  const { t, text } = useI18n();
  const note = !gate.isVerification
    ? ""
    : status === "skipped"
      ? t.flow.gateSkipped(profileKey ?? "", gate.closingStageId ?? "")
      : t.flow.gateChecks;

  return (
    <div className={styles.gate}>
      <span className={styles.gateLabel} data-status={status}>
        {text(gate.label)}
      </span>
      {note && <span>{note}</span>}
    </div>
  );
}
