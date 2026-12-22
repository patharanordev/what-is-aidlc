import type { AidlcCatalog } from "@/core/catalog";
import type { GateStatus, PhaseId } from "@/core/domain";
import type { ExplorerState } from "@/features/explorer/model";
import { edge, nodeId, type FlowOutline, type LayoutEdge, type LayoutNode, type LayoutStrategy } from "./FlowLayout";
import type { StageHighlight } from "./StageHighlight";
import { StageHighlighter } from "./StageHighlighter";

/** Builds the flow graph (placed nodes, edges, highlights) from the catalog and explorer state. */

/** What a phase node shows without opening it. */
export interface PhaseSummary {
  stageCount: number;
  expanded: boolean;
  /** Stages that are selected or match a role, search or rework path. */
  matches: number;
  /** Stages the chosen profile runs; null when no profile is chosen. */
  running: number | null;
  /** A profile is chosen and runs none of the phase's stages. */
  dimmed: boolean;
}

export interface GraphNode extends LayoutNode {
  phase?: PhaseSummary;
  highlight?: StageHighlight;
  gateStatus?: GateStatus;
}

export interface GraphEdge extends Omit<LayoutEdge, "kind"> {
  kind: LayoutEdge["kind"] | "rework";
}

export interface FlowGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  width: number;
  height: number;
}

const isHighlighted = (h: StageHighlight): boolean => h.selected || h.roleMatch || h.documentMatch || h.rework !== null;

/** Turns the catalog and the explorer state into placed nodes and edges for the flow canvas. */
export class FlowGraphBuilder {
  private readonly highlighter: StageHighlighter;
  private readonly outline: FlowOutline;

  constructor(
    private readonly catalog: AidlcCatalog,
    private readonly strategy: LayoutStrategy,
  ) {
    this.highlighter = new StageHighlighter(catalog);
    this.outline = {
      phases: catalog.phases.map((p) => ({ id: p.id, stageIds: catalog.stagesOf(p.id).map((s) => s.id) })),
      gateAfter: catalog.gates.filter((g) => g.isVerification).map((g) => g.afterPhase),
    };
  }

  get direction(): LayoutStrategy["direction"] {
    return this.strategy.direction;
  }

  /** Every phase id, for "expand all". */
  get phaseIds(): PhaseId[] {
    return this.outline.phases.map((p) => p.id);
  }

  build(state: ExplorerState): FlowGraph {
    const layout = this.strategy.layout(this.outline, state.expanded);
    const nodes = layout.nodes.map((node) => this.decorate(node, state));
    return { nodes, edges: [...layout.edges, ...this.reworkEdges(state, nodes)], width: layout.width, height: layout.height };
  }

  private decorate(node: LayoutNode, state: ExplorerState): GraphNode {
    if (node.kind === "phase" && node.phaseId !== undefined) return { ...node, phase: this.summary(node.phaseId, state) };
    if (node.kind === "stage" && node.stageId) return { ...node, highlight: this.highlighter.highlightOf(this.catalog.stage(node.stageId), state) };
    if (node.kind === "gate" && node.phaseId !== undefined) {
      const gate = this.catalog.gateAfter(node.phaseId);
      return gate ? { ...node, gateStatus: this.highlighter.gateStatus(gate, state) } : node;
    }
    return node;
  }

  private summary(phaseId: PhaseId, state: ExplorerState): PhaseSummary {
    const stages = this.catalog.stagesOf(phaseId);
    const profile = this.catalog.findProfile(state.profileKey);
    const running = profile ? stages.filter((s) => profile.runs(s.id)).length : null;
    return {
      stageCount: stages.length,
      expanded: state.expanded.has(phaseId),
      matches: stages.filter((s) => isHighlighted(this.highlighter.highlightOf(s, state))).length,
      running,
      dimmed: running === 0,
    };
  }

  /** Arrows from where a problem shows up back to the stages that fix it (only between visible stages), arcing over the cards. */
  private reworkEdges(state: ExplorerState, nodes: readonly GraphNode[]): GraphEdge[] {
    if (state.selection.kind !== "rework") return [];
    const rework = this.catalog.findReworkCase(state.selection.key);
    if (!rework) return [];
    const visible = new Set(nodes.map((n) => n.id));
    const from = nodeId.stage(rework.fromStageId);
    return rework.toStageIds
      .filter((to) => to !== rework.fromStageId)
      .map((to) => nodeId.stage(to))
      .filter((to) => visible.has(from) && visible.has(to))
      .map((to) => ({ ...edge(from, to, "top", "top", "main"), id: `rework:${from}>${to}`, kind: "rework" as const }));
  }
}
