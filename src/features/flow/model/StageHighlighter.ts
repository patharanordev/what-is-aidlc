import type { AidlcCatalog } from "@/core/catalog";
import type { Gate, GateStatus, Stage } from "@/core/domain";
import type { ExplorerState } from "@/features/explorer/model";
import type { ReworkMark, StageHighlight } from "./StageHighlight";

/** Derives how each stage and gate should look for the current explorer state. */
export class StageHighlighter {
  constructor(private readonly catalog: AidlcCatalog) {}

  highlightOf(stage: Stage, state: ExplorerState): StageHighlight {
    const profile = this.catalog.findProfile(state.profileKey);
    return {
      dimmed: profile !== null && !profile.runs(stage.id),
      selected: this.isSelected(stage, state),
      roleMatch: stage.involvesAny(state.roles),
      documentMatch: stage.matchingDocuments(state.searchTerm).length > 0,
      rework: this.reworkMark(stage, state),
    };
  }

  gateStatus(gate: Gate, state: ExplorerState): GateStatus {
    return gate.statusFor(this.catalog.findProfile(state.profileKey));
  }

  private isSelected(stage: Stage, state: ExplorerState): boolean {
    const { selection } = state;
    if (selection.kind === "stage") return selection.id === stage.id;
    if (selection.kind === "term") return this.catalog.findTerm(selection.key)?.relatesTo(stage.id) ?? false;
    return false;
  }

  private reworkMark(stage: Stage, state: ExplorerState): ReworkMark {
    if (state.selection.kind !== "rework") return null;
    const rework = this.catalog.findReworkCase(state.selection.key);
    if (!rework) return null;
    const isFrom = rework.fromStageId === stage.id;
    const isTo = rework.toStageIds.includes(stage.id);
    if (isFrom && isTo) return "self";
    if (isFrom) return "from";
    return isTo ? "to" : null;
  }
}
