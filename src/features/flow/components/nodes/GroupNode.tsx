"use client";

import type { CSSProperties } from "react";
import type { NodeProps } from "@xyflow/react";
import { ChevronUp } from "lucide-react";
import type { PhaseId } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { Button } from "@/shared/ui/shadcn";
import { useFlow } from "../FlowContext";
import { NodeHandles } from "./NodeHandles";

export interface GroupNodeData extends Record<string, unknown> {
  phaseId: PhaseId;
}

/** An open phase: a tinted frame with a title bar; its stage nodes sit inside. */
export function GroupNode({ data }: NodeProps & { data: GroupNodeData }) {
  const { catalog, onTogglePhase } = useFlow();
  const { t, text } = useI18n();
  const phase = catalog.phases[data.phaseId]!;
  const style = { "--phase-color": phase.color } as CSSProperties;

  return (
    <section
      style={style}
      aria-label={`${t.flow.phase(phase.id)} ${phase.name}`}
      className="size-full rounded-2xl border-2 border-[var(--phase-color)]/50 bg-[color-mix(in_srgb,var(--phase-color)_7%,var(--panel))]"
    >
      <NodeHandles />
      <header className="flex h-10 items-center gap-2 px-3">
        <span className="text-xs font-semibold text-[var(--phase-color)]">{t.flow.phase(phase.id)}</span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold" title={text(phase.description)}>
          {phase.name}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          className="nodrag"
          style={{ pointerEvents: "auto" }}
          aria-label={t.flow.collapse(phase.name)}
          onClick={() => onTogglePhase(phase.id)}
        >
          <ChevronUp />
        </Button>
      </header>
    </section>
  );
}
