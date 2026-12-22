"use client";

import type { NodeProps } from "@xyflow/react";
import type { StageId } from "@/core/domain";
import type { StageHighlight } from "../../model";
import { useFlow } from "../FlowContext";
import { StageCard } from "../StageCard";
import { NodeHandles } from "./NodeHandles";

export interface StageNodeData extends Record<string, unknown> {
  stageId: StageId;
  highlight: StageHighlight;
}

/** A stage inside an open phase; clicking it shows its details in the side panel. */
export function StageNode({ data }: NodeProps & { data: StageNodeData }) {
  const { catalog, onSelectStage } = useFlow();
  return (
    <div className="nodrag size-full" style={{ pointerEvents: "auto" }}>
      <NodeHandles />
      <StageCard stage={catalog.stage(data.stageId)} highlight={data.highlight} onSelect={onSelectStage} />
    </div>
  );
}
