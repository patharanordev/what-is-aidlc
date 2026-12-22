"use client";

import type { CSSProperties } from "react";
import type { NodeProps } from "@xyflow/react";
import { ChevronDown } from "lucide-react";
import type { PhaseId } from "@/core/domain";
import { cn } from "@/shared/lib/utils";
import { useI18n } from "@/shared/i18n";
import { Badge } from "@/shared/ui/shadcn";
import type { PhaseSummary } from "../../model";
import { useFlow } from "../FlowContext";
import { NodeHandles } from "./NodeHandles";

export interface PhaseNodeData extends Record<string, unknown> {
  phaseId: PhaseId;
  summary: PhaseSummary;
}

/** A phase in the main flow: name and counts only; clicking opens or closes its stages. */
export function PhaseNode({ data }: NodeProps & { data: PhaseNodeData }) {
  const { catalog, onTogglePhase } = useFlow();
  const { t } = useI18n();
  const phase = catalog.phases[data.phaseId]!;
  const { summary } = data;
  // React Flow turns off pointer events on nodes that are not selectable or draggable; the button turns them back on.
  const style = { "--phase-color": phase.color, pointerEvents: "auto" } as CSSProperties;

  return (
    <button
      type="button"
      style={style}
      aria-expanded={summary.expanded}
      aria-label={`${t.flow.phase(phase.id)} ${phase.name} · ${summary.expanded ? t.flow.collapse(phase.name) : t.flow.expand(phase.name)}`}
      data-phase-id={phase.id}
      data-dimmed={summary.dimmed}
      onClick={() => onTogglePhase(phase.id)}
      className={cn(
        "nodrag group flex size-full cursor-pointer flex-col justify-between rounded-xl border border-l-4 bg-card px-3 py-2 text-left shadow-sm transition",
        "border-l-[var(--phase-color)] hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
        summary.expanded && "ring-2 ring-[var(--phase-color)]",
        summary.dimmed && "opacity-40",
      )}
    >
      <NodeHandles />
      <span className="flex items-center justify-between text-xs font-semibold text-[var(--phase-color)]">
        {t.flow.phase(phase.id)}
        <ChevronDown aria-hidden className={cn("size-4 text-muted-foreground transition-transform", summary.expanded && "rotate-180")} />
      </span>
      <span className="truncate text-[15px] font-bold leading-tight" title={phase.name}>{phase.name}</span>
      <span className="flex flex-wrap items-center gap-1 text-[11px] text-muted-foreground">
        {summary.running === null ? t.flow.stageCount(summary.stageCount) : t.flow.running(summary.running, summary.stageCount)}
        {summary.matches > 0 && !summary.expanded && (
          <Badge variant="accent" className="px-1.5 py-0 text-[10px]">
            {t.flow.highlighted(summary.matches)}
          </Badge>
        )}
      </span>
    </button>
  );
}
