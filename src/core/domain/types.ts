/** Phase number of AI-DLC v2: 0 Initialization … 4 Operation. */
export type PhaseId = 0 | 1 | 2 | 3 | 4;

/** Stage id in "<phase>.<n>" form, e.g. "2.7". */
export type StageId = string;

/** Human role name, e.g. "PO". Valid names are listed in the catalog. */
export type Role = string;

/** How a verification gate shows under the chosen profile. */
export type GateStatus = "neutral" | "active" | "skipped";

export const PHASE_IDS: readonly PhaseId[] = [0, 1, 2, 3, 4];

export const isPhaseId = (value: number): value is PhaseId => (PHASE_IDS as readonly number[]).includes(value);
