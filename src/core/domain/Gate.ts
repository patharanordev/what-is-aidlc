import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";
import type { Profile } from "./Profile";
import type { GateStatus, PhaseId, StageId } from "./types";

export interface GateProps {
  afterPhase: PhaseId;
  label: LocalizedTextProps;
  /** Last stage of the phase; null when the boundary has no verification. */
  closingStageId: StageId | null;
}

/** Boundary marker between two phases (phase boundary verification). */
export class Gate {
  readonly afterPhase: PhaseId;
  readonly label: LocalizedText;
  readonly closingStageId: StageId | null;

  constructor(props: GateProps) {
    this.afterPhase = props.afterPhase;
    this.label = new LocalizedText(props.label);
    this.closingStageId = props.closingStageId;
  }

  get isVerification(): boolean {
    return this.closingStageId !== null;
  }

  /** Verification only runs when the profile runs the phase's closing stage. */
  statusFor(profile: Profile | null): GateStatus {
    if (!profile || this.closingStageId === null) return "neutral";
    return profile.runs(this.closingStageId) ? "active" : "skipped";
  }
}
