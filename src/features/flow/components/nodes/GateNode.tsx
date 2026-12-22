"use client";

import type { NodeProps } from "@xyflow/react";
import { ShieldCheck, ShieldOff } from "lucide-react";
import type { GateStatus, PhaseId } from "@/core/domain";
import { cn } from "@/shared/lib/utils";
import { useI18n } from "@/shared/i18n";
import { useFlow } from "../FlowContext";
import { NodeHandles } from "./NodeHandles";

export interface GateNodeData extends Record<string, unknown> {
  afterPhase: PhaseId;
  status: GateStatus;
}

/** A verification gate between two phases; skipped when the profile does not run its closing stage. */
export function GateNode({ data }: NodeProps & { data: GateNodeData }) {
  const { catalog, profileKey } = useFlow();
  const { t, text } = useI18n();
  const gate = catalog.gateAfter(data.afterPhase)!;
  const skipped = data.status === "skipped";
  const note = skipped ? t.flow.gateSkipped(profileKey ?? "", gate.closingStageId ?? "") : t.flow.gateChecks;
  const Icon = skipped ? ShieldOff : ShieldCheck;

  return (
    <div
      role="note"
      title={`${text(gate.label)} · ${note}`}
      aria-label={`${text(gate.label)} · ${note}`}
      data-status={data.status}
      className={cn(
        "flex size-full items-center justify-center gap-1 rounded-full border bg-card px-2 text-xs font-semibold shadow-xs",
        data.status === "active" && "border-[var(--ok)] text-[var(--ok)]",
        skipped && "border-dashed text-muted-foreground line-through opacity-60",
      )}
    >
      <NodeHandles />
      <Icon aria-hidden className="size-3.5 shrink-0" />
      {t.flow.gate(data.afterPhase)}
    </div>
  );
}
