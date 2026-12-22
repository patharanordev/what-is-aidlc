import type { PhaseId } from "@/core/domain";
import {
  buildGroup, edge, mainSequence, nodeId,
  type FlowLayoutResult, type FlowOutline, type FlowSizes, type LayoutNode, type LayoutStrategy,
} from "./FlowLayout";

export const HORIZONTAL_SIZES: FlowSizes = {
  phase: { width: 140, height: 84 },
  gate: { width: 92, height: 48 },
  stage: { width: 176, height: 74 },
  gap: 26,
  columns: 2,
  stageGap: 12,
  groupPadding: 14,
  groupHeader: 44,
};

/** Wide screens: the main chain runs left to right; an open phase drops its group below it. */
export class HorizontalLayout implements LayoutStrategy {
  readonly direction = "horizontal" as const;

  constructor(
    private readonly sizes: FlowSizes = HORIZONTAL_SIZES,
    /** Vertical space between the main row and the open groups. */
    private readonly rowGap = 56,
    /** Minimum space between two open groups. */
    private readonly groupGap = 28,
  ) {}

  layout(outline: FlowOutline, expanded: ReadonlySet<PhaseId>): FlowLayoutResult {
    const { phase, gate, gap } = this.sizes;
    const rowHeight = phase.height;
    const nodes: LayoutNode[] = [];
    const edges = [];
    let x = 0;
    let previous: string | null = null;

    for (const item of mainSequence(outline)) {
      const box = item.kind === "phase" ? phase : gate;
      const id = item.kind === "phase" ? nodeId.phase(item.phaseId) : nodeId.gate(item.phaseId);
      nodes.push({ id, kind: item.kind, x, y: (rowHeight - box.height) / 2, width: box.width, height: box.height, phaseId: item.phaseId });
      if (previous) edges.push(edge(previous, id, "right", "left", "main"));
      previous = id;
      x += box.width + gap;
    }

    let groupsRight = -Infinity;
    let bottom = rowHeight;
    for (const { id, stageIds } of outline.phases) {
      if (!expanded.has(id)) continue;
      const anchor = nodes.find((n) => n.id === nodeId.phase(id))!;
      const { group, stages } = buildGroup(id, stageIds, this.sizes);
      group.x = Math.max(anchor.x + anchor.width / 2 - group.width / 2, groupsRight + this.groupGap, 0);
      group.y = rowHeight + this.rowGap;
      nodes.push(group, ...stages);
      edges.push(edge(anchor.id, group.id, "bottom", "top", "detail"));
      groupsRight = group.x + group.width;
      bottom = Math.max(bottom, group.y + group.height);
    }

    const width = Math.max(x - gap, groupsRight);
    return { nodes, edges, width, height: bottom };
  }
}
