import type { PhaseId, StageId } from "@/core/domain";

/** What the layout needs to know: phases with their stages, and after which phases a gate sits. */
export interface FlowOutline {
  phases: readonly { id: PhaseId; stageIds: readonly StageId[] }[];
  gateAfter: readonly PhaseId[];
}

export type LayoutNodeKind = "phase" | "gate" | "group" | "stage";
/** Handle ids every node component exposes. */
export type HandleSide = "top" | "right" | "bottom" | "left";

/** A placed box. Stage positions are relative to their group (parentId), like React Flow sub-flows. */
export interface LayoutNode {
  id: string;
  kind: LayoutNodeKind;
  x: number;
  y: number;
  width: number;
  height: number;
  parentId?: string;
  phaseId?: PhaseId;
  stageId?: StageId;
}

export interface LayoutEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle: HandleSide;
  targetHandle: HandleSide;
  /** main: the lifecycle chain · detail: a phase to its open group. */
  kind: "main" | "detail";
}

export interface FlowLayoutResult {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  width: number;
  height: number;
}

/** Strategy for placing the flow; one per screen shape. */
export interface LayoutStrategy {
  readonly direction: "horizontal" | "vertical";
  layout(outline: FlowOutline, expanded: ReadonlySet<PhaseId>): FlowLayoutResult;
}

export interface BoxSize {
  width: number;
  height: number;
}

/** Sizes shared by both strategies; each strategy passes its own values. */
export interface FlowSizes {
  phase: BoxSize;
  gate: BoxSize;
  stage: BoxSize;
  /** Space between main nodes along the flow. */
  gap: number;
  /** Stage columns inside an open phase. */
  columns: number;
  stageGap: number;
  groupPadding: number;
  /** Room for the group's title bar above its stages. */
  groupHeader: number;
}

export const nodeId = {
  phase: (id: PhaseId) => `phase-${id}`,
  gate: (afterPhase: PhaseId) => `gate-${afterPhase}`,
  group: (id: PhaseId) => `group-${id}`,
  stage: (id: StageId) => `stage-${id}`,
};

/** Builds an open phase's group box and its stage boxes in a grid. */
export function buildGroup(phaseId: PhaseId, stageIds: readonly StageId[], sizes: FlowSizes): { group: LayoutNode; stages: LayoutNode[] } {
  const { stage, columns, stageGap, groupPadding, groupHeader } = sizes;
  const cols = Math.max(1, Math.min(columns, stageIds.length));
  const rows = Math.max(1, Math.ceil(stageIds.length / cols));
  const width = groupPadding * 2 + cols * stage.width + (cols - 1) * stageGap;
  const height = groupHeader + groupPadding + rows * stage.height + (rows - 1) * stageGap;
  const groupId = nodeId.group(phaseId);
  const stages = stageIds.map((id, i) => ({
    id: nodeId.stage(id),
    kind: "stage" as const,
    x: groupPadding + (i % cols) * (stage.width + stageGap),
    y: groupHeader + Math.floor(i / cols) * (stage.height + stageGap),
    width: stage.width,
    height: stage.height,
    parentId: groupId,
    phaseId,
    stageId: id,
  }));
  return { group: { id: groupId, kind: "group", x: 0, y: 0, width, height, phaseId }, stages };
}

/** The main chain in order: every phase, with its gate (if any) right after it. */
export function mainSequence(outline: FlowOutline): { kind: "phase" | "gate"; phaseId: PhaseId }[] {
  const gates = new Set(outline.gateAfter);
  return outline.phases.flatMap(({ id }) => [
    { kind: "phase" as const, phaseId: id },
    ...(gates.has(id) ? [{ kind: "gate" as const, phaseId: id }] : []),
  ]);
}

export function edge(source: string, target: string, sourceHandle: HandleSide, targetHandle: HandleSide, kind: LayoutEdge["kind"]): LayoutEdge {
  return { id: `${source}>${target}`, source, target, sourceHandle, targetHandle, kind };
}
