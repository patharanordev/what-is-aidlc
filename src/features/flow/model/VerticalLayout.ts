import type { PhaseId } from "@/core/domain";
import {
  buildGroup, edge, mainSequence, nodeId,
  type FlowLayoutResult, type FlowOutline, type FlowSizes, type LayoutEdge, type LayoutNode, type LayoutStrategy,
} from "./FlowLayout";

export const VERTICAL_SIZES: FlowSizes = {
  phase: { width: 240, height: 80 },
  gate: { width: 180, height: 48 },
  stage: { width: 150, height: 86 },
  gap: 36,
  columns: 2,
  stageGap: 10,
  groupPadding: 12,
  groupHeader: 44,
};

/** Narrow screens: the chain runs top to bottom and an open phase's group sits right after it. */
export class VerticalLayout implements LayoutStrategy {
  readonly direction = "vertical" as const;

  constructor(private readonly sizes: FlowSizes = VERTICAL_SIZES) {}

  layout(outline: FlowOutline, expanded: ReadonlySet<PhaseId>): FlowLayoutResult {
    const { phase, gate, gap } = this.sizes;
    const groups = new Map(outline.phases.filter((p) => expanded.has(p.id)).map((p) => [p.id, buildGroup(p.id, p.stageIds, this.sizes)]));
    const width = Math.max(phase.width, gate.width, ...[...groups.values()].map((g) => g.group.width));
    const centered = (w: number) => (width - w) / 2;

    const nodes: LayoutNode[] = [];
    const edges: LayoutEdge[] = [];
    let y = 0;
    let previous: string | null = null;
    const link = (id: string, kind: LayoutEdge["kind"]) => {
      if (previous) edges.push(edge(previous, id, "bottom", "top", kind));
      previous = id;
    };

    for (const item of mainSequence(outline)) {
      const box = item.kind === "phase" ? phase : gate;
      const id = item.kind === "phase" ? nodeId.phase(item.phaseId) : nodeId.gate(item.phaseId);
      nodes.push({ id, kind: item.kind, x: centered(box.width), y, width: box.width, height: box.height, phaseId: item.phaseId });
      link(id, "main");
      y += box.height + gap;

      const open = item.kind === "phase" ? groups.get(item.phaseId) : undefined;
      if (open) {
        open.group.x = centered(open.group.width);
        open.group.y = y;
        nodes.push(open.group, ...open.stages);
        link(open.group.id, "detail");
        y += open.group.height + gap;
      }
    }
    return { nodes, edges, width, height: y - gap };
  }
}
