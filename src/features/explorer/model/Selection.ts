import type { StageId } from "@/core/domain";

/** What the user picked for the detail panel. */
export type Selection =
  | { kind: "none" }
  | { kind: "stage"; id: StageId }
  | { kind: "rework"; key: string }
  | { kind: "term"; key: string };

export const NO_SELECTION: Selection = { kind: "none" };

/** Value equality for selections. */
export const sameSelection = (a: Selection, b: Selection): boolean => {
  if (a.kind !== b.kind) return false;
  switch (a.kind) {
    case "none":
      return true;
    case "stage":
      return a.id === (b as typeof a).id;
    default:
      return a.key === (b as typeof a).key;
  }
};
