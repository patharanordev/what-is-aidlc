/** Role of a stage in the selected rework case. */
export type ReworkMark = "from" | "to" | "self" | null;

/** Visual flags for one stage card. */
export interface StageHighlight {
  /** Not run by the chosen profile. */
  dimmed: boolean;
  selected: boolean;
  roleMatch: boolean;
  documentMatch: boolean;
  rework: ReworkMark;
}
