import type { AidlcCatalog } from "@/core/catalog";
import { Stage } from "@/core/domain";
import type { PhaseRevealer } from "./ExplorerActions";

/** Opens every phase a selected rework path touches, so its arrows have stages to connect. */
export function reworkRevealer(catalog: AidlcCatalog): PhaseRevealer {
  return (selection) => {
    if (selection.kind !== "rework") return [];
    const rework = catalog.findReworkCase(selection.key);
    if (!rework) return [];
    return [...new Set([rework.fromStageId, ...rework.toStageIds].map((id) => Stage.phaseOf(id)))];
  };
}
