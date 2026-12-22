"use client";

import { useEffect, useMemo, useRef } from "react";
import { Controls, MarkerType, ReactFlow, useReactFlow, type Edge, type Node } from "@xyflow/react";
import type { PhaseId } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { nodeId, type FlowGraph, type GraphEdge, type GraphNode } from "../model";
import { GateNode } from "./nodes/GateNode";
import { GroupNode } from "./nodes/GroupNode";
import { PhaseNode } from "./nodes/PhaseNode";
import { StageNode } from "./nodes/StageNode";

/** React Flow canvas for the AI-DLC flow graph. */

/** "phaseGroup", not "group": React Flow ships default styles for a built-in "group" type. */
const NODE_TYPES = { phase: PhaseNode, gate: GateNode, phaseGroup: GroupNode, stage: StageNode };
const TYPE_OF = { phase: "phase", gate: "gate", group: "phaseGroup", stage: "stage" } as const;
/** Never shrink below 0.6 when fitting; people can pan to the rest. */
const FIT = { padding: 24, minZoom: 0.6, maxZoom: 1, duration: 300 } as const;

interface FlowCanvasProps {
  graph: FlowGraph;
  expanded: ReadonlySet<PhaseId>;
  /** Wide screens pan and zoom; narrow screens show the whole flow and let the page scroll. */
  interactive: boolean;
  /** Zoom for the narrow, non-interactive view. */
  scale: number;
  width: number;
  /** Node ids to bring into view when they change, e.g. both ends of a rework path. */
  focus: readonly string[];
}

/** The React Flow canvas: maps graph nodes and edges to React Flow and keeps the view on what just opened. */
export function FlowCanvas({ graph, expanded, interactive, scale, width, focus }: FlowCanvasProps) {
  const { t } = useI18n();
  const nodes = useMemo(() => graph.nodes.map(toNode), [graph]);
  const edges = useMemo(() => graph.edges.map(toEdge), [graph]);
  useFocusOnChange(graph, expanded, interactive, scale, width, focus);

  return (
    <ReactFlow
      aria-label={t.flow.canvas}
      nodes={nodes}
      edges={edges}
      nodeTypes={NODE_TYPES}
      fitView={interactive}
      fitViewOptions={FIT}
      minZoom={0.3}
      maxZoom={1.5}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      panOnDrag={interactive}
      zoomOnPinch={interactive}
      zoomOnScroll={false}
      zoomOnDoubleClick={false}
      panOnScroll={false}
      preventScrolling={false}
    >
      {interactive && <Controls showInteractive={false} position="top-right" orientation="horizontal" />}
    </ReactFlow>
  );
}

/**
 * Wide: fit the focus nodes, else the phase that just opened, else everything. The last focus is kept,
 * so a resize (e.g. the sample column opening) refits the same nodes.
 * Narrow: pin the whole flow at the given scale and let the page scroll.
 */
function useFocusOnChange(
  graph: FlowGraph,
  expanded: ReadonlySet<PhaseId>,
  interactive: boolean,
  scale: number,
  width: number,
  focus: readonly string[],
) {
  const flow = useReactFlow();
  const previous = useRef(expanded);
  const lastFocus = useRef<string[]>([]);
  const focusKey = focus.join(",");

  useEffect(() => {
    const opened = [...expanded].filter((id) => !previous.current.has(id));
    const closed = [...previous.current].filter((id) => !expanded.has(id));
    previous.current = expanded;
    const last = opened.at(-1);
    if (focusKey) lastFocus.current = focusKey.split(",");
    else if (last !== undefined) lastFocus.current = [nodeId.phase(last), nodeId.group(last)];
    else if (closed.length > 0) lastFocus.current = [];
    const timer = setTimeout(() => {
      if (!interactive) {
        void flow.setViewport({ x: Math.max(0, (width - graph.width * scale) / 2), y: 12, zoom: scale });
        return;
      }
      const ids = lastFocus.current.filter((id) => flow.getNode(id));
      void flow.fitView(ids.length ? { ...FIT, nodes: ids.map((id) => ({ id })) } : FIT);
    }, 0);
    return () => clearTimeout(timer);
    // graph changes on every state change; refit only when the open phases, focus or size change
  }, [flow, expanded, focusKey, interactive, scale, width, graph.width]);
}

function toNode(node: GraphNode): Node {
  const base = {
    id: node.id,
    type: TYPE_OF[node.kind],
    position: { x: node.x, y: node.y },
    width: node.width,
    height: node.height,
    draggable: false,
    selectable: false,
    connectable: false,
    focusable: false,
    ...(node.parentId ? { parentId: node.parentId, extent: "parent" as const } : {}),
  };
  switch (node.kind) {
    case "phase":
      return { ...base, data: { phaseId: node.phaseId, summary: node.phase } };
    case "gate":
      return { ...base, data: { afterPhase: node.phaseId, status: node.gateStatus ?? "neutral" } };
    case "group":
      return { ...base, data: { phaseId: node.phaseId }, zIndex: -1 };
    case "stage":
      return { ...base, data: { stageId: node.stageId, highlight: node.highlight } };
  }
}

const EDGE_STYLE: Record<GraphEdge["kind"], Partial<Edge>> = {
  main: { style: { stroke: "var(--muted)", strokeWidth: 1.75 }, markerEnd: { type: MarkerType.ArrowClosed, color: "var(--muted)" } },
  detail: { style: { stroke: "var(--line)", strokeWidth: 1.5, strokeDasharray: "5 4" } },
  rework: {
    animated: true,
    zIndex: 10,
    style: { stroke: "var(--back)", strokeWidth: 2.25 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "var(--back)" },
  },
};

function toEdge(edge: GraphEdge): Edge {
  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    sourceHandle: edge.sourceHandle,
    targetHandle: edge.targetHandle,
    type: "default",
    focusable: false,
    selectable: false,
    ...EDGE_STYLE[edge.kind],
  };
}
