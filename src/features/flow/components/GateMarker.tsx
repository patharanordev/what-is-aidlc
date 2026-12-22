import type { Gate, GateStatus } from "@/core/domain";
import styles from "./Flow.module.css";

interface GateMarkerProps {
  gate: Gate;
  status: GateStatus;
  profileKey: string | null;
}

/** Explains a phase boundary and whether its verification runs. */
export function GateMarker({ gate, status, profileKey }: GateMarkerProps) {
  const note = !gate.isVerification
    ? ""
    : status === "skipped"
      ? `ไม่มีใน ${profileKey} เพราะไม่รัน ${gate.closingStageId}`
      : "ตรวจเอกสารครบ · traceability · ไม่มี artifact กำพร้า";

  return (
    <div className={styles.gate}>
      <span className={styles.gateLabel} data-status={status}>
        {gate.label}
      </span>
      {note && <span>{note}</span>}
    </div>
  );
}
